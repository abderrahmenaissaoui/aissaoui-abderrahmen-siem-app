const express = require('express');
const analyzerService = require('../detection/analyzer.service');

const router = express.Router();

/**
 * @openapi
 * /api/analysis/run:
 *   post:
 *     summary: Run log detection analysis
 *     description: |
 *       Analyzes all stored log entries against three detection rules and creates alerts without duplicates for the same IP, attack type, and 10-minute time window:
 *       1. **Brute Force**: 5 or more LOGIN_FAILED from the same IP within 10 minutes (`high`), or `critical` if a LOGIN_SUCCESS from that IP follows.
 *       2. **SQL Injection**: REQUEST URL matching `' OR 1=1`, `UNION SELECT`, `--`, or `; DROP` (`high`).
 *       3. **Suspicious Login**: LOGIN_SUCCESS outside 08:00-18:00 UTC (`medium`).
 *     responses:
 *       200:
 *         description: Analysis completed with a summary of alerts created per rule.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 totalCreated:
 *                   type: integer
 *                   example: 1
 *                 byRule:
 *                   type: object
 *                   properties:
 *                     bruteForce:
 *                       type: integer
 *                     sqlInjection:
 *                       type: integer
 *                     suspiciousLogin:
 *                       type: integer
 *                 createdAlerts:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Alert'
 */
router.post('/run', (req, res) => {
  const result = analyzerService.runAnalysis();
  return res.json(result);
});

module.exports = router;
