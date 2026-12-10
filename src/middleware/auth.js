/**
 * JWT Authentication Middleware
 * Protects routes that require a valid token.
 */

const { verifyToken } = require('../utils/jwt');
const UserRepository = require('../models/userRepository');

module.exports = async function authMiddleware(req, res, next) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ success: false, error: 'Authentication required. Please log in.' });
    }

    const token = authHeader.split(' ')[1];
    const decoded = verifyToken(token);

    const user = await UserRepository.findById(decoded.id);
    if (!user) {
      return res.status(401).json({ success: false, error: 'User not found. Token invalid.' });
    }

    req.user = user; // attach user to request
    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ success: false, error: 'Session expired. Please sign in again.' });
    }
    return res.status(401).json({ success: false, error: 'Invalid authentication token.' });
  }
};
