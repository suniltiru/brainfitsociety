/**
 * UserService
 * 
 * Enterprise-level user management service with profile management,
 * preferences, and comprehensive user operations
 */

import { BaseService } from '../BaseService';
import { 
  ApiResponse, 
  User, 
  QueryParams, 
  ListResponse,
  UserPreferences,
  UserProfile
} from '../../types/api.types';

export interface UpdateUserRequest {
  firstName?: string;
  lastName?: string;
  phone?: string;
  dateOfBirth?: string;
  profile?: Partial<UserProfile>;
}

export interface UpdatePreferencesRequest {
  language?: string;
  timezone?: string;
  theme?: 'light' | 'dark' | 'system';
  notifications?: Partial<UserPreferences['notifications']>;
  privacy?: Partial<UserPreferences['privacy']>;
}

export class UserService extends BaseService {
  private static instance: UserService;

  constructor() {
    super('User');
  }

  // Singleton pattern
  public static getInstance(): UserService {
    if (!UserService.instance) {
      UserService.instance = new UserService();
    }
    return UserService.instance;
  }

  protected getEndpoint(): string {
    return 'users';
  }

  // ===============================
  // USER MANAGEMENT
  // ===============================

  public async getUserById(id: string): Promise<ApiResponse<User>> {
    try {
      this.validateId(id);
      return await this.getById<User>(id);
    } catch (error) {
      return this.handleError(error, 'getUserById');
    }
  }

  public async getUsers(params?: QueryParams): Promise<ApiResponse<ListResponse<User>>> {
    try {
      const sanitizedParams = this.sanitizeParams(params || {});
      return await this.getList<User>(sanitizedParams);
    } catch (error) {
      return this.handleError(error, 'getUsers');
    }
  }

  public async updateUser(id: string, updates: UpdateUserRequest): Promise<ApiResponse<User>> {
    try {
      this.validateId(id);
      this.logger.info('Updating user', { userId: id, updates });
      
      return await this.update<UpdateUserRequest, User>(id, updates);
    } catch (error) {
      return this.handleError(error, 'updateUser');
    }
  }

  public async deleteUser(id: string): Promise<ApiResponse<void>> {
    try {
      this.validateId(id);
      this.logger.info('Deleting user', { userId: id });
      
      return await this.delete(id);
    } catch (error) {
      return this.handleError(error, 'deleteUser');
    }
  }

  // ===============================
  // PROFILE MANAGEMENT
  // ===============================

  public async updateProfile(id: string, profile: Partial<UserProfile>): Promise<ApiResponse<User>> {
    try {
      this.validateId(id);
      this.logger.info('Updating user profile', { userId: id });
      
      return await this.update<Partial<UserProfile>, User>(id, profile, `/users/${id}/profile`);
    } catch (error) {
      return this.handleError(error, 'updateProfile');
    }
  }

  public async uploadAvatar(id: string, avatarData: string): Promise<ApiResponse<{ avatarUrl: string }>> {
    try {
      this.validateId(id);
      this.logger.info('Uploading avatar', { userId: id });
      
      return await this.httpClient.post<{ avatarUrl: string }>(`/users/${id}/avatar`, {
        avatar: avatarData
      });
    } catch (error) {
      return this.handleError(error, 'uploadAvatar');
    }
  }

  public async removeAvatar(id: string): Promise<ApiResponse<User>> {
    try {
      this.validateId(id);
      this.logger.info('Removing avatar', { userId: id });
      
      return await this.httpClient.delete<User>(`/users/${id}/avatar`);
    } catch (error) {
      return this.handleError(error, 'removeAvatar');
    }
  }

  // ===============================
  // PREFERENCES MANAGEMENT
  // ===============================

  public async updatePreferences(
    id: string, 
    preferences: UpdatePreferencesRequest
  ): Promise<ApiResponse<UserPreferences>> {
    try {
      this.validateId(id);
      this.logger.info('Updating user preferences', { userId: id });
      
      return await this.httpClient.patch<UserPreferences>(`/users/${id}/preferences`, preferences);
    } catch (error) {
      return this.handleError(error, 'updatePreferences');
    }
  }

  public async getUserPreferences(id: string): Promise<ApiResponse<UserPreferences>> {
    try {
      this.validateId(id);
      return await this.httpClient.get<UserPreferences>(`/users/${id}/preferences`);
    } catch (error) {
      return this.handleError(error, 'getUserPreferences');
    }
  }

  // ===============================
  // SEARCH & FILTERING
  // ===============================

  public async searchUsers(query: string, params?: QueryParams): Promise<ApiResponse<ListResponse<User>>> {
    try {
      if (!query.trim()) {
        throw new Error('Search query cannot be empty');
      }
      
      const searchParams = this.sanitizeParams({ ...params, search: query });
      return await this.search<User>(query, searchParams);
    } catch (error) {
      return this.handleError(error, 'searchUsers');
    }
  }

