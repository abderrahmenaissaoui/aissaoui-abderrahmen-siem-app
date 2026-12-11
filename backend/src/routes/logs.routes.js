const express = require('express');
const logRepository = require('../repositories/log.repository');
const { requireAuth, requireRole } = require('../middleware/auth.middleware');
const { isValidIpv4, parsePositiveId } = require('../validators/common.validator');
const { LOG_ACTIONS, validateLogPayload, parseLogLine } = require('../validators/log.validator');

const router = express.Router();

/**
 * @openapi
 * components:
 *   schemas:
 *     LogEntry:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         timestamp:
 *           type: string
 *           example: 2026-10-24T10:01:03Z
 *         action:
 *           type: string
 *           enum: [LOGIN_SUCCESS, LOGIN_FAILED, REQUEST]
 *         ip:
 *           type: string
 *           example: 45.12.8.9
 *         username:
 *           type: string
 *           example: admin
 *         url:
 *           type: string
 *           example: /api/alerts
 *     LogEntryInput:
 *       type: object
 *       required: [action, ip]
 *       properties:
 *         timestamp:
 *           type: string
 *           example: 2026-10-24T10:01:03Z
 *         action:
 *           type: string
 *           enum: [LOGIN_SUCCESS, LOGIN_FAILED, REQUEST]
 *         ip:
 *           type: string
 *           example: 45.12.8.9
 *         username:
 *           type: string
 *           example: admin
 *         url:
 *           type: string
 *           example: /api/products?id=1
 */

/**
 * @openapi
 * /api/logs:
 *   get:
 *     summary: List log entries
 *     description: Returns all log entries, optionally filtered by action and/or ip.
 *     parameters:
 *       - in: query
 *         name: action
 *         schema:
 *           type: string
 *           enum: [LOGIN_SUCCESS, LOGIN_FAILED, REQUEST]
 *         description: Filter by log action.
 *       - in: query
 *         name: ip
 *         schema:
 *           type: string
 *         description: Filter by exact IPv4 address.
 *     responses:
 *       200:
 *         description: List of matching log entries.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/LogEntry'
 *       400:
 *         description: Invalid filter parameter.
 */
router.get('/', (req, res) => {
  const { action, ip } = req.query;

  if (action && !LOG_ACTIONS.includes(action)) {
    return res.status(400).json({
      error: `Invalid action filter. Allowed: ${LOG_ACTIONS.join(', ')}.`,
    });
  }
  if (ip && !isValidIpv4(ip)) {
    return res.status(400).json({ error: 'Invalid ip filter. Must be a valid IPv4 address.' });
  }

  const entries = logRepository.findAll({ action, ip: ip ? ip.trim() : undefined });
  return res.json(entries);
});

/**
 * @openapi
 * /api/logs/import:
 *   post:
 *     summary: Import raw log lines
 *     description: Parses text log lines such as "2026-10-24 10:01:03 LOGIN_FAILED user=admin ip=45.12.8.9" and returns imported entries and rejected lines with reasons.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [lines]
 *             properties:
 *               lines:
 *                 type: string
 *                 example: "2026-10-24 10:01:03 LOGIN_FAILED user=admin ip=45.12.8.9\n2026-10-24 10:02:00 REQUEST url=/dashboard ip=192.168.1.10"
 *     responses:
 *       200:
 *         description: Import summary with imported entries and rejected lines.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 imported:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/LogEntry'
 *                 rejected:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       line:
 *                         type: string
 *                       reason:
 *                         type: string
 *       400:
 *         description: Missing or invalid lines payload.
 */
