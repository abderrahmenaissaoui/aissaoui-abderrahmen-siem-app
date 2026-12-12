const { db } = require('../db/database');
const { seedIfEmpty } = require('../db/seed');

seedIfEmpty();

// Internal shape keeps passwordHash (needed for login). Never send it to the client: use toPublicUser.
function toUser(row) {
  return { id: row.id, username: row.username, role: row.role, passwordHash: row.password_hash };
}

function toPublicUser(user) {
  return { id: user.id, username: user.username, role: user.role };
}

function findAll() {
  return db.prepare('SELECT * FROM users ORDER BY id').all().map(toUser);
}

function findByUsername(username) {
  const row = db.prepare('SELECT * FROM users WHERE username = ?').get(username);
  return row ? toUser(row) : null;
}

module.exports = { findAll, findByUsername, toPublicUser };
