/**
 * Brain Training Service
 * 
 * Handles all brain training related API calls to the backend
 */

import { BaseHttpClient } from '../http/BaseHttpClient';
import { ApiResponse } from '../../types/api.types';

export interface Exercise {
  id: string;
  name: string;
  description: string;
  category: 'memory' | 'attention' | 'speed' | 'flexibility';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: number;
  instructions: string[];
  cognitiveSkills: string[];
  isActive: boolean;
  userProgress?: {
    completed: number;
    bestScore: number;
    averageScore: number;
    lastPlayed: string;
  };
}

export interface ExerciseSession {
  sessionId: string;
  exercise: {
    id: string;
    name: string;
    instructions: string[];
    duration: number;
  };
  startedAt: string;
  expiresAt: string;
}

export interface ExerciseResult {
  sessionId: string;
  exerciseId: string;
  performance: {
    score: number;
    accuracy: number;
    reactionTime: number;
    improvement: number;
  };
  rewards: {
    points: number;
    badges: string[];
    streakBonus: number;
  };
  completedAt: string;
}

export interface ProgressData {
  overall: {
    sessionsCompleted: number;
    totalMinutes: number;
    averageScore: number;
    improvement: number;
    streak: number;
  };
  byCategory: Record<string, {
    sessions: number;
    averageScore: number;
    improvement: number;
  }>;
  timeline: Array<{
    date: string;
    sessions: number;
    averageScore: number;
    totalMinutes: number;
  }>;
  achievements: Array<{
    id: string;
    name: string;
    description: string;
    unlockedAt: string;
  }>;
}

export class BrainTrainingService {
  private static instance: BrainTrainingService;
  private httpClient: BaseHttpClient;
  private baseUrl = '/brain-training';

  constructor(httpClient?: BaseHttpClient) {
    this.httpClient = httpClient || new BaseHttpClient({
      baseURL: process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3001/api'
    });
  }

  public static getInstance(httpClient?: BaseHttpClient): BrainTrainingService {
    if (!BrainTrainingService.instance) {
      BrainTrainingService.instance = new BrainTrainingService(httpClient);
    }
    return BrainTrainingService.instance;
  }

  /**
   * Get all available exercises
   */
  async getExercises(params?: {
    category?: string;
    difficulty?: string;
  }): Promise<ApiResponse<{ exercises: Exercise[]; meta: any }>> {
    return this.httpClient.get(`${this.baseUrl}/exercises`, { params });
  }

  /**
   * Get exercise by ID
   */
  async getExercise(id: string): Promise<ApiResponse<{ exercise: Exercise }>> {
    return this.httpClient.get(`${this.baseUrl}/exercises/${id}`);
  }

  /**
   * Start an exercise session
   */
  async startExercise(exerciseId: string): Promise<ApiResponse<ExerciseSession>> {
    return this.httpClient.post(`${this.baseUrl}/exercises/${exerciseId}/start`);
  }

  /**
   * Complete an exercise session
   */
  async completeExercise(
    exerciseId: string,
    data: {
      sessionId: string;
      score?: number;
      duration?: number;
      results?: any;
    }
  ): Promise<ApiResponse<ExerciseResult>> {
    return this.httpClient.post(`${this.baseUrl}/exercises/${exerciseId}/complete`, data);
  }

  /**
   * Get user's progress data
   */
  async getProgress(period?: '7d' | '30d'): Promise<ApiResponse<ProgressData>> {
    return this.httpClient.get(`${this.baseUrl}/progress`, {
      params: { period }
    });
  }

  /**
   * Get training statistics
   */
  async getStatistics(): Promise<ApiResponse<any>> {
    return this.httpClient.get(`${this.baseUrl}/statistics`);
  }
}