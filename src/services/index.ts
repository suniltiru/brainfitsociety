/**
 * Services Index
 * 
 * Enterprise-level service exports with clean architecture
 * and standardized naming conventions
 */

// ===============================
// CORE SERVICES
// ===============================

export { BaseHttpClient } from './http/BaseHttpClient';
export { BaseService } from './BaseService';
export { ServiceFactory, serviceFactory } from './ServiceFactory';

// ===============================
// SPECIFIC SERVICES
// ===============================

export { AuthService } from './auth/AuthService';
export { UserService } from './user/UserService';
export { DashboardService } from './dashboard/DashboardService';

// ===============================
// SERVICE TYPES (from API types)
// ===============================

export type {
  LoginRequest,
  AuthTokens,
  User,
  ApiResponse
} from '../types/api.types';

// ===============================
// CONVENIENCE EXPORTS
// ===============================

import { serviceFactory } from './ServiceFactory';

// Pre-configured service instances (recommended approach)
export const authService = serviceFactory.getAuthService();
export const userService = serviceFactory.getUserService();
export const httpClient = serviceFactory.getHttpClient();

// Create service bundle for easy access
export const services = serviceFactory.createServiceBundle();

// ===============================
// DEFAULT EXPORT
// ===============================

export default {
  // Factory (for advanced usage)
  factory: serviceFactory,
  
  // Pre-configured services (recommended)
  auth: authService,
  user: userService,
  http: httpClient,
  
  // Service bundle
  services,
  
  // Utility methods
  async initialize() {
    return serviceFactory.initializeServices();
  },
  
  async destroy() {
    return serviceFactory.destroyServices();
  },
  
  getHealth() {
    return serviceFactory.getServiceHealth();
  }
};
