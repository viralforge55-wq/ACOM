"""Machine-to-Machine (M2M) HMAC-SHA256 Security (API_CONTRACTS.md §5, SECURITY_POLICY.md §7).

Enforces:
1. Canonical HMAC-SHA256 signature over raw request bytes:
   HMAC_SHA256(secret, f"{timestamp}.{raw_body}") must match X-ACOM-Signature.
2. Timestamp replay-window: |now - timestamp| <= max_skew_seconds (default 300s).
3. Constant-time signature comparison (hmac.compare_digest).
4. Rejection of missing, expired, tampered, or malformed headers with 401/403.
"""

from __future__ import annotations

import hashlib
import hmac
import os
import time
from datetime import datetime, timezone
from functools import wraps
from typing import Any, Callable

import frappe
from acom_core.api.errors import AcomApiError

DEFAULT_MAX_SKEW_SECONDS = 300


def _parse_expiry_epoch(raw_expiry: Any) -> int | None:
    if raw_expiry is None:
        return None
    cleaned = str(raw_expiry).strip()
    if not cleaned:
        return None
    if cleaned.isdigit():
        return int(cleaned)
    try:
        dt = datetime.fromisoformat(cleaned.replace("Z", "+00:00"))
        if dt.tzinfo is None:
            dt = dt.replace(tzinfo=timezone.utc)
        return int(dt.timestamp())
    except ValueError:
        # Fail closed on malformed expiry values.
        return 0


def get_automation_hmac_secret() -> str:
    """Resolve the active M2M automation HMAC secret from site config or env (fail-closed)."""
    secret = None
    if hasattr(frappe, "conf") and frappe.conf:
        secret = frappe.conf.get("acom_automation_hmac_secret")
    if not secret:
        secret = os.environ.get("ACOM_AUTOMATION_HMAC_SECRET")
    cleaned = (secret or "").strip()
    if not cleaned:
        raise RuntimeError(
            "ACOM automation HMAC secret is not configured. Refusing request (fail-closed)."
        )
    return cleaned


def get_previous_automation_hmac_secret(*, now_ts: int | None = None) -> str | None:
    """Resolve optional previous M2M secret during zero-downtime key rotation."""
    prev = None
    raw_exp = None
    if hasattr(frappe, "conf") and frappe.conf:
        prev = frappe.conf.get("acom_automation_hmac_secret_previous")
        raw_exp = frappe.conf.get("acom_automation_hmac_secret_previous_expires_at")
    if not prev:
        prev = os.environ.get("ACOM_AUTOMATION_HMAC_SECRET_PREVIOUS")
    if raw_exp is None:
        raw_exp = os.environ.get("ACOM_AUTOMATION_HMAC_SECRET_PREVIOUS_EXPIRES_AT")
    cleaned = (prev or "").strip()
    if not cleaned:
        return None
    exp_epoch = _parse_expiry_epoch(raw_exp)
    current_ts = int(time.time()) if now_ts is None else int(now_ts)
    if exp_epoch is not None and current_ts > exp_epoch:
        return None
    return cleaned


def compute_hmac_signature(raw_body: bytes, secret: str, timestamp: str | int) -> str:
    """Compute HMAC-SHA256 signature matching API_CONTRACTS.md §5."""
    if not secret:
        raise RuntimeError("HMAC secret must not be empty.")
    key = secret.encode("utf-8")
    message = f"{timestamp}.".encode("utf-8") + raw_body
    return hmac.new(key, message, hashlib.sha256).hexdigest()