router.post('/import', (req, res) => {
  const raw = req.body && (req.body.lines !== undefined ? req.body.lines : req.body.text);
  let rawLines;

  if (typeof raw === 'string') {
    rawLines = raw.split(/\r?\n/).filter((line) => line.trim().length > 0);
  } else if (Array.isArray(raw) && raw.every((item) => typeof item === 'string')) {
    rawLines = raw.filter((line) => line.trim().length > 0);
  } else {
    return res.status(400).json({
      error: 'Request body must include "lines" as a text block or array of strings.',
    });
  }

  if (rawLines.length === 0) {
    return res.status(400).json({ error: 'At least one non-empty log line is required.' });
  }

  const validEntries = [];
  const rejected = [];

  for (const line of rawLines) {
    const result = parseLogLine(line);
    if (result.error) {
      rejected.push({ line, reason: result.error });
    } else {
      validEntries.push(result.entry);
    }
  }

  const imported = logRepository.createMany(validEntries);
  return res.json({ imported, rejected });
});

/**
 * @openapi
 * /api/logs/{id}:
 *   get:
 *     summary: Get log entry by ID
 *     description: Returns a single log entry by its numeric ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Log entry found.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/LogEntry'
 *       400:
 *         description: Invalid log entry ID.
 *       404:
 *         description: Log entry not found.
 */
router.get('/:id', (req, res) => {
  const id = parsePositiveId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: 'Log entry id must be a positive integer.' });
  }
  const entry = logRepository.findById(id);
  if (!entry) {
    return res.status(404).json({ error: `Log entry ${id} not found.` });
  }
  return res.json(entry);
});

/**
 * @openapi
 * /api/logs:
 *   post:
 *     summary: Create a log entry
 *     description: Validates and records a new log entry. LOGIN_SUCCESS and LOGIN_FAILED require username; REQUEST requires url.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LogEntryInput'
 *     responses:
 *       201:
 *         description: Log entry created.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/LogEntry'
 *       400:
 *         description: Validation failed.
 */
router.post('/', (req, res) => {
  const errors = validateLogPayload(req.body);
  if (errors.length > 0) {
    return res.status(400).json({ error: 'Validation failed.', details: errors });
  }

  const created = logRepository.create({
    timestamp: req.body.timestamp ? req.body.timestamp.trim() : undefined,
    action: req.body.action,
    ip: req.body.ip.trim(),
    username: req.body.username ? req.body.username.trim() : undefined,
    url: req.body.url ? req.body.url.trim() : undefined,
  });
  return res.status(201).json(created);
});

/**
 * @openapi
 * /api/logs/{id}:
 *   put:
 *     summary: Update a log entry
 *     description: Replaces all fields of an existing log entry.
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
 *             $ref: '#/components/schemas/LogEntryInput'
 *     responses:
 *       200:
 *         description: Log entry updated.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/LogEntry'
 *       400:
 *         description: Validation failed or invalid ID.
 *       404:
 *         description: Log entry not found.
 */
router.put('/:id', (req, res) => {
  const id = parsePositiveId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: 'Log entry id must be a positive integer.' });
  }
  const existing = logRepository.findById(id);
  if (!existing) {
    return res.status(404).json({ error: `Log entry ${id} not found.` });
  }

  const errors = validateLogPayload(req.body);
  if (errors.length > 0) {
    return res.status(400).json({ error: 'Validation failed.', details: errors });
  }

  const updated = logRepository.update(id, {
    timestamp: req.body.timestamp ? req.body.timestamp.trim() : undefined,
    action: req.body.action,
    ip: req.body.ip.trim(),
    username: req.body.username ? req.body.username.trim() : undefined,
    url: req.body.url ? req.body.url.trim() : undefined,
  });
  return res.json(updated);
});

/**
 * @openapi
 * /api/logs/{id}:
 *   delete:
 *     summary: Delete a log entry
 *     description: Removes a log entry by ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       204:
 *         description: Log entry deleted.
 *       400:
 *         description: Invalid log entry ID.
 *       404:
 *         description: Log entry not found.
 */
router.delete('/:id', requireAuth, requireRole('admin'), (req, res) => {
  const id = parsePositiveId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: 'Log entry id must be a positive integer.' });
  }
  const deleted = logRepository.remove(id);
  if (!deleted) {
    return res.status(404).json({ error: `Log entry ${id} not found.` });
  }
  return res.status(204).send();
});

module.exports = router;
