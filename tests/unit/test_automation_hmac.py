"""Unit tests for M2M HMAC signature generation, fail-closed policy, and key rotation."""

from __future__ import annotations

import os
import time
import unittest
from unittest.mock import patch

from automation.security import (
    compute_hmac_signature,
    generate_hmac_headers,
    get_automation_hmac_secret,
    verify_hmac_signature,
)
from automation.workflows.runner import AutomationRunner


class TestAutomationHMAC(unittest.TestCase):
    def setUp(self) -> None:
        self.secret = "unit-test-current-secret-32-bytes-minimum-key"
        self.previous_secret = "unit-test-previous-secret-32-bytes-minimum-key"

    def test_missing_secret_fails_closed(self) -> None:
        """Missing ACOM_AUTOMATION_HMAC_SECRET must raise RuntimeError (fail-closed)."""
        with patch.dict(os.environ, {}, clear=True):
            with self.assertRaises(RuntimeError):
                get_automation_hmac_secret()
            with self.assertRaises(RuntimeError):
                generate_hmac_headers(b'{"event": "test.ping"}')
            with self.assertRaises(RuntimeError):
                AutomationRunner()

    def test_generate_hmac_headers_structure(self) -> None:
        """Header dictionary contains signature and timestamp."""
        payload = b'{"event": "test.ping"}'
        headers = generate_hmac_headers(payload, secret=self.secret)

        self.assertIn("X-ACOM-Signature", headers)
        self.assertIn("X-ACOM-Timestamp", headers)
        self.assertEqual(len(headers["X-ACOM-Signature"]), 64)
        self.assertTrue(headers["X-ACOM-Timestamp"].isdigit())

    def test_deterministic_signature(self) -> None:
        """Same payload, secret, and timestamp produce identical signature."""
        payload = b'{"amount": 500, "currency": "INR"}'
        fixed_ts = 1732000000
        sig1 = compute_hmac_signature(payload, self.secret, fixed_ts)
        sig2 = compute_hmac_signature(payload, self.secret, fixed_ts)
        self.assertEqual(sig1, sig2)

    def test_tampered_payload_changes_signature(self) -> None:
        """1-byte payload change completely alters HMAC output."""
        ts = int(time.time())
        sig1 = compute_hmac_signature(b'{"amount": 100}', self.secret, ts)
        sig2 = compute_hmac_signature(b'{"amount": 101}', self.secret, ts)
        self.assertNotEqual(sig1, sig2)

    def test_invalid_signature_rejected(self) -> None:
        """Invalid signature is rejected with INVALID_SIGNATURE."""
        payload = b'{"action": "sync"}'
        ts = int(time.time())
        valid, err = verify_hmac_signature(
            raw_body=payload,
            signature="0" * 64,
            timestamp=str(ts),
            current_secret=self.secret,
            now_ts=ts,
        )
        self.assertFalse(valid)
        self.assertEqual(err, "INVALID_SIGNATURE")

    def test_stale_timestamp_rejected(self) -> None:
        """Timestamp older than 300s is rejected with EXPIRED_TIMESTAMP."""
        payload = b'{"action": "sync"}'
        now = int(time.time())
        stale_ts = now - 301
        sig = compute_hmac_signature(payload, self.secret, stale_ts)
        valid, err = verify_hmac_signature(
            raw_body=payload,
            signature=sig,
            timestamp=str(stale_ts),
            current_secret=self.secret,
            now_ts=now,
        )
        self.assertFalse(valid)
        self.assertEqual(err, "EXPIRED_TIMESTAMP")

    def test_previous_secret_accepted_during_grace_period(self) -> None:
        """Previous secret passes verification while within its rotation grace period."""
        payload = b'{"action": "sync"}'
        now = int(time.time())
        sig = compute_hmac_signature(payload, self.previous_secret, now)
        valid, err = verify_hmac_signature(
            raw_body=payload,
            signature=sig,
            timestamp=str(now),
            current_secret=self.secret,
            previous_secret=self.previous_secret,
            previous_secret_expires_at=now + 3600,
            now_ts=now,
        )
        self.assertTrue(valid)
        self.assertIsNone(err)

    def test_expired_previous_secret_rejected(self) -> None:
        """Previous secret is rejected once its rotation expiry timestamp has passed."""
        payload = b'{"action": "sync"}'
        now = int(time.time())
        sig = compute_hmac_signature(payload, self.previous_secret, now)
        valid, err = verify_hmac_signature(
            raw_body=payload,
            signature=sig,
            timestamp=str(now),
            current_secret=self.secret,
            previous_secret=self.previous_secret,
            previous_secret_expires_at=now - 1,
            now_ts=now,
        )
        self.assertFalse(valid)
        self.assertEqual(err, "INVALID_SIGNATURE")

    def test_malformed_previous_secret_expiry_fails_closed(self) -> None:
        """Malformed expiry date treats previous secret as expired (fail-closed)."""
        payload = b'{"action": "sync"}'
        now = int(time.time())
        sig = compute_hmac_signature(payload, self.previous_secret, now)
        valid, err = verify_hmac_signature(
            raw_body=payload,
            signature=sig,
            timestamp=str(now),
            current_secret=self.secret,
            previous_secret=self.previous_secret,
            previous_secret_expires_at="not-a-timestamp",
            now_ts=now,
        )
        self.assertFalse(valid)
        self.assertEqual(err, "INVALID_SIGNATURE")
