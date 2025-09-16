/**
 * DashboardService
 * 
 * Service for dashboard-related operations including metrics,
 * activities, and progress tracking
 */

import { BaseService } from '../BaseService';
import { ApiResponse, QueryParams, ListResponse } from '../../types/api.types';

export interface DashboardMetrics {
  totalWorkouts: number;
  totalExercises: number;
  streakDays: number;
  caloriesBurned: number;
  averageWorkoutDuration: number;
  weeklyGoalProgress: number;
}

export interface Activity {
  id: string;
  type: string;
  name: string;
  duration: number;
  calories: number;
  date: string;
  metadata: Record<string, unknown>;
}

export interface Progress {
  id: string;
  metric: string;
  value: number;
  target: number;
  unit: string;
  date: string;
  trend: 'up' | 'down' | 'stable';
}

export class DashboardService extends BaseService {
  private static instance: DashboardService;

  constructor() {
    super('Dashboard');
  }

  // Singleton pattern
  public static getInstance(): DashboardService {
    if (!DashboardService.instance) {
      DashboardService.instance = new DashboardService();
    }
    return DashboardService.instance;
  }

  protected getEndpoint(): string {
    return 'dashboard';
  }

  // ===============================
  // DASHBOARD METHODS
  // ===============================

  public async getMetrics(): Promise<ApiResponse<DashboardMetrics>> {
    try {
      return await this.httpClient.get<DashboardMetrics>('/dashboard/metrics');
    } catch (error) {
      return this.handleError(error, 'getMetrics');
    }
  }

  public async getActivities(params?: QueryParams): Promise<ApiResponse<ListResponse<Activity>>> {
    try {
      const sanitizedParams = this.sanitizeParams(params || {});
      return await this.httpClient.get<ListResponse<Activity>>('/dashboard/activities', sanitizedParams);
    } catch (error) {
      return this.handleError(error, 'getActivities');
    }
  }

  public async getProgress(params?: QueryParams): Promise<ApiResponse<ListResponse<Progress>>> {
    try {
      const sanitizedParams = this.sanitizeParams(params || {});
      return await this.httpClient.get<ListResponse<Progress>>('/dashboard/progress', sanitizedParams);
    } catch (error) {
      return this.handleError(error, 'getProgress');
    }
  }
}
