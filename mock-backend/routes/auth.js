/**
 * Authentication Routes for Mock Backend
 */

const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
const router = express.Router();

const { db } = require('../database');
const { JWT_SECRET, simulateDelay, simulateRandomErrors } = require('../middleware');

// Add realistic delays and occasional errors
router.use(simulateDelay(200, 1000));
router.use(simulateRandomErrors(0.02)); // 2% error rate

/**
 * User Login
 * POST /api/auth/login
 */
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        error: 'Email and password are required',
        code: 'MISSING_CREDENTIALS'
      });
    }

    const user = db.getUserByEmail(email);
    if (!user) {
      return res.status(401).json({
        success: false,
        error: 'Invalid email or password',
        code: 'INVALID_CREDENTIALS'
      });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        error: 'Invalid email or password',
        code: 'INVALID_CREDENTIALS'
      });
    }

    // Check if 2FA is required
    if (user.has2FA) {
      // Create temporary session for 2FA verification
      const tempSessionId = uuidv4();
      db.createSession(tempSessionId, {
        userId: user.id,
        email: user.email,
        step: '2fa_required',
        createdAt: new Date().toISOString(),
        expiresAt: new Date(Date.now() + 10 * 60 * 1000).toISOString() // 10 minutes
      });

      return res.json({
        success: true,
        requires2FA: true,
        tempSessionId,
        user2FAMethod: 'totp',
        message: '2FA verification required'
      });
    }

    // Generate JWT tokens
    const accessToken = jwt.sign(
      { 
        userId: user.id, 
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName
      },
      JWT_SECRET,
      { expiresIn: '1h' }
    );

    const refreshToken = jwt.sign(
      { userId: user.id, type: 'refresh' },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    // Create session
    const sessionId = uuidv4();
    db.createSession(sessionId, {
      userId: user.id,
      email: user.email,
      loginAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString() // 7 days
    });

    // Remove sensitive data from response
    const { password: _, ...safeUser } = user;

    res.json({
      success: true,
      message: 'Login successful',
      data: {
        user: safeUser,
        tokens: {
          accessToken,
          refreshToken,
          tokenType: 'Bearer',
          expiresIn: 3600,
          expiresAt: new Date(Date.now() + 3600000).toISOString()
        },
        session: {
          sessionId,
          expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
        }
      }
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      code: 'INTERNAL_ERROR'
    });
  }
});

/**
 * 2FA Verification
 * POST /api/auth/verify-2fa
 */
router.post('/verify-2fa', async (req, res) => {
  try {
    const { tempSessionId, code, method = 'totp' } = req.body;

    if (!tempSessionId || !code) {
      return res.status(400).json({
        success: false,
        error: 'Session ID and verification code are required',
        code: 'MISSING_PARAMETERS'
      });
    }

    const session = db.getSession(tempSessionId);
    if (!session || session.step !== '2fa_required') {
      return res.status(401).json({
        success: false,
        error: 'Invalid or expired session',
        code: 'INVALID_SESSION'
      });
    }

    // Check if session is expired
    if (new Date() > new Date(session.expiresAt)) {
      db.deleteSession(tempSessionId);
      return res.status(401).json({
        success: false,
        error: 'Session expired',
        code: 'SESSION_EXPIRED'
      });
    }

    // Validate 2FA code (mock validation)
    const validCodes = ['123456', '000000'];
    const isValidCode = validCodes.includes(code) || (code.length === 6 && code.endsWith('42'));

    if (!isValidCode) {
      return res.status(401).json({
        success: false,
        error: 'Invalid verification code',
        code: 'INVALID_2FA_CODE'
      });
    }

    // Get user and complete login
    const user = db.getUserById(session.userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found',
        code: 'USER_NOT_FOUND'
      });
    }

    // Generate JWT tokens
    const accessToken = jwt.sign(
      { 
        userId: user.id, 
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName
      },
      JWT_SECRET,
      { expiresIn: '1h' }
    );

    const refreshToken = jwt.sign(
      { userId: user.id, type: 'refresh' },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    // Create new session and delete temp session
    const sessionId = uuidv4();
    db.createSession(sessionId, {
      userId: user.id,
      email: user.email,
      loginAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
    });
    
    db.deleteSession(tempSessionId);

    // Remove sensitive data from response
    const { password: _, ...safeUser } = user;

    res.json({
      success: true,
      message: '2FA verification successful',
      data: {
        user: safeUser,
        tokens: {
          accessToken,
          refreshToken,
          tokenType: 'Bearer',
          expiresIn: 3600,
          expiresAt: new Date(Date.now() + 3600000).toISOString()
        },
        session: {
          sessionId,
          expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
        }
      }
    });

  } catch (error) {
    console.error('2FA verification error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      code: 'INTERNAL_ERROR'
    });
  }
});

