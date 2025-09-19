/**
 * BrainFit Society Mock Backend Server
 * 
 * Express.js server providing mock API endpoints for development
 * Easily replaceable with real backend APIs in production
 */

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');

// Import route modules
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/user');
const brainTrainingRoutes = require('./routes/brain-training');
const dashboardRoutes = require('./routes/dashboard');
const communityRoutes = require('./routes/community');
const subscriptionRoutes = require('./routes/subscription');
const notificationRoutes = require('./routes/notification');

// Import middleware
const { authenticateToken, errorHandler, requestLogger } = require('./middleware');
const { initializeDatabase } = require('./database');

const app = express();
const PORT = process.env.PORT || 3001;

// Security middleware
app.use(helmet({
  contentSecurityPolicy: false, // Allow for development
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 1000, // Limit each IP to 1000 requests per windowMs (generous for development)
  message: {
    error: 'Too many requests from this IP, please try again later.',
    code: 'RATE_LIMIT_EXCEEDED'
  }
});

app.use(limiter);

// CORS configuration
app.use(cors({
  origin: [
    'http://localhost:8081',
    'http://localhost:19006',
    'exp://localhost:8081',
    'exp://192.168.20.253:8081', // Adjust to your local IP
    /^https?:\/\/.*\.ngrok\.io$/ // Allow ngrok tunnels
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}));

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Logging middleware
app.use(morgan('combined'));
app.use(requestLogger);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    uptime: process.uptime(),
    environment: 'development'
  });
});

// API Documentation endpoint
app.get('/', (req, res) => {
  res.json({
    name: 'BrainFit Society Mock Backend API',
    version: '1.0.0',
    description: 'Mock backend server for BrainFit Society cognitive training app',
    endpoints: {
      auth: {
        prefix: '/api/auth',
        routes: [
          'POST /login',
          'POST /register', 
          'POST /logout',
          'POST /refresh-token',
          'POST /forgot-password',
          'POST /reset-password',
          'POST /verify-2fa',
          'POST /resend-2fa',
          'GET /me'
        ]
      },
      users: {
        prefix: '/api/users',
        routes: [
          'GET /profile',
          'PUT /profile',
          'GET /preferences',
          'PUT /preferences',
          'GET /brain-age',
          'GET /cognitive-metrics'
        ]
      },
      brainTraining: {
        prefix: '/api/brain-training',
        routes: [
          'GET /exercises',
          'GET /exercises/:id',
          'POST /exercises/:id/start',
          'POST /exercises/:id/complete',
          'GET /assessments',
          'POST /assessments/:id/start',
          'POST /assessments/:id/submit',
          'GET /progress',
          'GET /statistics'
        ]
      },
      dashboard: {
        prefix: '/api/dashboard',
        routes: [
          'GET /',
          'GET /activities',
          'GET /insights',
          'GET /progress',
          'GET /achievements'
        ]
      },
      community: {
        prefix: '/api/community',
        routes: [
          'GET /feed',
          'POST /posts',
          'GET /posts/:id',
          'POST /posts/:id/like',
          'POST /posts/:id/comments',
          'GET /leaderboards',
          'GET /challenges',
          'POST /challenges/:id/join',
          'GET /users/:id/profile'
        ]
      },
      subscription: {
        prefix: '/api/subscription',
        routes: [
          'GET /current',
          'GET /plans',
          'POST /subscribe',
          'POST /cancel',
          'GET /billing-history',
          'POST /payment-methods'
        ]
      },
      notifications: {
        prefix: '/api/notifications',
        routes: [
          'GET /',
          'POST /mark-read',
          'GET /preferences',
          'PUT /preferences'
        ]
      }
    },
    documentation: 'See README.md for detailed API documentation',
    support: 'For development support, contact the BrainFit Society team'
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', authenticateToken, userRoutes);
app.use('/api/brain-training', authenticateToken, brainTrainingRoutes);
app.use('/api/dashboard', authenticateToken, dashboardRoutes);
app.use('/api/community', authenticateToken, communityRoutes);
app.use('/api/subscription', authenticateToken, subscriptionRoutes);
app.use('/api/notifications', authenticateToken, notificationRoutes);

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Endpoint not found',
    message: `Cannot ${req.method} ${req.originalUrl}`,
    availableEndpoints: '/api documentation available at /',
    timestamp: new Date().toISOString()
  });
});

// Error handling middleware
app.use(errorHandler);

// Initialize database and start server
async function startServer() {
  try {
    // Initialize in-memory database with demo data
    await initializeDatabase();
    
    app.listen(PORT, '0.0.0.0', () => {
      console.log('🚀 BrainFit Society Mock Backend Server Started');
      console.log('================================================');
      console.log(`🌐 Server running on: http://localhost:${PORT}`);
      console.log(`📱 Health check: http://localhost:${PORT}/health`);
      console.log(`📚 API docs: http://localhost:${PORT}/`);
      console.log('================================================');
      console.log('🧠 Available API endpoints:');
      console.log('   • Authentication: /api/auth/*');
      console.log('   • User Management: /api/users/*');
      console.log('   • Brain Training: /api/brain-training/*');
      console.log('   • Dashboard: /api/dashboard/*');
      console.log('   • Community: /api/community/*');
      console.log('   • Subscriptions: /api/subscription/*');
      console.log('   • Notifications: /api/notifications/*');
      console.log('================================================');
      console.log('💡 Test credentials:');
      console.log('   📧 john.doe@example.com (password: password123) - 2FA enabled');
      console.log('   📧 demo@brainfitsociety.com (password: demo123) - 2FA enabled');
      console.log('   📧 test@example.com (password: test123) - No 2FA');
      console.log('================================================');
      console.log('🔑 2FA test codes: 123456, 000000, or any code ending in "42"');
      console.log('================================================');
      console.log('✨ Ready for development! Press Ctrl+C to stop.');
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
}

// Handle graceful shutdown
process.on('SIGTERM', () => {
  console.log('🛑 SIGTERM received, shutting down gracefully...');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('\n🛑 SIGINT received, shutting down gracefully...');
  process.exit(0);
});

startServer();