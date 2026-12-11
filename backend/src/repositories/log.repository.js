const seedLogs = require('../data/seed-logs');

let logs = seedLogs.map((entry) => ({ ...entry }));
let nextId = logs.reduce((max, entry) => Math.max(max, entry.id), 0) + 1;

function findAll({ action, ip } = {}) {
  return logs.filter((entry) => {
    if (action && entry.action !== action) {
      return false;
    }
    if (ip && entry.ip !== ip) {
      return false;
    }
    return true;
  });
}

function findById(id) {
  return logs.find((entry) => entry.id === id) || null;
}

function create(data) {
  const entry = {
    id: nextId++,
    timestamp: data.timestamp || new Date().toISOString(),
    action: data.action,
    ip: data.ip,
    ...(data.username ? { username: data.username } : {}),
    ...(data.url ? { url: data.url } : {}),
  };
  logs.push(entry);
  return entry;
}

function createMany(items) {
  return items.map((item) => create(item));
}

function update(id, data) {
  const index = logs.findIndex((entry) => entry.id === id);
  if (index === -1) {
    return null;
  }
  const updated = {
    id,
    timestamp: data.timestamp || logs[index].timestamp,
    action: data.action,
    ip: data.ip,
    ...(data.username ? { username: data.username } : {}),
    ...(data.url ? { url: data.url } : {}),
  };
  logs[index] = updated;
  return updated;
}

function remove(id) {
  const index = logs.findIndex((entry) => entry.id === id);
  if (index === -1) {
    return false;
  }
  logs.splice(index, 1);
  return true;
}

module.exports = {
  findAll,
  findById,
  create,
  createMany,
  update,
  remove,
};
