/**
 * In-Memory Database for Mock Backend
 * 
 * Stores all data in memory with realistic demo data
 */

const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');

// Database collections
const database = {
  users: new Map(),
  sessions: new Map(),
  resetTokens: new Map(),
  pendingUsers: new Map(),
  exercises: new Map(),
  assessments: new Map(),
  userProgress: new Map(),
  posts: new Map(),
  comments: new Map(),
  leaderboards: new Map(),
  challenges: new Map(),
  subscriptions: new Map(),
  notifications: new Map()
};

/**
 * Initialize database with demo data
 */
async function initializeDatabase() {
  console.log('📊 Initializing mock database...');
  
  await initializeUsers();
  initializeExercises();
  initializeAssessments();
  initializeCommunityData();
  initializeSubscriptions();
  initializeNotifications();
  
  console.log('✅ Mock database initialized with demo data');
}

/**
 * Initialize demo users
 */
async function initializeUsers() {
  const users = [
    {
      id: 'user-1',
      email: 'john.doe@example.com',
      password: await bcrypt.hash('password123', 10),
      firstName: 'John',
      lastName: 'Doe',
      avatar: 'https://i.pravatar.cc/150?u=john.doe',
      preferences: {
        theme: 'light',
        notifications: true,
        language: 'en',
        timezone: 'America/New_York'
      },
      brainAge: 28,
      level: 12,
      has2FA: true,
      createdAt: new Date('2024-01-15').toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 'user-2',
      email: 'demo@brainfitsociety.com',
      password: await bcrypt.hash('demo123', 10),
      firstName: 'Demo',
      lastName: 'User',
      avatar: 'https://i.pravatar.cc/150?u=demo.user',
      preferences: {
        theme: 'dark',
        notifications: true,
        language: 'en',
        timezone: 'America/Los_Angeles'
      },
      brainAge: 25,
      level: 15,
      has2FA: true,
      createdAt: new Date('2024-02-01').toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 'user-3',
      email: 'test@example.com',
      password: await bcrypt.hash('test123', 10),
      firstName: 'Test',
      lastName: 'User',
      avatar: 'https://i.pravatar.cc/150?u=test.user',
      preferences: {
        theme: 'light',
        notifications: false,
        language: 'en',
        timezone: 'Europe/London'
      },
      brainAge: 32,
      level: 8,
      has2FA: false,
      createdAt: new Date('2024-03-01').toISOString(),
      updatedAt: new Date().toISOString()
    }
  ];

  users.forEach(user => {
    database.users.set(user.email, user);
    database.users.set(user.id, user); // Allow lookup by ID too
  });
}

/**
 * Initialize brain training exercises
 */
function initializeExercises() {
  const exercises = [
    {
      id: 'exercise-1',
      name: 'N-Back Challenge',
      description: 'Improve working memory by remembering positions and sounds',
      category: 'memory',
      difficulty: 'intermediate',
      duration: 5,
      instructions: [
        'Remember the position of the square',
        'Indicate when current position matches N steps back',
        'Start with 1-back, progress to higher levels'
      ],
      cognitiveSkills: ['working_memory', 'attention', 'processing_speed'],
      isActive: true,
      createdAt: new Date().toISOString()
    },
    {
      id: 'exercise-2',
      name: 'Stroop Task',
      description: 'Test cognitive flexibility and inhibitory control',
      category: 'attention',
      difficulty: 'beginner',
      duration: 3,
      instructions: [
        'Name the color of the word, not the word itself',
        'Be quick but accurate',
        'Ignore the meaning, focus on color'
      ],
      cognitiveSkills: ['attention', 'inhibitory_control', 'processing_speed'],
      isActive: true,
      createdAt: new Date().toISOString()
    },
    {
      id: 'exercise-3',
      name: 'Dual-Task Challenge',
      description: 'Multitasking exercise for attention and working memory',
      category: 'speed',
      difficulty: 'advanced',
      duration: 7,
      instructions: [
        'Perform two tasks simultaneously',
        'Track moving objects while solving math problems',
        'Maintain accuracy in both tasks'
      ],
      cognitiveSkills: ['attention', 'working_memory', 'multitasking'],
      isActive: true,
      createdAt: new Date().toISOString()
    }
  ];

  exercises.forEach(exercise => {
    database.exercises.set(exercise.id, exercise);
  });
}

/**
 * Initialize cognitive assessments
 */
function initializeAssessments() {
  const assessments = [
    {
      id: 'assessment-1',
      name: 'Comprehensive Cognitive Battery',
      description: 'Complete assessment of all cognitive domains',
      estimatedDuration: 20,
      domains: ['memory', 'attention', 'speed', 'flexibility', 'reasoning'],
      tests: [
        { name: 'Working Memory Span', duration: 5 },
        { name: 'Attention Network Test', duration: 4 },
        { name: 'Processing Speed Task', duration: 3 },
        { name: 'Cognitive Flexibility Test', duration: 4 },
        { name: 'Fluid Reasoning Test', duration: 4 }
      ],
      isActive: true,
      createdAt: new Date().toISOString()
    }
  ];

  assessments.forEach(assessment => {
    database.assessments.set(assessment.id, assessment);
  });
}

/**
 * Initialize community data
 */
