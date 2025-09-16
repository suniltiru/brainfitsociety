/**
 * ServiceFactory
 * 
 * Enterprise-level service factory implementing dependency injection,
 * service lifecycle management, and configuration
 */

import { BaseHttpClient } from './http/BaseHttpClient';
import { AuthService } from './auth/AuthService';
import { UserService } from './user/UserService';
import { Logger } from '../utils/logger';
import { ConfigManager } from '../config/ConfigManager';
import { ServiceConfig } from '../types/api.types';

export interface ServiceFactoryConfig {
  httpClient?: ServiceConfig;
  enableSingletons?: boolean;
  enableLogging?: boolean;
}

export class ServiceFactory {
  private static instance: ServiceFactory;
  private readonly logger: Logger;
  private readonly config: ServiceFactoryConfig;
  
  // Service instances (for singleton pattern)
  private httpClientInstance: BaseHttpClient | null = null;
  private authServiceInstance: AuthService | null = null;
  private userServiceInstance: UserService | null = null;

  // Service registry for dynamic service management
  private readonly serviceRegistry = new Map<string, () => unknown>();
  private readonly serviceInstances = new Map<string, unknown>();

  constructor(config?: ServiceFactoryConfig) {
    this.config = {
      enableSingletons: true,
      enableLogging: ConfigManager.isDevelopment(),
      ...config
    };
    
    this.logger = new Logger('ServiceFactory');
    this.initializeServiceRegistry();
    
    if (this.config.enableLogging) {
      this.logger.info('ServiceFactory initialized', { config: this.config });
    }
  }

  // Singleton pattern for ServiceFactory itself
  public static getInstance(config?: ServiceFactoryConfig): ServiceFactory {
    if (!ServiceFactory.instance) {
      ServiceFactory.instance = new ServiceFactory(config);
    }
    return ServiceFactory.instance;
  }

  // ===============================
  // CORE SERVICE GETTERS
  // ===============================

  public getHttpClient(config?: Partial<ServiceConfig>): BaseHttpClient {
    if (this.config.enableSingletons && this.httpClientInstance) {
      return this.httpClientInstance;
    }

    const client = new BaseHttpClient({
      ...this.config.httpClient,
      ...config
    });

    if (this.config.enableSingletons) {
      this.httpClientInstance = client;
    }

    this.logger.debug('HTTP client created', { singleton: this.config.enableSingletons });
    return client;
  }

  public getAuthService(httpClient?: BaseHttpClient): AuthService {
    if (this.config.enableSingletons && this.authServiceInstance) {
      return this.authServiceInstance;
    }

    // For AuthService, we use its singleton pattern
    const service = AuthService.getInstance();

    if (this.config.enableSingletons) {
      this.authServiceInstance = service;
    }

    this.logger.debug('Auth service created', { singleton: this.config.enableSingletons });
    return service;
  }

  public getUserService(httpClient?: BaseHttpClient): UserService {
    if (this.config.enableSingletons && this.userServiceInstance) {
      return this.userServiceInstance;
    }

    // For UserService, we use its singleton pattern
    const service = UserService.getInstance();

    if (this.config.enableSingletons) {
      this.userServiceInstance = service;
    }

    this.logger.debug('User service created', { singleton: this.config.enableSingletons });
    return service;
  }

  // ===============================
  // DYNAMIC SERVICE MANAGEMENT
  // ===============================

  public registerService<T>(name: string, factory: () => T): void {
    this.serviceRegistry.set(name, factory);
    this.logger.debug('Service registered', { name });
  }

  public getService<T>(name: string): T | null {
    if (this.config.enableSingletons && this.serviceInstances.has(name)) {
      return this.serviceInstances.get(name) as T;
    }

    const factory = this.serviceRegistry.get(name);
    if (!factory) {
      this.logger.warn('Service not found in registry', { name });
      return null;
    }

    try {
      const instance = factory() as T;
      
      if (this.config.enableSingletons) {
        this.serviceInstances.set(name, instance);
      }

      this.logger.debug('Service created from registry', { name });
      return instance;
    } catch (error) {
      this.logger.error('Failed to create service from registry', { 
        name, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      });
      return null;
    }
  }

  public hasService(name: string): boolean {
    return this.serviceRegistry.has(name);
  }

  public unregisterService(name: string): boolean {
    const removed = this.serviceRegistry.delete(name);
    this.serviceInstances.delete(name);
    
    this.logger.debug('Service unregistered', { name, removed });
    return removed;
  }

