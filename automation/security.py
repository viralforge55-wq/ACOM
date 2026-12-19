"""Client-side M2M HMAC-SHA256 signature generation and rotation-safe verification."""

from __future__ import annotations

import hashlib
import hmac
import os
import time
from datetime import datetime, timezone
from typing import Dict

DEFAULT_MAX_SKEW_SECONDS = 300


def get_automation_hmac_secret() -> str:
    """Resolve the active M2M automation HMAC secret from env (fail-closed)."""
    secret = (os.environ.get("ACOM_AUTOMATION_HMAC_SECRET") or "").strip()
    if not secret:
        raise RuntimeError(
            "ACOM_AUTOMATION_HMAC_SECRET is not configured. Refusing to proceed (fail-closed)."
        )
    return secret


def _parse_expiry_epoch(raw_expiry: str | int | None) -> int | None:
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
        # Unparseable expiry fails closed (treat previous secret as expired).
        return 0


def compute_hmac_signature(raw_body: bytes, secret: str, timestamp: str | int) -> str:
    """Compute HMAC-SHA256 signature matching API_CONTRACTS.md §5."""
    if not secret:
        raise RuntimeError("HMAC secret must not be empty.")
    key = secret.encode("utf-8")
    message = f"{timestamp}.".encode("utf-8") + raw_body
    return hmac.new(key, message, hashlib.sha256).hexdigest()


def generate_hmac_headers(
    raw_body: bytes,
    secret: str | None = None,
    timestamp: int | None = None,
) -> Dict[str, str]:
    """Generate headers dict containing X-ACOM-Signature and X-ACOM-Timestamp."""
    effective_secret = secret if secret is not None else get_automation_hmac_secret()
    if not effective_secret:
        raise RuntimeError("HMAC secret must not be empty.")
    ts = int(time.time()) if timestamp is None else int(timestamp)
    sig = compute_hmac_signature(raw_body, effective_secret, ts)
    return {
        "X-ACOM-Signature": sig,
        "X-ACOM-Timestamp": str(ts),
    }


def verify_hmac_signature(
    *,
    raw_body: bytes,
    signature: str | None,
    timestamp: str | None,
    current_secret: str | None = None,
    previous_secret: str | None = None,
    previous_secret_expires_at: str | int | None = None,
    max_skew_seconds: int = DEFAULT_MAX_SKEW_SECONDS,
    now_ts: int | None = None,
) -> tuple[bool, str | None]:
    """Verify HMAC-SHA256 signature with optional expiring previous_secret for zero-downtime rotation."""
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

    active_secret = (current_secret if current_secret is not None else get_automation_hmac_secret()).strip()
    if not active_secret:
        raise RuntimeError("ACOM_AUTOMATION_HMAC_SECRET is not configured.")

    expected_current = compute_hmac_signature(raw_body, active_secret, clean_ts)
    if hmac.compare_digest(clean_sig.lower(), expected_current.lower()):
        return True, None

    prev = (previous_secret or os.environ.get("ACOM_AUTOMATION_HMAC_SECRET_PREVIOUS") or "").strip()
    raw_exp = (
        previous_secret_expires_at
        if previous_secret_expires_at is not None
        else os.environ.get("ACOM_AUTOMATION_HMAC_SECRET_PREVIOUS_EXPIRES_AT")
    )
    if prev:
        exp_epoch = _parse_expiry_epoch(raw_exp)
        if exp_epoch is None or current_ts <= exp_epoch:
            expected_prev = compute_hmac_signature(raw_body, prev, clean_ts)
            if hmac.compare_digest(clean_sig.lower(), expected_prev.lower()):
                return True, None

    return False, "INVALID_SIGNATURE"
