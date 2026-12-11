const express = require('express');
const { alerts, getNextId } = require('../data/alerts.data');

const router = express.Router();

/**
 * @swagger
 * /api/alerts:
 *   get:
 *     summary: List all security alerts
 *     tags: [Alerts]
 *     parameters:
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [open, investigating, resolved]
 *         description: Filter alerts by status
 *       - in: query
 *         name: severity
 *         schema:
 *           type: string
 *           enum: [low, medium, high, critical]
 *         description: Filter alerts by severity
 *     responses:
 *       200:
 *         description: Array of alerts
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Alert'
 */
router.get('/', (req, res) => {
  const { status, severity } = req.query;
  let result = alerts;

  if (status) {
    result = result.filter((a) => a.status === status);
  }
  if (severity) {
    result = result.filter((a) => a.severity === severity);
  }

  res.json(result);
});

/**
 * @swagger
 * /api/alerts/{id}:
 *   get:
 *     summary: Get a single alert by ID
 *     tags: [Alerts]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Numeric ID of the alert
 *     responses:
 *       200:
 *         description: Alert found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Alert'
 *       404:
 *         description: Alert not found
 */
router.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  const alert = alerts.find((a) => a.id === id);

  if (!alert) {
    return res.status(404).json({ error: 'Alert not found' });
  }

  return res.json(alert);
});

/**
 * @swagger
 * /api/alerts:
 *   post:
 *     summary: Create a new security alert
 *     tags: [Alerts]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AlertInput'
 *     responses:
 *       201:
 *         description: Alert created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Alert'
 *       400:
 *         description: Missing required fields
 */
router.post('/', (req, res) => {
  const { attackType, severity, status, ip, timestamp, description, notes } = req.body;

  if (!attackType || !severity || !ip || !description) {
    return res.status(400).json({
      error: 'attackType, severity, ip, and description are required',
    });
  }

  const newAlert = {
    id: getNextId(),
    attackType,
    severity,
    status: status || 'open',
    ip,
    timestamp: timestamp || new Date().toISOString(),
    description,
    notes: Array.isArray(notes) ? notes : [],
  };

  alerts.push(newAlert);
  return res.status(201).json(newAlert);
});

/**
 * @swagger
 * /api/alerts/{id}:
 *   put:
 *     summary: Update an existing alert
 *     tags: [Alerts]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Numeric ID of the alert
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AlertInput'
 *     responses:
 *       200:
 *         description: Alert updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Alert'
 *       404:
 *         description: Alert not found
 */
router.put('/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = alerts.findIndex((a) => a.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Alert not found' });
  }

  const existing = alerts[index];
  const { attackType, severity, status, ip, timestamp, description, notes } = req.body;

  const updated = {
    ...existing,
    ...(attackType !== undefined && { attackType }),
    ...(severity !== undefined && { severity }),
    ...(status !== undefined && { status }),
    ...(ip !== undefined && { ip }),
    ...(timestamp !== undefined && { timestamp }),
    ...(description !== undefined && { description }),
    ...(Array.isArray(notes) && { notes }),
  };

  alerts[index] = updated;
  return res.json(updated);
});

/**
 * @swagger
 * /api/alerts/{id}:
 *   delete:
 *     summary: Delete an alert
 *     tags: [Alerts]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Numeric ID of the alert
 *     responses:
 *       204:
 *         description: Alert deleted
 *       404:
 *         description: Alert not found
 */
router.delete('/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = alerts.findIndex((a) => a.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Alert not found' });
  }

  alerts.splice(index, 1);
  return res.status(204).send();
});

module.exports = router;
