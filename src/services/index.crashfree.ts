/**
 * Crash-Free Services Wrapper
 * 
 * Replaces all external API services with MockServiceManager
 * Safe for standalone APKs - no AsyncStorage, no external APIs
 */

import { mockService, USE_MOCK_DATA } from './MockServiceManager';

// **CONFIGURATION NOTICE**
console.log(`🔧 Services initialized in ${USE_MOCK_DATA ? 'MOCK' : 'REAL'} mode`);
console.log(`📱 Crash-free services active: ${USE_MOCK_DATA ? 'YES' : 'NO'}`);

// Re-export mock service as the main service
export { mockService as serviceManager };

// **CRASH-FREE AUTH SERVICE** - Replaces AuthService.ts
export const authService = {
  async login(credentials: { email: string; password: string }) {
    try {
      return await mockService.login(credentials.email, credentials.password);
    } catch (error: any) {
      throw new Error(error.message || 'Authentication failed');
    }
  },

  async verify2FA(email: string, code: string, method: string = 'totp') {
    try {
      return await mockService.verify2FA(email, code);
    } catch (error: any) {
      throw new Error(error.message || '2FA verification failed');
    }
  },

  async logout() {
    try {
      return await mockService.logout();
    } catch (error: any) {
      console.error('Logout error:', error);
      // Don't throw - always allow logout
      return { success: true };
    }
  },

  async refreshToken(refreshToken: string) {
    if (USE_MOCK_DATA) {
      // Mock refresh - just return new tokens
      return {
        token: `mock_refreshed_${Date.now()}`,
        refreshToken: `mock_refresh_${Date.now()}`,
        expiresIn: 3600
      };
    } else {
      // Real refresh token logic would go here
      throw new Error('Refresh token not implemented for real API');
    }
  },

  async register(userData: any) {
    if (USE_MOCK_DATA) {
      // Mock registration
      await mockService.simulateNetworkDelay();
      return {
        success: true,
        message: 'Registration successful (mock)',
        userId: `mock_user_${Date.now()}`
      };
    } else {
      // Real registration would go here
      throw new Error('Registration not implemented for real API');
    }
  }
};

// **CRASH-FREE USER SERVICE** - Replaces UserService.ts
export const userService = {
  async getProfile(userId: string) {
    try {
      return await mockService.getUserProfile(userId);
    } catch (error: any) {
      throw new Error(error.message || 'Failed to fetch profile');
    }
  },

  async updateProfile(userId: string, data: any) {
    try {
      return await mockService.updateUserProfile(userId, data);
    } catch (error: any) {
      throw new Error(error.message || 'Failed to update profile');
    }
  },

  async deleteAccount(userId: string) {
    if (USE_MOCK_DATA) {
      await mockService.simulateNetworkDelay();
      return { success: true, message: 'Account deleted (mock)' };
    } else {
      throw new Error('Delete account not implemented for real API');
    }
  }
};

// **CRASH-FREE DASHBOARD SERVICE** - Replaces DashboardService.ts
export const dashboardService = {
  async getData(userId: string) {
    try {
      return await mockService.getDashboardData(userId);
    } catch (error: any) {
      throw new Error(error.message || 'Failed to fetch dashboard data');
    }
  },

  async getStats(userId: string) {
    try {
      const data = await mockService.getDashboardData(userId);
      return {
        totalSessions: data.recentSessions?.length || 0,
        streakDays: data.streakDays || 0,
        totalPoints: data.totalPoints || 0,
        rank: data.rank || 'Bronze'
      };
    } catch (error: any) {
      throw new Error(error.message || 'Failed to fetch stats');
    }
  }
};

// **CRASH-FREE BRAIN TRAINING SERVICE**
export const brainTrainingService = {
  async getCategories() {
    try {
      const data = await mockService.getBrainTrainingData();
      return data.categories || [];
    } catch (error: any) {
      throw new Error(error.message || 'Failed to fetch training categories');
    }
  },

  async startSession(categoryId: string, difficulty: string = 'medium') {
    if (USE_MOCK_DATA) {
      await mockService.simulateNetworkDelay();
      return {
        sessionId: `mock_session_${Date.now()}`,
        categoryId,
        difficulty,
        exercises: [
          { id: '1', type: 'memory_sequence', difficulty },
          { id: '2', type: 'pattern_recognition', difficulty }
        ]
      };
    } else {
      throw new Error('Start session not implemented for real API');
    }
  },

  async submitScore(sessionId: string, score: number) {
    if (USE_MOCK_DATA) {
      await mockService.simulateNetworkDelay();
      return {
        success: true,
        score,
        improvements: ['reaction_time', 'accuracy'],
        newAchievements: score > 90 ? ['High Score Master'] : []
      };
    } else {
      throw new Error('Submit score not implemented for real API');
    }
  }
};

