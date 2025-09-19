/**
 * Express Middleware for Mock Backend
 */

const jwt = require('jsonwebtoken');

const JWT_SECRET = 'brainfitsociety_mock_jwt_secret_key_2024';

/**
 * JWT Authentication middleware
 */
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json({
      error: 'Access token required',
      message: 'Please provide a valid access token',
      code: 'TOKEN_REQUIRED'
    });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({
        error: 'Invalid or expired token',
        message: 'Please login again to get a new token',
        code: 'TOKEN_INVALID'
      });
    }

    req.user = user;
    next();
  });
}

/**
 * Request logging middleware
 */
function requestLogger(req, res, next) {
  const startTime = Date.now();
  
  res.on('finish', () => {
    const duration = Date.now() - startTime;
    console.log(`${req.method} ${req.url} - ${res.statusCode} (${duration}ms)`);
  });
  
  next();
}

/**
 * Error handling middleware
 */
function errorHandler(err, req, res, next) {
  console.error('❌ Server Error:', err);

  // Default error
  let status = 500;
  let message = 'Internal server error';
  let code = 'INTERNAL_ERROR';

  // Handle specific error types
  if (err.name === 'ValidationError') {
    status = 400;
    message = 'Validation failed';
    code = 'VALIDATION_ERROR';
  } else if (err.name === 'JsonWebTokenError') {
    status = 401;
    message = 'Invalid token';
    code = 'TOKEN_INVALID';
  } else if (err.name === 'TokenExpiredError') {
    status = 401;
    message = 'Token expired';
    code = 'TOKEN_EXPIRED';
  }

  res.status(status).json({
    error: message,
    code,
    timestamp: new Date().toISOString(),
    path: req.path,
    method: req.method,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
}

/**
 * Validation middleware factory
 */
function validateRequest(schema) {
  return (req, res, next) => {
    const { error } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({
        error: 'Validation failed',
        message: error.details[0].message,
        code: 'VALIDATION_ERROR',
        details: error.details
      });
    }
    next();
  };
}

/**
 * Simulate processing delay for realistic API behavior
 */
function simulateDelay(min = 100, max = 800) {
  return (req, res, next) => {
    const delay = Math.floor(Math.random() * (max - min + 1)) + min;
    setTimeout(next, delay);
  };
}

/**
 * Mock error simulation for testing error handling
 */
function simulateRandomErrors(errorRate = 0.05) {
  return (req, res, next) => {
    if (Math.random() < errorRate) {
      const errors = [
        { status: 500, message: 'Simulated server error' },
        { status: 503, message: 'Service temporarily unavailable' },
        { status: 429, message: 'Rate limit exceeded' }
      ];
      
      const error = errors[Math.floor(Math.random() * errors.length)];
      return res.status(error.status).json({
        error: error.message,
        code: 'SIMULATED_ERROR',
        timestamp: new Date().toISOString()
      });
    }
    next();
  };
}

module.exports = {
  authenticateToken,
  requestLogger,
  errorHandler,
  validateRequest,
  simulateDelay,
  simulateRandomErrors,
  JWT_SECRET
};