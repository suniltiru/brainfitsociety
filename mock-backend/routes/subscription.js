/**
 * Subscription Routes for Mock Backend
 */

const express = require('express');
const router = express.Router();
const { db } = require('../database');
const { simulateDelay } = require('../middleware');

router.use(simulateDelay(300, 600));

/**
 * Get Current Subscription
 * GET /api/subscription/current
 */
router.get('/current', (req, res) => {
  try {
    const subscription = {
      id: 'sub-123',
      plan: 'premium',
      status: 'active',
      startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
      endDate: new Date(Date.now() + 335 * 24 * 60 * 60 * 1000).toISOString(),
      price: 9.99,
      interval: 'month'
    };

    res.json({
      success: true,
      data: { subscription }
    });
  } catch (error) {
    console.error('Get subscription error:', error);
    res.status(500).json({ success: false, error: 'Internal server error' });
  }
});

/**
 * Get Subscription Plans
 * GET /api/subscription/plans
 */
router.get('/plans', (req, res) => {
  try {
    const plans = db.getAllSubscriptionPlans();

    res.json({
      success: true,
      data: { plans }
    });
  } catch (error) {
    console.error('Get plans error:', error);
    res.status(500).json({ success: false, error: 'Internal server error' });
  }
});

module.exports = router;