CREATE TABLE IF NOT EXISTS demo_delivery (
  id TEXT NOT NULL,
  channel TEXT NOT NULL CHECK(channel IN ('email','whatsapp')),
  lang TEXT NOT NULL,
  destination TEXT,
  recipient_key TEXT NOT NULL,
  due INTEGER NOT NULL DEFAULT (unixepoch()),
  lease TEXT,
  attempts INTEGER NOT NULL DEFAULT 0,
  created INTEGER NOT NULL DEFAULT (unixepoch()),
  sent INTEGER,
  failure TEXT,
  PRIMARY KEY(id, channel)
);
CREATE INDEX IF NOT EXISTS demo_due ON demo_delivery(channel,due) WHERE destination IS NOT NULL;
CREATE INDEX IF NOT EXISTS demo_recipient ON demo_delivery(recipient_key,created);
