/**
 * API Type Definitions
 * 
 * Enterprise-level type definitions for API layer
 * Following industry standards and best practices
 */

// ===============================
// HTTP TYPES
// ===============================

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'HEAD' | 'OPTIONS';

export interface RequestConfig {
  method: HttpMethod;
  url: string;
  data?: unknown;
  params?: Record<string, unknown>;
  headers?: Record<string, string>;
  timeout?: number;
  retries?: number;
  retryDelay?: number;
  requestId?: string;
  skipCache?: boolean;
  cacheTimeout?: number;
  validateStatus?: (status: number) => boolean;
}

export interface RequestInterceptor {
  onRequest: (config: RequestConfig) => RequestConfig | Promise<RequestConfig>;
  onRequestError: (error: ApiError) => Promise<never>;
}

export interface ResponseInterceptor<T = unknown> {
  onResponse: (response: ApiResponse<T>) => ApiResponse<T> | Promise<ApiResponse<T>>;
  onResponseError: (error: ApiError) => Promise<never>;
}

export interface HttpClientConfig {
  baseURL: string;
  timeout: number;
  retries: number;
  retryDelay: number;
  enableLogging: boolean;
  enableCache: boolean;
  cacheTimeout: number;
  defaultHeaders?: Record<string, string>;
  validateStatus?: (status: number) => boolean;
}

// ===============================
// API RESPONSE TYPES
// ===============================

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  errors?: Record<string, string[]>;
  meta?: ResponseMeta;
}

export interface ResponseMeta {
  pagination?: PaginationMeta;
  timestamp: string;
  requestId: string;
  version: string;
  duration?: number;
  cached?: boolean;
  server?: string;
  environment?: string;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  totalPages: number;
  totalItems: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
  nextPage?: number;
  prevPage?: number;
  startIndex: number;
  endIndex: number;
}

// ===============================
// ERROR TYPES
// ===============================

export enum ErrorCode {
  // Client Errors (400-499)
  BAD_REQUEST = 'BAD_REQUEST',
  UNAUTHORIZED = 'UNAUTHORIZED',
  FORBIDDEN = 'FORBIDDEN',
  NOT_FOUND = 'NOT_FOUND',
  METHOD_NOT_ALLOWED = 'METHOD_NOT_ALLOWED',
  CONFLICT = 'CONFLICT',
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  RATE_LIMIT_EXCEEDED = 'RATE_LIMIT_EXCEEDED',
  
  // Server Errors (500-599)
  INTERNAL_SERVER_ERROR = 'INTERNAL_SERVER_ERROR',
  BAD_GATEWAY = 'BAD_GATEWAY',
  SERVICE_UNAVAILABLE = 'SERVICE_UNAVAILABLE',
  GATEWAY_TIMEOUT = 'GATEWAY_TIMEOUT',
  
  // Custom Application Errors
  NETWORK_ERROR = 'NETWORK_ERROR',
  TIMEOUT_ERROR = 'TIMEOUT_ERROR',
  TIMEOUT = 'TIMEOUT',
  CACHE_ERROR = 'CACHE_ERROR',
  AUTHENTICATION_ERROR = 'AUTHENTICATION_ERROR',
  TOKEN_EXPIRED = 'TOKEN_EXPIRED',
  TOKEN_INVALID = 'TOKEN_INVALID',
  
  // Business Logic Errors
  INVALID_ID = 'INVALID_ID',
  INVALID_JSON = 'INVALID_JSON',
  
  // Unknown/Generic
  UNKNOWN_ERROR = 'UNKNOWN_ERROR'
}

export interface ErrorDetails {
  code: ErrorCode;
  field?: string;
  constraint?: string;
  expected?: unknown;
  received?: unknown;
  context?: Record<string, unknown>;
}

export class ApiError extends Error {
  public readonly code: ErrorCode;
  public readonly status: number;
  public readonly details: ErrorDetails[];
  public readonly timestamp: string;
  public readonly requestId?: string;
  public readonly retryable: boolean;

  constructor(
    message: string,
    code: ErrorCode = ErrorCode.UNKNOWN_ERROR,
    status: number = 500,
    details: ErrorDetails[] = [],
    requestId?: string
  ) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
    this.status = status;
    this.details = details;
    this.timestamp = new Date().toISOString();
    this.requestId = requestId;
    this.retryable = this.isRetryableError(status, code);

    // Ensure proper prototype chain for instanceof checks
    Object.setPrototypeOf(this, ApiError.prototype);
  }

  private isRetryableError(status: number, code: ErrorCode): boolean {
    // Retry server errors (5xx) and specific client errors
    if (status >= 500) return true;
    
    const retryableCodes = [
      ErrorCode.NETWORK_ERROR,
      ErrorCode.TIMEOUT_ERROR,
      ErrorCode.RATE_LIMIT_EXCEEDED,
      ErrorCode.SERVICE_UNAVAILABLE,
      ErrorCode.GATEWAY_TIMEOUT
    ];
    
    return retryableCodes.includes(code);
  }

  public toJSON() {
    return {
      name: this.name,
      message: this.message,
      code: this.code,
      status: this.status,
      details: this.details,
      timestamp: this.timestamp,
      requestId: this.requestId,
      retryable: this.retryable,
      stack: this.stack
    };
  }
}

export interface ValidationError {
  field: string;
  message: string;
  code: string;
  context?: Record<string, unknown>;
}

export interface ValidationErrors {
  [field: string]: string[];
}

