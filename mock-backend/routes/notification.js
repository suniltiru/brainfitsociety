/**
 * Notification Routes for Mock Backend
 */

const express = require('express');
const router = express.Router();
const { simulateDelay } = require('../middleware');

router.use(simulateDelay(100, 400));

/**
 * Get Notifications
 * GET /api/notifications
 */
router.get('/', (req, res) => {
  try {
    const notifications = [
      {
        id: 'notif-1',
        type: 'reminder',
        title: 'Time for your daily training!',
        message: 'Keep your streak going - complete today\'s cognitive exercises.',
        isRead: false,
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 'notif-2',
        type: 'achievement',
        title: 'New Achievement Unlocked!',
        message: 'Congratulations! You\'ve earned the "Memory Master" badge.',
        isRead: true,
        createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
      }
    ];

    res.json({
      success: true,
      data: { notifications }
    });
  } catch (error) {
    console.error('Get notifications error:', error);
    res.status(500).json({ success: false, error: 'Internal server error' });
  }
});

module.exports = router;