/**
 * Notification Service
 * 
 * Handles all notification related API calls to the backend
 */

import { BaseHttpClient } from '../http/BaseHttpClient';
import { ApiResponse } from '../../types/api.types';

export interface Notification {
  id: string;
  type: 'reminder' | 'achievement' | 'social' | 'system';
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
  data?: any;
}

export interface NotificationPreferences {
  pushNotifications: boolean;
  emailNotifications: boolean;
  trainingReminders: boolean;
  achievementAlerts: boolean;
  socialUpdates: boolean;
  communityActivity: boolean;
}

export class NotificationService {
  private static instance: NotificationService;
  private httpClient: BaseHttpClient;
  private baseUrl = '/notifications';

  constructor(httpClient?: BaseHttpClient) {
    this.httpClient = httpClient || new BaseHttpClient({
      baseURL: process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3001/api'
    });
  }

  public static getInstance(httpClient?: BaseHttpClient): NotificationService {
    if (!NotificationService.instance) {
      NotificationService.instance = new NotificationService(httpClient);
    }
    return NotificationService.instance;
  }

  /**
   * Get all notifications for the user
   */
  async getNotifications(params?: {
    page?: number;
    limit?: number;
    type?: string;
    unreadOnly?: boolean;
  }): Promise<ApiResponse<{ notifications: Notification[] }>> {
    return this.httpClient.get(this.baseUrl, { params });
  }

  /**
   * Mark notification as read
   */
  async markAsRead(notificationId: string): Promise<ApiResponse<any>> {
    return this.httpClient.post(`${this.baseUrl}/mark-read`, { notificationId });
  }

  /**
   * Mark all notifications as read
   */
  async markAllAsRead(): Promise<ApiResponse<any>> {
    return this.httpClient.post(`${this.baseUrl}/mark-all-read`);
  }

  /**
   * Get notification preferences
   */
  async getPreferences(): Promise<ApiResponse<{ preferences: NotificationPreferences }>> {
    return this.httpClient.get(`${this.baseUrl}/preferences`);
  }

  /**
   * Update notification preferences
   */
  async updatePreferences(preferences: Partial<NotificationPreferences>): Promise<ApiResponse<{ preferences: NotificationPreferences }>> {
    return this.httpClient.put(`${this.baseUrl}/preferences`, preferences);
  }

  /**
   * Get notification statistics
   */
  async getStatistics(): Promise<ApiResponse<any>> {
    return this.httpClient.get(`${this.baseUrl}/statistics`);
  }
}