const express = require('express');
const { seedUsers, toPublicUser } = require('../data/seed-users');
const { requireAuth, requireRole } = require('../middleware/auth.middleware');

const router = express.Router();

/**
 * @openapi
 * /api/users:
 *   get:
 *     summary: List users (admin only)
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of users without passwords.
 *       401:
 *         description: Missing or invalid token.
 *       403:
 *         description: Admin role required.
 */
router.get('/', requireAuth, requireRole('admin'), (req, res) => {
  return res.json(seedUsers.map(toPublicUser));
});

module.exports = router;