/**
 * Resend 2FA Code
 * POST /api/auth/resend-2fa
 */
router.post('/resend-2fa', async (req, res) => {
  try {
    const { tempSessionId, method = 'totp' } = req.body;

    const session = db.getSession(tempSessionId);
    if (!session || session.step !== '2fa_required') {
      return res.status(401).json({
        success: false,
        error: 'Invalid session',
        code: 'INVALID_SESSION'
      });
    }

    // In a real system, you would send the code via SMS/email
    console.log(`🔑 2FA code sent to user ${session.email} via ${method}`);
    console.log('Valid codes: 123456, 000000, or any 6-digit code ending in "42"');

    res.json({
      success: true,
      message: `Verification code sent via ${method}`,
      data: {
        method,
        expiresIn: 600 // 10 minutes
      }
    });

  } catch (error) {
    console.error('Resend 2FA error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      code: 'INTERNAL_ERROR'
    });
  }
});

/**
 * OLD Registration endpoint - replaced with multi-step registration below
 * Kept as reference but not active
 */
/*
router.post('/register-old', async (req, res) => {
  // ... old registration code moved to new multi-step flow
});
*/

/**
 * Get Current User
 * GET /api/auth/me
 */
router.get('/me', (req, res) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        error: 'Access token required',
        code: 'TOKEN_REQUIRED'
      });
    }

    jwt.verify(token, JWT_SECRET, (err, decoded) => {
      if (err) {
        return res.status(403).json({
          success: false,
          error: 'Invalid or expired token',
          code: 'TOKEN_INVALID'
        });
      }

      const user = db.getUserById(decoded.userId);
      if (!user) {
        return res.status(404).json({
          success: false,
          error: 'User not found',
          code: 'USER_NOT_FOUND'
        });
      }

      // Remove sensitive data from response
      const { password: _, ...safeUser } = user;

      res.json({
        success: true,
        data: {
          user: safeUser
        }
      });
    });

  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      code: 'INTERNAL_ERROR'
    });
  }
});

/**
 * Logout
 * POST /api/auth/logout
 */
router.post('/logout', (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    const { sessionId } = req.body;
    
    // Extract token from Authorization header
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.substring(7);
      
      try {
        // Verify and decode token to get user info
        const decoded = jwt.verify(token, JWT_SECRET);
        const userId = decoded.userId;
        
        // Clear all user sessions for complete logout
        db.clearUserSessions(userId);
        
        console.log(`🚪 User ${userId} logged out - all sessions cleared`);
        
      } catch (tokenError) {
        console.log('⚠️ Invalid token during logout, proceeding with session cleanup');
      }
    }
    
    // Also clear specific session if provided
    if (sessionId) {
      db.deleteSession(sessionId);
      console.log(`🗑️ Session ${sessionId} deleted`);
    }

    res.json({
      success: true,
      message: 'Logged out successfully',
      data: {
        redirectTo: '/login'
      }
    });

  } catch (error) {
    console.error('Logout error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      code: 'INTERNAL_ERROR'
    });
  }
});

/**
 * Refresh Token
 * POST /api/auth/refresh-token
 */
