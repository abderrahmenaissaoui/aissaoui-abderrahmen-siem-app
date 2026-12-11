const alertRepository = require('../repositories/alert.repository');

function computeStats(alerts) {
  const bySeverity = {
    low: 0,
    medium: 0,
    high: 0,
    critical: 0,
  };

  const byStatus = {
    open: 0,
    investigating: 0,
    resolved: 0,
  };

  const ipCounts = new Map();

  for (const alert of alerts) {
    if (Object.hasOwn(bySeverity, alert.severity)) {
      bySeverity[alert.severity]++;
    }
    if (Object.hasOwn(byStatus, alert.status)) {
      byStatus[alert.status]++;
    }
    ipCounts.set(alert.ip, (ipCounts.get(alert.ip) || 0) + 1);
  }

  const topIps = Array.from(ipCounts.entries())
    .map(([ip, count]) => ({ ip, count }))
    .sort((a, b) => b.count - a.count || a.ip.localeCompare(b.ip))
    .slice(0, 5);

  return {
    totalAlerts: alerts.length,
    openAlerts: byStatus.open,
    bySeverity,
    byStatus,
    topIps,
  };
}

function getStats() {
  return computeStats(alertRepository.findAll());
}

module.exports = {
  computeStats,
  getStats,
};
