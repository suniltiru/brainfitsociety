/**
 * Fetch Override for Standalone APKs
 * 
 * Prevents "cannot read property protocol of undefined" errors
 * by intercepting and redirecting all fetch calls to mock responses
 */

import { mockService } from '../services/MockServiceManager';

// Detect if we're in standalone APK mode
const isStandaloneAPK = !__DEV__ && typeof window !== 'undefined' && process.env.NODE_ENV === 'production';

if (isStandaloneAPK) {
  console.log('🔧 Overriding fetch for standalone APK');
  
  // Store original fetch
  const originalFetch = global.fetch;
  
  // Override fetch to prevent crashes
  global.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
    try {
      const url = typeof input === 'string' ? input : input.toString();
      console.log('🔧 Intercepted fetch call:', url);
      
      // Mock response based on URL
      let mockData: any = { message: 'Mock response', data: [] };
      
      if (url.includes('/auth/login')) {
        try {
          const body = init?.body ? JSON.parse(init.body as string) : {};
          const result = await mockService.login(body.email || 'test@test.com', body.password || '123');
          mockData = result;
        } catch (error) {
          mockData = { error: 'Login failed', message: 'Invalid credentials' };
        }
      } else if (url.includes('/user/me') || url.includes('/user/profile')) {
        mockData = await mockService.getUserProfile('1');
      } else if (url.includes('/dashboard')) {
        mockData = await mockService.getDashboardData('1');
      } else if (url.includes('/brain-training')) {
        mockData = await mockService.getBrainTrainingData();
      } else if (url.includes('/community')) {
        mockData = await mockService.getCommunityData();
      } else if (url.includes('/notifications')) {
        mockData = await mockService.getNotifications('1');
      } else if (url.includes('/tests')) {
        mockData = {
          id: `test_${Date.now()}`,
          score: Math.floor(Math.random() * 100),
          completed: true,
          submittedAt: new Date().toISOString(),
        };
      }
      
      // Create mock Response object
      const mockResponse = new Response(JSON.stringify(mockData), {
        status: 200,
        statusText: 'OK',
        headers: { 'Content-Type': 'application/json' },
      });
      
      return mockResponse;
      
    } catch (error) {
      console.error('Fetch override error:', error);
      
      // Return error response
      return new Response(JSON.stringify({ error: 'Network error (mock)' }), {
        status: 500,
        statusText: 'Internal Server Error',
        headers: { 'Content-Type': 'application/json' },
      });
    }
  };
  
  console.log('✅ Fetch override installed for standalone APK');
}

export const initializeFetchOverride = () => {
  if (isStandaloneAPK) {
    console.log('🔧 Fetch override is active for standalone APK');
  } else {
    console.log('🔧 Fetch override skipped - not in standalone APK mode');
  }
};