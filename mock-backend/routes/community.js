/**
 * Community Routes for Mock Backend
 */

const express = require('express');
const router = express.Router();
const { db } = require('../database');
const { simulateDelay } = require('../middleware');

router.use(simulateDelay(200, 700));

/**
 * Get Community Feed
 * GET /api/community/feed
 */
router.get('/feed', (req, res) => {
  try {
    const posts = db.getAllPosts();

    res.json({
      success: true,
      data: {
        posts,
        hasMore: false
      }
    });
  } catch (error) {
    console.error('Get feed error:', error);
    res.status(500).json({ success: false, error: 'Internal server error' });
  }
});

/**
 * Get Challenges
 * GET /api/community/challenges
 */
router.get('/challenges', (req, res) => {
  try {
    const challenges = db.getAllChallenges();

    res.json({
      success: true,
      data: { challenges }
    });
  } catch (error) {
    console.error('Get challenges error:', error);
    res.status(500).json({ success: false, error: 'Internal server error' });
  }
});

// Additional community endpoints would go here...

module.exports = router;