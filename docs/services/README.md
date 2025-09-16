# Services Documentation

## ⚙️ Overview

This documentation covers the complete enterprise-level service architecture for BrainFit Society. The services layer provides a clean abstraction between the application logic and external data sources, following clean architecture principles.

## 📁 Documentation Files

- **[Service Architecture](./service-architecture.md)** - Overall service layer architecture
- **[Base Service](./base-service.md)** - Foundation service class documentation
- **[API Integration](./api-integration.md)** - HTTP client and API integration patterns
- **[Data Layer](./data-layer.md)** - Data access and transformation patterns
- **[Error Handling](./error-handling.md)** - Comprehensive error management
- **[Testing Guide](./testing-guide.md)** - Service testing patterns and examples

## 🚀 Quick Start

### Basic Service Usage
```typescript
import { UserService, DashboardService } from '../services';

// Get service instance (singleton pattern)
const userService = UserService.getInstance();
const dashboardService = DashboardService.getInstance();

// Use service methods with automatic error handling
const userProfile = await userService.getProfile();
const metrics = await dashboardService.getMetrics();
```

### Service with Error Handling
```typescript
const handleDataFetch = async () => {
  try {
    const response = await userService.updateProfile(profileData);
    
    if (response.success) {
      console.log('Profile updated:', response.data);
    } else {
      console.error('Update failed:', response.error);
    }
  } catch (error) {
    console.error('Service error:', error);
  }
};
```

## 🏗️ Architecture Overview

### Service Layer Structure
```
src/services/
├── BaseService.ts           # Foundation service class
├── HttpClient.ts           # HTTP client implementation
├── user/
│   ├── UserService.ts      # User-related operations
│   └── types.ts           # User service types
├── dashboard/
│   ├── DashboardService.ts # Dashboard operations
│   └── types.ts           # Dashboard service types
├── test/
│   ├── TestService.ts      # Test flow operations
│   └── types.ts           # Test service types
└── types/
    ├── api.types.ts        # API response types
    └── service.types.ts    # Service interfaces
```

### Key Features

#### ✅ **Clean Architecture**
- **Separation of Concerns**: Clear separation between data access and business logic
- **Dependency Injection**: Services are injected rather than directly instantiated
- **Interface-Based**: All services implement well-defined interfaces
- **Single Responsibility**: Each service handles one domain of functionality

#### ✅ **Enterprise Patterns**
- **Base Service Class**: Common functionality shared across all services
- **Singleton Pattern**: Single instance per service for consistency
- **Error Boundary**: Comprehensive error handling with proper typing
- **Retry Logic**: Automatic retry with exponential backoff for failed requests

#### ✅ **Type Safety**
- **Full TypeScript**: Complete type safety across all service operations
- **API Response Types**: Strongly typed API responses with proper error handling
- **Generic Patterns**: Reusable generic types for different data shapes
- **Validation**: Runtime validation of API responses

## 🔧 Service Architecture

### Base Service Class
```typescript
export abstract class BaseService {
  protected serviceName: string;
  protected httpClient: BaseHttpClient;
  protected logger: Logger;
  
  constructor(serviceName: string, httpClient?: BaseHttpClient) {
    this.serviceName = serviceName;
    this.httpClient = httpClient || new BaseHttpClient();
    this.logger = new Logger(`${serviceName}Service`);
  }
  
  // Common CRUD operations
  protected async getById<T>(id: string): Promise<ApiResponse<T>>
  protected async getList<T>(params?: QueryParams): Promise<ApiResponse<ListResponse<T>>>
  protected async create<T>(data: Partial<T>): Promise<ApiResponse<T>>
  protected async update<T>(id: string, data: Partial<T>): Promise<ApiResponse<T>>
  protected async delete(id: string): Promise<ApiResponse<void>>
  
  // Advanced operations
  protected async search<T>(query: string): Promise<ApiResponse<ListResponse<T>>>
  protected async filter<T>(filters: Record<string, unknown>): Promise<ApiResponse<ListResponse<T>>>
  protected async batchCreate<T>(items: Partial<T>[]): Promise<ApiResponse<T[]>>
}
```

### HTTP Client Implementation
```typescript
export class BaseHttpClient {
  private config: HttpClientConfig;
  private requestInterceptors: RequestInterceptor[] = [];
  private responseInterceptors: ResponseInterceptor[] = [];
  
  async get<T>(url: string, params?: QueryParams): Promise<ApiResponse<T>>
  async post<T>(url: string, data?: unknown): Promise<ApiResponse<T>>
  async put<T>(url: string, data?: unknown): Promise<ApiResponse<T>>
  async patch<T>(url: string, data?: unknown): Promise<ApiResponse<T>>
  async delete<T>(url: string): Promise<ApiResponse<T>>
  
  // Advanced features
  addRequestInterceptor(interceptor: RequestInterceptor): void
  addResponseInterceptor(interceptor: ResponseInterceptor): void
  enableCache(config: CacheConfig): void
  setRetryPolicy(config: RetryConfig): void
}
```

