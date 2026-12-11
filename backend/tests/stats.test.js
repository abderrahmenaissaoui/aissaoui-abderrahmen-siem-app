const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { computeStats } = require('../src/services/stats.service');

describe('Stats service', () => {
  it('computes severity counts, status counts, openAlerts, and top 5 IPs', () => {
    const sampleAlerts = [
      { ip: '1.1.1.1', severity: 'critical', status: 'open' },
      { ip: '1.1.1.1', severity: 'high', status: 'open' },
      { ip: '1.1.1.1', severity: 'low', status: 'resolved' },
      { ip: '2.2.2.2', severity: 'medium', status: 'investigating' },
      { ip: '2.2.2.2', severity: 'high', status: 'open' },
      { ip: '3.3.3.3', severity: 'low', status: 'resolved' },
      { ip: '4.4.4.4', severity: 'medium', status: 'open' },
      { ip: '5.5.5.5', severity: 'high', status: 'investigating' },
      { ip: '6.6.6.6', severity: 'critical', status: 'open' },
    ];

    const stats = computeStats(sampleAlerts);

    assert.equal(stats.totalAlerts, 9);
    assert.equal(stats.openAlerts, 5);
    assert.deepEqual(stats.bySeverity, { low: 2, medium: 2, high: 3, critical: 2 });
    assert.deepEqual(stats.byStatus, { open: 5, investigating: 2, resolved: 2 });
    assert.equal(stats.topIps.length, 5);
    assert.deepEqual(stats.topIps[0], { ip: '1.1.1.1', count: 3 });
    assert.deepEqual(stats.topIps[1], { ip: '2.2.2.2', count: 2 });
  });
});