// **CRASH-FREE COMMUNITY SERVICE**
export const communityService = {
  async getLeaderboard(timeframe: string = 'weekly') {
    try {
      const data = await mockService.getCommunityData();
      return data.leaderboard || [];
    } catch (error: any) {
      throw new Error(error.message || 'Failed to fetch leaderboard');
    }
  },

  async getChallenges() {
    try {
      const data = await mockService.getCommunityData();
      return data.challenges || [];
    } catch (error: any) {
      throw new Error(error.message || 'Failed to fetch challenges');
    }
  },

  async joinChallenge(challengeId: string) {
    if (USE_MOCK_DATA) {
      await mockService.simulateNetworkDelay();
      return { success: true, message: 'Joined challenge successfully (mock)' };
    } else {
      throw new Error('Join challenge not implemented for real API');
    }
  }
};

// **CRASH-FREE NOTIFICATION SERVICE**
export const notificationService = {
  async getNotifications(userId: string) {
    try {
      return await mockService.getNotifications(userId);
    } catch (error: any) {
      throw new Error(error.message || 'Failed to fetch notifications');
    }
  },

  async markAsRead(notificationId: string) {
    if (USE_MOCK_DATA) {
      await mockService.simulateNetworkDelay(200);
      return { success: true };
    } else {
      throw new Error('Mark as read not implemented for real API');
    }
  },

  async markAllAsRead(userId: string) {
    if (USE_MOCK_DATA) {
      await mockService.simulateNetworkDelay(300);
      return { success: true };
    } else {
      throw new Error('Mark all as read not implemented for real API');
    }
  }
};

// **CRASH-FREE SUBSCRIPTION SERVICE**
export const subscriptionService = {
  async getSubscriptionStatus(userId: string) {
    if (USE_MOCK_DATA) {
      await mockService.simulateNetworkDelay();
      return {
        plan: 'premium',
        status: 'active',
        expiresAt: '2024-12-31T23:59:59Z',
        features: ['unlimited_sessions', 'advanced_analytics', 'priority_support']
      };
    } else {
      throw new Error('Subscription status not implemented for real API');
    }
  },

  async upgradeSubscription(userId: string, planId: string) {
    if (USE_MOCK_DATA) {
      await mockService.simulateNetworkDelay(1500);
      return { success: true, message: 'Subscription upgraded (mock)' };
    } else {
      throw new Error('Upgrade subscription not implemented for real API');
    }
  }
};

// **SERVICE FACTORY** - Crash-free replacement for ServiceFactory.ts
export const serviceFactory = {
  getAuthService: () => authService,
  getUserService: () => userService,
  getDashboardService: () => dashboardService,
  getBrainTrainingService: () => brainTrainingService,
  getCommunityService: () => communityService,
  getNotificationService: () => notificationService,
  getSubscriptionService: () => subscriptionService,
  
  // Health check
  async healthCheck() {
    return await mockService.healthCheck();
  },

  // Configuration info
  getConfig() {
    return {
      useMockData: USE_MOCK_DATA,
      apiBaseUrl: mockService.getApiConfig().baseURL,
      isHealthy: mockService.isUsingMockData() ? true : 'unknown'
    };
  },

  // Create service bundle
  createServiceBundle() {
    return {
      auth: authService,
      user: userService,
      dashboard: dashboardService,
      brainTraining: brainTrainingService,
      community: communityService,
      notification: notificationService,
      subscription: subscriptionService
    };
  }
};

// **CONVENIENCE EXPORTS** - Drop-in replacements for existing service imports
export const services = serviceFactory.createServiceBundle();
export const httpClient = mockService; // Mock service acts as HTTP client

// **DEFAULT EXPORT**
export default {
  ...services,
  factory: serviceFactory,
  config: serviceFactory.getConfig(),
  healthCheck: serviceFactory.healthCheck
};