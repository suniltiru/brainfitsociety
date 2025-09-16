/**
 * AuthService
 * 
 * Enterprise-level authentication service with token management,
 * session handling, and comprehensive security features
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { BaseService } from '../BaseService';
import { 
  ApiResponse, 
  LoginRequest, 
  LoginResponse, 
  RefreshTokenRequest, 
  RefreshTokenResponse,
  User,
  AuthTokens,
  SessionInfo 
} from '../../types/api.types';
import { ConfigManager } from '../../config/ConfigManager';

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  acceptTerms: boolean;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  token: string;
  newPassword: string;
  confirmPassword: string;
}

export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export class AuthService extends BaseService {
  private static instance: AuthService;
  private currentUser: User | null = null;
  private tokens: AuthTokens | null = null;
  private refreshTimer: NodeJS.Timeout | null = null;

  constructor() {
    super('Auth');
    this.initializeTokenRefresh();
  }

  // Singleton pattern
  public static getInstance(): AuthService {
    if (!AuthService.instance) {
      AuthService.instance = new AuthService();
    }
    return AuthService.instance;
  }

  protected getEndpoint(): string {
    return 'auth';
  }

  // ===============================
  // AUTHENTICATION METHODS
  // ===============================

  public async login(credentials: LoginRequest): Promise<ApiResponse<LoginResponse>> {
    try {
      this.logger.info('Login attempt', { email: credentials.email });

      // Validate input
      this.validateRequired(credentials, ['email', 'password']);

      // Demo/development mode
      if (ConfigManager.isDevelopment() && this.isDemoCredentials(credentials)) {
        return await this.handleDemoLogin(credentials);
      }

      // Real API call
      const response = await this.httpClient.post<LoginResponse>('/auth/login', credentials);

      if (response.success && response.data) {
        await this.handleSuccessfulLogin(response.data);
      }

      return response;

    } catch (error) {
      this.logger.error('Login failed', { 
        email: credentials.email, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      });
      return this.handleError(error, 'login');
    }
  }

  public async register(userData: RegisterRequest): Promise<ApiResponse<LoginResponse>> {
    try {
      this.logger.info('Registration attempt', { email: userData.email });

      // Validate input
      this.validateRequired(userData, ['email', 'password', 'firstName', 'lastName']);
      this.validatePassword(userData.password);
      this.validateEmail(userData.email);

      if (!userData.acceptTerms) {
        throw new Error('Terms and conditions must be accepted');
      }

      const response = await this.httpClient.post<LoginResponse>('/auth/register', userData);

      if (response.success && response.data) {
        await this.handleSuccessfulLogin(response.data);
      }

      return response;

    } catch (error) {
      this.logger.error('Registration failed', { 
        email: userData.email, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      });
      return this.handleError(error, 'register');
    }
  }

  public async logout(): Promise<ApiResponse<void>> {
    try {
      this.logger.info('Logout initiated');

      // Clear refresh timer
      if (this.refreshTimer) {
        clearTimeout(this.refreshTimer);
        this.refreshTimer = null;
      }

      // Call logout endpoint if we have a valid token
      if (this.tokens?.accessToken) {
        await this.httpClient.post<void>('/auth/logout', {
          refreshToken: this.tokens.refreshToken
        });
      }

      // Clear local storage
      await this.clearAuthData();

      this.logger.info('Logout completed successfully');
      return this.createSuccessResponse(undefined, 'Logged out successfully');

    } catch (error) {
      // Even if the API call fails, clear local data
      await this.clearAuthData();
      
      this.logger.error('Logout error', { 
        error: error instanceof Error ? error.message : 'Unknown error' 
      });
      
      // Return success anyway since local cleanup succeeded
      return this.createSuccessResponse(undefined, 'Logged out locally');
    }
  }

  public async refreshToken(): Promise<ApiResponse<AuthTokens>> {
    try {
      if (!this.tokens?.refreshToken) {
        throw new Error('No refresh token available');
      }

      this.logger.debug('Refreshing access token');

      const request: RefreshTokenRequest = {
        refreshToken: this.tokens.refreshToken
      };

      const response = await this.httpClient.post<RefreshTokenResponse>('/auth/refresh', request);

      if (response.success && response.data) {
        this.tokens = response.data.tokens;
        await this.saveTokens(this.tokens);
        this.scheduleTokenRefresh();
        
        this.logger.info('Token refreshed successfully');
      }

      return {
        success: response.success,
        data: response.data?.tokens,
        message: response.message,
        error: response.error,
        meta: response.meta
      };

    } catch (error) {
      this.logger.error('Token refresh failed', { 
        error: error instanceof Error ? error.message : 'Unknown error' 
      });
      
      // If refresh fails, logout user
      await this.logout();
      
      return this.handleError(error, 'refreshToken');
    }
  }

  // ===============================
  // PASSWORD MANAGEMENT
  // ===============================

  public async forgotPassword(request: ForgotPasswordRequest): Promise<ApiResponse<void>> {
    try {
      this.validateEmail(request.email);
      
      this.logger.info('Password reset requested', { email: request.email });
      
      return await this.httpClient.post<void>('/auth/forgot-password', request);
    } catch (error) {
      return this.handleError(error, 'forgotPassword');
    }
  }

  public async resetPassword(request: ResetPasswordRequest): Promise<ApiResponse<void>> {
    try {
      this.validateRequired(request, ['token', 'newPassword', 'confirmPassword']);
      this.validatePassword(request.newPassword);
      
      if (request.newPassword !== request.confirmPassword) {
        throw new Error('Passwords do not match');
      }
      
      this.logger.info('Password reset attempt');
      
      return await this.httpClient.post<void>('/auth/reset-password', request);
    } catch (error) {
      return this.handleError(error, 'resetPassword');
    }
  }

  public async changePassword(request: ChangePasswordRequest): Promise<ApiResponse<void>> {
    try {
      this.validateRequired(request, ['currentPassword', 'newPassword', 'confirmPassword']);
      this.validatePassword(request.newPassword);
      
      if (request.newPassword !== request.confirmPassword) {
        throw new Error('New passwords do not match');
      }
      
      this.logger.info('Password change attempt');
      
      return await this.httpClient.post<void>('/auth/change-password', request);
    } catch (error) {
      return this.handleError(error, 'changePassword');
    }
  }

  // ===============================
  // USER MANAGEMENT
  // ===============================

  public async getCurrentUser(): Promise<ApiResponse<User>> {
    try {
      if (this.currentUser) {
        return this.createSuccessResponse(this.currentUser);
      }

      const response = await this.httpClient.get<User>('/auth/me');
      
      if (response.success && response.data) {
        this.currentUser = response.data;
      }

      return response;
    } catch (error) {
      return this.handleError(error, 'getCurrentUser');
    }
  }

  public async updateProfile(updates: Partial<User>): Promise<ApiResponse<User>> {
    try {
      const response = await this.httpClient.patch<User>('/auth/profile', updates);
      
      if (response.success && response.data) {
        this.currentUser = response.data;
      }

      return response;
    } catch (error) {
      return this.handleError(error, 'updateProfile');
    }
  }

  // ===============================
  // SESSION MANAGEMENT
  // ===============================

  public async getActiveSessions(): Promise<ApiResponse<SessionInfo[]>> {
    try {
      return await this.httpClient.get<SessionInfo[]>('/auth/sessions');
    } catch (error) {
      return this.handleError(error, 'getActiveSessions');
    }
  }

  public async revokeSession(sessionId: string): Promise<ApiResponse<void>> {
    try {
      return await this.httpClient.delete<void>(`/auth/sessions/${sessionId}`);
    } catch (error) {
      return this.handleError(error, 'revokeSession');
    }
  }

  public async revokeAllSessions(): Promise<ApiResponse<void>> {
    try {
      return await this.httpClient.delete<void>('/auth/sessions');
    } catch (error) {
      return this.handleError(error, 'revokeAllSessions');
    }
  }

  // ===============================
  // TOKEN & STATE MANAGEMENT
  // ===============================

  public async isAuthenticated(): Promise<boolean> {
    try {
      const token = await AsyncStorage.getItem(ConfigManager.get('auth').tokenKey);
      return !!token;
    } catch {
      return false;
    }
  }

  public async getAccessToken(): Promise<string | null> {
    try {
      return await AsyncStorage.getItem(ConfigManager.get('auth').tokenKey);
    } catch {
      return null;
    }
  }

  public getCurrentUserSync(): User | null {
    return this.currentUser;
  }

  public getTokensSync(): AuthTokens | null {
    return this.tokens;
  }

  // ===============================
  // PRIVATE METHODS
  // ===============================

  private async handleSuccessfulLogin(loginData: LoginResponse): Promise<void> {
    this.currentUser = loginData.user;
    this.tokens = loginData.tokens;
    
    // Save to storage
    await this.saveUser(loginData.user);
    await this.saveTokens(loginData.tokens);
    
    // Schedule token refresh
    this.scheduleTokenRefresh();
    
    this.logger.info('Login successful', { userId: loginData.user.id });
  }

  private isDemoCredentials(credentials: LoginRequest): boolean {
    return credentials.email === 'demo@brainfitsociety.com' && 
           credentials.password === 'demo123';
  }

  private async handleDemoLogin(credentials: LoginRequest): Promise<ApiResponse<LoginResponse>> {
    const demoUser: User = {
      id: 'demo-user-' + Date.now(),
      email: credentials.email,
      firstName: 'Demo',
      lastName: 'User',
      avatar: 'https://i.pravatar.cc/150?u=demo',
      profile: {
        bio: 'Demo user for testing',
        interests: ['fitness', 'nutrition', 'wellness']
      },
      subscription: {
        type: 'premium',
        status: 'active',
        startDate: new Date().toISOString(),
        features: ['unlimited_workouts', 'nutrition_tracking', 'progress_analytics']
      },
      preferences: {
        language: 'en',
        timezone: 'UTC',
        theme: 'light',
        notifications: {
          email: true,
          push: true,
          sms: false,
          categories: {
            workouts: true,
            nutrition: true,
            progress: true
          }
        },
        privacy: {
          profileVisibility: 'public',
          searchable: true,
          analyticsOptOut: false
        }
      },
      status: 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const demoTokens: AuthTokens = {
      accessToken: 'demo_access_token_' + Date.now(),
      refreshToken: 'demo_refresh_token_' + Date.now(),
      tokenType: 'Bearer',
      expiresIn: 3600,
      expiresAt: new Date(Date.now() + 3600000).toISOString()
    };

    const demoSession: SessionInfo = {
      sessionId: 'demo_session_' + Date.now(),
      deviceId: 'demo_device',
      ipAddress: '127.0.0.1',
      userAgent: 'Demo Client',
      loginAt: new Date().toISOString(),
      expiresAt: demoTokens.expiresAt
    };

    const demoResponse: LoginResponse = {
      user: demoUser,
      tokens: demoTokens,
      permissions: ['read', 'write', 'delete'],
      session: demoSession
    };

    await this.handleSuccessfulLogin(demoResponse);

    return this.createSuccessResponse(demoResponse, 'Demo login successful');
  }

  private async saveUser(user: User): Promise<void> {
    try {
      await AsyncStorage.setItem('@auth_user', JSON.stringify(user));
    } catch (error) {
      this.logger.error('Failed to save user', { error });
    }
  }

  private async saveTokens(tokens: AuthTokens): Promise<void> {
    try {
      const config = ConfigManager.get('auth');
      await AsyncStorage.multiSet([
        [config.tokenKey, tokens.accessToken],
        [config.refreshTokenKey, tokens.refreshToken]
      ]);
    } catch (error) {
      this.logger.error('Failed to save tokens', { error });
    }
  }

  private async clearAuthData(): Promise<void> {
    try {
      const config = ConfigManager.get('auth');
      await AsyncStorage.multiRemove([
        config.tokenKey,
        config.refreshTokenKey,
        '@auth_user'
      ]);
      
      this.currentUser = null;
      this.tokens = null;
    } catch (error) {
      this.logger.error('Failed to clear auth data', { error });
    }
  }

  private initializeTokenRefresh(): void {
    // Load tokens from storage on service initialization
    this.loadStoredTokens().then(() => {
      if (this.tokens) {
        this.scheduleTokenRefresh();
      }
    });
  }

  private async loadStoredTokens(): Promise<void> {
    try {
      const config = ConfigManager.get('auth');
      const [accessToken, refreshToken] = await AsyncStorage.multiGet([
        config.tokenKey,
        config.refreshTokenKey
      ]);

      if (accessToken[1] && refreshToken[1]) {
        this.tokens = {
          accessToken: accessToken[1],
          refreshToken: refreshToken[1],
          tokenType: 'Bearer',
          expiresIn: 3600,
          expiresAt: new Date(Date.now() + 3600000).toISOString()
        };
      }
    } catch (error) {
      this.logger.error('Failed to load stored tokens', { error });
    }
  }

  private scheduleTokenRefresh(): void {
    if (this.refreshTimer) {
      clearTimeout(this.refreshTimer);
    }

    if (!this.tokens) return;

    // Refresh token 5 minutes before expiry
    const expiryTime = new Date(this.tokens.expiresAt).getTime();
    const refreshTime = expiryTime - (5 * 60 * 1000);
    const delay = Math.max(refreshTime - Date.now(), 60000); // At least 1 minute

    this.refreshTimer = setTimeout(() => {
      this.refreshToken().catch(error => {
        this.logger.error('Scheduled token refresh failed', { error });
      });
    }, delay);

    this.logger.debug('Token refresh scheduled', { delay });
  }

  private validateEmail(email: string): void {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new Error('Invalid email format');
    }
  }

  private validatePassword(password: string): void {
    if (password.length < 8) {
      throw new Error('Password must be at least 8 characters long');
    }
    
    if (!/(?=.*[a-z])/.test(password)) {
      throw new Error('Password must contain at least one lowercase letter');
    }
    
    if (!/(?=.*[A-Z])/.test(password)) {
      throw new Error('Password must contain at least one uppercase letter');
    }
    
    if (!/(?=.*\d)/.test(password)) {
      throw new Error('Password must contain at least one number');
    }
  }
}
