-- Meeting bookings (KI-Check). Personal data is deleted 90 days after the
-- meeting by the scheduled handler in worker/index.ts.
CREATE TABLE IF NOT EXISTS bookings (
  id          TEXT PRIMARY KEY,
  created_at  TEXT NOT NULL,
  date        TEXT NOT NULL,           -- YYYY-MM-DD (Europe/Berlin)
  start_time  TEXT NOT NULL,           -- HH:MM
  end_time    TEXT NOT NULL,           -- HH:MM
  status      TEXT NOT NULL DEFAULT 'confirmed', -- confirmed | cancelled
  name        TEXT NOT NULL,
  email       TEXT NOT NULL,
  telefon     TEXT,
  firma       TEXT,
  anliegen    TEXT,
  ip_hash     TEXT
);

-- A slot can only hold one confirmed booking (race-safe double-booking guard).
CREATE UNIQUE INDEX IF NOT EXISTS bookings_one_per_slot
  ON bookings (date, start_time) WHERE status = 'confirmed';

CREATE INDEX IF NOT EXISTS bookings_ip_created ON bookings (ip_hash, created_at);
