const seedAlerts = require('../data/seed-alerts');

let alerts = seedAlerts.map((alert) => ({
  ...alert,
  notes: [...alert.notes],
}));

let nextId = alerts.reduce((max, alert) => Math.max(max, alert.id), 0) + 1;

function findAll({ severity, status, q } = {}) {
  return alerts.filter((alert) => {
    if (severity && alert.severity !== severity) {
      return false;
    }
    if (status && alert.status !== status) {
      return false;
    }
    if (q) {
      const term = q.toLowerCase();
      const matchesIp = alert.ip.toLowerCase().includes(term);
      const matchesDesc = alert.description.toLowerCase().includes(term);
      if (!matchesIp && !matchesDesc) {
        return false;
      }
    }
    return true;
  });
}

function findById(id) {
  return alerts.find((alert) => alert.id === id) || null;
}

function create(data) {
  const newAlert = {
    id: nextId++,
    attackType: data.attackType,
    severity: data.severity,
    status: data.status || 'open',
    ip: data.ip,
    timestamp: data.timestamp || new Date().toISOString(),
    description: data.description,
    notes: Array.isArray(data.notes) ? [...data.notes] : [],
  };
  alerts.push(newAlert);
  return newAlert;
}

function update(id, data) {
  const index = alerts.findIndex((alert) => alert.id === id);
  if (index === -1) {
    return null;
  }
  const updated = {
    id,
    attackType: data.attackType,
    severity: data.severity,
    status: data.status,
    ip: data.ip,
    timestamp: data.timestamp || alerts[index].timestamp,
    description: data.description,
    notes: Array.isArray(data.notes) ? [...data.notes] : alerts[index].notes,
  };
  alerts[index] = updated;
  return updated;
}

function updateStatus(id, status) {
  const alert = findById(id);
  if (!alert) {
    return null;
  }
  alert.status = status;
  return alert;
}

function addNote(id, note) {
  const alert = findById(id);
  if (!alert) {
    return null;
  }
  alert.notes.push(note);
  return alert;
}

function remove(id) {
  const index = alerts.findIndex((alert) => alert.id === id);
  if (index === -1) {
    return false;
  }
  alerts.splice(index, 1);
  return true;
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
