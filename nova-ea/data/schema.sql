-- Nova-EA PostgreSQL Schema
-- Run: psql -U postgres -d nova_ea -f schema.sql

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ─── Trades ──────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS trades (
    id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    asset               VARCHAR(20) NOT NULL,
    direction           VARCHAR(5) NOT NULL CHECK (direction IN ('long', 'short')),
    status              VARCHAR(20) NOT NULL DEFAULT 'pending'
                        CHECK (status IN ('pending', 'open', 'partial', 'closed', 'cancelled', 'error')),

    -- Entry
    signal_price        DECIMAL(18, 5) NOT NULL,
    entry_price         DECIMAL(18, 5),
    entry_time          TIMESTAMPTZ,
    lot_size            DECIMAL(10, 4) NOT NULL,
    base_risk_pct       DECIMAL(5, 3) NOT NULL,
    cot_bias_factor     DECIMAL(4, 2) NOT NULL DEFAULT 1.0,
    effective_risk_pct  DECIMAL(5, 3) NOT NULL,

    -- Levels
    sl_price            DECIMAL(18, 5) NOT NULL,
    tp1_price           DECIMAL(18, 5) NOT NULL,
    tp2_price           DECIMAL(18, 5) NOT NULL,
    sweep_level         VARCHAR(10),   -- PDH, PDL, ASH, ASL
    setup_quality       CHAR(1) CHECK (setup_quality IN ('A', 'B', 'C')),

    -- Execution tracking
    original_ticket     BIGINT,
    position_ticket     BIGINT,
    mt5_position_id     BIGINT,        -- MT5 POSITION_IDENTIFIER, stable across partial closes
    current_volume      DECIMAL(10, 4),
    be_moved_at         TIMESTAMPTZ,
    tp1_hit_at          TIMESTAMPTZ,
    tp1_price_actual    DECIMAL(18, 5),

    -- Exit
    close_price         DECIMAL(18, 5),
    close_time          TIMESTAMPTZ,
    close_reason        VARCHAR(50),   -- TP1, TP2, SL, KILL_SWITCH, PRE_EVENT, MANUAL
    pnl_pips            DECIMAL(10, 2),
    pnl_currency        DECIMAL(12, 4),
    pnl_pct             DECIMAL(8, 4),

    -- Context
    killzone            VARCHAR(10),   -- london, ny
    entry_tf            VARCHAR(5),
    slippage_pips       DECIMAL(8, 2),
    spread_at_entry     DECIMAL(8, 2),
    neuralib_q_long     DECIMAL(8, 6),
    neuralib_q_flat     DECIMAL(8, 6),
    neuralib_q_short    DECIMAL(8, 6),
    account_equity_at_entry DECIMAL(14, 2)
);

CREATE INDEX idx_trades_asset ON trades(asset);
CREATE INDEX idx_trades_status ON trades(status);
CREATE INDEX idx_trades_created_at ON trades(created_at);
CREATE INDEX idx_trades_position_ticket ON trades(position_ticket);

-- ─── Signals ─────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS signals (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    received_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    asset           VARCHAR(20) NOT NULL,
    direction       VARCHAR(5) NOT NULL,
    entry_price     DECIMAL(18, 5) NOT NULL,
    sl_price        DECIMAL(18, 5) NOT NULL,
    tp1_price       DECIMAL(18, 5) NOT NULL,
    tp2_price       DECIMAL(18, 5) NOT NULL,
    sweep_level     VARCHAR(10),
    setup_quality   CHAR(1),
    killzone        VARCHAR(10),
    entry_tf        VARCHAR(5),
    cot_bias        DECIMAL(4, 2),
    raw_payload     JSONB NOT NULL,
    disposition     VARCHAR(20) NOT NULL DEFAULT 'pending'
                    CHECK (disposition IN ('pending', 'executed', 'rejected', 'expired', 'queued')),
    rejection_reason VARCHAR(200),
    trade_id        UUID REFERENCES trades(id)
);

CREATE INDEX idx_signals_received_at ON signals(received_at);
CREATE INDEX idx_signals_disposition ON signals(disposition);

-- ─── COT Data ────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS cot_data (
    id                      UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    report_date             DATE NOT NULL,
    asset                   VARCHAR(20) NOT NULL,
    commercial_long         BIGINT,
    commercial_short        BIGINT,
    commercial_net          BIGINT,
    noncommercial_long      BIGINT,
    noncommercial_short     BIGINT,
    noncommercial_net       BIGINT,
    cot_divergence          BIGINT,
    z_score_52w             DECIMAL(8, 4),
    bias_factor             DECIMAL(4, 2) NOT NULL DEFAULT 1.0,
    source                  VARCHAR(50),
    created_at              TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (report_date, asset)
);

CREATE INDEX idx_cot_asset_date ON cot_data(asset, report_date DESC);

-- ─── Performance Daily ───────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS performance_daily (
    id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    date                DATE NOT NULL UNIQUE,
    opening_equity      DECIMAL(14, 2) NOT NULL,
    closing_equity      DECIMAL(14, 2),
    high_equity         DECIMAL(14, 2),
    daily_pnl           DECIMAL(14, 4),
    daily_dd_pct        DECIMAL(8, 4),
    trades_opened       INT DEFAULT 0,
    trades_closed       INT DEFAULT 0,
    win_count           INT DEFAULT 0,
    loss_count          INT DEFAULT 0,
    kill_switch_triggered BOOLEAN DEFAULT FALSE,
    atr_halt_triggered  BOOLEAN DEFAULT FALSE,
    notes               TEXT
);

-- ─── System Events ───────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS system_events (
    id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    occurred_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    event_type  VARCHAR(50) NOT NULL,
    severity    VARCHAR(10) NOT NULL CHECK (severity IN ('INFO', 'WARN', 'ERROR', 'CRITICAL')),
    asset       VARCHAR(20),
    message     TEXT NOT NULL,
    payload     JSONB
);

CREATE INDEX idx_events_occurred_at ON system_events(occurred_at);
CREATE INDEX idx_events_severity ON system_events(severity);

-- ─── Bridge Health ───────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS bridge_health (
    id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    checked_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    mt5_connected       BOOLEAN NOT NULL,
    mt5_logged_in       BOOLEAN NOT NULL,
    db_reachable        BOOLEAN NOT NULL,
    webhook_listening   BOOLEAN NOT NULL,
    overall_status      VARCHAR(10) NOT NULL CHECK (overall_status IN ('healthy', 'degraded', 'down')),
    failed_checks       TEXT[]
);

-- Keep only last 1000 health records
CREATE INDEX idx_health_checked_at ON bridge_health(checked_at DESC);

-- trade_cache removed: bridge uses /tmp/trade_cache.json as DB fallback (see mt5_bridge.py)
