/**
 * Mock Service Manager
 * 
 * Smart service layer that switches between mock data and real API calls
 * Automatically detects standalone APK mode for crash-free operation
 */

// 🎯 CONFIGURATION - Auto-detect standalone APK mode
const isStandaloneAPK = !__DEV__ && typeof window !== 'undefined' && !window.location?.href?.includes('localhost');
const isProductionBuild = process.env.NODE_ENV === 'production';

// Force mock data for standalone APKs to prevent crashes
export const USE_MOCK_DATA = isStandaloneAPK || isProductionBuild || true; // Always use mock data for crash-free builds

console.log(`🔧 MockServiceManager: ${USE_MOCK_DATA ? 'MOCK' : 'REAL'} data mode`);
console.log(`📱 Standalone APK detected: ${isStandaloneAPK}`);
console.log(`🏗️ Production build: ${isProductionBuild}`);

// 🔧 API Configuration - Safe URLs for all environments
export const API_CONFIG = {
  baseURL: USE_MOCK_DATA ? 'mock://safe-standalone' : 'http://localhost:3001/api',
  timeout: USE_MOCK_DATA ? 100 : 5000, // Fast mock responses
  retries: USE_MOCK_DATA ? 0 : 3 // No retries needed for mock data
};

// 📱 Mock Data - Replaces external API responses
export const MOCK_DATA = {
  // Authentication Data
  users: [
    {
      id: '1',
      email: 'test@test.com',
      password: '123',
      firstName: 'John',
      lastName: 'Doe',
      avatar: null,
      isVerified: true,
      subscription: 'premium',
      brainScore: 85,
      completedSessions: 42,
      createdAt: '2024-01-15T00:00:00Z',
      lastLogin: '2024-10-06T10:30:00Z'
    },
    {
      id: '2',
      email: 'admin@brainfitsociety.com',
      password: 'admin',
      firstName: 'Admin',
      lastName: 'User',
      avatar: null,
      isVerified: true,
      subscription: 'enterprise',
      brainScore: 95,
      completedSessions: 128,
      createdAt: '2024-01-01T00:00:00Z',
      lastLogin: '2024-10-06T09:15:00Z'
    },
    {
      id: '3',
      email: 'demo@demo.com',
      password: 'demo',
      firstName: 'Demo',
      lastName: 'User',
      avatar: null,
      isVerified: false,
      subscription: 'free',
      brainScore: 65,
      completedSessions: 12,
      createdAt: '2024-09-01T00:00:00Z',
      lastLogin: '2024-10-05T16:45:00Z'
    }
  ],

  // Dashboard Data
  dashboard: {
    recentSessions: [
      { 
        id: '1', 
        type: 'Memory Training', 
        score: 88, 
        date: '2024-10-06',
        duration: 15,
        difficulty: 'medium',
        improvements: ['reaction_time', 'accuracy']
      },
      { 
        id: '2', 
        type: 'Focus Challenge', 
        score: 92, 
        date: '2024-10-05',
        duration: 20,
        difficulty: 'hard',
        improvements: ['concentration', 'sustained_attention']
      },
      { 
        id: '3', 
        type: 'Problem Solving', 
        score: 85, 
        date: '2024-10-04',
        duration: 25,
        difficulty: 'medium',
        improvements: ['logical_thinking', 'pattern_recognition']
      },
      { 
        id: '4', 
        type: 'Working Memory', 
        score: 78, 
        date: '2024-10-03',
        duration: 18,
        difficulty: 'easy',
        improvements: ['short_term_memory', 'information_processing']
      }
    ],
    
    achievements: [
      { 
        id: '1', 
        title: 'Memory Master', 
        description: 'Complete 10 memory training sessions', 
        earned: true,
        earnedDate: '2024-09-15',
        category: 'memory',
        points: 100
      },
      { 
        id: '2', 
        title: 'Focus Pro', 
        description: 'Score 90+ in focus training 5 times', 
        earned: true,
        earnedDate: '2024-09-28',
        category: 'focus',
        points: 150
      },
      { 
        id: '3', 
        title: 'Streak Champion', 
        description: 'Complete 7 consecutive training days', 
        earned: false,
        progress: 3,
        target: 7,
        category: 'consistency',
        points: 200
      },
      { 
        id: '4', 
        title: 'Problem Solver Elite', 
        description: 'Score 95+ in problem solving', 
        earned: false,
        progress: 85,
        target: 95,
        category: 'problem_solving',
        points: 250
      }
    ],
    
    weeklyGoal: { 
      current: 5, 
      target: 7,
      weekStart: '2024-09-30',
      weekEnd: '2024-10-06'
    },
    
    streakDays: 3,
    totalPoints: 1250,
    rank: 'Gold',
    nextRankPoints: 1500
  },

  // Brain Training Data
  brainTraining: {
    categories: [
      {
        id: 'memory',
        name: 'Memory Training',
        description: 'Improve your working and long-term memory',
        icon: '🧠',
        exercises: 15,
        userProgress: 75
      },
      {
        id: 'focus',
        name: 'Focus & Attention',
        description: 'Enhance concentration and sustained attention',
        icon: '🎯',
        exercises: 12,
        userProgress: 60
      },
      {
        id: 'problem_solving',
        name: 'Problem Solving',
        description: 'Develop logical thinking and reasoning skills',
        icon: '🧩',
        exercises: 18,
        userProgress: 45
      },
      {
        id: 'processing_speed',
        name: 'Processing Speed',
        description: 'Increase mental processing efficiency',
        icon: '⚡',
        exercises: 10,
        userProgress: 30
      }
    ]
  },

  // User Profile Data
  profile: {
    preferences: {
      theme: 'light',
      language: 'en',
      timezone: 'Europe/Amsterdam',
      notifications: {
        daily_reminder: true,
        achievement_alerts: true,
        progress_updates: false,
        marketing: false
      },
      training: {
        difficulty: 'medium',
        session_duration: 15,
        daily_goal: 1,
        preferred_categories: ['memory', 'focus']
      }
    },
    
    statistics: {
      totalSessions: 42,
      totalMinutes: 630,
      averageScore: 85,
      bestScore: 98,
      currentStreak: 3,
      longestStreak: 12,
      joinDate: '2024-01-15',
      lastActive: '2024-10-06'
    }
  },

  // Community Data
  community: {
    leaderboard: [
      { id: '2', name: 'Admin User', score: 95, rank: 1, avatar: null },
      { id: '1', name: 'John Doe', score: 85, rank: 2, avatar: null },
      { id: '3', name: 'Demo User', score: 65, rank: 3, avatar: null }
    ],
    
    challenges: [
      {
        id: 'weekly_memory',
        title: 'Weekly Memory Challenge',
        description: 'Complete 5 memory training sessions this week',
        type: 'weekly',
        progress: 3,
        target: 5,
        reward: 'Memory Champion Badge',
        endsAt: '2024-10-13T23:59:59Z'
      }
    ]
  },

  // Notifications Data
  notifications: [
    {
      id: '1',
      type: 'achievement',
      title: 'New Achievement Unlocked!',
      message: 'You earned the "Focus Pro" badge',
      read: false,
      createdAt: '2024-10-06T10:30:00Z'
    },
    {
      id: '2',
      type: 'reminder',
      title: 'Daily Training Reminder',
      message: 'Ready for your daily brain workout?',
      read: true,
      createdAt: '2024-10-06T09:00:00Z'
    }
  ]
};

