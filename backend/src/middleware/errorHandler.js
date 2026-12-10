/**
 * Global error handler middleware
 */

module.exports = function errorHandler(err, req, res, _next) {
  console.error('[ErrorHandler]', err.message);

  // Multer errors
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(413).json({ success: false, error: 'File too large. Maximum size is 15MB.' });
  }
  if (err.message && err.message.includes('Invalid file type')) {
    return res.status(400).json({ success: false, error: err.message });
  }

  const status = err.status || err.statusCode || 500;
  const message = err.expose ? err.message : (status === 500 ? 'Internal server error.' : err.message);

  res.status(status).json({ success: false, error: message });
};