## 📊 Service Implementations

### User Service
```typescript
export class UserService extends BaseService {
  private static instance: UserService;
  
  public static getInstance(): UserService {
    if (!UserService.instance) {
      UserService.instance = new UserService();
    }
    return UserService.instance;
  }
  
  // User profile operations
  async getProfile(): Promise<ApiResponse<User>>
  async updateProfile(data: Partial<User>): Promise<ApiResponse<User>>
  async changePassword(data: ChangePasswordRequest): Promise<ApiResponse<void>>
  
  // User preferences
  async getPreferences(): Promise<ApiResponse<UserPreferences>>
  async updatePreferences(prefs: Partial<UserPreferences>): Promise<ApiResponse<UserPreferences>>
  
  // Subscription management
  async getSubscription(): Promise<ApiResponse<Subscription>>
  async updateSubscription(data: SubscriptionUpdate): Promise<ApiResponse<Subscription>>
}
```

### Dashboard Service
```typescript
export class DashboardService extends BaseService {
  private static instance: DashboardService;
  
  public static getInstance(): DashboardService {
    if (!DashboardService.instance) {
      DashboardService.instance = new DashboardService();
    }
    return DashboardService.instance;
  }
  
  // Dashboard data
  async getMetrics(filters?: MetricsFilters): Promise<ApiResponse<DashboardMetrics>>
  async getActivities(params?: ActivityParams): Promise<ApiResponse<ListResponse<Activity>>>
  async getProgress(timeRange?: TimeRange): Promise<ApiResponse<ProgressData>>
  
  // Analytics
  async trackEvent(event: AnalyticsEvent): Promise<ApiResponse<void>>
  async getInsights(): Promise<ApiResponse<UserInsights>>
}
```

### Test Service  
```typescript
export class TestService extends BaseService {
  private static instance: TestService;
  
  public static getInstance(): TestService {
    if (!TestService.instance) {
      TestService.instance = new TestService();
    }
    return TestService.instance;
  }
  
  // Test operations
  async submitTest(testData: TestSubmission): Promise<ApiResponse<TestResult>>
  async getTestHistory(params?: HistoryParams): Promise<ApiResponse<ListResponse<TestResult>>>
  async getTestById(id: string): Promise<ApiResponse<TestResult>>
  
  // Draft management
  async saveDraft(draft: TestDraft): Promise<ApiResponse<void>>
  async getDraft(): Promise<ApiResponse<TestDraft | null>>
  async deleteDraft(): Promise<ApiResponse<void>>
  
  // Test templates and questions
  async getTestTemplate(): Promise<ApiResponse<TestTemplate>>
  async getQuestions(category?: string): Promise<ApiResponse<Question[]>>
}
```

## 🔒 Error Handling System

### API Response Pattern
```typescript
interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  errors?: Record<string, string[]>;
  meta?: ResponseMeta;
}
```

### Error Types
```typescript
enum ErrorCode {
  // Client errors (400-499)
  BAD_REQUEST = 'BAD_REQUEST',
  UNAUTHORIZED = 'UNAUTHORIZED', 
  FORBIDDEN = 'FORBIDDEN',
  NOT_FOUND = 'NOT_FOUND',
  
  // Server errors (500-599)
  INTERNAL_SERVER_ERROR = 'INTERNAL_SERVER_ERROR',
  SERVICE_UNAVAILABLE = 'SERVICE_UNAVAILABLE',
  
  // Custom application errors
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  BUSINESS_LOGIC_ERROR = 'BUSINESS_LOGIC_ERROR',
  NETWORK_ERROR = 'NETWORK_ERROR'
}
```

### Error Recovery Patterns
```typescript
// Automatic retry with exponential backoff
const retryConfig = {
  maxRetries: 3,
  baseDelay: 1000,
  maxDelay: 10000,
  exponentialBase: 2
};

// Circuit breaker pattern
const circuitBreakerConfig = {
  failureThreshold: 5,
  resetTimeout: 30000,
  monitoringPeriod: 60000
};
```

## 🎯 Usage Patterns

### Service Integration with Redux
```typescript
// In async thunks
export const fetchUserProfile = createAsyncThunk(
  'user/fetchProfile',
  async (_, { rejectWithValue }) => {
    try {
      const userService = UserService.getInstance();
      const response = await userService.getProfile();
      
      if (response.success) {
        return response.data;
      } else {
        return rejectWithValue(response.error || 'Failed to fetch profile');
      }
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);
```

