const fs = require('fs');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');

// DB_PATH = where the database file lives. ':memory:' gives a throwaway DB (used by tests).
const dbPath = process.env.DB_PATH || path.resolve(__dirname, '..', '..', 'data', 'siem.db');

if (dbPath !== ':memory:') {
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
}

const db = new DatabaseSync(dbPath);
db.exec('PRAGMA foreign_keys = ON');

// CHECK constraints repeat the allowed values: the database refuses bad data even if the API is bypassed.
db.exec(`
  CREATE TABLE IF NOT EXISTS alerts (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    attack_type TEXT NOT NULL CHECK (attack_type IN ('Brute Force', 'SQL Injection', 'Suspicious Login')),
    severity    TEXT NOT NULL CHECK (severity IN ('low', 'medium', 'high', 'critical')),
    status      TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'investigating', 'resolved')),
    ip          TEXT NOT NULL,
    timestamp   TEXT NOT NULL,
    description TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS alert_notes (
    id       INTEGER PRIMARY KEY AUTOINCREMENT,
    alert_id INTEGER NOT NULL REFERENCES alerts(id) ON DELETE CASCADE,
    note     TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS logs (
    id        INTEGER PRIMARY KEY AUTOINCREMENT,
    timestamp TEXT NOT NULL,
    action    TEXT NOT NULL CHECK (action IN ('LOGIN_SUCCESS', 'LOGIN_FAILED', 'REQUEST')),
    ip        TEXT NOT NULL,
    username  TEXT,
    url       TEXT
  );

  CREATE TABLE IF NOT EXISTS users (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    username      TEXT NOT NULL UNIQUE,
    role          TEXT NOT NULL CHECK (role IN ('analyst', 'admin')),
    password_hash TEXT NOT NULL
  );
`);

/** Runs fn inside a transaction: everything is saved, or nothing (rollback on error). */
function transaction(fn) {
  db.exec('BEGIN');
  try {
    const result = fn();
    db.exec('COMMIT');
    return result;
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}

module.exports = { db, transaction };
