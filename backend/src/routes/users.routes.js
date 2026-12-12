const express = require('express');
const userRepository = require('../repositories/user.repository');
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
  return res.json(userRepository.findAll().map(userRepository.toPublicUser));
});

module.exports = router;
