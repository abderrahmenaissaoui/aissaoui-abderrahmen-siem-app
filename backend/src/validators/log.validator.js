const { isValidIpv4 } = require('./common.validator');

const LOG_ACTIONS = ['LOGIN_SUCCESS', 'LOGIN_FAILED', 'REQUEST'];

function validateLogPayload(body) {
  const errors = [];

  if (!body || typeof body !== 'object') {
    return ['Request body must be a JSON object.'];
  }

  if (!LOG_ACTIONS.includes(body.action)) {
    errors.push(`action must be one of: ${LOG_ACTIONS.join(', ')}.`);
  }

  if (!isValidIpv4(body.ip)) {
    errors.push('ip must be a valid IPv4 address (e.g. 45.12.8.9).');
  }

  if (body.timestamp !== undefined && (typeof body.timestamp !== 'string' || !body.timestamp.trim())) {
    errors.push('timestamp must be a non-empty string.');
  }

  if (body.action === 'LOGIN_SUCCESS' || body.action === 'LOGIN_FAILED') {
    if (typeof body.username !== 'string' || body.username.trim().length === 0) {
      errors.push(`username is required for ${body.action}.`);
    }
  }

  if (body.action === 'REQUEST') {
    if (typeof body.url !== 'string' || body.url.trim().length === 0) {
      errors.push('url is required for REQUEST.');
    }
  }

  return errors;
}

function parseLogLine(rawLine) {
  const line = typeof rawLine === 'string' ? rawLine.trim() : '';
  if (!line) {
    return { error: 'Empty log line.' };
  }

  const headerMatch = line.match(
    /^(\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}:\d{2}(?:\.\d+)?Z?)\s+(LOGIN_SUCCESS|LOGIN_FAILED|REQUEST)\s+(.+)$/
  );
  if (!headerMatch) {
    return {
      error: 'Expected format: "<YYYY-MM-DD HH:MM:SS> <ACTION> <key=value fields>".',
    };
  }

  const [, rawTimestamp, action, rest] = headerMatch;
  const timestamp = rawTimestamp.includes('T')
    ? rawTimestamp
    : rawTimestamp.replace(' ', 'T') + 'Z';

  const ipMatch = rest.match(/(?:^|\s)ip=(\S+)/);
  const userMatch = rest.match(/(?:^|\s)(?:user|username)=(\S+)/);
  const urlMatch = rest.match(/(?:^|\s)url=(.+?)(?=\s+(?:ip|user|username)=|$)/);

  const entry = {
    timestamp,
    action,
    ip: ipMatch ? ipMatch[1] : '',
    ...(userMatch ? { username: userMatch[1] } : {}),
    ...(urlMatch ? { url: urlMatch[1].trim() } : {}),
  };

  const errors = validateLogPayload(entry);
  if (errors.length > 0) {
    return { error: errors.join(' ') };
  }

  return { entry };
}

module.exports = {
  LOG_ACTIONS,
  validateLogPayload,
  parseLogLine,
};
