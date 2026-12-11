const alerts = [
  {
    id: 1,
    attackType: 'Brute Force',
    severity: 'high',
    status: 'open',
    ip: '45.12.8.9',
    timestamp: '2026-10-24T10:01:05Z',
    description: 'Multiple failed login attempts on admin account',
    notes: ['Blocked temporarily on gateway'],
  },
  {
    id: 2,
    attackType: 'SQL Injection',
    severity: 'critical',
    status: 'investigating',
    ip: '185.220.101.4',
    timestamp: '2026-10-24T10:15:22Z',
    description: 'UNION SELECT payload detected in /api/login',
    notes: ['Assigned to tier-2 analyst'],
  },
  {
    id: 3,
    attackType: 'Suspicious Login',
    severity: 'medium',
    status: 'resolved',
    ip: '91.108.4.12',
    timestamp: '2026-10-24T09:40:00Z',
    description: 'Login from unusual geolocation outside business hours',
    notes: ['Confirmed legitimate VPN travel'],
  },
];

let nextId = 4;

function getNextId() {
  return nextId++;
}

module.exports = { alerts, getNextId };