router.post('/refresh-token', (req, res) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(401).json({
        success: false,
        error: 'Refresh token required',
        code: 'REFRESH_TOKEN_REQUIRED'
      });
    }

    jwt.verify(refreshToken, JWT_SECRET, (err, decoded) => {
      if (err) {
        return res.status(403).json({
          success: false,
          error: 'Invalid or expired refresh token',
          code: 'REFRESH_TOKEN_INVALID'
        });
      }

      const user = db.getUserById(decoded.userId);
      if (!user) {
        return res.status(404).json({
          success: false,
          error: 'User not found',
          code: 'USER_NOT_FOUND'
        });
      }

      // Generate new access token
      const accessToken = jwt.sign(
        { 
          userId: user.id, 
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName
        },
        JWT_SECRET,
        { expiresIn: '1h' }
      );

      res.json({
        success: true,
        message: 'Token refreshed successfully',
        data: {
          accessToken,
          tokenType: 'Bearer',
          expiresIn: 3600,
          expiresAt: new Date(Date.now() + 3600000).toISOString()
        }
      });
    });

  } catch (error) {
    console.error('Refresh token error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      code: 'INTERNAL_ERROR'
    });
  }
});

/**
 * Forgot Password
 * POST /api/auth/forgot-password
 */
router.post('/forgot-password', async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        error: 'Email is required',
        code: 'EMAIL_REQUIRED'
      });
    }

    const user = db.getUserByEmail(email);
    
    // Always return success to prevent email enumeration
    // In production, send actual email via service like SendGrid
    const resetToken = uuidv4();
    const resetCode = Math.floor(100000 + Math.random() * 900000).toString(); // 6-digit code

    if (user) {
      // Store reset token with expiration
      db.storeResetToken(user.id, {
        token: resetToken,
        code: resetCode,
        email: user.email,
        expiresAt: new Date(Date.now() + 30 * 60 * 1000).toISOString(), // 30 minutes
        createdAt: new Date().toISOString()
      });

      console.log(`📧 Password reset requested for ${email}`);
      console.log(`🔑 Reset code: ${resetCode} (valid for 30 minutes)`);
      console.log(`🎫 Reset token: ${resetToken}`);
    }

    res.json({
      success: true,
      message: 'If an account with this email exists, a password reset code has been sent.',
      data: {
        // In development, return the code for testing
        resetCode: process.env.NODE_ENV === 'development' ? resetCode : undefined
      }
    });

  } catch (error) {
    console.error('Forgot password error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      code: 'INTERNAL_ERROR'
    });
  }
});

/**
 * Verify Reset Code
 * POST /api/auth/verify-reset-code
 */
router.post('/verify-reset-code', async (req, res) => {
  try {
    const { email, code } = req.body;

    if (!email || !code) {
      return res.status(400).json({
        success: false,
        error: 'Email and reset code are required',
        code: 'MISSING_FIELDS'
      });
    }

    const user = db.getUserByEmail(email);
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'Invalid reset code',
        code: 'INVALID_RESET_CODE'
      });
    }

    const resetData = db.getResetToken(user.id);
    if (!resetData || resetData.code !== code) {
      return res.status(400).json({
        success: false,
        error: 'Invalid reset code',
        code: 'INVALID_RESET_CODE'
      });
    }

    // Check expiration
    if (new Date() > new Date(resetData.expiresAt)) {
      db.deleteResetToken(user.id);
      return res.status(400).json({
        success: false,
        error: 'Reset code has expired',
        code: 'RESET_CODE_EXPIRED'
      });
    }

    res.json({
      success: true,
      message: 'Reset code verified successfully',
      data: {
        resetToken: resetData.token
      }
    });

  } catch (error) {
    console.error('Verify reset code error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      code: 'INTERNAL_ERROR'
    });
  }
});

/**
 * Reset Password
 * POST /api/auth/reset-password
 */
