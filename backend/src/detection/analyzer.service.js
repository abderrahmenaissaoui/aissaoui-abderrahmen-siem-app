const logRepository = require('../repositories/log.repository');
const alertRepository = require('../repositories/alert.repository');
const { detectBruteForce } = require('./brute-force.rule');
const { detectSqlInjection } = require('./sql-injection.rule');
const { detectSuspiciousLogin } = require('./suspicious-login.rule');

const WINDOW_MS = 10 * 60 * 1000;

function getTimeWindowKey(timestamp) {
  const ms = Date.parse(timestamp);
  if (Number.isNaN(ms)) {
    return String(timestamp);
  }
  return String(Math.floor(ms / WINDOW_MS));
}

function makeDedupeKey(ip, attackType, timestamp) {
  return `${ip}|${attackType}|${getTimeWindowKey(timestamp)}`;
}

function runAnalysis() {
  const logs = logRepository.findAll();
  const existingAlerts = alertRepository.findAll();

  const seenKeys = new Set(
    existingAlerts.map((alert) => makeDedupeKey(alert.ip, alert.attackType, alert.timestamp))
  );

  const ruleRuns = [
    { key: 'bruteForce', findings: detectBruteForce(logs) },
    { key: 'sqlInjection', findings: detectSqlInjection(logs) },
    { key: 'suspiciousLogin', findings: detectSuspiciousLogin(logs) },
  ];

  const byRule = {
    bruteForce: 0,
    sqlInjection: 0,
    suspiciousLogin: 0,
  };
  const createdAlerts = [];

  for (const { key, findings } of ruleRuns) {
    for (const finding of findings) {
      const dedupeKey = makeDedupeKey(finding.ip, finding.attackType, finding.timestamp);
      if (seenKeys.has(dedupeKey)) {
        continue;
      }
      seenKeys.add(dedupeKey);
      const created = alertRepository.create(finding);
      createdAlerts.push(created);
      byRule[key]++;
    }
  }

  return {
    totalCreated: createdAlerts.length,
    byRule,
    createdAlerts,
  };
}

module.exports = {
  runAnalysis,
  getTimeWindowKey,
};