  public async filterUsers(
    filters: Record<string, unknown>, 
    params?: QueryParams
  ): Promise<ApiResponse<ListResponse<User>>> {
    try {
      const filterParams = this.sanitizeParams({ ...params, filters });
      return await this.filter<User>(filters, filterParams);
    } catch (error) {
      return this.handleError(error, 'filterUsers');
    }
  }

  // ===============================
  // SUBSCRIPTION MANAGEMENT
  // ===============================

  public async updateSubscription(
    id: string, 
    subscriptionData: {
      type: 'free' | 'premium' | 'enterprise';
      endDate?: string;
    }
  ): Promise<ApiResponse<User>> {
    try {
      this.validateId(id);
      this.logger.info('Updating user subscription', { userId: id, subscription: subscriptionData });
      
      return await this.httpClient.patch<User>(`/users/${id}/subscription`, subscriptionData);
    } catch (error) {
      return this.handleError(error, 'updateSubscription');
    }
  }

  public async cancelSubscription(id: string): Promise<ApiResponse<User>> {
    try {
      this.validateId(id);
      this.logger.info('Cancelling user subscription', { userId: id });
      
      return await this.httpClient.post<User>(`/users/${id}/subscription/cancel`, {});
    } catch (error) {
      return this.handleError(error, 'cancelSubscription');
    }
  }

  // ===============================
  // ANALYTICS & STATISTICS
  // ===============================

  public async getUserStats(id: string): Promise<ApiResponse<{
    totalWorkouts: number;
    totalExercises: number;
    streakDays: number;
    lastActivityDate: string;
    favoriteExercises: string[];
  }>> {
    try {
      this.validateId(id);
      return await this.httpClient.get(`/users/${id}/stats`);
    } catch (error) {
      return this.handleError(error, 'getUserStats');
    }
  }

  public async getUserActivity(
    id: string, 
    params?: { 
      startDate?: string; 
      endDate?: string; 
      type?: string; 
    }
  ): Promise<ApiResponse<ListResponse<{
    id: string;
    type: string;
    date: string;
    duration: number;
    calories: number;
    metadata: Record<string, unknown>;
  }>>> {
    try {
      this.validateId(id);
      return await this.httpClient.get(`/users/${id}/activity`, params);
    } catch (error) {
      return this.handleError(error, 'getUserActivity');
    }
  }

  // ===============================
  // BULK OPERATIONS
  // ===============================

  public async bulkUpdateUsers(
    updates: { id: string; data: UpdateUserRequest }[]
  ): Promise<ApiResponse<User[]>> {
    try {
      if (updates.length === 0) {
        throw new Error('No updates provided');
      }
      
      this.logger.info('Bulk updating users', { count: updates.length });
      
      return await this.batchUpdate<UpdateUserRequest, User>(updates);
    } catch (error) {
      return this.handleError(error, 'bulkUpdateUsers');
    }
  }

  public async bulkDeleteUsers(ids: string[]): Promise<ApiResponse<void>> {
    try {
      if (ids.length === 0) {
        throw new Error('No user IDs provided');
      }
      
      // Validate all IDs
      ids.forEach(id => this.validateId(id));
      
      this.logger.info('Bulk deleting users', { count: ids.length });
      
      return await this.batchDelete(ids);
    } catch (error) {
      return this.handleError(error, 'bulkDeleteUsers');
    }
  }

  // ===============================
  // ADMIN OPERATIONS
  // ===============================

  public async suspendUser(id: string, reason: string): Promise<ApiResponse<User>> {
    try {
      this.validateId(id);
      this.logger.info('Suspending user', { userId: id, reason });
      
      return await this.httpClient.post<User>(`/users/${id}/suspend`, { reason });
    } catch (error) {
      return this.handleError(error, 'suspendUser');
    }
  }

  public async activateUser(id: string): Promise<ApiResponse<User>> {
    try {
      this.validateId(id);
      this.logger.info('Activating user', { userId: id });
      
      return await this.httpClient.post<User>(`/users/${id}/activate`, {});
    } catch (error) {
      return this.handleError(error, 'activateUser');
    }
  }

  public async getUserAuditLog(
    id: string, 
    params?: QueryParams
  ): Promise<ApiResponse<ListResponse<{
    id: string;
    action: string;
    timestamp: string;
    details: Record<string, unknown>;
    ipAddress: string;
    userAgent: string;
  }>>> {
    try {
      this.validateId(id);
      const sanitizedParams = this.sanitizeParams(params || {});
      
      return await this.httpClient.get(`/users/${id}/audit`, sanitizedParams);
    } catch (error) {
      return this.handleError(error, 'getUserAuditLog');
    }
  }
}
