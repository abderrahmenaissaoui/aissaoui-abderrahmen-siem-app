const IPV4_REGEX =
  /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/;

function isValidIpv4(ip) {
  return typeof ip === 'string' && IPV4_REGEX.test(ip.trim());
}

function parsePositiveId(rawId) {
  const id = Number(rawId);
  return Number.isInteger(id) && id > 0 ? id : null;
}

module.exports = {
  isValidIpv4,
  parsePositiveId,
};
