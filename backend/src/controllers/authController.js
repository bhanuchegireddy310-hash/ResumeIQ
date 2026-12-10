/**
 * Auth Controller
 * POST /api/auth/register
 * POST /api/auth/login
 * GET  /api/auth/me
 */

const UserRepository = require('../models/userRepository');
const { signToken } = require('../utils/jwt');

// POST /api/auth/register
exports.register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, error: 'Name, email, and password are required.' });
    }
    if (password.length < 6) {
      return res.status(400).json({ success: false, error: 'Password must be at least 6 characters.' });
    }

    const existing = await UserRepository.findByEmail(email);
    if (existing) {
      return res.status(409).json({ success: false, error: 'An account with that email already exists.' });
    }

    const user = await UserRepository.create({ name, email, password });
    const token = signToken({ id: user.id, email: user.email });

    return res.status(201).json({
      success: true,
      token,
      user,
    });
  } catch (err) {
    next(err);
  }
};

// POST /api/auth/login
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, error: 'Email and password are required.' });
    }

    const userRecord = await UserRepository.findByEmail(email);
    if (!userRecord) {
      return res.status(401).json({ success: false, error: 'Invalid email or password.' });
    }

    const isValid = await UserRepository.verifyPassword(password, userRecord.password);
    if (!isValid) {
      return res.status(401).json({ success: false, error: 'Invalid email or password.' });
    }

    const { password: _, ...user } = userRecord;
    const token = signToken({ id: user.id, email: user.email });

    return res.status(200).json({
      success: true,
      token,
      user,
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/auth/me  (protected)
exports.getMe = async (req, res) => {
  return res.status(200).json({
    success: true,
    user: req.user,
  });
};
