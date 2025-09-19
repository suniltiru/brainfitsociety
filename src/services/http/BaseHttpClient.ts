/**
 * BaseHttpClient
 * 
 * Enterprise-level HTTP client with interceptors, error handling,
 * retry logic, caching, and comprehensive logging
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  RequestConfig,
  RequestInterceptor,
  ResponseInterceptor,
  ApiResponse,
  ApiError,
  ErrorCode,
  ServiceConfig,
  CacheStore,
  CacheEntry,
  HttpMethod
} from '../../types/api.types';
import { Logger } from '../../utils/logger';
import { ConfigManager } from '../../config/ConfigManager';

export class BaseHttpClient {
  private readonly config: ServiceConfig;
  private readonly cache: CacheStore = new Map();
  private readonly requestInterceptors: RequestInterceptor[] = [];
  private readonly responseInterceptors: ResponseInterceptor[] = [];
  private readonly logger: Logger;

  constructor(config?: Partial<ServiceConfig>) {
    this.config = {
      name: 'BaseHttpClient',
      version: '1.0.0',
      baseURL: ConfigManager.getApiBaseUrl(),
      timeout: 30000,
      retries: 3,
      enableLogging: ConfigManager.isDevelopment(),
      enableCache: true,
      cacheTimeout: 5 * 60 * 1000, // 5 minutes
      ...config
    };
    
    this.logger = new Logger('BaseHttpClient');
    this.setupDefaultInterceptors();
  }

  // ===============================
  // PUBLIC API METHODS
  // ===============================

  public async get<T>(url: string, params?: Record<string, unknown>): Promise<ApiResponse<T>> {
    return this.request<T>({
      method: 'GET',
      url,
      params
    });
  }

  public async post<T>(url: string, data?: unknown): Promise<ApiResponse<T>> {
    return this.request<T>({
      method: 'POST',
      url,
      data
    });
  }

  public async put<T>(url: string, data?: unknown): Promise<ApiResponse<T>> {
    return this.request<T>({
      method: 'PUT',
      url,
      data
    });
  }

  public async patch<T>(url: string, data?: unknown): Promise<ApiResponse<T>> {
    return this.request<T>({
      method: 'PATCH',
      url,
      data
    });
  }

  public async delete<T>(url: string): Promise<ApiResponse<T>> {
    return this.request<T>({
      method: 'DELETE',
      url
    });
  }

  // ===============================
  // CORE REQUEST METHOD
  // ===============================

  public async request<T>(config: RequestConfig): Promise<ApiResponse<T>> {
    const startTime = Date.now();
    const requestId = this.generateRequestId();
    
    try {
      // Apply request interceptors
      let processedConfig = { ...config };
      processedConfig.requestId = requestId;
      
      for (const interceptor of this.requestInterceptors) {
        processedConfig = await interceptor.onRequest(processedConfig);
      }

      // Check cache for GET requests
      if (processedConfig.method === 'GET' && this.config.enableCache) {
        const cachedResponse = this.getCachedResponse<T>(processedConfig);
        if (cachedResponse) {
          this.logger.debug('Cache hit', { url: processedConfig.url, requestId });
          return cachedResponse;
        }
      }

      // Execute request with retry logic
      const response = await this.executeWithRetry<T>(processedConfig);
      
      // Apply response interceptors
      let processedResponse = response;
      for (const interceptor of this.responseInterceptors) {
        processedResponse = await interceptor.onResponse(processedResponse) as ApiResponse<T>;
      }

      // Cache successful responses
      if (this.config.enableCache && !config.skipCache) {
        this.setCachedResponse(processedConfig, processedResponse);
      }      // Log successful request
      this.logger.info('Request completed', {
        method: processedConfig.method,
        url: processedConfig.url,
        status: 'success',
        duration: Date.now() - startTime,
        requestId
      });

      return processedResponse;

    } catch (error) {
      // Apply error interceptors
      for (const interceptor of this.requestInterceptors) {
        if (error instanceof ApiError) {
          await interceptor.onRequestError(error);
        }
      }

      // Log error
      this.logger.error('Request failed', {
        method: config.method,
        url: config.url,
        error: error instanceof Error ? error.message : 'Unknown error',
        duration: Date.now() - startTime,
        requestId
      });

      throw error;
    }
  }

  // ===============================
  // INTERCEPTOR MANAGEMENT
  // ===============================

  public addRequestInterceptor(interceptor: RequestInterceptor): void {
    this.requestInterceptors.push(interceptor);
  }

  public addResponseInterceptor<T>(interceptor: ResponseInterceptor<T>): void {
    this.responseInterceptors.push(interceptor as ResponseInterceptor);
  }

  public clearInterceptors(): void {
    this.requestInterceptors.length = 0;
    this.responseInterceptors.length = 0;
    this.setupDefaultInterceptors();
  }

  // ===============================
  // CACHE MANAGEMENT
  // ===============================

  public clearCache(): void {
    this.cache.clear();
    this.logger.debug('Cache cleared');
  }

  public removeCacheEntry(key: string): void {
    this.cache.delete(key);
    this.logger.debug('Cache entry removed', { key });
  }

  // ===============================
  // PRIVATE METHODS
  // ===============================

  private async executeWithRetry<T>(config: RequestConfig): Promise<ApiResponse<T>> {
    let lastError: Error | null = null;
    const maxRetries = config.retries ?? this.config.retries;

    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      try {
        return await this.executeRequest<T>(config);
      } catch (error) {
        lastError = error instanceof Error ? error : new Error('Unknown error');
        
        if (attempt < maxRetries && this.shouldRetry(error)) {
          const delay = this.calculateRetryDelay(attempt);
          this.logger.warn('Request failed, retrying', {
            attempt: attempt + 1,
            maxRetries,
            delay,
            error: lastError.message
          });
          await this.delay(delay);
        } else {
          break;
        }
      }
    }

    throw lastError || new ApiError('Request failed after retries');
  }

  private async executeRequest<T>(config: RequestConfig): Promise<ApiResponse<T>> {
    const url = this.buildUrl(config.url, config.params);
    const headers = await this.buildHeaders(config.headers);
    
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), config.timeout ?? this.config.timeout);

    try {
      const response = await fetch(url, {
        method: config.method,
        headers,
        body: config.data ? JSON.stringify(config.data) : undefined,
        signal: controller.signal
      });

      clearTimeout(timeout);
      return await this.parseResponse<T>(response);

    } catch (error) {
      clearTimeout(timeout);
      
      if (error instanceof Error && error.name === 'AbortError') {
        throw new ApiError('Request timeout', ErrorCode.TIMEOUT, 408);
      }
      
      // If it's already an ApiError (like from parseResponse), preserve it
      if (error instanceof ApiError) {
        throw error;
      }
      
      throw new ApiError(
        'Network error',
        ErrorCode.NETWORK_ERROR,
        0,
        [{ code: ErrorCode.NETWORK_ERROR, context: { originalError: error } }]
      );
    }
  }

  private async parseResponse<T>(response: Response): Promise<ApiResponse<T>> {
    let data: unknown;
    
    try {
      const text = await response.text();
      data = text ? JSON.parse(text) : null;
    } catch (error) {
      throw new ApiError('Invalid JSON response', ErrorCode.INVALID_JSON, response.status);
    }

    if (!response.ok) {
      const errorMessage = (data as any)?.error || (data as any)?.message || `HTTP ${response.status}`;
      const errorCode = (data as any)?.code || `HTTP_${response.status}`;
      
      const errorDetails = data ? [{ 
        code: errorCode as ErrorCode, 
        context: data as Record<string, unknown>
      }] : [];
      
      throw new ApiError(errorMessage, errorCode as ErrorCode, response.status, errorDetails);
    }

    return {
      success: true,
      data: (data as any)?.data || data,
      message: (data as any)?.message,
      meta: {
        timestamp: new Date().toISOString(),
        requestId: this.generateRequestId(),
        version: '1.0',
        ...(data as any)?.meta
      }
    } as ApiResponse<T>;
  }

  private buildUrl(path: string, params?: Record<string, unknown>): string {
    const baseUrl = path.startsWith('http') ? path : `${this.config.baseURL}${path}`;
    
    if (!params || Object.keys(params).length === 0) {
      return baseUrl;
    }

    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        searchParams.append(key, String(value));
      }
    });

    return `${baseUrl}?${searchParams.toString()}`;
  }

  private async buildHeaders(customHeaders?: Record<string, string>): Promise<Record<string, string>> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      ...customHeaders
    };

    // Add authorization header if token exists
    try {
      const token = await AsyncStorage.getItem('@brainfitsociety:auth_token');
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
    } catch (error) {
      this.logger.warn('Failed to get auth token', { error });
    }

    return headers;
  }

  private setupDefaultInterceptors(): void {
    // Default request interceptor
    this.addRequestInterceptor({
      onRequest: async (config: RequestConfig) => {
        this.logger.debug('Request interceptor', {
          method: config.method,
          url: config.url
        });
        return config;
      },
      onRequestError: async (error: ApiError) => {
        this.logger.error('Request interceptor error', { error: error.message });
        throw error;
      }
    });

    // Default response interceptor
    this.addResponseInterceptor({
      onResponse: async (response: ApiResponse) => {
        this.logger.debug('Response interceptor', { success: response.success });
        return response;
      },
      onResponseError: async (error: ApiError) => {
        this.logger.error('Response interceptor error', { error: error.message });
        throw error;
      }
    });
  }

  private getCachedResponse<T>(config: RequestConfig): ApiResponse<T> | null {
    const cacheKey = this.generateCacheKey(config);
    const entry = this.cache.get(cacheKey) as CacheEntry<ApiResponse<T>> | undefined;
    
    if (entry && Date.now() - entry.timestamp < entry.ttl) {
      return entry.data;
    }
    
    if (entry) {
      this.cache.delete(cacheKey);
    }
    
    return null;
  }

  private setCachedResponse<T>(config: RequestConfig, response: ApiResponse<T>): void {
    const cacheKey = this.generateCacheKey(config);
    this.cache.set(cacheKey, {
      key: cacheKey,
      data: response,
      timestamp: Date.now(),
      ttl: this.config.cacheTimeout,
      hits: 0,
      lastAccessed: Date.now()
    });
  }

  private generateCacheKey(config: RequestConfig): string {
    const params = config.params ? JSON.stringify(config.params) : '';
    return `${config.method}:${config.url}:${params}`;
  }

  private generateRequestId(): string {
    return `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  private shouldRetry(error: unknown): boolean {
    if (error instanceof ApiError) {
      // Don't retry client errors (4xx)
      if (error.status >= 400 && error.status < 500) {
        return false;
      }
      
      // Retry server errors (5xx) and network errors
      return error.status >= 500 || error.status === 0;
    }
    
    return true;
  }

  private calculateRetryDelay(attempt: number): number {
    // Exponential backoff with jitter
    const baseDelay = 1000; // 1 second
    const exponentialDelay = baseDelay * Math.pow(2, attempt);
    const jitter = Math.random() * 1000; // Up to 1 second jitter
    return Math.min(exponentialDelay + jitter, 30000); // Cap at 30 seconds
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}