### Service Integration with Components
```typescript
const UserProfile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const userService = UserService.getInstance();
        const response = await userService.getProfile();
        
        if (response.success) {
          setUser(response.data);
        } else {
          setError(response.error);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    
    loadProfile();
  }, []);
  
  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;
  
  return <UserProfileView user={user} />;
};
```

## 🔧 Configuration & Environment

### Service Configuration
```typescript
export interface ServiceConfig {
  apiBaseUrl: string;
  timeout: number;
  retries: number;
  enableLogging: boolean;
  enableCache: boolean;
  enableAnalytics: boolean;
}

const serviceConfig: ServiceConfig = {
  apiBaseUrl: process.env.API_BASE_URL || 'http://localhost:4000',
  timeout: 10000,
  retries: 3,
  enableLogging: __DEV__,
  enableCache: true,
  enableAnalytics: !__DEV__
};
```

### Environment-Specific Settings
```typescript
const environments = {
  development: {
    apiBaseUrl: 'http://localhost:4000',
    enableLogging: true,
    enableCache: false
  },
  staging: {
    apiBaseUrl: 'https://api-staging.brainfitsociety.com',
    enableLogging: true,
    enableCache: true
  },
  production: {
    apiBaseUrl: 'https://api.brainfitsociety.com',
    enableLogging: false,
    enableCache: true
  }
};
```

## 📈 Performance Features

### Caching Strategy
- **In-Memory Cache**: Frequently accessed data cached in memory
- **Persistent Cache**: Long-term data cached in AsyncStorage
- **Cache Invalidation**: Automatic cache invalidation on data updates
- **Cache TTL**: Time-to-live configuration for different data types

### Request Optimization
- **Request Deduplication**: Prevent duplicate simultaneous requests
- **Request Batching**: Combine multiple requests where possible
- **Compression**: Automatic request/response compression
- **Connection Pooling**: Efficient connection management

## 🧪 Testing Patterns

### Service Unit Testing
```typescript
describe('UserService', () => {
  let userService: UserService;
  let mockHttpClient: jest.Mocked<BaseHttpClient>;
  
  beforeEach(() => {
    mockHttpClient = createMockHttpClient();
    userService = new UserService('test', mockHttpClient);
  });
  
  it('should fetch user profile successfully', async () => {
    const mockUser = { id: '1', name: 'John Doe', email: 'john@example.com' };
    mockHttpClient.get.mockResolvedValue({ success: true, data: mockUser });
    
    const result = await userService.getProfile();
    
    expect(result.success).toBe(true);
    expect(result.data).toEqual(mockUser);
  });
});
```

### Integration Testing
```typescript
describe('UserService Integration', () => {
  it('should handle API errors gracefully', async () => {
    const userService = UserService.getInstance();
    
    // Mock API to return error
    jest.spyOn(global, 'fetch').mockRejectedValue(new Error('Network error'));
    
    const result = await userService.getProfile();
    
    expect(result.success).toBe(false);
    expect(result.error).toBeDefined();
  });
});
```

## 📚 Best Practices

### ✅ **Do**
- Use the singleton pattern for service instances
- Implement proper error handling in all service methods
- Use TypeScript interfaces for all API contracts
- Log important operations for debugging
- Implement retry logic for transient failures
- Use caching for frequently accessed data

### ❌ **Don't**
- Make direct fetch calls from components
- Ignore error responses from services
- Create multiple instances of the same service
- Hardcode API URLs or configuration
- Skip validation of API responses
- Ignore performance considerations

## 🔄 Migration Guide

### From Direct API Calls
```typescript
// ❌ Old way: Direct fetch in component
const fetchUser = async () => {
  try {
    const response = await fetch('/api/user');
    const user = await response.json();
    setUser(user);
  } catch (error) {
    setError(error.message);
  }
};

// ✅ New way: Use service layer
const fetchUser = async () => {
  const userService = UserService.getInstance();
  const response = await userService.getProfile();
  
  if (response.success) {
    setUser(response.data);
  } else {
    setError(response.error);
  }
};
```

## 📚 Additional Resources

- **[Clean Architecture](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)**
- **[Service Layer Pattern](https://martinfowler.com/eaaCatalog/serviceLayer.html)**
- **[API Design Best Practices](https://docs.microsoft.com/en-us/azure/architecture/best-practices/api-design)**
- **[TypeScript Handbook](https://www.typescriptlang.org/docs/)**

---

**Status**: ✅ Complete and Production-Ready  
**Last Updated**: September 15, 2025  
**Version**: 1.0.0
