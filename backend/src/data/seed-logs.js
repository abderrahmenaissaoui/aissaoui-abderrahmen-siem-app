const seedLogs = [
  // Brute-force pattern (6 failed logins + 1 success from 45.12.8.9 within 5 minutes)
  { id: 1, timestamp: '2026-10-24T10:01:03Z', action: 'LOGIN_FAILED', ip: '45.12.8.9', username: 'admin' },
  { id: 2, timestamp: '2026-10-24T10:01:45Z', action: 'LOGIN_FAILED', ip: '45.12.8.9', username: 'admin' },
  { id: 3, timestamp: '2026-10-24T10:02:18Z', action: 'LOGIN_FAILED', ip: '45.12.8.9', username: 'root' },
  { id: 4, timestamp: '2026-10-24T10:03:02Z', action: 'LOGIN_FAILED', ip: '45.12.8.9', username: 'admin' },
  { id: 5, timestamp: '2026-10-24T10:03:49Z', action: 'LOGIN_FAILED', ip: '45.12.8.9', username: 'admin' },
  { id: 6, timestamp: '2026-10-24T10:04:20Z', action: 'LOGIN_FAILED', ip: '45.12.8.9', username: 'admin' },
  { id: 7, timestamp: '2026-10-24T10:05:10Z', action: 'LOGIN_SUCCESS', ip: '45.12.8.9', username: 'admin' },

  // SQL injection pattern
  { id: 8, timestamp: '2026-10-24T10:18:40Z', action: 'REQUEST', ip: '185.220.101.4', url: "/api/products?id=1' OR 1=1--" },
  { id: 9, timestamp: '2026-10-24T11:45:19Z', action: 'REQUEST', ip: '198.51.100.77', url: "/login?user=admin' UNION SELECT username,password FROM users--" },
  { id: 10, timestamp: '2026-10-24T12:04:11Z', action: 'REQUEST', ip: '203.0.113.42', url: '/api/orders?id=5; DROP TABLE users;--' },

  // Suspicious login outside 08:00 - 18:00
  { id: 11, timestamp: '2026-10-24T03:14:00Z', action: 'LOGIN_SUCCESS', ip: '91.132.147.22', username: 'j.doe' },
  { id: 12, timestamp: '2026-10-24T01:49:27Z', action: 'LOGIN_SUCCESS', ip: '172.16.88.201', username: 'ops.admin' },

  // Normal business-hours traffic
  { id: 13, timestamp: '2026-10-24T08:15:00Z', action: 'LOGIN_SUCCESS', ip: '192.168.1.10', username: 'alice' },
  { id: 14, timestamp: '2026-10-24T08:16:12Z', action: 'REQUEST', ip: '192.168.1.10', url: '/dashboard' },
  { id: 15, timestamp: '2026-10-24T08:20:45Z', action: 'REQUEST', ip: '192.168.1.10', url: '/api/alerts' },
  { id: 16, timestamp: '2026-10-24T09:02:11Z', action: 'LOGIN_SUCCESS', ip: '192.168.1.22', username: 'bob' },
  { id: 17, timestamp: '2026-10-24T09:05:33Z', action: 'REQUEST', ip: '192.168.1.22', url: '/api/logs' },
  { id: 18, timestamp: '2026-10-24T09:12:04Z', action: 'LOGIN_FAILED', ip: '192.168.1.35', username: 'charlie' },
  { id: 19, timestamp: '2026-10-24T09:12:29Z', action: 'LOGIN_SUCCESS', ip: '192.168.1.35', username: 'charlie' },
  { id: 20, timestamp: '2026-10-24T09:30:00Z', action: 'REQUEST', ip: '192.168.1.35', url: '/api/alerts/1' },
  { id: 21, timestamp: '2026-10-24T10:30:15Z', action: 'REQUEST', ip: '192.168.1.10', url: '/api/stats' },
  { id: 22, timestamp: '2026-10-24T11:00:00Z', action: 'LOGIN_SUCCESS', ip: '10.0.0.5', username: 'diana' },
  { id: 23, timestamp: '2026-10-24T11:05:18Z', action: 'REQUEST', ip: '10.0.0.5', url: '/api/alerts?status=open' },
  { id: 24, timestamp: '2026-10-24T12:15:40Z', action: 'REQUEST', ip: '192.168.1.22', url: '/api/logs?action=LOGIN_FAILED' },
  { id: 25, timestamp: '2026-10-24T13:10:05Z', action: 'LOGIN_SUCCESS', ip: '10.0.0.8', username: 'eve' },
  { id: 26, timestamp: '2026-10-24T13:11:22Z', action: 'REQUEST', ip: '10.0.0.8', url: '/analyzer' },
  { id: 27, timestamp: '2026-10-24T14:00:00Z', action: 'REQUEST', ip: '192.168.1.10', url: '/api/health' },
  { id: 28, timestamp: '2026-10-24T14:45:19Z', action: 'LOGIN_FAILED', ip: '10.0.0.14', username: 'frank' },
  { id: 29, timestamp: '2026-10-24T15:10:00Z', action: 'REQUEST', ip: '192.168.1.35', url: '/api/alerts/2' },
  { id: 30, timestamp: '2026-10-24T16:05:30Z', action: 'LOGIN_SUCCESS', ip: '10.0.0.21', username: 'grace' },
  { id: 31, timestamp: '2026-10-24T16:30:12Z', action: 'REQUEST', ip: '10.0.0.21', url: '/api/alerts?severity=high' },
  { id: 32, timestamp: '2026-10-24T17:20:00Z', action: 'REQUEST', ip: '192.168.1.10', url: '/api/logs' },
];

module.exports = seedLogs;
