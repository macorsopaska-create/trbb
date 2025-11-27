-- Reset Database: Delete all data from tables
-- This will clear all cases, support chats, and messages

-- Delete all messages first (due to foreign key constraints)
DELETE FROM support_messages;

-- Delete all support chats
DELETE FROM support_chats;

-- Delete all cases
DELETE FROM cases;

-- Reset sequences (optional - this resets auto-increment IDs)
-- Uncomment if you want IDs to start from 1 again
-- ALTER SEQUENCE cases_id_seq RESTART WITH 1;
-- ALTER SEQUENCE support_chats_id_seq RESTART WITH 1;
-- ALTER SEQUENCE support_messages_id_seq RESTART WITH 1;
