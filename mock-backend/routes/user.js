/**
 * User Routes for Mock Backend
 */

const express = require('express');
const router = express.Router();
const { db } = require('../database');
const { simulateDelay } = require('../middleware');

// Add realistic delays
router.use(simulateDelay(100, 500));

/**
 * Get User Profile
 * GET /api/users/profile
 */
router.get('/profile', (req, res) => {
  try {
    const user = db.getUserById(req.user.userId);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found',
        code: 'USER_NOT_FOUND'
      });
    }

    // Remove sensitive data
    const { password: _, ...safeUser } = user;

    res.json({
      success: true,
      data: {
        user: safeUser
      }
    });

  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      code: 'INTERNAL_ERROR'
    });
  }
});

/**
 * Update User Profile
 * PUT /api/users/profile
 */
router.put('/profile', (req, res) => {
  try {
    const { firstName, lastName, avatar, bio } = req.body;
    
    const updates = {
      ...(firstName && { firstName }),
      ...(lastName && { lastName }),
      ...(avatar && { avatar }),
      ...(bio && { bio }),
      updatedAt: new Date().toISOString()
    };

    const updatedUser = db.updateUser(req.user.userId, updates);
    
    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        error: 'User not found',
        code: 'USER_NOT_FOUND'
      });
    }

    // Remove sensitive data
    const { password: _, ...safeUser } = updatedUser;

    res.json({
      success: true,
      message: 'Profile updated successfully',
      data: {
        user: safeUser
      }
    });

  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      code: 'INTERNAL_ERROR'
    });
  }
});

/**
 * Get User Preferences
 * GET /api/users/preferences
 */
router.get('/preferences', (req, res) => {
  try {
    const user = db.getUserById(req.user.userId);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found',
        code: 'USER_NOT_FOUND'
      });
    }

    res.json({
      success: true,
      data: {
        preferences: user.preferences || {
          theme: 'light',
          notifications: true,
          language: 'en',
          timezone: 'America/New_York'
        }
      }
    });

  } catch (error) {
    console.error('Get preferences error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      code: 'INTERNAL_ERROR'
    });
  }
});

/**
 * Update User Preferences
 * PUT /api/users/preferences
 */
router.put('/preferences', (req, res) => {
  try {
    const { theme, notifications, language, timezone } = req.body;
    
    const user = db.getUserById(req.user.userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found',
        code: 'USER_NOT_FOUND'
      });
    }

    const updatedPreferences = {
      ...user.preferences,
      ...(theme && { theme }),
      ...(notifications !== undefined && { notifications }),
      ...(language && { language }),
      ...(timezone && { timezone })
    };

    const updatedUser = db.updateUser(req.user.userId, {
      preferences: updatedPreferences,
      updatedAt: new Date().toISOString()
    });

    res.json({
      success: true,
      message: 'Preferences updated successfully',
      data: {
        preferences: updatedPreferences
      }
    });

  } catch (error) {
    console.error('Update preferences error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      code: 'INTERNAL_ERROR'
    });
  }
});

/**
 * Get Brain Age
 * GET /api/users/brain-age
 */
router.get('/brain-age', (req, res) => {
  try {
    const user = db.getUserById(req.user.userId);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found',
        code: 'USER_NOT_FOUND'
      });
    }

    // Generate brain age history (mock data)
    const history = [];
    const currentDate = new Date();
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(currentDate);
      date.setMonth(date.getMonth() - i);
      
      // Simulate improvement over time
      const brainAge = user.brainAge + Math.floor(Math.random() * 4) + (i * 0.5);
      
      history.push({
        date: date.toISOString(),
        brainAge: Math.round(brainAge),
        improvement: i === 6 ? 0 : Math.random() * 2 + 0.5
      });
    }

    res.json({
      success: true,
      data: {
        currentBrainAge: user.brainAge,
        chronologicalAge: user.brainAge + Math.floor(Math.random() * 10) + 5, // Simulate
        improvement: Math.random() * 5 + 2,
        history,
        lastAssessment: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
        nextAssessmentDue: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString()
      }
    });

  } catch (error) {
    console.error('Get brain age error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      code: 'INTERNAL_ERROR'
    });
  }
});

/**
 * Get Cognitive Metrics
 * GET /api/users/cognitive-metrics
 */
router.get('/cognitive-metrics', (req, res) => {
  try {
    const user = db.getUserById(req.user.userId);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found',
        code: 'USER_NOT_FOUND'
      });
    }

    // Generate cognitive metrics (mock data)
    const metrics = {
      overall: {
        score: Math.floor(Math.random() * 30) + 70,
        percentile: Math.floor(Math.random() * 40) + 60,
        change: Math.random() * 10 - 5
      },
      domains: {
        memory: {
          score: Math.floor(Math.random() * 30) + 70,
          percentile: Math.floor(Math.random() * 40) + 60,
          change: Math.random() * 10 - 5,
          exercises: Math.floor(Math.random() * 50) + 20,
          lastImprovement: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString()
        },
        attention: {
          score: Math.floor(Math.random() * 30) + 70,
          percentile: Math.floor(Math.random() * 40) + 60,
          change: Math.random() * 10 - 5,
          exercises: Math.floor(Math.random() * 50) + 20,
          lastImprovement: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString()
        },
        speed: {
          score: Math.floor(Math.random() * 30) + 70,
          percentile: Math.floor(Math.random() * 40) + 60,
          change: Math.random() * 10 - 5,
          exercises: Math.floor(Math.random() * 50) + 20,
          lastImprovement: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString()
        },
        flexibility: {
          score: Math.floor(Math.random() * 30) + 70,
          percentile: Math.floor(Math.random() * 40) + 60,
          change: Math.random() * 10 - 5,
          exercises: Math.floor(Math.random() * 50) + 20,
          lastImprovement: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString()
        }
      },
      streak: {
        current: Math.floor(Math.random() * 30) + 1,
        longest: Math.floor(Math.random() * 60) + 10,
        lastActivity: new Date(Date.now() - Math.random() * 24 * 60 * 60 * 1000).toISOString()
      },
      totalSessions: Math.floor(Math.random() * 200) + 50,
      totalMinutes: Math.floor(Math.random() * 1000) + 200,
      lastUpdated: new Date().toISOString()
    };

    res.json({
      success: true,
      data: {
        metrics
      }
    });

  } catch (error) {
    console.error('Get cognitive metrics error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      code: 'INTERNAL_ERROR'
    });
  }
});

module.exports = router;