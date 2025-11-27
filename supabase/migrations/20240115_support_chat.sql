DROP TABLE IF EXISTS support_messages CASCADE;
DROP TABLE IF EXISTS support_chats CASCADE;

CREATE TABLE support_chats (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  case_id TEXT,
  user_name TEXT NOT NULL,
  user_email TEXT NOT NULL,
  telegram_username TEXT NOT NULL,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'closed')),
  unread_count INTEGER DEFAULT 0,
  last_message TEXT,
  started_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE support_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  chat_id UUID REFERENCES support_chats(id) ON DELETE CASCADE,
  sender TEXT NOT NULL CHECK (sender IN ('user', 'admin')),
  sender_name TEXT,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_support_chats_status ON support_chats(status);
CREATE INDEX idx_support_chats_updated ON support_chats(updated_at DESC);
CREATE INDEX idx_support_messages_chat ON support_messages(chat_id, created_at);

CREATE OR REPLACE FUNCTION update_support_chat_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE support_chats 
  SET updated_at = NOW(),
      last_message = NEW.message
  WHERE id = NEW.chat_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_chat_on_message ON support_messages;

CREATE TRIGGER update_chat_on_message
AFTER INSERT ON support_messages
FOR EACH ROW
EXECUTE FUNCTION update_support_chat_timestamp();

ALTER TABLE support_chats ENABLE ROW LEVEL SECURITY;
ALTER TABLE support_messages ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow all operations on support_chats" ON support_chats;
DROP POLICY IF EXISTS "Allow all operations on support_messages" ON support_messages;

CREATE POLICY "Allow all operations on support_chats" ON support_chats FOR ALL USING (true);
CREATE POLICY "Allow all operations on support_messages" ON support_messages FOR ALL USING (true);