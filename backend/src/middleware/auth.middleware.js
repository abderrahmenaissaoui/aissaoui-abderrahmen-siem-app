const { verifyJwt } = require('../utils/auth.crypto');

function getJwtSecret() {
  return process.env.JWT_SECRET || 'dev-siem-secret-change-me';
}

function isAuthRequired() {
  return process.env.AUTH_REQUIRED !== 'false';
}

function extractToken(req) {
  const header = req.headers.authorization || '';
  if (header.startsWith('Bearer ')) {
    return header.slice(7).trim();
  }
  return null;
}

function requireAuth(req, res, next) {
  const token = extractToken(req);
  if (token) {
    const payload = verifyJwt(token, getJwtSecret());
    if (!payload) {
      return res.status(401).json({ error: 'Invalid or expired token.' });
    }
    req.user = { id: payload.id, username: payload.username, role: payload.role };
    return next();
  }

  if (!isAuthRequired()) {
    req.user = { id: 2, username: 'admin', role: 'admin' };
    return next();
  }

  return res.status(401).json({ error: 'Authentication required.' });
}

function requireRole(role) {
  return (req, res, next) => {
    if (!isAuthRequired()) {
      return next();
    }
    if (!req.user || req.user.role !== role) {
      return res.status(403).json({ error: `Forbidden: ${role} role required.` });
    }
    return next();
  };
}

module.exports = {
  getJwtSecret,
  isAuthRequired,
  requireAuth,
  requireRole,
};
