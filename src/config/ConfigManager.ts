/**
 * Configuration Manager
 * 
 * Centralized configuration management with environment-specific
 * settings and runtime configuration updates
 */

export interface AppConfig {
  api: {
    baseUrl: string;
    timeout: number;
    retries: number;
  };
  auth: {
    tokenKey: string;
    refreshTokenKey: string;
    sessionTimeout: number;
  };
  cache: {
    enabled: boolean;
    timeout: number;
    maxSize: number;
  };
  logging: {
    enabled: boolean;
    level: string;
  };
  features: {
    enableOfflineMode: boolean;
    enableAnalytics: boolean;
    enablePushNotifications: boolean;
  };
}

class ConfigurationManager {
  private config: AppConfig;
  private readonly defaultConfig: AppConfig = {
    api: {
      baseUrl: this.getApiBaseUrl(),
      timeout: 30000,
      retries: 3,
    },
    auth: {
      tokenKey: '@auth_token',
      refreshTokenKey: '@refresh_token',
      sessionTimeout: 30 * 60 * 1000, // 30 minutes
    },
    cache: {
      enabled: true,
      timeout: 5 * 60 * 1000, // 5 minutes
      maxSize: 100,
    },
    logging: {
      enabled: this.isDevelopment(),
      level: this.isDevelopment() ? 'debug' : 'info',
    },
    features: {
      enableOfflineMode: true,
      enableAnalytics: !this.isDevelopment(),
      enablePushNotifications: true,
    },
  };

  constructor() {
    this.config = { ...this.defaultConfig };
  }

  // ===============================
  // PUBLIC API
  // ===============================

  public get<K extends keyof AppConfig>(key: K): AppConfig[K] {
    return this.config[key];
  }

  public set<K extends keyof AppConfig>(key: K, value: AppConfig[K]): void {
    this.config[key] = value;
  }

  public update(updates: Partial<AppConfig>): void {
    this.config = { ...this.config, ...updates };
  }

  public reset(): void {
    this.config = { ...this.defaultConfig };
  }

  public getConfig(): AppConfig {
    return { ...this.config };
  }

  // ===============================
  // ENVIRONMENT HELPERS
  // ===============================

  public isDevelopment(): boolean {
    return process.env.NODE_ENV === 'development';
  }

  public isProduction(): boolean {
    return process.env.NODE_ENV === 'production';
  }

  public getApiBaseUrl(): string {
    if (this.isDevelopment()) {
      return process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000/api';
    }
    return process.env.EXPO_PUBLIC_API_URL || 'https://api.brainfitsociety.com';
  }

  public getAppVersion(): string {
    return process.env.EXPO_PUBLIC_APP_VERSION || '1.0.0';
  }

  public getBuildNumber(): string {
    return process.env.EXPO_PUBLIC_BUILD_NUMBER || '1';
  }

  // ===============================
  // FEATURE FLAGS
  // ===============================

  public isFeatureEnabled(feature: keyof AppConfig['features']): boolean {
    return this.config.features[feature];
  }

  public enableFeature(feature: keyof AppConfig['features']): void {
    this.config.features[feature] = true;
  }

  public disableFeature(feature: keyof AppConfig['features']): void {
    this.config.features[feature] = false;
  }
}

// Export singleton instance
export const ConfigManager = new ConfigurationManager();
