/**
 * In-Memory User Store
 * Repository pattern: swap this for Mongoose User model later without changing controllers.
 */

const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcryptjs');

// In-memory storage – replace with MongoDB collection later
const users = new Map();

const UserRepository = {
  async create({ name, email, password }) {
    const id = uuidv4();
    const hashedPassword = await bcrypt.hash(password, 12);
    const user = {
      id,
      name,
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      plan: 'Free',
      credits: 5,
      avatar: '',
      createdAt: new Date().toISOString(),
    };
    users.set(id, user);
    return sanitize(user);
  },
  async findByEmail(email) {
    const normalizedEmail = email.toLowerCase().trim();
    for (const user of users.values()) {
      if (user.email === normalizedEmail) return user;
    }
    return null;
  },
  async findById(id) {
    return users.get(id) || null;
  },
  async updateById(id, updates) {
    const user = users.get(id);
    if (!user) return null;
    const updated = { ...user, ...updates, id }; // prevent id override
    users.set(id, updated);
    return sanitize(updated);
  },
  async verifyPassword(plainPassword, hashedPassword) {
    return bcrypt.compare(plainPassword, hashedPassword);
  },
};
function sanitize(user) {
  const { password, ...safe } = user;
  return safe;
}
module.exports = UserRepository;