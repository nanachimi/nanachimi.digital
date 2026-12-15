-- Where visitors come from (first-party, server-side, no cookies).
-- One row per landing page load; see worker/visits.ts. No IP address, no full
-- referrer URL, nothing that identifies a person. Rows are deleted after about
-- 13 months by the scheduled handler in worker/index.ts.
CREATE TABLE IF NOT EXISTS visits (
  day          TEXT NOT NULL,          -- YYYY-MM-DD (UTC)
  path         TEXT NOT NULL,
  source       TEXT NOT NULL,          -- referring host | direkt | intern
  utm_source   TEXT,
  utm_medium   TEXT,
  utm_campaign TEXT,
  country      TEXT,                   -- ISO 3166-1 alpha-2, from Cloudflare
  device       TEXT NOT NULL           -- mobil | desktop
);

CREATE INDEX IF NOT EXISTS visits_day ON visits (day);
CREATE INDEX IF NOT EXISTS visits_source_day ON visits (source, day);
