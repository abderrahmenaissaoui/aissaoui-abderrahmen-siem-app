const TEN_MINUTES_MS = 10 * 60 * 1000;
const FAILED_THRESHOLD = 5;

/**
 * Rule 1 - Brute force:
 * 5 or more LOGIN_FAILED from the same IP within 10 minutes -> severity 'high'.
 * If a LOGIN_SUCCESS from that IP follows, severity is upgraded to 'critical'.
 */
function detectBruteForce(logs) {
  const byIp = new Map();

  for (const log of logs) {
    if (log.action !== 'LOGIN_FAILED' && log.action !== 'LOGIN_SUCCESS') {
      continue;
    }
    const timeMs = Date.parse(log.timestamp);
    if (Number.isNaN(timeMs)) {
      continue;
    }
    if (!byIp.has(log.ip)) {
      byIp.set(log.ip, []);
    }
    byIp.get(log.ip).push({ ...log, timeMs });
  }

  const findings = [];

  for (const [ip, events] of byIp.entries()) {
    events.sort((a, b) => a.timeMs - b.timeMs);
    const failedEvents = events.filter((e) => e.action === 'LOGIN_FAILED');
    const successEvents = events.filter((e) => e.action === 'LOGIN_SUCCESS');

    let i = 0;
    while (i < failedEvents.length) {
      const windowStart = failedEvents[i].timeMs;
      let j = i;
      while (
        j < failedEvents.length &&
        failedEvents[j].timeMs - windowStart <= TEN_MINUTES_MS
      ) {
        j++;
      }

      const countInWindow = j - i;
      if (countInWindow >= FAILED_THRESHOLD) {
        const lastFail = failedEvents[j - 1];
        const followedBySuccess = successEvents.some(
          (s) => s.timeMs >= windowStart && s.timeMs <= lastFail.timeMs + TEN_MINUTES_MS
        );

        findings.push({
          attackType: 'Brute Force',
          severity: followedBySuccess ? 'critical' : 'high',
          ip,
          timestamp: lastFail.timestamp,
          description: followedBySuccess
            ? `${countInWindow} failed login attempts from ${ip} within 10 minutes followed by a successful login.`
            : `${countInWindow} failed login attempts from ${ip} within 10 minutes.`,
          notes: ['Auto-detected by Brute Force rule.'],
        });

        // Skip past this burst so the same window is not reported twice
        i = j;
      } else {
        i++;
      }
    }
  }

  return findings;
}

module.exports = { detectBruteForce };