function initializeCommunityData() {
  // Community posts
  const posts = [
    {
      id: 'post-1',
      authorId: 'user-2',
      type: 'achievement',
      title: '12-Day Training Streak!',
      content: 'Just hit my 12-day training streak! Feeling amazing and my cognitive scores are improving daily. The N-Back challenge is my favorite! 🧠💪',
      likesCount: 23,
      commentsCount: 5,
      sharesCount: 3,
      isLiked: false,
      tags: ['streak', 'achievement', 'n-back', 'memory'],
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString()
    },
    {
      id: 'post-2',
      authorId: 'user-1',
      type: 'progress',
      title: 'Brain Age Improvement!',
      content: 'My brain age dropped from 35 to 28 in just 4 weeks! The attention training exercises are really working. Anyone have tips for speed exercises?',
      likesCount: 18,
      commentsCount: 7,
      sharesCount: 1,
      isLiked: true,
      tags: ['progress', 'brain-age', 'attention', 'speed'],
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString()
    }
  ];

  posts.forEach(post => {
    database.posts.set(post.id, post);
  });

  // Challenges
  const challenges = [
    {
      id: 'challenge-1',
      name: 'Memory Marathon',
      description: 'A 7-day intensive memory training challenge',
      type: 'individual',
      category: 'memory',
      difficulty: 'intermediate',
      duration: 7,
      participantCount: 47,
      completionCount: 12,
      status: 'active',
      startDate: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
      endDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 5).toISOString(),
      rewards: {
        points: 500,
        badges: ['memory-master', 'consistent-learner']
      }
    }
  ];

  challenges.forEach(challenge => {
    database.challenges.set(challenge.id, challenge);
  });
}

/**
 * Initialize subscription data
 */
function initializeSubscriptions() {
  const plans = [
    {
      id: 'free',
      name: 'Free',
      price: 0,
      interval: 'month',
      features: ['Basic exercises', 'Progress tracking', 'Community access'],
      limits: { dailyExercises: 3, assessmentsPerMonth: 1 }
    },
    {
      id: 'premium',
      name: 'Premium',
      price: 9.99,
      interval: 'month',
      features: ['Unlimited exercises', 'Advanced analytics', 'Personalized training', 'Priority support'],
      limits: {}
    },
    {
      id: 'premium-yearly',
      name: 'Premium (Yearly)',
      price: 99.99,
      interval: 'year',
      features: ['Unlimited exercises', 'Advanced analytics', 'Personalized training', 'Priority support', '2 months free'],
      limits: {}
    }
  ];

  plans.forEach(plan => {
    database.subscriptions.set(plan.id, plan);
  });
}

/**
 * Initialize notifications
 */
function initializeNotifications() {
  // Notifications will be generated dynamically based on user activities
  console.log('📬 Notification system ready');
}

/**
 * Database query helpers
 */
const db = {
  // Users
  getAllUsers: () => Array.from(database.users.values()),
  getUserByEmail: (email) => database.users.get(email),
  getUserById: (id) => database.users.get(id),
  createUser: (user) => {
    database.users.set(user.email, user);
    database.users.set(user.id, user);
  },
  updateUser: (id, updates) => {
    const user = database.users.get(id);
    if (user) {
      Object.assign(user, updates);
      database.users.set(user.email, user);
      database.users.set(user.id, user);
    }
    return user;
  },

  // Sessions
  createSession: (sessionId, data) => database.sessions.set(sessionId, data),
  getSession: (sessionId) => database.sessions.get(sessionId),
  deleteSession: (sessionId) => database.sessions.delete(sessionId),
  clearUserSessions: (userId) => {
    for (const [sessionId, session] of database.sessions) {
      if (session.userId === userId) {
        database.sessions.delete(sessionId);
      }
    }
  },

  // Reset tokens
  storeResetToken: (userId, data) => database.resetTokens.set(userId, data),
  getResetToken: (userId) => database.resetTokens.get(userId),
  deleteResetToken: (userId) => database.resetTokens.delete(userId),

  // Pending users (for registration)
  storePendingUser: (userId, data) => database.pendingUsers.set(userId, data),
  getPendingUser: (userId) => database.pendingUsers.get(userId),
  updatePendingUser: (userId, updates) => {
    const user = database.pendingUsers.get(userId);
    if (user) {
      Object.assign(user, updates);
      database.pendingUsers.set(userId, user);
    }
    return user;
  },
  deletePendingUser: (userId) => database.pendingUsers.delete(userId),

  // Exercises
  getAllExercises: () => Array.from(database.exercises.values()),
  getExercise: (id) => database.exercises.get(id),
  
  // Assessments
  getAllAssessments: () => Array.from(database.assessments.values()),
  getAssessment: (id) => database.assessments.get(id),

  // Posts
  getAllPosts: () => Array.from(database.posts.values()),
  getPost: (id) => database.posts.get(id),
  createPost: (post) => database.posts.set(post.id, post),
  updatePost: (id, updates) => {
    const post = database.posts.get(id);
    if (post) {
      Object.assign(post, updates);
      database.posts.set(id, post);
    }
    return post;
  },

  // Challenges
  getAllChallenges: () => Array.from(database.challenges.values()),
  getChallenge: (id) => database.challenges.get(id),

  // Subscriptions
  getAllSubscriptionPlans: () => Array.from(database.subscriptions.values()),
  getSubscriptionPlan: (id) => database.subscriptions.get(id)
};

module.exports = {
  initializeDatabase,
  database,
  db
};