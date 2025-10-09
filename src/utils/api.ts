// Detect if we're running over HTTPS and adjust API URL accordingly
const getApiUrl = () => {
  // Check if we're in a secure context (HTTPS)
  if (typeof window !== 'undefined' && window.location) {
    try {
      const isSecure = window.location.protocol === 'https:';
      const isLocalhost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
      
      if (isSecure && !isLocalhost) {
        // For HTTPS environments, try to use HTTPS backend or a tunnel
        // You might need to set up an HTTPS tunnel or use a secure backend URL
        return 'https://api.brainfitsociety.com'; // Use your actual HTTPS backend
      }
    } catch (error) {
      console.warn('Error accessing window.location:', error);
      // Fallback for standalone APKs where window.location might be undefined
      return 'mock://standalone-apk';
    }
  }
  
  // Default to HTTP for local development or fallback
  return 'http://192.168.1.9:4000';
};

export const API_URL = getApiUrl();

export async function login(email: string, password: string) {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  return res.json();
}

export async function getMe(token: string) {
  const res = await fetch(`${API_URL}/auth/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
}

export async function saveTestToBackend(testData: any) {
  try {
    const res = await fetch(`${API_URL}/tests`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(testData),
    });
    
    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
    return res.json();
  } catch (error) {
    // Handle mixed content error or network issues
    if (error instanceof TypeError && error.message.includes('Failed to fetch')) {
      console.warn('Network error - possibly due to mixed content policy. Saving locally...');
      // Save to local storage as fallback
      const localData = {
        ...testData,
        savedAt: new Date().toISOString(),
        status: 'pending_upload'
      };
      localStorage.setItem(`test_${Date.now()}`, JSON.stringify(localData));
      
      // Return a mock response indicating local save
      return {
        success: true,
        message: 'Test saved locally. Will sync when connection is available.',
        localSave: true
      };
    }
    throw error;
  }
}
