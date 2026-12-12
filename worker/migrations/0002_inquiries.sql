-- Project requests ("Projektanfrage") sent without booking a meeting.
-- Personal data is deleted 90 days after receipt by the scheduled handler in
-- worker/index.ts.
CREATE TABLE IF NOT EXISTS inquiries (
  id           TEXT PRIMARY KEY,
  created_at   TEXT NOT NULL,          -- ISO 8601 (UTC)
  locale       TEXT NOT NULL,          -- de | fr | en
  name         TEXT NOT NULL,
  email        TEXT NOT NULL,
  company      TEXT,
  phone        TEXT,
  topics       TEXT,                   -- comma-separated keys (src/lib/inquiry.ts)
  budget       TEXT NOT NULL,          -- key of INQUIRY_BUDGETS
  start_window TEXT,                   -- key of INQUIRY_STARTS
  model        TEXT,                   -- key of INQUIRY_MODELS
  location     TEXT,                   -- key of INQUIRY_LOCATIONS
  description  TEXT NOT NULL,
  ip_hash      TEXT
);

CREATE INDEX IF NOT EXISTS inquiries_ip_created ON inquiries (ip_hash, created_at);
CREATE INDEX IF NOT EXISTS inquiries_created ON inquiries (created_at);
