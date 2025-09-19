/**
 * Community Service
 * 
 * Handles all community and social features API calls to the backend
 */

import { BaseHttpClient } from '../http/BaseHttpClient';
import { ApiResponse } from '../../types/api.types';

export interface CommunityPost {
  id: string;
  userId: string;
  author: {
    id: string;
    name: string;
    username: string;
    avatar?: string;
    level: number;
    streak: number;
  };
  title: string;
  content: string;
  category: string;
  tags: string[];
  images?: string[];
  likes: number;
  comments: number;
  shares: number;
  isLiked: boolean;
  isBookmarked: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Comment {
  id: string;
  postId: string;
  userId: string;
  author: {
    id: string;
    name: string;
    username: string;
    avatar?: string;
  };
  content: string;
  likes: number;
  isLiked: boolean;
  parentId?: string;
  replies?: Comment[];
  createdAt: string;
  updatedAt: string;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  type: 'daily' | 'weekly' | 'monthly' | 'custom';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  category: string;
  participants: number;
  prize?: string;
  startDate: string;
  endDate: string;
  isActive: boolean;
  isJoined: boolean;
  progress?: number;
  requirements: {
    exerciseType?: string;
    targetScore?: number;
    streakDays?: number;
    sessionsCount?: number;
  };
  leaderboard: Array<{
    rank: number;
    user: {
      id: string;
      name: string;
      username: string;
      avatar?: string;
    };
    score: number;
    completedAt?: string;
  }>;
}

export interface Leaderboard {
  id: string;
  type: 'global' | 'friends' | 'challenge';
  period: 'daily' | 'weekly' | 'monthly' | 'all_time';
  category?: string;
  rankings: Array<{
    rank: number;
    user: {
      id: string;
      name: string;
      username: string;
      avatar?: string;
      level: number;
    };
    score: number;
    streak: number;
    change: number; // position change from previous period
  }>;
  userRank?: number;
  totalParticipants: number;
}

export interface Friend {
  id: string;
  name: string;
  username: string;
  avatar?: string;
  level: number;
  streak: number;
  status: 'friend' | 'pending_sent' | 'pending_received' | 'blocked';
  addedAt: string;
  lastActive: string;
  isOnline: boolean;
}

export class CommunityService {
  private static instance: CommunityService;
  private httpClient: BaseHttpClient;
  private baseUrl = '/community';

  constructor(httpClient?: BaseHttpClient) {
    this.httpClient = httpClient || new BaseHttpClient({
      baseURL: process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3001/api'
    });
  }

  public static getInstance(httpClient?: BaseHttpClient): CommunityService {
    if (!CommunityService.instance) {
      CommunityService.instance = new CommunityService(httpClient);
    }
    return CommunityService.instance;
  }

  /**
   * Get community feed posts
   */
  async getFeed(params?: {
    page?: number;
    limit?: number;
    category?: string;
    sortBy?: 'latest' | 'popular' | 'trending';
  }): Promise<ApiResponse<{ posts: CommunityPost[]; totalPages: number }>> {
    return this.httpClient.get(`${this.baseUrl}/feed`, { params });
  }

  /**
   * Get a specific post
   */
  async getPost(postId: string): Promise<ApiResponse<{ post: CommunityPost }>> {
    return this.httpClient.get(`${this.baseUrl}/posts/${postId}`);
  }

  /**
   * Create a new post
   */
  async createPost(data: {
    title: string;
    content: string;
    category: string;
    tags?: string[];
    images?: string[];
  }): Promise<ApiResponse<{ post: CommunityPost }>> {
    return this.httpClient.post(`${this.baseUrl}/posts`, data);
  }

  /**
   * Update a post
   */
  async updatePost(
    postId: string,
    data: Partial<{
      title: string;
      content: string;
      category: string;
      tags: string[];
    }>
  ): Promise<ApiResponse<{ post: CommunityPost }>> {
    return this.httpClient.put(`${this.baseUrl}/posts/${postId}`, data);
  }

  /**
   * Delete a post
   */
  async deletePost(postId: string): Promise<ApiResponse<any>> {
    return this.httpClient.delete(`${this.baseUrl}/posts/${postId}`);
  }

