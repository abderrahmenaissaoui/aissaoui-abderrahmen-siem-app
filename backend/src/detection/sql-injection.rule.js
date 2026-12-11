const SQLI_PATTERNS = [
  { name: "' OR 1=1", regex: /'\s*OR\s+1\s*=\s*1/i },
  { name: 'UNION SELECT', regex: /UNION\s+SELECT/i },
  { name: '--', regex: /--/ },
  { name: '; DROP', regex: /;\s*DROP\b/i },
];

/**
 * Rule 2 - SQL injection:
 * A REQUEST URL containing patterns such as ' OR 1=1, UNION SELECT, -- or ; DROP -> severity 'high'.
 */
function detectSqlInjection(logs) {
  const findings = [];

  for (const log of logs) {
    if (log.action !== 'REQUEST' || typeof log.url !== 'string') {
      continue;
    }

    const matched = SQLI_PATTERNS.find((pattern) => pattern.regex.test(log.url));
    if (matched) {
      findings.push({
        attackType: 'SQL Injection',
        severity: 'high',
        ip: log.ip,
        timestamp: log.timestamp,
        description: `SQL injection pattern (${matched.name}) detected in URL: ${log.url}`,
        notes: ['Auto-detected by SQL Injection rule.'],
      });
    }
  }

  return findings;
}

module.exports = { detectSqlInjection };
