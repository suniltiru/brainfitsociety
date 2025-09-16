// API Types for Enterprise HTTP Client

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: ApiError;
  metadata?: {
    timestamp: string;
    duration?: number;
    cached?: boolean;
    endpoint?: string;
    method?: string;
    status?: number;
    headers?: Record<string, string>;
    requestId?: string;
  };
  pagination?: {
    page: number;
    limit: number;
    total: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

export interface RequestConfig extends RequestInit {
  retries?: number;
  skipCache?: boolean;
  cacheTTL?: number;
  timeout?: number;
  validateStatus?: (status: number) => boolean;
  transformRequest?: (data: any) => any;
  transformResponse?: (data: any) => any;
}

export interface CacheEntry {
  data: any;
  createdAt: number;
  expiresAt: number;
  accessCount: number;
}

export type ErrorType = 
  | 'VALIDATION_ERROR'
  | 'AUTHENTICATION_ERROR'
  | 'AUTHORIZATION_ERROR'
  | 'NOT_FOUND_ERROR'
  | 'RATE_LIMIT_ERROR'
  | 'INTERNAL_SERVER_ERROR'
  | 'SERVICE_UNAVAILABLE'
  | 'GATEWAY_TIMEOUT'
  | 'NETWORK_ERROR'
  | 'TIMEOUT_ERROR'
  | 'CONNECTION_ERROR'
  | 'BUSINESS_RULE_VIOLATION'
  | 'DUPLICATE_RESOURCE'
  | 'INSUFFICIENT_PERMISSIONS'
  | 'UNKNOWN_ERROR';

export interface ApiError {
  type: ErrorType;
  code: string;
  message: string;
  details?: Record<string, any>;
  field?: string;
  timestamp: string;
  requestId: string;
  retryable: boolean;
  userMessage?: string;
  statusCode?: number;
  endpoint?: string;
  method?: string;
}

export enum LogLevel {
  DEBUG = 0,
  INFO = 1,
  WARN = 2,
  ERROR = 3,
  FATAL = 4,
}

export interface ApiMetrics {
  totalRequests: number;
  averageResponseTime: number;
  errorRate: number;
  p95ResponseTime: number;
  p99ResponseTime: number;
  totalDataTransferred: number;
}