// ===============================
// AUTHENTICATION TYPES
// ===============================

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  tokenType: 'Bearer';
  expiresIn: number;
  expiresAt: string;
}

export interface LoginRequest {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface LoginResponse {
  user: User;
  tokens: AuthTokens;
  permissions: string[];
  session: SessionInfo;
}

export interface RefreshTokenRequest {
  refreshToken: string;
}

export interface RefreshTokenResponse {
  tokens: AuthTokens;
}

export interface SessionInfo {
  sessionId: string;
  deviceId: string;
  ipAddress: string;
  userAgent: string;
  loginAt: string;
  expiresAt: string;
}

// ===============================
// USER TYPES
// ===============================

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  phone?: string;
  dateOfBirth?: string;
  profile: UserProfile;
  subscription: UserSubscription;
  preferences: UserPreferences;
  status: UserStatus;
  createdAt: string;
  updatedAt: string;
}

export interface UserProfile {
  bio?: string;
  location?: string;
  website?: string;
  socialLinks?: Record<string, string>;
  interests?: string[];
  skills?: string[];
}

export interface UserSubscription {
  type: 'free' | 'premium' | 'enterprise';
  status: 'active' | 'expired' | 'cancelled' | 'suspended';
  startDate: string;
  endDate?: string;
  features: string[];
}

export interface UserPreferences {
  language: string;
  timezone: string;
  theme: 'light' | 'dark' | 'system';
  notifications: NotificationPreferences;
  privacy: PrivacyPreferences;
}

export interface NotificationPreferences {
  email: boolean;
  push: boolean;
  sms: boolean;
  categories: Record<string, boolean>;
}

export interface PrivacyPreferences {
  profileVisibility: 'public' | 'private' | 'friends';
  searchable: boolean;
  analyticsOptOut: boolean;
}

export type UserStatus = 'active' | 'inactive' | 'suspended' | 'deleted';

// ===============================
// QUERY TYPES
// ===============================

export interface SortOptions {
  field: string;
  order: 'asc' | 'desc';
}

export interface FilterOptions {
  [key: string]: unknown;
}

export interface QueryParams extends Record<string, unknown> {
  // Pagination
  page?: number;
  limit?: number;
  offset?: number;
  
  // Sorting
  sort?: string | SortOptions[];
  order?: 'asc' | 'desc';
  
  // Filtering
  search?: string;
  filters?: FilterOptions;
  
  // Field selection
  fields?: string[];
  include?: string[];
  exclude?: string[];
  
  // Caching
  cache?: boolean;
  cacheTimeout?: number;
  
  // Metadata
  includeCount?: boolean;
  includeMeta?: boolean;
}

export interface SearchParams extends QueryParams {
  query: string;
  searchFields?: string[];
  fuzzy?: boolean;
  boost?: Record<string, number>;
  minScore?: number;
}

export interface ListResponse<T> {
  items: T[];
  meta: PaginationMeta;
}

// ===============================
// SERVICE TYPES
// ===============================

export interface ServiceConfig {
  name: string;
  version: string;
  baseURL: string;
  timeout: number;
  retries: number;
  enableLogging: boolean;
  enableCache: boolean;
  enableMetrics?: boolean;
  enableTracing?: boolean;
  cacheTimeout: number;
  rateLimiting?: {
    enabled: boolean;
    maxRequests: number;
    windowMs: number;
  };
}

export interface ServiceHealth {
  status: 'healthy' | 'degraded' | 'unhealthy';
  timestamp: string;
  version: string;
  uptime: number;
  dependencies: Record<string, {
    status: 'up' | 'down' | 'degraded';
    responseTime?: number;
    lastCheck: string;
  }>;
  metrics: {
    requestCount: number;
    errorRate: number;
    averageResponseTime: number;
    cacheHitRate?: number;
  };
}

export interface CacheEntry<T> {
  key: string;
  data: T;
  timestamp: number;
  ttl: number;
  hits: number;
  lastAccessed: number;
  tags?: string[];
}

export interface CacheConfig {
  enabled: boolean;
  defaultTTL: number;
  maxSize: number;
  cleanupInterval: number;
  compressionEnabled: boolean;
  encryptionEnabled: boolean;
}

export type CacheStore = Map<string, CacheEntry<unknown>>;

// ===============================
// BATCH OPERATION TYPES
// ===============================

export interface BatchRequest<T = unknown> {
  items: T[];
  options?: {
    continueOnError?: boolean;
    validateAll?: boolean;
    transactional?: boolean;
  };
}

export interface BatchResponse<T = unknown, E = ApiError> {
  success: boolean;
  results: Array<{
    index: number;
    success: boolean;
    data?: T;
    error?: E;
  }>;
  summary: {
    total: number;
    successful: number;
    failed: number;
    skipped: number;
  };
  meta: ResponseMeta;
}

// ===============================
// TYPE GUARDS FOR API TYPES
// ===============================

export const isApiResponse = <T>(obj: unknown): obj is ApiResponse<T> => {
  return typeof obj === 'object' && obj !== null && 'success' in obj;
};

export const isApiError = (obj: unknown): obj is ApiError => {
  return obj instanceof ApiError || (
    typeof obj === 'object' && 
    obj !== null && 
    'code' in obj && 
    'status' in obj
  );
};

export const isPaginatedResponse = <T>(obj: unknown): obj is ApiResponse<ListResponse<T>> => {
  return isApiResponse(obj) && 
         obj.data !== undefined && 
         typeof obj.data === 'object' && 
         obj.data !== null && 
         'items' in obj.data && 
         'meta' in obj.data;
};
