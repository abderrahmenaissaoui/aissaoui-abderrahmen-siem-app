const express = require('express');
<<<<<<< HEAD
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
=======
const alertRepository = require('../repositories/alert.repository');
const {
  SEVERITIES,
  STATUSES,
  validateAlertPayload,
  validateStatusTransition,
  validateNotePayload,
} = require('../validators/alert.validator');

const router = express.Router();

function parseId(rawId) {
  const id = Number(rawId);
  return Number.isInteger(id) && id > 0 ? id : null;
}

/**
 * @openapi
 * components:
 *   schemas:
 *     Alert:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         attackType:
 *           type: string
 *           enum: [Brute Force, SQL Injection, Suspicious Login]
 *         severity:
 *           type: string
 *           enum: [low, medium, high, critical]
 *         status:
 *           type: string
 *           enum: [open, investigating, resolved]
 *         ip:
 *           type: string
 *           example: 45.12.8.9
 *         timestamp:
 *           type: string
 *           example: 2026-10-24T10:05:12Z
 *         description:
 *           type: string
 *           example: 12 failed SSH login attempts followed by a successful root login.
 *         notes:
 *           type: array
 *           items:
 *             type: string
 *     AlertInput:
 *       type: object
 *       required: [attackType, severity, ip, description]
 *       properties:
 *         attackType:
 *           type: string
 *           enum: [Brute Force, SQL Injection, Suspicious Login]
 *         severity:
 *           type: string
 *           enum: [low, medium, high, critical]
 *         status:
 *           type: string
 *           enum: [open, investigating, resolved]
 *         ip:
 *           type: string
 *           example: 192.168.1.50
 *         timestamp:
 *           type: string
 *         description:
 *           type: string
 *           example: Multiple failed login attempts detected.
 *         notes:
 *           type: array
 *           items:
 *             type: string
 *     ErrorResponse:
 *       type: object
 *       properties:
 *         error:
 *           type: string
 *         details:
 *           type: array
 *           items:
 *             type: string
 */

/**
 * @openapi
 * /api/alerts:
 *   get:
 *     summary: List alerts
 *     description: Returns all alerts, optionally filtered by severity, status, or text search q on ip and description.
 *     parameters:
>>>>>>> us6
 *       - in: query
 *         name: severity
 *         schema:
 *           type: string
 *           enum: [low, medium, high, critical]
<<<<<<< HEAD
 *         description: Filter alerts by severity
 *     responses:
 *       200:
 *         description: Array of alerts
=======
 *         description: Filter by severity level.
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [open, investigating, resolved]
 *         description: Filter by workflow status.
 *       - in: query
 *         name: q
 *         schema:
 *           type: string
 *         description: Case-insensitive search on IP address and description.
 *     responses:
 *       200:
 *         description: List of matching alerts.
>>>>>>> us6
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Alert'
<<<<<<< HEAD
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
=======
 *       400:
 *         description: Invalid filter parameter.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get('/', (req, res) => {
  const { severity, status, q } = req.query;

  if (severity && !SEVERITIES.includes(severity)) {
    return res.status(400).json({
      error: `Invalid severity filter. Allowed: ${SEVERITIES.join(', ')}.`,
    });
  }
  if (status && !STATUSES.includes(status)) {
    return res.status(400).json({
      error: `Invalid status filter. Allowed: ${STATUSES.join(', ')}.`,
    });
  }

  const alerts = alertRepository.findAll({ severity, status, q });
  return res.json(alerts);
});

/**
 * @openapi
 * /api/alerts/{id}:
 *   get:
 *     summary: Get alert by ID
 *     description: Returns a single alert by its numeric ID.
>>>>>>> us6
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
<<<<<<< HEAD
 *         description: Numeric ID of the alert
 *     responses:
 *       200:
 *         description: Alert found
=======
 *     responses:
 *       200:
 *         description: Alert found.
>>>>>>> us6
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Alert'
<<<<<<< HEAD
 *       404:
 *         description: Alert not found
 */
router.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  const alert = alerts.find((a) => a.id === id);

  if (!alert) {
    return res.status(404).json({ error: 'Alert not found' });
  }

=======
 *       400:
 *         description: Invalid alert ID.
 *       404:
 *         description: Alert not found.
 */
router.get('/:id', (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: 'Alert id must be a positive integer.' });
  }
  const alert = alertRepository.findById(id);
  if (!alert) {
    return res.status(404).json({ error: `Alert ${id} not found.` });
  }
>>>>>>> us6
  return res.json(alert);
});