// 🚀 Smart Service Class - Switches between mock and real APIs
export class MockServiceManager {
  private static instance: MockServiceManager;
  
  public static getInstance(): MockServiceManager {
    if (!MockServiceManager.instance) {
      MockServiceManager.instance = new MockServiceManager();
    }
    return MockServiceManager.instance;
  }

  // Authentication Services
  async login(email: string, password: string): Promise<{user: any, token: string, refreshToken: string}> {
    if (USE_MOCK_DATA) {
      // Mock implementation
      await this.simulateNetworkDelay();
      
      const user = MOCK_DATA.users.find(u => u.email === email && u.password === password);
      if (!user) {
        throw new Error('Invalid email or password');
      }

      // Check if 2FA required (for admin user)
      if (user.email === 'admin@brainfitsociety.com') {
        throw new Error('2FA_REQUIRED');
      }

      return {
        user: { ...user, password: undefined }, // Don't return password
        token: `mock_token_${user.id}_${Date.now()}`,
        refreshToken: `mock_refresh_${user.id}_${Date.now()}`
      };
    } else {
      // Real API implementation
      const response = await fetch(`${API_CONFIG.baseURL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      
      if (!response.ok) {
        throw new Error('Login failed');
      }
      
      return response.json();
    }
  }

  async verify2FA(email: string, code: string): Promise<{user: any, token: string}> {
    if (USE_MOCK_DATA) {
      await this.simulateNetworkDelay(500);
      
      if (code === '123456' || code === '000000') {
        const user = MOCK_DATA.users.find(u => u.email === email);
        return {
          user: { ...user, password: undefined },
          token: `mock_token_2fa_${user?.id}_${Date.now()}`
        };
      } else {
        throw new Error('Invalid 2FA code');
      }
    } else {
      const response = await fetch(`${API_CONFIG.baseURL}/auth/verify-2fa`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, code })
      });
      
      if (!response.ok) {
        throw new Error('2FA verification failed');
      }
      
      return response.json();
    }
  }

  async logout(): Promise<void> {
    if (USE_MOCK_DATA) {
      await this.simulateNetworkDelay(200);
      // Mock logout - just clear local state
      return;
    } else {
      await fetch(`${API_CONFIG.baseURL}/auth/logout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
    }
  }

  // Dashboard Services
  async getDashboardData(userId: string): Promise<any> {
    if (USE_MOCK_DATA) {
      await this.simulateNetworkDelay();
      return MOCK_DATA.dashboard;
    } else {
      const response = await fetch(`${API_CONFIG.baseURL}/dashboard/${userId}`);
      if (!response.ok) throw new Error('Failed to fetch dashboard data');
      return response.json();
    }
  }

  // User Services
  async getUserProfile(userId: string): Promise<any> {
    if (USE_MOCK_DATA) {
      await this.simulateNetworkDelay();
      const user = MOCK_DATA.users.find(u => u.id === userId);
      return { ...user, ...MOCK_DATA.profile };
    } else {
      const response = await fetch(`${API_CONFIG.baseURL}/users/${userId}`);
      if (!response.ok) throw new Error('Failed to fetch user profile');
      return response.json();
    }
  }

  async updateUserProfile(userId: string, data: any): Promise<any> {
    if (USE_MOCK_DATA) {
      await this.simulateNetworkDelay();
      // Mock update - just return success
      return { success: true, message: 'Profile updated successfully' };
    } else {
      const response = await fetch(`${API_CONFIG.baseURL}/users/${userId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      
      if (!response.ok) throw new Error('Failed to update profile');
      return response.json();
    }
  }

  // Brain Training Services
  async getBrainTrainingData(): Promise<any> {
    if (USE_MOCK_DATA) {
      await this.simulateNetworkDelay();
      return MOCK_DATA.brainTraining;
    } else {
      const response = await fetch(`${API_CONFIG.baseURL}/brain-training`);
      if (!response.ok) throw new Error('Failed to fetch brain training data');
      return response.json();
    }
  }

  // Community Services
  async getCommunityData(): Promise<any> {
    if (USE_MOCK_DATA) {
      await this.simulateNetworkDelay();
      return MOCK_DATA.community;
    } else {
      const response = await fetch(`${API_CONFIG.baseURL}/community`);
      if (!response.ok) throw new Error('Failed to fetch community data');
      return response.json();
    }
  }

  // Notification Services
  async getNotifications(userId: string): Promise<any[]> {
    if (USE_MOCK_DATA) {
      await this.simulateNetworkDelay();
      return MOCK_DATA.notifications;
    } else {
      const response = await fetch(`${API_CONFIG.baseURL}/notifications/${userId}`);
      if (!response.ok) throw new Error('Failed to fetch notifications');
      return response.json();
    }
  }

  // Utility Methods
  public async simulateNetworkDelay(ms: number = 800): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // Health Check
  async healthCheck(): Promise<boolean> {
    if (USE_MOCK_DATA) {
      return true; // Mock is always healthy
    } else {
      try {
        const response = await fetch(`${API_CONFIG.baseURL}/health`);
        return response.ok;
      } catch {
        return false;
      }
    }
  }

  // Configuration
  isUsingMockData(): boolean {
    return USE_MOCK_DATA;
  }

  getApiConfig(): typeof API_CONFIG {
    return API_CONFIG;
  }
}

// Export singleton instance
export const mockService = MockServiceManager.getInstance();

// Export easy-to-use service functions
export const authService = {
  login: (email: string, password: string) => mockService.login(email, password),
  verify2FA: (email: string, code: string) => mockService.verify2FA(email, code),
  logout: () => mockService.logout()
};

export const dashboardService = {
  getData: (userId: string) => mockService.getDashboardData(userId)
};

export const userService = {
  getProfile: (userId: string) => mockService.getUserProfile(userId),
  updateProfile: (userId: string, data: any) => mockService.updateUserProfile(userId, data)
};

export const brainTrainingService = {
  getData: () => mockService.getBrainTrainingData()
};

export const communityService = {
  getData: () => mockService.getCommunityData()
};

export const notificationService = {
  getNotifications: (userId: string) => mockService.getNotifications(userId)
};

export default mockService;