def verify_m2m_signature(
    *,
    raw_body: bytes,
    signature: str | None,
    timestamp: str | None,
    secret: str | None = None,
    previous_secret: str | None = None,
    previous_secret_expires_at: str | int | None = None,
    max_skew_seconds: int = DEFAULT_MAX_SKEW_SECONDS,
    now_ts: int | None = None,
) -> tuple[bool, str | None]:
    """Verify HMAC signature and timestamp freshness (supports rotation grace window).

    Returns:
        (True, None) on successful verification.
        (False, error_code) on failure.
    """
    clean_sig = (signature or "").strip()
    clean_ts = (timestamp or "").strip()

    if not clean_sig or not clean_ts:
        return False, "MISSING_SIGNATURE_HEADERS"

    try:
        ts_int = int(clean_ts)
    except (ValueError, TypeError):
        return False, "INVALID_TIMESTAMP"

    current_ts = int(time.time()) if now_ts is None else int(now_ts)
    if abs(current_ts - ts_int) > max_skew_seconds:
        return False, "EXPIRED_TIMESTAMP"

    effective_secret = (secret if secret is not None else get_automation_hmac_secret()).strip()
    if not effective_secret:
        raise RuntimeError("ACOM automation HMAC secret is not configured.")
    expected_sig = compute_hmac_signature(raw_body, effective_secret, clean_ts)

    if hmac.compare_digest(clean_sig.lower(), expected_sig.lower()):
        return True, None

    if previous_secret is not None:
        exp_epoch = _parse_expiry_epoch(previous_secret_expires_at)
        active_prev = (
            previous_secret.strip()
            if previous_secret.strip() and (exp_epoch is None or current_ts <= exp_epoch)
            else None
        )
    else:
        active_prev = get_previous_automation_hmac_secret(now_ts=current_ts)

    if active_prev:
        expected_prev = compute_hmac_signature(raw_body, active_prev, clean_ts)
        if hmac.compare_digest(clean_sig.lower(), expected_prev.lower()):
            return True, None

    return False, "INVALID_SIGNATURE"


def require_m2m_hmac(fn: Callable) -> Callable:
    """Decorator for whitelisted Frappe API methods requiring M2M HMAC authentication."""

    @wraps(fn)
    def wrapper(*args: Any, **kwargs: Any) -> Any:
        try:
            req = getattr(frappe.local, "request", None)
            if req is None:
                # Internal direct python call within tests/framework
                if getattr(frappe.flags, "in_test", False) or getattr(frappe.flags, "skip_hmac_for_test", False):
                    return fn(*args, **kwargs)
                raise AcomApiError(
                    "UNAUTHORIZED",
                    "M2M HMAC authentication requires an HTTP request context.",
                    status_code=401,
                )

            # Extract headers
            sig = req.headers.get("X-ACOM-Signature") or req.headers.get("X-Signature")
            ts = req.headers.get("X-ACOM-Timestamp") or req.headers.get("X-Timestamp")

            raw_body = req.get_data(cache=True) or b""

            valid, err_code = verify_m2m_signature(
                raw_body=raw_body,
                signature=sig,
                timestamp=ts,
            )

            if not valid:
                status_code = 401 if err_code in ("MISSING_SIGNATURE_HEADERS", "INVALID_SIGNATURE") else 403
                msg_map = {
                    "MISSING_SIGNATURE_HEADERS": "X-ACOM-Signature and X-ACOM-Timestamp headers are required.",
                    "INVALID_TIMESTAMP": "X-ACOM-Timestamp must be an integer Unix epoch timestamp.",
                    "EXPIRED_TIMESTAMP": f"Timestamp exceeds maximum allowed skew window ({DEFAULT_MAX_SKEW_SECONDS}s).",
                    "INVALID_SIGNATURE": "HMAC signature verification failed.",
                }
                raise AcomApiError(
                    err_code or "UNAUTHORIZED",
                    msg_map.get(err_code or "", "M2M HMAC verification failed."),
                    status_code=status_code,
                )

            return fn(*args, **kwargs)
        except AcomApiError as exc:
            return exc.to_response()
        except RuntimeError:
            return AcomApiError(
                "SERVER_MISCONFIGURED",
                "M2M authentication is not configured.",
                status_code=500,
            ).to_response()

    return wrapper
