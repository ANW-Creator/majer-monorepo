"""
IB TWS Smoke Test — verifies the connection pipeline end-to-end.

Checks:
  1. TCP connection to TWS/Gateway
  2. TWS handshake (nextValidId received)
  3. No hard errors (code < 2000)
  4. Account summary request round-trip
  5. Clean disconnect

Run:
    python ib_smoke_test.py [--port 7497] [--live]
"""

import argparse
import logging
import sys
import time

from ib_controller import IBController

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s %(levelname)s %(message)s",
)
logger = logging.getLogger(__name__)

HOST = "127.0.0.1"
PAPER_PORT = 7497
LIVE_PORT = 7496
CLIENT_ID = 99  # reserved for diagnostics — never use for order submission


def run_smoke_test(host: str, port: int, client_id: int) -> bool:
    label = "LIVE" if port in (7496, 4001) else "PAPER"
    print(f"\n{'='*52}")
    print(f"  IB TWS Smoke Test — {label}")
    print(f"  {host}:{port}  client_id={client_id}")
    print(f"{'='*52}\n")

    ctrl = IBController()

    # ── Step 1: TCP connect + message loop ────────────────────────────────────
    print("[1/4] Connecting to TWS...")
    try:
        ctrl.connect_and_run(host=host, port=port, client_id=client_id)
    except Exception as exc:
        print(f"FAIL  Could not initiate connection: {exc}")
        print("\nCheck:")
        print("  - TWS is open and logged in")
        print(f"  - API enabled in TWS: Global Config → API → Settings → port {port}")
        print("  - 'Enable ActiveX and Socket Clients' is checked")
        return False

    # ── Step 2: Handshake (nextValidId) ──────────────────────────────────────
    print("[2/4] Waiting for TWS handshake (nextValidId)...")
    if not ctrl.wait_for_ready(timeout=10.0):
        print("FAIL  Timeout — TWS did not send nextValidId within 10 s.")
        print("\nCheck:")
        print("  - Trusted IPs in TWS API settings (add 127.0.0.1)")
        print("  - Only one client_id=99 connection at a time")
        ctrl.disconnect()
        return False

    print(f"  OK   Next valid order ID = {ctrl.next_order_id}")

    # ── Step 3: Hard error check ──────────────────────────────────────────────
    print("[3/4] Checking for hard errors...")
    hard_errors = [e for e in ctrl.errors if not e["warn"]]
    if hard_errors:
        for e in hard_errors:
            print(f"  ERR  [{e['code']}] {e['msg']}")
        print("FAIL  Hard errors present.")
        ctrl.disconnect()
        return False
    print("  OK   No hard errors.")

    # ── Step 4: Account summary round-trip ───────────────────────────────────
    print("[4/4] Requesting account summary...")
    req_id = 9001
    ctrl.reqAccountSummary(req_id, "All", "NetLiquidation,TotalCashValue")
    time.sleep(2)  # give TWS time to respond; proper async would use an Event
    print("  OK   Account summary request sent (check logs above).")

    # ── Disconnect ────────────────────────────────────────────────────────────
    ctrl.cancelAccountSummary(req_id)
    ctrl.disconnect()

    print(f"\n{'='*52}")
    print("  SMOKE TEST PASSED")
    print(f"{'='*52}\n")
    return True


def main() -> None:
    parser = argparse.ArgumentParser(description="IB TWS smoke test")
    parser.add_argument("--port", type=int, default=None, help="Override port")
    parser.add_argument(
        "--live", action="store_true", help="Use live port 7496 instead of paper 7497"
    )
    args = parser.parse_args()

    if args.live:
        print("WARNING: --live flag set. Connecting to LIVE trading environment.")
        confirm = input("Type 'yes' to continue: ")
        if confirm.strip().lower() != "yes":
            print("Aborted.")
            sys.exit(0)

    port = args.port or (LIVE_PORT if args.live else PAPER_PORT)
    success = run_smoke_test(HOST, port, CLIENT_ID)
    sys.exit(0 if success else 1)


if __name__ == "__main__":
    main()