router.post('/reset-password', async (req, res) => {
  try {
    const { resetToken, newPassword } = req.body;

    if (!resetToken || !newPassword) {
      return res.status(400).json({
        success: false,
        error: 'Reset token and new password are required',
        code: 'MISSING_FIELDS'
      });
    }

    if (newPassword.length < 8) {
      return res.status(400).json({
        success: false,
        error: 'Password must be at least 8 characters long',
        code: 'PASSWORD_TOO_SHORT'
      });
    }

    // Find user by reset token
    const users = db.getAllUsers();
    let targetUser = null;
    let resetData = null;

    for (const user of users) {
      const userResetData = db.getResetToken(user.id);
      if (userResetData && userResetData.token === resetToken) {
        targetUser = user;
        resetData = userResetData;
        break;
      }
    }

    if (!targetUser || !resetData) {
      return res.status(400).json({
        success: false,
        error: 'Invalid or expired reset token',
        code: 'INVALID_RESET_TOKEN'
      });
    }

    // Check expiration
    if (new Date() > new Date(resetData.expiresAt)) {
      db.deleteResetToken(targetUser.id);
      return res.status(400).json({
        success: false,
        error: 'Reset token has expired',
        code: 'RESET_TOKEN_EXPIRED'
      });
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update user password
    db.updateUser(targetUser.id, {
      password: hashedPassword,
      updatedAt: new Date().toISOString()
    });

    // Delete reset token
    db.deleteResetToken(targetUser.id);

    // Invalidate all sessions for security
    db.clearUserSessions(targetUser.id);

    res.json({
      success: true,
      message: 'Password reset successfully'
    });

  } catch (error) {
    console.error('Reset password error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      code: 'INTERNAL_ERROR'
    });
  }
});

/**
 * Registration Step 1: Create Account
 * POST /api/auth/register
 */
router.post('/register', async (req, res) => {
  try {
    const { email, password, firstName, lastName, dateOfBirth } = req.body;

    // Validation
    if (!email || !password || !firstName || !lastName) {
      return res.status(400).json({
        success: false,
        error: 'Email, password, first name, and last name are required',
        code: 'MISSING_REQUIRED_FIELDS'
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        error: 'Password must be at least 8 characters long',
        code: 'PASSWORD_TOO_SHORT'
      });
    }

    // Check if user already exists
    const existingUser = db.getUserByEmail(email);
    if (existingUser) {
      return res.status(409).json({
        success: false,
        error: 'An account with this email already exists',
        code: 'USER_ALREADY_EXISTS'
      });
    }

    // Generate verification code
    const verificationCode = Math.floor(100000 + Math.random() * 900000).toString(); // 6-digit code
    console.log(`Generated verification code for ${email}: ${verificationCode}`);
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create pending user
    const userId = `user-${uuidv4()}`;
    const pendingUser = {
      id: userId,
      email,
      password: hashedPassword,
      firstName,
      lastName,
      dateOfBirth,
      verificationCode,
      isEmailVerified: false,
      registrationStep: 'email_verification',
      createdAt: new Date().toISOString(),
      verificationExpiresAt: new Date(Date.now() + 30 * 60 * 1000).toISOString() // 30 minutes
    };

    db.storePendingUser(userId, pendingUser);

    console.log(`📧 Registration verification code for ${email}: ${verificationCode}`);

    res.status(201).json({
      success: true,
      message: 'Account created successfully. Please verify your email.',
      data: {
        userId,
        email,
        firstName,
        lastName,
        registrationStep: 'email_verification',
        // In development, return the code for testing
        verificationCode: process.env.NODE_ENV === 'development' ? verificationCode : undefined
      }
    });

  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      code: 'INTERNAL_ERROR'
    });
  }
});

/**
 * Registration Step 2: Verify Email
 * POST /api/auth/verify-email
 */
