// API Service - Centralized HTTP client with error handling
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_ENDPOINTS, APP_CONFIG, STORAGE_KEYS, ERROR_MESSAGES } from '../constants';
import type { ApiResponse, User, AuthResponse, TokenResponse } from '../types';

// Base API configuration
const API_BASE_URL = __DEV__ 
  ? 'http://localhost:3000/api' 
  : 'https://api.brainfitsociety.com';

// HTTP Client Class
class HttpClient {
  private baseURL: string;
  private timeout: number;

  constructor(baseURL: string = API_BASE_URL, timeout: number = APP_CONFIG.apiTimeout) {
    this.baseURL = baseURL;
    this.timeout = timeout;
  }

  private async getAuthHeaders(): Promise<Record<string, string>> {
    const token = await AsyncStorage.getItem(STORAGE_KEYS.auth.token);
    return {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    };
  }

  private async handleResponse<T>(response: Response): Promise<ApiResponse<T>> {
    try {
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || ERROR_MESSAGES.unknown);
      }

      return {
        success: true,
        data: data.data || data,
        message: data.message,
      };
    } catch (error) {
      console.error('API Response Error:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : ERROR_MESSAGES.unknown,
      };
    }
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), this.timeout);

      const headers = await this.getAuthHeaders();
      
      const response = await fetch(`${this.baseURL}${endpoint}`, {
        ...options,
        headers: {
          ...headers,
          ...options.headers,
        },
        signal: controller.signal,
      });

      clearTimeout(timeoutId);
      return this.handleResponse<T>(response);
    } catch (error) {
      console.error('API Request Error:', error);
      
      if (error instanceof Error) {
        if (error.name === 'AbortError') {
          return { success: false, error: ERROR_MESSAGES.timeout };
        }
        return { success: false, error: error.message };
      }
      
      return { success: false, error: ERROR_MESSAGES.network };
    }
  }

  async get<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'GET' });
  }

  async post<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  async put<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  async delete<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'DELETE' });
  }
}

// Create singleton instance
export const apiClient = new HttpClient();

// Authentication Service
export class AuthService {
  static async login(email: string, password: string): Promise<ApiResponse<AuthResponse>> {
    // For demo purposes, simulate successful login
    if (email === 'demo@brainfitsociety.com' && password === 'demo123') {
      const mockResponse: AuthResponse = {
        user: {
          id: 'demo-user-id',
          email,
          firstName: 'Demo',
          lastName: 'User',
          avatar: 'https://i.pravatar.cc/150?u=demo',
          subscription: { type: 'premium' },
          preferences: {
            language: 'en',
            theme: 'light',
            notifications: true,
          },
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        token: 'demo-jwt-token-' + Date.now(),
        refreshToken: 'demo-refresh-token-' + Date.now(),
      };

      return { success: true, data: mockResponse };
    }

    return apiClient.post<AuthResponse>(API_ENDPOINTS.auth.login, { email, password });
  }

  static async register(userData: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
  }): Promise<ApiResponse<AuthResponse>> {
    return apiClient.post<AuthResponse>(API_ENDPOINTS.auth.register, userData);
  }

  static async logout(): Promise<ApiResponse<void>> {
    return apiClient.post<void>(API_ENDPOINTS.auth.logout);
  }

  static async refreshToken(): Promise<ApiResponse<TokenResponse>> {
    const refreshToken = await AsyncStorage.getItem(STORAGE_KEYS.auth.refreshToken);
    return apiClient.post<TokenResponse>(API_ENDPOINTS.auth.refresh, { refreshToken });
  }

  static async forgotPassword(email: string): Promise<ApiResponse<void>> {
    return apiClient.post<void>(API_ENDPOINTS.auth.forgotPassword, { email });
  }

  static async resetPassword(token: string, password: string): Promise<ApiResponse<void>> {
    return apiClient.post<void>(API_ENDPOINTS.auth.resetPassword, { token, password });
  }
}

// User Service
export class UserService {
  static async getProfile(): Promise<ApiResponse<User>> {
    return apiClient.get<User>(API_ENDPOINTS.user.profile);
  }

  static async updateProfile(userData: Partial<User>): Promise<ApiResponse<User>> {
    return apiClient.put<User>(API_ENDPOINTS.user.updateProfile, userData);
  }

  static async changePassword(currentPassword: string, newPassword: string): Promise<ApiResponse<void>> {
    return apiClient.post<void>(API_ENDPOINTS.user.changePassword, {
      currentPassword,
      newPassword,
    });
  }

  static async deleteAccount(): Promise<ApiResponse<void>> {
    return apiClient.delete<void>(API_ENDPOINTS.user.deleteAccount);
  }
}

// Test Service
export class TestService {
  static async createSession(sessionData: any): Promise<ApiResponse<any>> {
    return apiClient.post(API_ENDPOINTS.tests.create, sessionData);
  }

  static async updateSession(sessionId: string, sessionData: any): Promise<ApiResponse<any>> {
    return apiClient.put(`${API_ENDPOINTS.tests.update}/${sessionId}`, sessionData);
  }

  static async getResults(sessionId: string): Promise<ApiResponse<any>> {
    return apiClient.get(`${API_ENDPOINTS.tests.results}/${sessionId}`);
  }

  static async getHistory(limit: number = 20, offset: number = 0): Promise<ApiResponse<any[]>> {
    return apiClient.get(`${API_ENDPOINTS.tests.history}?limit=${limit}&offset=${offset}`);
  }
}

// Dashboard Service
export class DashboardService {
  static async getMetrics(): Promise<ApiResponse<any>> {
    // Mock data for demo
    const mockMetrics = {
      wellnessScore: 82,
      trend: 'up',
      trendValue: 5,
      testsCompleted: 12,
      streakDays: 7,
      avgMoodScore: 7.4,
    };

    return { success: true, data: mockMetrics };
  }

  static async getActivities(limit: number = 10): Promise<ApiResponse<any[]>> {
    // Mock activities for demo
    const mockActivities = [
      {
        id: '1',
        type: 'test',
        title: 'Wellness Assessment Completed',
        subtitle: 'Your wellness score improved by 5 points!',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        icon: 'brain',
        color: '#6B46C1',
      },
      {
        id: '2',
        type: 'achievement',
        title: '7-Day Streak Achieved! 🔥',
        subtitle: 'Keep up the great momentum',
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
        icon: 'trophy',
        color: '#10B981',
      },
    ];

    return { success: true, data: mockActivities };
  }

  static async getProgress(): Promise<ApiResponse<any>> {
    // Mock progress data
    const mockProgress = {
      weeklyGoal: 3,
      completedThisWeek: 2,
      weekData: [1, 0, 1, 0, 0, 0, 0],
    };

    return { success: true, data: mockProgress };
  }
}

export default apiClient;
