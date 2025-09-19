/**
 * Dashboard Routes for Mock Backend
 */

const express = require('express');
const router = express.Router();
const { db } = require('../database');
const { simulateDelay } = require('../middleware');

// Add realistic delays
router.use(simulateDelay(300, 600));

/**
 * Get Dashboard Data
 * GET /api/dashboard
 */
router.get('/', (req, res) => {
  try {
    const user = db.getUserById(req.user.userId);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found',
        code: 'USER_NOT_FOUND'
      });
    }

    const dashboardData = {
      user: {
        name: `${user.firstName} ${user.lastName}`,
        level: user.level,
        brainAge: user.brainAge,
        avatar: user.avatar
      },
      stats: {
        currentStreak: Math.floor(Math.random() * 20) + 1,
        totalSessions: Math.floor(Math.random() * 100) + 50,
        averageScore: Math.floor(Math.random() * 30) + 70,
        totalMinutes: Math.floor(Math.random() * 500) + 200,
        improvement: Math.random() * 15 + 5,
        rank: Math.floor(Math.random() * 1000) + 100
      },
      recentActivities: generateRecentActivities(),
      cognitiveOverview: {
        overall: Math.floor(Math.random() * 30) + 70,
        memory: Math.floor(Math.random() * 30) + 70,
        attention: Math.floor(Math.random() * 30) + 70,
        speed: Math.floor(Math.random() * 30) + 70,
        flexibility: Math.floor(Math.random() * 30) + 70
      },
      weeklyGoal: {
        target: 5,
        completed: Math.floor(Math.random() * 5) + 1,
        progress: Math.random() * 100
      },
      insights: generateInsights(),
      upcomingChallenges: [
        {
          id: 'challenge-1',
          name: 'Memory Marathon',
          difficulty: 'intermediate',
          startDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
          participants: 47
        }
      ],
      achievements: [
        {
          id: 'streak-7',
          name: '7-Day Streak',
          description: 'Train for 7 consecutive days',
          progress: Math.random() * 100,
          isUnlocked: Math.random() > 0.5
        }
      ]
    };

    res.json({
      success: true,
      data: dashboardData
    });

  } catch (error) {
    console.error('Get dashboard error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      code: 'INTERNAL_ERROR'
    });
  }
});

/**
 * Get Recent Activities
 * GET /api/dashboard/activities
 */
router.get('/activities', (req, res) => {
  try {
    const { limit = 10 } = req.query;
    const activities = generateRecentActivities(parseInt(limit));

    res.json({
      success: true,
      data: {
        activities,
        hasMore: activities.length === parseInt(limit)
      }
    });

  } catch (error) {
    console.error('Get activities error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      code: 'INTERNAL_ERROR'
    });
  }
});

/**
 * Get Insights
 * GET /api/dashboard/insights
 */
router.get('/insights', (req, res) => {
  try {
    const insights = generateInsights();

    res.json({
      success: true,
      data: { insights }
    });

  } catch (error) {
    console.error('Get insights error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      code: 'INTERNAL_ERROR'
    });
  }
});

// Helper functions
function generateRecentActivities(limit = 5) {
  const activities = [];
  const types = [
    { type: 'exercise_completed', icon: '🧠', color: '#4F46E5' },
    { type: 'achievement_unlocked', icon: '🏆', color: '#F59E0B' },
    { type: 'streak_milestone', icon: '🔥', color: '#EF4444' },
    { type: 'challenge_joined', icon: '⚡', color: '#10B981' },
    { type: 'assessment_completed', icon: '📊', color: '#8B5CF6' }
  ];

  const exercises = ['N-Back Challenge', 'Stroop Task', 'Dual-Task Challenge', 'Memory Span', 'Attention Test'];

  for (let i = 0; i < limit; i++) {
    const activityType = types[Math.floor(Math.random() * types.length)];
    const exercise = exercises[Math.floor(Math.random() * exercises.length)];
    
    let description;
    switch (activityType.type) {
      case 'exercise_completed':
        description = `Completed ${exercise} with ${Math.floor(Math.random() * 30) + 70}% accuracy`;
        break;
      case 'achievement_unlocked':
        description = `Unlocked "${exercise} Master" achievement`;
        break;
      case 'streak_milestone':
        description = `Reached ${Math.floor(Math.random() * 20) + 1}-day training streak`;
        break;
      case 'challenge_joined':
        description = `Joined Memory Marathon challenge`;
        break;
      case 'assessment_completed':
        description = `Completed cognitive assessment - Brain age: ${Math.floor(Math.random() * 10) + 25}`;
        break;
      default:
        description = 'Brain training activity';
    }

    activities.push({
      id: `activity-${i}`,
      type: activityType.type,
      description,
      icon: activityType.icon,
      color: activityType.color,
      points: Math.floor(Math.random() * 50) + 10,
      timestamp: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString()
    });
  }

  return activities.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
}

function generateInsights() {
  const insights = [
    {
      id: 'insight-1',
      type: 'improvement',
      title: 'Memory Performance Trending Up',
      description: 'Your memory scores have improved by 12% over the past week. Keep up the great work!',
      icon: '📈',
      color: '#10B981',
      priority: 'high',
      actionable: true,
      action: {
        text: 'View Memory Progress',
        link: '/brain-training/progress?category=memory'
      }
    },
    {
      id: 'insight-2',
      type: 'recommendation',
      title: 'Try Speed Exercises',
      description: 'Based on your profile, speed exercises could help improve your overall cognitive score.',
      icon: '⚡',
      color: '#F59E0B',
      priority: 'medium',
      actionable: true,
      action: {
        text: 'Explore Speed Exercises',
        link: '/brain-training/exercises?category=speed'
      }
    },
    {
      id: 'insight-3',
      type: 'milestone',
      title: 'Streak Achievement',
      description: `You're on a ${Math.floor(Math.random() * 10) + 5}-day streak! Only 3 more days to unlock the "Consistent Trainer" badge.`,
      icon: '🔥',
      color: '#EF4444',
      priority: 'high',
      actionable: false
    }
  ];

  return insights;
}

module.exports = router;