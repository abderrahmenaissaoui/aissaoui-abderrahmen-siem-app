const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { hashPassword, verifyPassword, signJwt, verifyJwt } = require('../src/utils/auth.crypto');

describe('Auth crypto helpers', () => {
  it('hashes and verifies passwords with scrypt', () => {
    const hash = hashPassword('admin123');
    assert.equal(verifyPassword('admin123', hash), true);
    assert.equal(verifyPassword('wrongpass', hash), false);
  });

  it('signs and verifies HS256 JWT tokens', () => {
    const token = signJwt({ id: 2, username: 'admin', role: 'admin' }, 'test-secret');
    const payload = verifyJwt(token, 'test-secret');
    assert.equal(payload.username, 'admin');
    assert.equal(payload.role, 'admin');
    assert.equal(verifyJwt(token, 'bad-secret'), null);
  });
});