router.post('/verify-email', async (req, res) => {
  try {
    const { userId, verificationCode } = req.body;

    if (!userId || !verificationCode) {
      return res.status(400).json({
        success: false,
        error: 'User ID and verification code are required',
        code: 'MISSING_FIELDS'
      });
    }

    const pendingUser = db.getPendingUser(userId);
    if (!pendingUser) {
      return res.status(404).json({
        success: false,
        error: 'Registration not found or expired',
        code: 'REGISTRATION_NOT_FOUND'
      });
    }

    console.log('🔍 Verification attempt:', {
      userId,
      providedCode: verificationCode,
      storedCode: pendingUser.verificationCode,
      isMatch: pendingUser.verificationCode === verificationCode
    });

    if (pendingUser.verificationCode !== verificationCode) {
      // Allow test codes for easier testing
      const testCodes = ['123456', '000000'];
      const isTestCode = testCodes.includes(verificationCode);
      
      console.log('🧪 Test code check:', { verificationCode, isTestCode, testCodes });
      
      if (!isTestCode) {
        return res.status(400).json({
          success: false,
          error: 'Invalid verification code',
          code: 'INVALID_VERIFICATION_CODE'
        });
      }
    }

    // Check expiration
    if (new Date() > new Date(pendingUser.verificationExpiresAt)) {
      db.deletePendingUser(userId);
      return res.status(400).json({
        success: false,
        error: 'Verification code has expired',
        code: 'VERIFICATION_CODE_EXPIRED'
      });
    }

    // Move to next step
    db.updatePendingUser(userId, {
      isEmailVerified: true,
      registrationStep: 'profile_setup',
      updatedAt: new Date().toISOString()
    });

    res.json({
      success: true,
      message: 'Email verified successfully',
      data: {
        userId,
        registrationStep: 'profile_setup'
      }
    });

  } catch (error) {
    console.error('Verify email error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      code: 'INTERNAL_ERROR'
    });
  }
});

/**
 * Registration Step 3: Complete Profile
 * POST /api/auth/complete-profile
 */
router.post('/complete-profile', async (req, res) => {
  try {
    const { 
      userId, 
      avatar, 
      timezone = 'UTC', 
      language = 'en',
      theme = 'light',
      notificationPreferences = {} 
    } = req.body;

    if (!userId) {
      return res.status(400).json({
        success: false,
        error: 'User ID is required',
        code: 'USER_ID_REQUIRED'
      });
    }

    const pendingUser = db.getPendingUser(userId);
    if (!pendingUser || !pendingUser.isEmailVerified) {
      return res.status(404).json({
        success: false,
        error: 'Registration not found or email not verified',
        code: 'REGISTRATION_INVALID'
      });
    }

    // Create final user account
    const newUser = {
      id: userId,
      email: pendingUser.email,
      password: pendingUser.password,
      firstName: pendingUser.firstName,
      lastName: pendingUser.lastName,
      dateOfBirth: pendingUser.dateOfBirth,
      avatar: avatar || `https://i.pravatar.cc/150?u=${pendingUser.email}`,
      preferences: {
        theme,
        language,
        timezone,
        notifications: {
          push: true,
          email: true,
          ...notificationPreferences
        },
        privacy: {
          profileVisibility: 'friends',
          shareProgress: true,
          allowMessages: true
        }
      },
      brainAge: 25, // Default starting brain age
      level: 1,
      has2FA: false,
      isEmailVerified: true,
      createdAt: pendingUser.createdAt,
      updatedAt: new Date().toISOString()
    };

    // Add user to main database
    db.createUser(newUser);

    // Clean up pending user
    db.deletePendingUser(userId);

    // Generate welcome JWT tokens
    const accessToken = jwt.sign(
      { 
        userId: newUser.id, 
        email: newUser.email,
        firstName: newUser.firstName,
        lastName: newUser.lastName
      },
      JWT_SECRET,
      { expiresIn: '1h' }
    );

    const refreshToken = jwt.sign(
      { userId: newUser.id, type: 'refresh' },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    // Create welcome session
    const sessionId = uuidv4();
    db.createSession(sessionId, {
      userId: newUser.id,
      email: newUser.email,
      loginAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString() // 7 days
    });

    // Remove sensitive data from response
    const { password: _, ...safeUser } = newUser;

    res.status(201).json({
      success: true,
      message: 'Registration completed successfully! Welcome to BrainFit Society!',
      data: {
        user: safeUser,
        tokens: {
          accessToken,
          refreshToken,
          tokenType: 'Bearer',
          expiresIn: 3600,
          expiresAt: new Date(Date.now() + 3600000).toISOString()
        },
        session: {
          sessionId,
          expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
        }
      }
    });

  } catch (error) {
    console.error('Complete profile error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      code: 'INTERNAL_ERROR'
    });
  }
});

module.exports = router;