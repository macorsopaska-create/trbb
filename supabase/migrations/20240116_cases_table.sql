CREATE TABLE IF NOT EXISTS cases (
  id TEXT PRIMARY KEY,
  client_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  telegram_username TEXT NOT NULL,
  amount_lost NUMERIC NOT NULL,
  date_of_scam DATE NOT NULL,
  scammer_contact TEXT,
  description TEXT NOT NULL,
  status TEXT DEFAULT 'Under Review' CHECK (status IN ('Under Review', 'In Progress', 'Completed', 'Closed')),
  priority TEXT DEFAULT 'Medium' CHECK (priority IN ('Low', 'Medium', 'High')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_cases_status ON cases(status);
CREATE INDEX IF NOT EXISTS idx_cases_created ON cases(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_cases_email ON cases(email);

ALTER TABLE cases ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow all operations on cases" ON cases;
CREATE POLICY "Allow all operations on cases" ON cases FOR ALL USING (true);
