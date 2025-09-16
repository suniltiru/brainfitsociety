/**
 * BaseService
 * 
 * Abstract base class for all API services providing common
 * functionality, error handling, and consistent patterns
 */

import { BaseHttpClient } from './http/BaseHttpClient';
import { 
  ApiResponse, 
  ApiError, 
  ErrorCode,
  QueryParams, 
  ListResponse, 
  ServiceConfig 
} from '../types/api.types';
import { Logger } from '../utils/logger';
import { ConfigManager } from '../config/ConfigManager';

export abstract class BaseService {
  protected readonly httpClient: BaseHttpClient;
  protected readonly logger: Logger;
  protected readonly serviceName: string;

  constructor(serviceName: string, httpClient?: BaseHttpClient) {
    this.serviceName = serviceName;
    this.logger = new Logger(`${serviceName}Service`);
    this.httpClient = httpClient || new BaseHttpClient();
  }

  // ===============================
  // COMMON CRUD OPERATIONS
  // ===============================

  protected async getById<T>(id: string, endpoint?: string): Promise<ApiResponse<T>> {
    try {
      const url = endpoint || `/${this.getEndpoint()}/${id}`;
      this.logger.debug('Getting entity by ID', { id, url });
      
      return await this.httpClient.get<T>(url);
    } catch (error) {
      return this.handleError(error, 'getById');
    }
  }

  protected async getList<T>(params?: QueryParams, endpoint?: string): Promise<ApiResponse<ListResponse<T>>> {
    try {
      const url = endpoint || `/${this.getEndpoint()}`;
      this.logger.debug('Getting entity list', { params, url });
      
      return await this.httpClient.get<ListResponse<T>>(url, params);
    } catch (error) {
      return this.handleError(error, 'getList');
    }
  }

  protected async create<T, U = T>(data: Partial<T>, endpoint?: string): Promise<ApiResponse<U>> {
    try {
      const url = endpoint || `/${this.getEndpoint()}`;
      this.logger.debug('Creating entity', { data, url });
      
      return await this.httpClient.post<U>(url, data);
    } catch (error) {
      return this.handleError(error, 'create');
    }
  }

  protected async update<T, U = T>(
    id: string, 
    data: Partial<T>, 
    endpoint?: string
  ): Promise<ApiResponse<U>> {
    try {
      const url = endpoint || `/${this.getEndpoint()}/${id}`;
      this.logger.debug('Updating entity', { id, data, url });
      
      return await this.httpClient.put<U>(url, data);
    } catch (error) {
      return this.handleError(error, 'update');
    }
  }

  protected async partialUpdate<T, U = T>(
    id: string, 
    data: Partial<T>, 
    endpoint?: string
  ): Promise<ApiResponse<U>> {
    try {
      const url = endpoint || `/${this.getEndpoint()}/${id}`;
      this.logger.debug('Partially updating entity', { id, data, url });
      
      return await this.httpClient.patch<U>(url, data);
    } catch (error) {
      return this.handleError(error, 'partialUpdate');
    }
  }

  protected async delete<T = void>(id: string, endpoint?: string): Promise<ApiResponse<T>> {
    try {
      const url = endpoint || `/${this.getEndpoint()}/${id}`;
      this.logger.debug('Deleting entity', { id, url });
      
      return await this.httpClient.delete<T>(url);
    } catch (error) {
      return this.handleError(error, 'delete');
    }
  }

  // ===============================
  // BATCH OPERATIONS
  // ===============================

  protected async batchCreate<T, U = T>(items: Partial<T>[], endpoint?: string): Promise<ApiResponse<U[]>> {
    try {
      const url = endpoint || `/${this.getEndpoint()}/batch`;
      this.logger.debug('Batch creating entities', { count: items.length, url });
      
      return await this.httpClient.post<U[]>(url, { items });
    } catch (error) {
      return this.handleError(error, 'batchCreate');
    }
  }

  protected async batchUpdate<T, U = T>(
    updates: { id: string; data: Partial<T> }[], 
    endpoint?: string
  ): Promise<ApiResponse<U[]>> {
    try {
      const url = endpoint || `/${this.getEndpoint()}/batch`;
      this.logger.debug('Batch updating entities', { count: updates.length, url });
      
      return await this.httpClient.put<U[]>(url, { updates });
    } catch (error) {
      return this.handleError(error, 'batchUpdate');
    }
  }

  protected async batchDelete(ids: string[], endpoint?: string): Promise<ApiResponse<void>> {
    try {
      const url = endpoint || `/${this.getEndpoint()}/batch`;
      this.logger.debug('Batch deleting entities', { count: ids.length, url });
      
      return await this.httpClient.delete<void>(url);
    } catch (error) {
      return this.handleError(error, 'batchDelete');
    }
  }

  // ===============================
  // SEARCH & FILTERING
  // ===============================

