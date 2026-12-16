-- CleverDish MVP tap ledger (Cloudflare D1).
-- Counts "Find it nearby" taps as the traction metric.
-- Apply once:
--   npx wrangler d1 execute cleverdish-signups --remote --file=db/tap.sql

CREATE TABLE IF NOT EXISTS tap_events (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  kind        TEXT NOT NULL,
  meal        TEXT,
  goal        TEXT,
  time_of_day TEXT,
  created_at  TEXT NOT NULL,
  country     TEXT
);

CREATE INDEX IF NOT EXISTS idx_tap_events_kind ON tap_events (kind);
CREATE INDEX IF NOT EXISTS idx_tap_events_country ON tap_events (country);
