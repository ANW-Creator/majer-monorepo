# Nova-EA — Strategy Bible & Guardrails

## Project Context

Autonomous algorithmic trading system. Signal layer in TradingView (Pine Script + NeuraLib RL),
execution via Python MT5 Bridge on VPS. COT data (Kaspereit) as macro position-sizing filter.

**This is NOT a website project. Every bug here costs real money.**

---

## Stack

- **Signal Layer**: TradingView Pro+ (Pine Script v6, NeuraLib + NeuraLib_Models)
- **Orchestration**: n8n on VPS (Docker, Traefik)
- **Execution**: Python 3.11 + MetaTrader5 library on VPS (Wine + MT5 terminal)
- **Database**: PostgreSQL (Docker, isolated `trading_net` network)
- **Broker**: IC Markets Raw ECN (MT5, London server)
- **Assets**: XAUUSD (5m entries), EURUSD/GBPUSD (1m entries), BTCUSD (phase 5)
- **Monitoring**: Myfxbook (track record) + Telegram Bot (real-time alerts)

---

## HARD RULES (no exceptions)

1. **Kill Switch is the first thing that runs.** `kill_switch.py` must be active before any trade executes.
2. **2.5% daily drawdown = full stop.** Non-negotiable. Hardcoded, never configurable.
3. **No live trading without 3 months demo.** Go-live criteria: Sharpe > 1.2, Max DD < 15%, Win Rate > 40%.
4. **NeuraLib outputs only Yes/No.** It cannot modify SL, TP, or lot size. Ever.
5. **COT modifies lot size only.** Never trade direction.
6. **Fail-safe default: no signal = no trade.** Never default-execute.
7. **No trading 23:55–00:15 CET** (rollover spread spike). Hardcoded, not configurable.
8. **Friday after 21:00 CET**: no new positions. Open positions get BE if possible.
9. **Pre-event protection**: 30min before NFP/FOMC/CPI → move winning positions to BE, close losing >50% of planned SL.
10. **Backtest × 0.6 = realistic live expectation.** Never assume backtest numbers hold 1:1.

---

## Trade Execution Pre-Flight Checklist (all must pass)

```
1. Kill Switch not triggered (daily DD < 2.5%)
2. Not in rollover period (23:55–00:15 CET)
3. Not in news blackout (10min before/after Red news)
4. Not ATR spike (current ATR < 3x 5-day average)
5. In Killzone (London 09:00–11:30 or NY 09:30–11:30 NY-time)
6. Spread within limits (< 1.5x avg spread last 60min)
7. Heartbeat healthy (MT5 connected, DB reachable)
8. Free margin sufficient (margin_required < free_margin × 0.9)
9. Not weekend gap risk (Friday after 21:00 CET)
10. Slippage within tolerance (XAUUSD: 30 pips, EURUSD: 5 pips)
11. Broker sweep revalidated (MT5 ticks confirm the TV sweep level)
12. Signal queue not congested (concurrent order protection active)
```

---

## Strategy: Institutional Liquidity & Momentum (L&M)

### Phase I — Directional Bias
- Timeframes: 4H (HTF), 1H (ITF), 15m (LTF)
- Rule: 2/3 majority must agree on direction
- Long only in Discount zone (below 4H range midpoint)
- Short only in Premium zone (above 4H range midpoint)

### Phase II — Liquidity Sweep
- Levels: PDH, PDL, ASH (00:00–06:00 UTC), ASL
- Valid sweep: RVol ≥ 1.5×, candle closes back inside range (SFP/Pin Bar)

### Phase III — CHoCH + FVG (on 5m XAUUSD / 1m Forex)
- CHoCH: Marubozu body (wick < 25%), volume rising
- FVG: gap > average candle body of last 10, displacement candle is largest of last 5

### Phase IV — Entry
- Tap FVG → Volume Engulfing Candle → Execute
- Invalidation: body close through distal FVG boundary
- Max 15 candles to entry after tap

### Phase V — Trade Management
- SL: Sweep Low − (0.5 × ATR14) − Spread
- TP1 (50%): Opposite liquidity level
- TP2 (50%): 2.5:1 RRR or next 1H structural level
- BE: After 1:1 RR AND second BOS on entry TF
- Partial close at TP1, remainder runs with BE-SL

---

## NeuraLib Role

- Signal layer ONLY: outputs Q-Long, Q-Flat, Q-Short
- Trade only when Q_direction > Q_second × 1.2 AND all SMC rules pass
- Features: close[1..4] only (never current candle — no repainting)
- Alert only on `barstate.isconfirmed`
- Architecture: Temporal Conv Stack (4 steps × 5 features) → GlobalAvgPool → DuelingQHead

---

## COT Bias Factor

- Source: Kaspereit extension (TradingView or CSV import via n8n)
- Formula: Z-Score of (Commercial_Net − NonCommercial_Net) over 52W
- Effect: multiplies Base_Risk only (0.5×, 1.0×, 1.5×)
- Gating rule: COT Bias only active when 4H structural bias matches COT direction
- Fallback: if COT data > 7 days old → Bias_Factor = 1.0 (neutral)

---

## Risk Parameters

```json
{
  "conservative_risk_pct": 0.5,
  "medium_risk_pct": 1.0,
  "aggressive_risk_pct": 1.5,
  "max_daily_dd_pct": 2.5,
  "weekly_dd_halving_threshold_pct": 5.0,
  "weekly_dd_halt_threshold_pct": 10.0,
  "max_lot_size_learning_phase": 0.10,
  "equity_curve_ma_period": 20,
  "atr_spike_multiplier": 3.0,
  "rollover_blackout_start": "23:55",
  "rollover_blackout_end": "00:15",
  "friday_no_new_positions_after": "21:00"
}
```

---

## Development Phases

- Phase 0: VPS setup (n8n, MT5, PostgreSQL, Myfxbook)
- Phase 1: Rule-based Pine Script EA + Tick Data Suite Backtest
- Phase 2: Python MT5 Bridge (parallel to Phase 1)
- Phase 3: NeuraLib Integration (after Phase 1 backtest validated)
- Phase 4: COT Integration (after Phase 2 stable)
- Phase 5: Demo Testing (3 months minimum)
- Phase 6: Go-Live + Portfolio Scaling

---

## File Responsibilities

```
bridge/kill_switch.py     — Daily DD monitor, ATR spike, rollover, Friday rules
bridge/mt5_bridge.py      — Order execution, slippage check, margin validation, broker revalidation
bridge/webhook_receiver.py — FastAPI endpoint, auth token validation, signal queue
bridge/position_manager.py — BE logic, partial closes, ticket tracking after partial close
bridge/heartbeat.py       — 60s health check: MT5, DB, webhook port
bridge/cot_importer.py    — COT CSV/API → PostgreSQL Z-Score (Fall B)
pine/01-bias-detection.pine — HTF/ITF/LTF swing structure, 2/3 voting, discount/premium
pine/02-liquidity-map.pine  — PDH/PDL/ASH/ASL, RVol sweep detection
pine/03-choch-fvg.pine      — CHoCH identification, FVG creation and invalidation
pine/04-neuralib-signal.pine — RL model, Q-values, gating logic
pine/05-cot-overlay.pine    — Kaspereit COT overlay (Fall A)
pine/06-full-system.pine    — Production script combining all layers
```
