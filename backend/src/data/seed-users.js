const { hashPassword } = require('../utils/auth.crypto');

const seedUsers = [
  {
    id: 1,
    username: 'analyst',
    role: 'analyst',
    passwordHash: hashPassword('analyst123'),
  },
  {
    id: 2,
    username: 'admin',
    role: 'admin',
    passwordHash: hashPassword('admin123'),
  },
];

function toPublicUser(user) {
  return {
    id: user.id,
    username: user.username,
    role: user.role,
  };
}

module.exports = {
  seedUsers,
  toPublicUser,
};
