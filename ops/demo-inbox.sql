CREATE TABLE IF NOT EXISTS demo_inbox (
  id TEXT PRIMARY KEY,
  submission TEXT NOT NULL UNIQUE,
  payload TEXT,
  received INTEGER NOT NULL,
  delivered INTEGER
);
CREATE INDEX IF NOT EXISTS demo_pending ON demo_inbox(delivered, received);
CREATE TABLE IF NOT EXISTS demo_tracking (
  id TEXT PRIMARY KEY,
  link_hash TEXT NOT NULL UNIQUE,
  business TEXT NOT NULL,
  received INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'received',
  synced INTEGER,
  expires INTEGER
);
CREATE INDEX IF NOT EXISTS demo_sync ON demo_tracking(synced, id);
CREATE TABLE IF NOT EXISTS demo_limits (
  bucket TEXT PRIMARY KEY,
  minute INTEGER NOT NULL,
  hits INTEGER NOT NULL
);
