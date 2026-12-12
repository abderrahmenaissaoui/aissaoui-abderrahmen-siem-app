const { db, transaction } = require('../db/database');
const { seedIfEmpty } = require('../db/seed');

seedIfEmpty();

// A row from SQL (snake_case + notes in another table) becomes the API shape (camelCase + notes array).
function toAlert(row) {
  const notes = db
    .prepare('SELECT note FROM alert_notes WHERE alert_id = ? ORDER BY id')
    .all(row.id)
    .map((n) => n.note);
  return {
    id: row.id,
    attackType: row.attack_type,
    severity: row.severity,
    status: row.status,
    ip: row.ip,
    timestamp: row.timestamp,
    description: row.description,
    notes,
  };
}

function findAll({ severity, status, q } = {}) {
  const where = [];
  const params = [];
  if (severity) {
    where.push('severity = ?');
    params.push(severity);
  }
  if (status) {
    where.push('status = ?');
    params.push(status);
  }
  if (q) {
    // "?" placeholders keep user input out of the SQL text: protection against SQL injection.
    where.push("(LOWER(ip) LIKE ? ESCAPE '\\' OR LOWER(description) LIKE ? ESCAPE '\\')");
    const term = `%${String(q).toLowerCase().replace(/[\\%_]/g, '\\$&')}%`;
    params.push(term, term);
  }
  const sql = `SELECT * FROM alerts ${where.length ? `WHERE ${where.join(' AND ')}` : ''} ORDER BY id`;
  return db.prepare(sql).all(...params).map(toAlert);
}

function findById(id) {
  const row = db.prepare('SELECT * FROM alerts WHERE id = ?').get(id);
  return row ? toAlert(row) : null;
}

function insertNotes(alertId, notes) {
  const insert = db.prepare('INSERT INTO alert_notes (alert_id, note) VALUES (?, ?)');
  for (const note of notes) {
    insert.run(alertId, note);
  }
}

function create(data) {
  const id = transaction(() => {
    const result = db
      .prepare(
        `INSERT INTO alerts (attack_type, severity, status, ip, timestamp, description)
         VALUES (?, ?, ?, ?, ?, ?)`
      )
      .run(
        data.attackType,
        data.severity,
        data.status || 'open',
        data.ip,
        data.timestamp || new Date().toISOString(),
        data.description
      );
    const newId = Number(result.lastInsertRowid);
    if (Array.isArray(data.notes)) {
      insertNotes(newId, data.notes);
    }
    return newId;
  });
  return findById(id);
}

function update(id, data) {
  const existing = findById(id);
  if (!existing) {
    return null;
  }
  transaction(() => {
    db.prepare(
      `UPDATE alerts
       SET attack_type = ?, severity = ?, status = ?, ip = ?, timestamp = ?, description = ?
       WHERE id = ?`
    ).run(
      data.attackType,
      data.severity,
      data.status,
      data.ip,
      data.timestamp || existing.timestamp,
      data.description,
      id
    );
    if (Array.isArray(data.notes)) {
      db.prepare('DELETE FROM alert_notes WHERE alert_id = ?').run(id);
      insertNotes(id, data.notes);
    }
  });
  return findById(id);
}

function updateStatus(id, status) {
  const result = db.prepare('UPDATE alerts SET status = ? WHERE id = ?').run(status, id);
  return result.changes ? findById(id) : null;
}

function addNote(id, note) {
  if (!findById(id)) {
    return null;
  }
  insertNotes(id, [note]);
  return findById(id);
}

function remove(id) {
  // ON DELETE CASCADE removes the alert's notes automatically.
  return db.prepare('DELETE FROM alerts WHERE id = ?').run(id).changes > 0;
}

module.exports = {
  findAll,
  findById,
  create,
  update,
  updateStatus,
  addNote,
  remove,
};
