const BUSINESS_START_HOUR = 8;
const BUSINESS_END_HOUR = 18;

/**
 * Rule 3 - Suspicious login:
 * A LOGIN_SUCCESS outside 08:00 to 18:00 UTC -> severity 'medium'.
 */
function detectSuspiciousLogin(logs) {
  const findings = [];

  for (const log of logs) {
    if (log.action !== 'LOGIN_SUCCESS') {
      continue;
    }
    const date = new Date(log.timestamp);
    if (Number.isNaN(date.getTime())) {
      continue;
    }

    const hour = date.getUTCHours();
    if (hour < BUSINESS_START_HOUR || hour >= BUSINESS_END_HOUR) {
      const userLabel = log.username ? ` for user ${log.username}` : '';
      findings.push({
        attackType: 'Suspicious Login',
        severity: 'medium',
        ip: log.ip,
        timestamp: log.timestamp,
        description: `Successful login${userLabel} outside business hours (${String(hour).padStart(2, '0')}:00 UTC).`,
        notes: ['Auto-detected by Suspicious Login rule.'],
      });
    }
  }

  return findings;
}

module.exports = { detectSuspiciousLogin };
