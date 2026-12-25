-- Expense Tracker schema (SQLite/Postgres-ready). Demo server uses in-memory
-- store; this is the production schema the API models map to 1:1.
CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT, email TEXT UNIQUE NOT NULL, password_hash TEXT NOT NULL, created_at TEXT DEFAULT (datetime('now')));
CREATE TABLE IF NOT EXISTS transactions (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL REFERENCES users(id), type TEXT CHECK(type IN ('income','expense')) NOT NULL, amount REAL NOT NULL CHECK(amount > 0), category TEXT NOT NULL, note TEXT DEFAULT '', created_at TEXT DEFAULT (datetime('now')));
CREATE INDEX IF NOT EXISTS idx_tx_user ON transactions(user_id);