/**
<<<<<<< HEAD
 * @swagger
 * /api/alerts:
 *   post:
 *     summary: Create a new security alert
 *     tags: [Alerts]
=======
 * @openapi
 * /api/alerts:
 *   post:
 *     summary: Create a new alert
 *     description: Validates and records a new security alert.
>>>>>>> us6
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AlertInput'
 *     responses:
 *       201:
<<<<<<< HEAD
 *         description: Alert created
=======
 *         description: Alert created.
>>>>>>> us6
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Alert'
 *       400:
<<<<<<< HEAD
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
=======
 *         description: Validation failed.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post('/', (req, res) => {
  const errors = validateAlertPayload(req.body);
  if (errors.length > 0) {
    return res.status(400).json({ error: 'Validation failed.', details: errors });
  }

  const created = alertRepository.create({
    ...req.body,
    ip: req.body.ip.trim(),
    description: req.body.description.trim(),
  });
  return res.status(201).json(created);
});

/**
 * @openapi
 * /api/alerts/{id}:
 *   put:
 *     summary: Replace an existing alert
 *     description: Updates all fields of an existing alert.
>>>>>>> us6
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
<<<<<<< HEAD
 *         description: Numeric ID of the alert
=======
>>>>>>> us6
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AlertInput'
 *     responses:
 *       200:
<<<<<<< HEAD
 *         description: Alert updated
=======
 *         description: Alert updated.
>>>>>>> us6
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Alert'
<<<<<<< HEAD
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
=======
 *       400:
 *         description: Validation failed or invalid ID.
 *       404:
 *         description: Alert not found.
 */
router.put('/:id', (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: 'Alert id must be a positive integer.' });
  }
  const existing = alertRepository.findById(id);
  if (!existing) {
    return res.status(404).json({ error: `Alert ${id} not found.` });
  }

  const errors = validateAlertPayload(req.body, { requireStatus: true });
  if (errors.length > 0) {
    return res.status(400).json({ error: 'Validation failed.', details: errors });
  }

  const updated = alertRepository.update(id, {
    ...req.body,
    ip: req.body.ip.trim(),
    description: req.body.description.trim(),
  });
>>>>>>> us6
  return res.json(updated);
});

/**
<<<<<<< HEAD
 * @swagger
 * /api/alerts/{id}:
 *   delete:
 *     summary: Delete an alert
 *     tags: [Alerts]
=======
 * @openapi
 * /api/alerts/{id}/status:
 *   patch:
 *     summary: Advance alert status
 *     description: Moves an alert forward along the workflow (open -> investigating -> resolved).
>>>>>>> us6
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
<<<<<<< HEAD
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
=======
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [status]
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [open, investigating, resolved]
 *     responses:
 *       200:
 *         description: Status updated.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Alert'
 *       400:
 *         description: Invalid status transition or ID.
 *       404:
 *         description: Alert not found.
 */
router.patch('/:id/status', (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: 'Alert id must be a positive integer.' });
  }
  const existing = alertRepository.findById(id);
  if (!existing) {
    return res.status(404).json({ error: `Alert ${id} not found.` });
  }

  const nextStatus = req.body && req.body.status;
  const transitionError = validateStatusTransition(existing.status, nextStatus);
  if (transitionError) {
    return res.status(400).json({ error: transitionError });
  }

  const updated = alertRepository.updateStatus(id, nextStatus);
  return res.json(updated);
});

/**
 * @openapi
 * /api/alerts/{id}/notes:
 *   post:
 *     summary: Add an investigation note to an alert
 *     description: Appends a note string to the alert's notes list.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [note]
 *             properties:
 *               note:
 *                 type: string
 *                 example: Verified source IP belongs to known scanner.
 *     responses:
 *       201:
 *         description: Note added.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Alert'
 *       400:
 *         description: Invalid note or ID.
 *       404:
 *         description: Alert not found.
 */
router.post('/:id/notes', (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: 'Alert id must be a positive integer.' });
  }
  const existing = alertRepository.findById(id);
  if (!existing) {
    return res.status(404).json({ error: `Alert ${id} not found.` });
  }

  const noteError = validateNotePayload(req.body);
  if (noteError) {
    return res.status(400).json({ error: noteError });
  }

  const updated = alertRepository.addNote(id, req.body.note.trim());
  return res.status(201).json(updated);
});

/**
 * @openapi
 * /api/alerts/{id}:
 *   delete:
 *     summary: Delete an alert
 *     description: Removes an alert by ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       204:
 *         description: Alert deleted.
 *       400:
 *         description: Invalid alert ID.
 *       404:
 *         description: Alert not found.
 */
router.delete('/:id', (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: 'Alert id must be a positive integer.' });
  }
  const deleted = alertRepository.remove(id);
  if (!deleted) {
    return res.status(404).json({ error: `Alert ${id} not found.` });
  }
>>>>>>> us6
  return res.status(204).send();
});

module.exports = router;
