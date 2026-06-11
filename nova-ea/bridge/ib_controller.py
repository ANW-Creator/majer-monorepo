"""
IB TWS Controller — combines EWrapper and EClient into one controller class.

Usage:
    ctrl = IBController()
    ctrl.connect_and_run(host="127.0.0.1", port=7497, client_id=1)
    if ctrl.wait_for_ready():
        print("connected, next_order_id =", ctrl.next_order_id)
    ctrl.disconnect()

Ports:
    7497 — TWS paper trading
    7496 — TWS live trading
    4002 — IB Gateway paper
    4001 — IB Gateway live
"""

import logging
import threading

from ibapi.client import EClient
from ibapi.wrapper import EWrapper
from ibapi.contract import Contract
from ibapi.common import BarData, TickAttrib, TickerId, OrderId

logger = logging.getLogger(__name__)


class IBController(EWrapper, EClient):
    def __init__(self) -> None:
        EWrapper.__init__(self)
        EClient.__init__(self, self)

        self._ready = threading.Event()
        self._thread: threading.Thread | None = None
        self.next_order_id: int | None = None
        self.errors: list[dict] = []

    # ── Connection lifecycle ──────────────────────────────────────────────────

    def connect_and_run(
        self,
        host: str = "127.0.0.1",
        port: int = 7497,
        client_id: int = 1,
    ) -> None:
        """Connect to TWS/Gateway, then start the message loop in a daemon thread."""
        self.connect(host, port, client_id)
        self._thread = threading.Thread(
            target=self.run, daemon=True, name="ib-msg-loop"
        )
        self._thread.start()

    def wait_for_ready(self, timeout: float = 10.0) -> bool:
        """
        Block until TWS sends nextValidId (confirms successful handshake).
        Returns True on success, False on timeout.
        """
        return self._ready.wait(timeout=timeout)

    # ── EWrapper: connection callbacks ────────────────────────────────────────

    def connectAck(self) -> None:
        logger.info("TWS connection acknowledged.")

    def connectionClosed(self) -> None:
        logger.info("TWS connection closed.")
        self._ready.clear()

    def nextValidId(self, orderId: OrderId) -> None:
        self.next_order_id = orderId
        logger.info("Ready. Next valid order ID: %d", orderId)
        self._ready.set()

    # ── EWrapper: error routing ───────────────────────────────────────────────

    def error(
        self,
        reqId: TickerId,
        errorCode: int,
        errorString: str,
        advancedOrderRejectJson: str = "",
    ) -> None:
        # IB codes 2000–2999 are informational warnings, not hard failures.
        is_warning = 2000 <= errorCode < 3000
        level = logging.WARNING if is_warning else logging.ERROR
        logger.log(
            level,
            "TWS [reqId=%d code=%d]: %s",
            reqId,
            errorCode,
            errorString,
        )
        self.errors.append(
            {"reqId": reqId, "code": errorCode, "msg": errorString, "warn": is_warning}
        )

    # ── EWrapper: account / portfolio stubs (expand as needed) ───────────────

    def managedAccounts(self, accountsList: str) -> None:
        logger.info("Managed accounts: %s", accountsList)

    def accountSummary(
        self, reqId: int, account: str, tag: str, value: str, currency: str
    ) -> None:
        logger.info(
            "Account summary [%s] %s = %s %s", account, tag, value, currency
        )

    def accountSummaryEnd(self, reqId: int) -> None:
        logger.info("Account summary complete (reqId=%d).", reqId)

    # ── EWrapper: market data stubs ──────────────────────────────────────────

    def tickPrice(
        self, reqId: TickerId, tickType: int, price: float, attrib: TickAttrib
    ) -> None:
        logger.debug("tickPrice [%d] type=%d price=%s", reqId, tickType, price)

    def historicalData(self, reqId: int, bar: BarData) -> None:
        logger.debug(
            "historicalData [%d] %s O=%.5f H=%.5f L=%.5f C=%.5f V=%s",
            reqId,
            bar.date,
            bar.open,
            bar.high,
            bar.low,
            bar.close,
            bar.volume,
        )

    def historicalDataEnd(self, reqId: int, start: str, end: str) -> None:
        logger.info("historicalDataEnd [reqId=%d] %s → %s", reqId, start, end)
