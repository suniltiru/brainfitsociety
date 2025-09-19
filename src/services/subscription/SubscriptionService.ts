/**
 * Subscription Service
 * 
 * Handles all subscription and payment related API calls to the backend
 */

import { BaseHttpClient } from '../http/BaseHttpClient';
import { ApiResponse } from '../../types/api.types';

export interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  interval: 'month' | 'year';
  features: string[];
  limits?: Record<string, number>;
  isPopular?: boolean;
  trialDays?: number;
}

export interface Subscription {
  id: string;
  plan: string;
  status: 'active' | 'cancelled' | 'expired' | 'trial';
  startDate: string;
  endDate: string;
  price: number;
  interval: 'month' | 'year';
  nextBillingDate?: string;
  cancelledAt?: string;
}

export interface PaymentMethod {
  id: string;
  type: 'card' | 'paypal' | 'apple_pay' | 'google_pay';
  last4?: string;
  brand?: string;
  expiryMonth?: number;
  expiryYear?: number;
  isDefault: boolean;
  createdAt: string;
}

export interface BillingHistory {
  id: string;
  amount: number;
  currency: string;
  status: 'succeeded' | 'failed' | 'pending';
  description: string;
  invoiceUrl?: string;
  createdAt: string;
}

export class SubscriptionService {
  private static instance: SubscriptionService;
  private httpClient: BaseHttpClient;
  private baseUrl = '/subscription';

  constructor(httpClient?: BaseHttpClient) {
    this.httpClient = httpClient || new BaseHttpClient({
      baseURL: process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3001/api'
    });
  }

  public static getInstance(httpClient?: BaseHttpClient): SubscriptionService {
    if (!SubscriptionService.instance) {
      SubscriptionService.instance = new SubscriptionService(httpClient);
    }
    return SubscriptionService.instance;
  }

  /**
   * Get current subscription
   */
  async getCurrentSubscription(): Promise<ApiResponse<{ subscription: Subscription }>> {
    return this.httpClient.get(`${this.baseUrl}/current`);
  }

  /**
   * Get available subscription plans
   */
  async getPlans(): Promise<ApiResponse<{ plans: SubscriptionPlan[] }>> {
    return this.httpClient.get(`${this.baseUrl}/plans`);
  }

  /**
   * Subscribe to a plan
   */
  async subscribe(data: {
    planId: string;
    paymentMethodId?: string;
    promotionCode?: string;
  }): Promise<ApiResponse<{ subscription: Subscription }>> {
    return this.httpClient.post(`${this.baseUrl}/subscribe`, data);
  }

  /**
   * Cancel subscription
   */
  async cancelSubscription(reason?: string): Promise<ApiResponse<{ subscription: Subscription }>> {
    return this.httpClient.post(`${this.baseUrl}/cancel`, { reason });
  }

  /**
   * Resume cancelled subscription
   */
  async resumeSubscription(): Promise<ApiResponse<{ subscription: Subscription }>> {
    return this.httpClient.post(`${this.baseUrl}/resume`);
  }

  /**
   * Get payment methods
   */
  async getPaymentMethods(): Promise<ApiResponse<{ paymentMethods: PaymentMethod[] }>> {
    return this.httpClient.get(`${this.baseUrl}/payment-methods`);
  }

  /**
   * Add payment method
   */
  async addPaymentMethod(data: {
    token: string;
    makeDefault?: boolean;
  }): Promise<ApiResponse<{ paymentMethod: PaymentMethod }>> {
    return this.httpClient.post(`${this.baseUrl}/payment-methods`, data);
  }

  /**
   * Remove payment method
   */
  async removePaymentMethod(paymentMethodId: string): Promise<ApiResponse<any>> {
    return this.httpClient.delete(`${this.baseUrl}/payment-methods/${paymentMethodId}`);
  }

  /**
   * Get billing history
   */
  async getBillingHistory(params?: {
    page?: number;
    limit?: number;
  }): Promise<ApiResponse<{ billingHistory: BillingHistory[] }>> {
    return this.httpClient.get(`${this.baseUrl}/billing-history`, { params });
  }

  /**
   * Apply promotion code
   */
  async applyPromotionCode(code: string): Promise<ApiResponse<any>> {
    return this.httpClient.post(`${this.baseUrl}/apply-promotion`, { code });
  }
}