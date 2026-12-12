const express = require('express');
const userRepository = require('../repositories/user.repository');
const { getJwtSecret, requireAuth } = require('../middleware/auth.middleware');
const { signJwt, verifyPassword } = require('../utils/auth.crypto');

const router = express.Router();

/**
 * @openapi
 * /api/auth/login:
 *   post:
 *     summary: Authenticate user and return JWT
 *     description: Validates username and password and returns a Bearer JWT plus user info.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [username, password]
 *             properties:
 *               username:
 *                 type: string
 *                 example: admin
 *               password:
 *                 type: string
 *                 example: admin123
 *     responses:
 *       200:
 *         description: Login successful.
 *       400:
 *         description: Missing username or password.
 *       401:
 *         description: Invalid credentials.
 */
router.post('/login', (req, res) => {
  const { username, password } = req.body || {};
  if (typeof username !== 'string' || typeof password !== 'string' || !username.trim() || !password) {
    return res.status(400).json({ error: 'username and password are required.' });
  }

  const user = userRepository.findByUsername(username.trim());
  if (!user || !verifyPassword(password, user.passwordHash)) {
    return res.status(401).json({ error: 'Invalid username or password.' });
  }

  const publicUser = userRepository.toPublicUser(user);
  const token = signJwt(publicUser, getJwtSecret());
  return res.json({ token, user: publicUser });
});

/**
 * @openapi
 * /api/auth/me:
 *   get:
 *     summary: Get current authenticated user
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Current user info.
 *       401:
 *         description: Missing or invalid token.
 */
router.get('/me', requireAuth, (req, res) => {
  return res.json(req.user);
});

module.exports = router;
