const { db, transaction } = require('./database');
const seedAlerts = require('../data/seed-alerts');
const seedLogs = require('../data/seed-logs');
const { seedUsers } = require('../data/seed-users');

function isEmpty(table) {
  return db.prepare(`SELECT COUNT(*) AS n FROM ${table}`).get().n === 0;
}

/** Fills each table with demo data ONLY when it is empty, so restarts never erase or duplicate data. */
function seedIfEmpty() {
  transaction(() => {
    if (isEmpty('alerts')) {
      const insertAlert = db.prepare(
        `INSERT INTO alerts (id, attack_type, severity, status, ip, timestamp, description)
         VALUES (?, ?, ?, ?, ?, ?, ?)`
      );
      const insertNote = db.prepare('INSERT INTO alert_notes (alert_id, note) VALUES (?, ?)');
      for (const a of seedAlerts) {
        insertAlert.run(a.id, a.attackType, a.severity, a.status, a.ip, a.timestamp, a.description);
        for (const note of a.notes) {
          insertNote.run(a.id, note);
        }
      }
    }

    if (isEmpty('logs')) {
      const insertLog = db.prepare(
        'INSERT INTO logs (id, timestamp, action, ip, username, url) VALUES (?, ?, ?, ?, ?, ?)'
      );
      for (const l of seedLogs) {
        insertLog.run(l.id, l.timestamp, l.action, l.ip, l.username ?? null, l.url ?? null);
      }
    }

    if (isEmpty('users')) {
      const insertUser = db.prepare(
        'INSERT INTO users (id, username, role, password_hash) VALUES (?, ?, ?, ?)'
      );
      for (const u of seedUsers) {
        insertUser.run(u.id, u.username, u.role, u.passwordHash);
      }
    }
  });
}

module.exports = { seedIfEmpty };
