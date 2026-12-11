const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { detectBruteForce } = require('../src/detection/brute-force.rule');
const { detectSqlInjection } = require('../src/detection/sql-injection.rule');
const { detectSuspiciousLogin } = require('../src/detection/suspicious-login.rule');

describe('Detection rules', () => {
  it('Rule 1: detects 5+ failed logins within 10 minutes as high, and critical if success follows', () => {
    const highLogs = [
      { action: 'LOGIN_FAILED', ip: '10.0.0.1', timestamp: '2026-10-24T10:00:00Z' },
      { action: 'LOGIN_FAILED', ip: '10.0.0.1', timestamp: '2026-10-24T10:01:00Z' },
      { action: 'LOGIN_FAILED', ip: '10.0.0.1', timestamp: '2026-10-24T10:02:00Z' },
      { action: 'LOGIN_FAILED', ip: '10.0.0.1', timestamp: '2026-10-24T10:03:00Z' },
      { action: 'LOGIN_FAILED', ip: '10.0.0.1', timestamp: '2026-10-24T10:04:00Z' },
    ];
    const highFindings = detectBruteForce(highLogs);
    assert.equal(highFindings.length, 1);
    assert.equal(highFindings[0].attackType, 'Brute Force');
    assert.equal(highFindings[0].severity, 'high');

    const criticalLogs = [
      ...highLogs,
      { action: 'LOGIN_SUCCESS', ip: '10.0.0.1', timestamp: '2026-10-24T10:05:00Z' },
    ];
    const criticalFindings = detectBruteForce(criticalLogs);
    assert.equal(criticalFindings.length, 1);
    assert.equal(criticalFindings[0].severity, 'critical');
  });

  it('Rule 2: detects SQL injection patterns in REQUEST URLs', () => {
    const logs = [
      { action: 'REQUEST', ip: '10.0.0.2', timestamp: '2026-10-24T12:00:00Z', url: "/users?id=1' OR 1=1--" },
      { action: 'REQUEST', ip: '10.0.0.3', timestamp: '2026-10-24T12:01:00Z', url: '/search?q=UNION SELECT * FROM users' },
      { action: 'REQUEST', ip: '10.0.0.4', timestamp: '2026-10-24T12:02:00Z', url: '/items?id=1; DROP TABLE users' },
      { action: 'REQUEST', ip: '10.0.0.5', timestamp: '2026-10-24T12:03:00Z', url: '/dashboard' },
    ];
    const findings = detectSqlInjection(logs);
    assert.equal(findings.length, 3);
    assert.ok(findings.every((f) => f.attackType === 'SQL Injection' && f.severity === 'high'));
  });

  it('Rule 3: detects LOGIN_SUCCESS outside 08:00-18:00 UTC as medium', () => {
    const logs = [
      { action: 'LOGIN_SUCCESS', ip: '10.0.0.6', timestamp: '2026-10-24T03:30:00Z', username: 'alice' },
      { action: 'LOGIN_SUCCESS', ip: '10.0.0.7', timestamp: '2026-10-24T18:05:00Z', username: 'bob' },
      { action: 'LOGIN_SUCCESS', ip: '10.0.0.8', timestamp: '2026-10-24T10:00:00Z', username: 'charlie' },
    ];
    const findings = detectSuspiciousLogin(logs);
    assert.equal(findings.length, 2);
    assert.ok(findings.every((f) => f.attackType === 'Suspicious Login' && f.severity === 'medium'));
  });
});
