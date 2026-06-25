// Centralised error-handling middleware
function errorHandler(err, req, res, next) {
  console.error('❌ Error:', err.message || err);

  if (err.name === 'ValidationError') {
    return res.status(400).json({ success: false, message: err.message });
  }

  if (err.name === 'CastError') {
    return res.status(400).json({ success: false, message: 'Invalid ID format' });
  }

  const status = err.status || err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  res.status(status).json({ success: false, message });
}

module.exports = errorHandler;
