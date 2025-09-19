/**
 * Brain Training Routes for Mock Backend
 */

const express = require('express');
const router = express.Router();
const { db } = require('../database');
const { simulateDelay } = require('../middleware');

// Add realistic delays
router.use(simulateDelay(200, 800));

/**
 * Get All Exercises
 * GET /api/brain-training/exercises
 */
router.get('/exercises', (req, res) => {
  try {
    const { category, difficulty } = req.query;
    let exercises = db.getAllExercises();

    // Filter by category
    if (category) {
      exercises = exercises.filter(ex => ex.category === category);
    }

    // Filter by difficulty
    if (difficulty) {
      exercises = exercises.filter(ex => ex.difficulty === difficulty);
    }

    // Add user progress (mock)
    const exercisesWithProgress = exercises.map(exercise => ({
      ...exercise,
      userProgress: {
        completed: Math.floor(Math.random() * 20),
        bestScore: Math.floor(Math.random() * 100) + 50,
        averageScore: Math.floor(Math.random() * 80) + 40,
        lastPlayed: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString()
      }
    }));

    res.json({
      success: true,
      data: {
        exercises: exercisesWithProgress,
        meta: {
          total: exercisesWithProgress.length,
          categories: ['memory', 'attention', 'speed', 'flexibility'],
          difficulties: ['beginner', 'intermediate', 'advanced']
        }
      }
    });

  } catch (error) {
    console.error('Get exercises error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      code: 'INTERNAL_ERROR'
    });
  }
});

/**
 * Get Exercise by ID
 * GET /api/brain-training/exercises/:id
 */
router.get('/exercises/:id', (req, res) => {
  try {
    const exercise = db.getExercise(req.params.id);
    
    if (!exercise) {
      return res.status(404).json({
        success: false,
        error: 'Exercise not found',
        code: 'EXERCISE_NOT_FOUND'
      });
    }

    res.json({
      success: true,
      data: {
        exercise: {
          ...exercise,
          userProgress: {
            completed: Math.floor(Math.random() * 20),
            bestScore: Math.floor(Math.random() * 100) + 50,
            averageScore: Math.floor(Math.random() * 80) + 40,
            lastPlayed: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString()
          }
        }
      }
    });

  } catch (error) {
    console.error('Get exercise error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      code: 'INTERNAL_ERROR'
    });
  }
});

/**
 * Start Exercise Session
 * POST /api/brain-training/exercises/:id/start
 */
router.post('/exercises/:id/start', (req, res) => {
  try {
    const exercise = db.getExercise(req.params.id);
    
    if (!exercise) {
      return res.status(404).json({
        success: false,
        error: 'Exercise not found',
        code: 'EXERCISE_NOT_FOUND'
      });
    }

    // Generate session
    const sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    res.json({
      success: true,
      data: {
        sessionId,
        exercise: {
          id: exercise.id,
          name: exercise.name,
          instructions: exercise.instructions,
          duration: exercise.duration
        },
        startedAt: new Date().toISOString(),
        expiresAt: new Date(Date.now() + (exercise.duration + 5) * 60 * 1000).toISOString()
      }
    });

  } catch (error) {
    console.error('Start exercise error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      code: 'INTERNAL_ERROR'
    });
  }
});

/**
 * Complete Exercise Session
 * POST /api/brain-training/exercises/:id/complete
 */
router.post('/exercises/:id/complete', (req, res) => {
  try {
    const { sessionId, score, duration, results } = req.body;
    
    const exercise = db.getExercise(req.params.id);
    
    if (!exercise) {
      return res.status(404).json({
        success: false,
        error: 'Exercise not found',
        code: 'EXERCISE_NOT_FOUND'
      });
    }

    // Calculate performance metrics
    const performance = {
      score: score || Math.floor(Math.random() * 100) + 50,
      accuracy: Math.random() * 20 + 80,
      reactionTime: Math.random() * 500 + 300,
      improvement: Math.random() * 10 - 2
    };

    // Generate rewards
    const pointsEarned = Math.floor(performance.score * 0.5) + Math.floor(Math.random() * 20);
    
    const response = {
      sessionId,
      exerciseId: exercise.id,
      performance,
      rewards: {
        points: pointsEarned,
        badges: performance.score > 90 ? ['high-scorer'] : [],
        streakBonus: Math.floor(Math.random() * 50)
      },
      completedAt: new Date().toISOString()
    };

    res.json({
      success: true,
      message: 'Exercise completed successfully',
      data: response
    });

  } catch (error) {
    console.error('Complete exercise error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      code: 'INTERNAL_ERROR'
    });
  }
});

/**
 * Get User Progress
 * GET /api/brain-training/progress
 */
router.get('/progress', (req, res) => {
  try {
    const { period = '7d' } = req.query;
    
    // Generate progress data
    const progress = {
      overall: {
        sessionsCompleted: Math.floor(Math.random() * 50) + 10,
        totalMinutes: Math.floor(Math.random() * 500) + 100,
        averageScore: Math.floor(Math.random() * 30) + 70,
        improvement: Math.random() * 15 + 5,
        streak: Math.floor(Math.random() * 20) + 1
      },
      byCategory: {
        memory: {
          sessions: Math.floor(Math.random() * 15) + 5,
          averageScore: Math.floor(Math.random() * 30) + 70,
          improvement: Math.random() * 10 + 2
        },
        attention: {
          sessions: Math.floor(Math.random() * 15) + 5,
          averageScore: Math.floor(Math.random() * 30) + 70,
          improvement: Math.random() * 10 + 2
        },
        speed: {
          sessions: Math.floor(Math.random() * 15) + 5,
          averageScore: Math.floor(Math.random() * 30) + 70,
          improvement: Math.random() * 10 + 2
        },
        flexibility: {
          sessions: Math.floor(Math.random() * 15) + 5,
          averageScore: Math.floor(Math.random() * 30) + 70,
          improvement: Math.random() * 10 + 2
        }
      },
      timeline: generateTimelineData(period),
      achievements: [
        {
          id: 'first-session',
          name: 'First Steps',
          description: 'Complete your first training session',
          unlockedAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: 'memory-master',
          name: 'Memory Master',
          description: 'Score 90+ in 5 memory exercises',
          unlockedAt: new Date(Date.now() - Math.random() * 15 * 24 * 60 * 60 * 1000).toISOString()
        }
      ]
    };

    res.json({
      success: true,
      data: progress
    });

  } catch (error) {
    console.error('Get progress error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      code: 'INTERNAL_ERROR'
    });
  }
});

// Helper function to generate timeline data
function generateTimelineData(period) {
  const days = period === '7d' ? 7 : period === '30d' ? 30 : 7;
  const timeline = [];
  
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    
    timeline.push({
      date: date.toISOString().split('T')[0],
      sessions: Math.floor(Math.random() * 5),
      averageScore: Math.floor(Math.random() * 30) + 70,
      totalMinutes: Math.floor(Math.random() * 60) + 15
    });
  }
  
  return timeline;
}

module.exports = router;