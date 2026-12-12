const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const alertRepository = require('../src/repositories/alert.repository');
const logRepository = require('../src/repositories/log.repository');
const userRepository = require('../src/repositories/user.repository');
const { runAnalysis } = require('../src/detection/analyzer.service');

describe('Alert repository (SQLite)', () => {
  it('is seeded with at least 12 alerts, notes as an array', () => {
    const alerts = alertRepository.findAll();
    assert.ok(alerts.length >= 12);
    assert.ok(Array.isArray(alerts[0].notes));
  });

  it('filters by severity, status and text', () => {
    assert.ok(alertRepository.findAll({ severity: 'critical' }).every((a) => a.severity === 'critical'));
    assert.ok(alertRepository.findAll({ status: 'open' }).every((a) => a.status === 'open'));
    assert.ok(alertRepository.findAll({ q: '45.12.8.9' }).length >= 1);
    assert.equal(alertRepository.findAll({ q: "'; DROP TABLE alerts;--" }).length, 0);
    assert.ok(alertRepository.findAll().length >= 12, 'table still exists after a hostile search');
  });

  it('creates, updates, changes status, adds a note and deletes', () => {
    const created = alertRepository.create({
      attackType: 'Brute Force', severity: 'low', ip: '9.9.9.9', description: 'test', notes: ['first'],
    });
    assert.equal(created.status, 'open');
    assert.deepEqual(created.notes, ['first']);

    const updated = alertRepository.update(created.id, {
      attackType: 'SQL Injection', severity: 'high', status: 'open', ip: '9.9.9.8', description: 'changed',
    });
    assert.equal(updated.attackType, 'SQL Injection');
    assert.deepEqual(updated.notes, ['first'], 'notes are kept when the body has none');

    assert.equal(alertRepository.updateStatus(created.id, 'investigating').status, 'investigating');
    assert.deepEqual(alertRepository.addNote(created.id, 'second').notes, ['first', 'second']);

    assert.equal(alertRepository.remove(created.id), true);
    assert.equal(alertRepository.findById(created.id), null);
    assert.equal(alertRepository.remove(created.id), false);
    assert.equal(alertRepository.update(created.id, {}), null);
  });

  it('never reuses the id of a deleted alert', () => {
    const a = alertRepository.create({ attackType: 'Brute Force', severity: 'low', ip: '1.1.1.1', description: 'a' });
    alertRepository.remove(a.id);
    const b = alertRepository.create({ attackType: 'Brute Force', severity: 'low', ip: '1.1.1.1', description: 'b' });
    assert.ok(b.id > a.id);
  });
});

describe('Log repository (SQLite)', () => {
  it('creates, updates, filters and deletes, omitting empty optional fields', () => {
    const created = logRepository.create({ action: 'REQUEST', ip: '8.8.8.8', url: '/x' });
    assert.equal(created.username, undefined);
    assert.equal(logRepository.findAll({ ip: '8.8.8.8' }).length, 1);
    const updated = logRepository.update(created.id, { action: 'LOGIN_FAILED', ip: '8.8.8.8', username: 'bob' });
    assert.equal(updated.username, 'bob');
    assert.equal(updated.url, undefined);
    assert.equal(logRepository.remove(created.id), true);
    assert.equal(logRepository.findById(created.id), null);
  });

  it('createMany is all-or-nothing', () => {
    const before = logRepository.findAll().length;
    assert.throws(() =>
      logRepository.createMany([
        { action: 'REQUEST', ip: '7.7.7.7', url: '/ok' },
        { action: 'NOT_AN_ACTION', ip: '7.7.7.7' },
      ])
    );
    assert.equal(logRepository.findAll().length, before);
  });
});

describe('User repository and analyzer on SQLite', () => {
  it('finds seeded users and never exposes the hash publicly', () => {
    const admin = userRepository.findByUsername('admin');
    assert.equal(admin.role, 'admin');
    assert.equal(userRepository.toPublicUser(admin).passwordHash, undefined);
    assert.equal(userRepository.findByUsername('nobody'), null);
  });

  it('analysis creates alerts once, then nothing on a second run', () => {
    runAnalysis();
    assert.equal(runAnalysis().totalCreated, 0);
  });
});