  public listRegisteredServices(): string[] {
    return Array.from(this.serviceRegistry.keys());
  }

  // ===============================
  // SERVICE LIFECYCLE MANAGEMENT
  // ===============================

  public clearSingletons(): void {
    this.httpClientInstance = null;
    this.authServiceInstance = null;
    this.userServiceInstance = null;
    this.serviceInstances.clear();
    
    this.logger.info('All singleton instances cleared');
  }

  public reloadServices(): void {
    this.clearSingletons();
    this.logger.info('Services reloaded - next access will create new instances');
  }

  public getServiceHealth(): Record<string, {
    registered: boolean;
    instantiated: boolean;
    singleton: boolean;
  }> {
    const coreServices = ['auth', 'user', 'httpClient'];
    const health: Record<string, any> = {};

    // Check core services
    coreServices.forEach(service => {
      health[service] = {
        registered: true, // Core services are always "registered"
        instantiated: this.isServiceInstantiated(service),
        singleton: this.config.enableSingletons
      };
    });

    // Check registered services
    this.serviceRegistry.forEach((_, name) => {
      health[name] = {
        registered: true,
        instantiated: this.serviceInstances.has(name),
        singleton: this.config.enableSingletons
      };
    });

    return health;
  }

  // ===============================
  // CONVENIENCE METHODS
  // ===============================

  public createServiceBundle(): {
    httpClient: BaseHttpClient;
    authService: AuthService;
    userService: UserService;
  } {
    const httpClient = this.getHttpClient();
    
    return {
      httpClient,
      authService: this.getAuthService(httpClient),
      userService: this.getUserService(httpClient)
    };
  }

  public async initializeServices(): Promise<void> {
    try {
      this.logger.info('Initializing all services...');
      
      // Pre-create singleton instances
      if (this.config.enableSingletons) {
        this.getHttpClient();
        this.getAuthService();
        this.getUserService();
        
        // Initialize custom services
        this.serviceRegistry.forEach((factory, name) => {
          try {
            this.getService(name);
          } catch (error) {
            this.logger.error('Failed to initialize service', { 
              name, 
              error: error instanceof Error ? error.message : 'Unknown error' 
            });
          }
        });
      }
      
      this.logger.info('Service initialization completed');
    } catch (error) {
      this.logger.error('Service initialization failed', { 
        error: error instanceof Error ? error.message : 'Unknown error' 
      });
      throw error;
    }
  }

  public async destroyServices(): Promise<void> {
    try {
      this.logger.info('Destroying all services...');
      
      // Call cleanup methods if services have them
      if (this.authServiceInstance && 'destroy' in this.authServiceInstance) {
        await (this.authServiceInstance as any).destroy();
      }
      
      // Clear all instances
      this.clearSingletons();
      this.serviceRegistry.clear();
      
      this.logger.info('Service destruction completed');
    } catch (error) {
      this.logger.error('Service destruction failed', { 
        error: error instanceof Error ? error.message : 'Unknown error' 
      });
      throw error;
    }
  }

  // ===============================
  // CONFIGURATION MANAGEMENT
  // ===============================

  public updateConfig(config: Partial<ServiceFactoryConfig>): void {
    Object.assign(this.config, config);
    this.logger.info('ServiceFactory configuration updated', { config: this.config });
  }

  public getConfig(): ServiceFactoryConfig {
    return { ...this.config };
  }

  // ===============================
  // PRIVATE METHODS
  // ===============================

  private initializeServiceRegistry(): void {
    // Register factory functions for core services
    this.serviceRegistry.set('httpClient', () => this.getHttpClient());
    this.serviceRegistry.set('auth', () => this.getAuthService());
    this.serviceRegistry.set('user', () => this.getUserService());
    
    this.logger.debug('Core services registered in registry');
  }

  private isServiceInstantiated(serviceName: string): boolean {
    switch (serviceName) {
      case 'httpClient':
        return this.httpClientInstance !== null;
      case 'auth':
        return this.authServiceInstance !== null;
      case 'user':
        return this.userServiceInstance !== null;
      default:
        return this.serviceInstances.has(serviceName);
    }
  }
}

// Export singleton instance for convenience
export const serviceFactory = ServiceFactory.getInstance();

// Export default configured instance
export default serviceFactory;