  protected async search<T>(
    query: string, 
    params?: QueryParams, 
    endpoint?: string
  ): Promise<ApiResponse<ListResponse<T>>> {
    try {
      const url = endpoint || `/${this.getEndpoint()}/search`;
      const searchParams = { ...params, q: query };
      
      this.logger.debug('Searching entities', { query, params: searchParams, url });
      
      return await this.httpClient.get<ListResponse<T>>(url, searchParams);
    } catch (error) {
      return this.handleError(error, 'search');
    }
  }

  protected async filter<T>(
    filters: Record<string, unknown>, 
    params?: QueryParams, 
    endpoint?: string
  ): Promise<ApiResponse<ListResponse<T>>> {
    try {
      const url = endpoint || `/${this.getEndpoint()}/filter`;
      const filterParams = { ...params, filters };
      
      this.logger.debug('Filtering entities', { filters, params: filterParams, url });
      
      return await this.httpClient.get<ListResponse<T>>(url, filterParams);
    } catch (error) {
      return this.handleError(error, 'filter');
    }
  }

  // ===============================
  // UTILITY METHODS
  // ===============================

  protected async exists(id: string, endpoint?: string): Promise<ApiResponse<boolean>> {
    try {
      const url = endpoint || `/${this.getEndpoint()}/${id}/exists`;
      this.logger.debug('Checking entity existence', { id, url });
      
      return await this.httpClient.get<boolean>(url);
    } catch (error) {
      return this.handleError(error, 'exists');
    }
  }

  protected async count(params?: QueryParams, endpoint?: string): Promise<ApiResponse<number>> {
    try {
      const url = endpoint || `/${this.getEndpoint()}/count`;
      this.logger.debug('Counting entities', { params, url });
      
      return await this.httpClient.get<number>(url, params);
    } catch (error) {
      return this.handleError(error, 'count');
    }
  }

  // ===============================
  // ERROR HANDLING
  // ===============================

  protected handleError<T>(error: unknown, operation: string): ApiResponse<T> {
    this.logger.error(`${operation} failed`, {
      service: this.serviceName,
      error: error instanceof Error ? error.message : 'Unknown error',
      stack: error instanceof Error ? error.stack : undefined
    });

    if (error instanceof ApiError) {
      return {
        success: false,
        error: error.message,
        meta: {
          timestamp: new Date().toISOString(),
          requestId: `error_${Date.now()}`,
          version: '1.0'
        }
      };
    }

    return {
      success: false,
      error: 'An unexpected error occurred',
      meta: {
        timestamp: new Date().toISOString(),
        requestId: `error_${Date.now()}`,
        version: '1.0'
      }
    };
  }

  protected createSuccessResponse<T>(
    data: T, 
    message?: string
  ): ApiResponse<T> {
    return {
      success: true,
      data,
      message,
      meta: {
        timestamp: new Date().toISOString(),
        requestId: `success_${Date.now()}`,
        version: '1.0'
      }
    };
  }

  // ===============================
  // ABSTRACT METHODS
  // ===============================

  /**
   * Get the base endpoint for this service
   * Example: 'users', 'posts', 'auth'
   */
  protected abstract getEndpoint(): string;

  // ===============================
  // VALIDATION HELPERS
  // ===============================

  protected validateRequired(data: Record<string, unknown> | object, fields: string[]): void {
    const dataRecord = data as Record<string, unknown>;
    const missing = fields.filter(field => !dataRecord[field]);
    
    if (missing.length > 0) {
      throw new ApiError(
        `Missing required fields: ${missing.join(', ')}`,
        ErrorCode.VALIDATION_ERROR,
        400,
        [{ code: ErrorCode.VALIDATION_ERROR, context: { missingFields: missing } }]
      );
    }
  }

  protected validateId(id: string): void {
    if (!id || typeof id !== 'string' || id.trim().length === 0) {
      throw new ApiError(
        'Invalid ID provided',
        ErrorCode.INVALID_ID,
        400,
        [{ code: ErrorCode.INVALID_ID, context: { providedId: id } }]
      );
    }
  }

  protected sanitizeParams(params: QueryParams): QueryParams {
    const sanitized: QueryParams = {};
    
    if (params.page && params.page > 0) {
      sanitized.page = params.page;
    }
    
    if (params.limit && params.limit > 0 && params.limit <= 100) {
      sanitized.limit = params.limit;
    }
    
    if (params.sort && typeof params.sort === 'string') {
      sanitized.sort = params.sort;
    }
    
    if (params.order && (params.order === 'asc' || params.order === 'desc')) {
      sanitized.order = params.order;
    }
    
    if (params.search && typeof params.search === 'string') {
      sanitized.search = params.search.trim();
    }
    
    if (params.filters && typeof params.filters === 'object') {
      sanitized.filters = params.filters;
    }
    
    return sanitized;
  }
}
