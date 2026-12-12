const { db, transaction } = require('../db/database');
const { seedIfEmpty } = require('../db/seed');

seedIfEmpty();

// Optional fields (username, url) are left out of the JSON when they are NULL in the database.
function toLog(row) {
  return {
    id: row.id,
    timestamp: row.timestamp,
    action: row.action,
    ip: row.ip,
    ...(row.username ? { username: row.username } : {}),
    ...(row.url ? { url: row.url } : {}),
  };
}

function findAll({ action, ip } = {}) {
  const where = [];
  const params = [];
  if (action) {
    where.push('action = ?');
    params.push(action);
  }
  if (ip) {
    where.push('ip = ?');
    params.push(ip);
  }
  const sql = `SELECT * FROM logs ${where.length ? `WHERE ${where.join(' AND ')}` : ''} ORDER BY id`;
  return db.prepare(sql).all(...params).map(toLog);
}

function findById(id) {
  const row = db.prepare('SELECT * FROM logs WHERE id = ?').get(id);
  return row ? toLog(row) : null;
}

function create(data) {
  const result = db
    .prepare('INSERT INTO logs (timestamp, action, ip, username, url) VALUES (?, ?, ?, ?, ?)')
    .run(
      data.timestamp || new Date().toISOString(),
      data.action,
      data.ip,
      data.username || null,
      data.url || null
    );
  return findById(Number(result.lastInsertRowid));
}

function createMany(items) {
  // One transaction: if one entry fails, none of the batch is saved.
  return transaction(() => items.map((item) => create(item)));
}

function update(id, data) {
  const existing = findById(id);
  if (!existing) {
    return null;
  }
  db.prepare(
    'UPDATE logs SET timestamp = ?, action = ?, ip = ?, username = ?, url = ? WHERE id = ?'
  ).run(
    data.timestamp || existing.timestamp,
    data.action,
    data.ip,
    data.username || null,
    data.url || null,
    id
  );
  return findById(id);
}

function remove(id) {
  return db.prepare('DELETE FROM logs WHERE id = ?').run(id).changes > 0;
}

module.exports = {
  findAll,
  findById,
  create,
  createMany,
  update,
  remove,
};
