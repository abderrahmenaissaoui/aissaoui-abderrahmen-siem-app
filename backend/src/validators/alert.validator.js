const ATTACK_TYPES = ['Brute Force', 'SQL Injection', 'Suspicious Login'];
const SEVERITIES = ['low', 'medium', 'high', 'critical'];
const STATUSES = ['open', 'investigating', 'resolved'];

const ALLOWED_TRANSITIONS = {
  open: 'investigating',
  investigating: 'resolved',
};

const IPV4_REGEX =
  /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/;

function isValidIpv4(ip) {
  return typeof ip === 'string' && IPV4_REGEX.test(ip.trim());
}

function validateAlertPayload(body, { requireStatus = false } = {}) {
  const errors = [];

  if (!body || typeof body !== 'object') {
    return ['Request body must be a JSON object.'];
  }

  if (!ATTACK_TYPES.includes(body.attackType)) {
    errors.push(`attackType must be one of: ${ATTACK_TYPES.join(', ')}.`);
  }

  if (!SEVERITIES.includes(body.severity)) {
    errors.push(`severity must be one of: ${SEVERITIES.join(', ')}.`);
  }

  if (requireStatus || body.status !== undefined) {
    if (!STATUSES.includes(body.status)) {
      errors.push(`status must be one of: ${STATUSES.join(', ')}.`);
    }
  }

  if (!isValidIpv4(body.ip)) {
    errors.push('ip must be a valid IPv4 address (e.g. 192.168.1.10).');
  }

  if (typeof body.description !== 'string' || body.description.trim().length === 0) {
    errors.push('description is required and must be a non-empty string.');
  }

  if (body.notes !== undefined) {
    if (!Array.isArray(body.notes) || !body.notes.every((n) => typeof n === 'string')) {
      errors.push('notes must be an array of strings.');
    }
  }

  return errors;
}

function validateStatusTransition(currentStatus, nextStatus) {
  if (!STATUSES.includes(nextStatus)) {
    return `status must be one of: ${STATUSES.join(', ')}.`;
  }
  if (ALLOWED_TRANSITIONS[currentStatus] !== nextStatus) {
    return `Invalid status transition from '${currentStatus}' to '${nextStatus}'. Allowed: open -> investigating -> resolved.`;
  }
  return null;
}

function validateNotePayload(body) {
  if (!body || typeof body.note !== 'string' || body.note.trim().length === 0) {
    return 'note is required and must be a non-empty string.';
  }
  return null;
}

module.exports = {
  ATTACK_TYPES,
  SEVERITIES,
  STATUSES,
  validateAlertPayload,
  validateStatusTransition,
  validateNotePayload,
};