  /**
   * Like/unlike a post
   */
  async likePost(postId: string): Promise<ApiResponse<{ isLiked: boolean; likes: number }>> {
    return this.httpClient.post(`${this.baseUrl}/posts/${postId}/like`);
  }

  /**
   * Bookmark/unbookmark a post
   */
  async bookmarkPost(postId: string): Promise<ApiResponse<{ isBookmarked: boolean }>> {
    return this.httpClient.post(`${this.baseUrl}/posts/${postId}/bookmark`);
  }

  /**
   * Share a post
   */
  async sharePost(postId: string, platform?: string): Promise<ApiResponse<any>> {
    return this.httpClient.post(`${this.baseUrl}/posts/${postId}/share`, { platform });
  }

  /**
   * Get post comments
   */
  async getComments(
    postId: string,
    params?: { page?: number; limit?: number }
  ): Promise<ApiResponse<{ comments: Comment[]; totalPages: number }>> {
    return this.httpClient.get(`${this.baseUrl}/posts/${postId}/comments`, { params });
  }

  /**
   * Add a comment to a post
   */
  async addComment(
    postId: string,
    data: { content: string; parentId?: string }
  ): Promise<ApiResponse<{ comment: Comment }>> {
    return this.httpClient.post(`${this.baseUrl}/posts/${postId}/comments`, data);
  }

  /**
   * Like/unlike a comment
   */
  async likeComment(commentId: string): Promise<ApiResponse<{ isLiked: boolean; likes: number }>> {
    return this.httpClient.post(`${this.baseUrl}/comments/${commentId}/like`);
  }

  /**
   * Get active challenges
   */
  async getChallenges(params?: {
    type?: string;
    difficulty?: string;
    category?: string;
    status?: 'active' | 'upcoming' | 'completed';
  }): Promise<ApiResponse<{ challenges: Challenge[] }>> {
    return this.httpClient.get(`${this.baseUrl}/challenges`, { params });
  }

  /**
   * Join a challenge
   */
  async joinChallenge(challengeId: string): Promise<ApiResponse<{ challenge: Challenge }>> {
    return this.httpClient.post(`${this.baseUrl}/challenges/${challengeId}/join`);
  }

  /**
   * Leave a challenge
   */
  async leaveChallenge(challengeId: string): Promise<ApiResponse<any>> {
    return this.httpClient.delete(`${this.baseUrl}/challenges/${challengeId}/join`);
  }

  /**
   * Get leaderboards
   */
  async getLeaderboards(params?: {
    type?: string;
    period?: string;
    category?: string;
  }): Promise<ApiResponse<{ leaderboards: Leaderboard[] }>> {
    return this.httpClient.get(`${this.baseUrl}/leaderboards`, { params });
  }

  /**
   * Get friends list
   */
  async getFriends(): Promise<ApiResponse<{ friends: Friend[] }>> {
    return this.httpClient.get(`${this.baseUrl}/friends`);
  }

  /**
   * Search for users to add as friends
   */
  async searchUsers(query: string): Promise<ApiResponse<{ users: Friend[] }>> {
    return this.httpClient.get(`${this.baseUrl}/users/search`, { params: { q: query } });
  }

  /**
   * Send friend request
   */
  async sendFriendRequest(userId: string): Promise<ApiResponse<{ friend: Friend }>> {
    return this.httpClient.post(`${this.baseUrl}/friends/request`, { userId });
  }

  /**
   * Accept friend request
   */
  async acceptFriendRequest(userId: string): Promise<ApiResponse<{ friend: Friend }>> {
    return this.httpClient.post(`${this.baseUrl}/friends/accept`, { userId });
  }

  /**
   * Decline friend request
   */
  async declineFriendRequest(userId: string): Promise<ApiResponse<any>> {
    return this.httpClient.post(`${this.baseUrl}/friends/decline`, { userId });
  }

  /**
   * Remove friend
   */
  async removeFriend(userId: string): Promise<ApiResponse<any>> {
    return this.httpClient.delete(`${this.baseUrl}/friends/${userId}`);
  }
}