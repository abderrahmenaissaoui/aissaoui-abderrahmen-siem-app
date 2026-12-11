const express = require('express');
const statsService = require('../services/stats.service');

const router = express.Router();

/**
 * @openapi
 * /api/stats:
 *   get:
 *     summary: Get alert statistics
 *     description: Returns alert counts by severity and by status, the top 5 attacking IP addresses, and the number of open alerts.
 *     responses:
 *       200:
 *         description: Summary statistics for the dashboard.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 totalAlerts:
 *                   type: integer
 *                   example: 12
 *                 openAlerts:
 *                   type: integer
 *                   example: 6
 *                 bySeverity:
 *                   type: object
 *                   properties:
 *                     low:
 *                       type: integer
 *                     medium:
 *                       type: integer
 *                     high:
 *                       type: integer
 *                     critical:
 *                       type: integer
 *                 byStatus:
 *                   type: object
 *                   properties:
 *                     open:
 *                       type: integer
 *                     investigating:
 *                       type: integer
 *                     resolved:
 *                       type: integer
 *                 topIps:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       ip:
 *                         type: string
 *                         example: 45.12.8.9
 *                       count:
 *                         type: integer
 *                         example: 3
 */
router.get('/', (req, res) => {
  return res.json(statsService.getStats());
});

module.exports = router;
