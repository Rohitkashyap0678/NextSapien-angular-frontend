export const environment = {
  production: false,
  appName: 'Profile Comparison',
  version: '1.0.0',
  
  // API Configuration
  apiUrl: 'http://localhost:3000/api/v1',
  
  // Authentication settings
  auth: {
    tokenExpirationTime: 24 * 60 * 60, // 24 hours in seconds
    refreshTokenExpirationTime: 7 * 24 * 60 * 60, // 7 days in seconds
    autoRefreshBuffer: 5 * 60, // 5 minutes in seconds
  },
  
  // Feature flags
  features: {
    analytics: true,
    fileUpload: true,
    pushNotifications: false,
    offlineMode: false,
    advancedComparison: true,
    bulkComparison: true,
    exportResults: true,
    realTimeUpdates: true,
  },
  
  // UI Configuration
  ui: {
    defaultTheme: 'dark',
    enableAnimations: true,
    showDebugInfo: true,
    itemsPerPage: 20,
    maxItemsPerPage: 100,
    autoSave: true,
    autoSaveInterval: 30000, // 30 seconds
  },
  
  // File upload limits
  fileUpload: {
    maxFileSize: 10 * 1024 * 1024, // 10MB
    allowedTypes: ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'],
    enableImageCropping: true,
    enableImageOptimization: true,
  },
  
  // Comparison settings
  comparison: {
    maxProfilesPerComparison: 10,
    enableAutoSave: true,
    defaultComparisonType: 'both',
    confidenceThreshold: 0.7,
    maxConcurrentComparisons: 5,
  },
  
  // Localization
  localization: {
    defaultLanguage: 'en',
    supportedLanguages: ['en', 'es', 'fr', 'de'],
    enableRTL: false,
  },
  
  // External services
  externalServices: {
    textSimilarityApiKey: '',
    faceDetectionApiKey: '',
    analyticsKey: '',
    mapApiKey: '',
  },
  
  // Cache settings
  cache: {
    userProfileTTL: 15 * 60 * 1000, // 15 minutes
    comparisonResultsTTL: 60 * 60 * 1000, // 1 hour
    analyticsTTL: 5 * 60 * 1000, // 5 minutes
    enableServiceWorkerCache: true,
  },
  
  // Logging and monitoring
  logging: {
    level: 'debug',
    enableConsoleLogging: true,
    enableRemoteLogging: false,
    enableErrorReporting: false,
  },
  
  // Development tools
  devTools: {
    enableReduxDevTools: true,
    enablePerformanceMonitoring: true,
    enableMemoryLeakDetection: true,
  },
  
  // Social features
  social: {
    enableSharing: true,
    enableComments: false,
    enableRating: true,
    enableFollowing: false,
  },
  
  // Performance settings
  performance: {
    enableLazyLoading: true,
    enableImageLazyLoading: true,
    enableVirtualScrolling: true,
    enableChangeDetectionOptimizations: true,
  },
  
  // Security settings
  security: {
    enableCSP: true,
    enableXSRFProtection: true,
    sessionTimeout: 24 * 60 * 60 * 1000, // 24 hours
    enableSecurityHeaders: true,
  }
};

// Production environment
export const environmentProd = {
  production: true,
  apiUrl: 'https://api.yourapp.com/api/v1',
  appName: 'Profile Comparison',
  version: '1.0.0',
  
  features: {
    enableAnalytics: true,
    enableFileUpload: true,
    enablePushNotifications: true,
    enableOfflineMode: true,
  },

  ui: {
    defaultTheme: 'light',
    enableDarkMode: true,
    mobileBreakpoint: 768,
    tabletBreakpoint: 1024,
  },

  fileUpload: {
    maxSizeBytes: 10 * 1024 * 1024,
    allowedTypes: ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'],
    compressionQuality: 0.8,
  },

  comparison: {
    defaultType: 'combined',
    autoRefreshInterval: 10000, // 10 seconds
    maxRetries: 3,
  },

  localization: {
    defaultLocale: 'en',
    supportedLocales: ['en', 'es', 'fr'],
    fallbackLocale: 'en',
  },

  external: {
    googleAnalytics: 'GA_TRACKING_ID',
    sentry: 'SENTRY_DSN',
  },

  cache: {
    defaultTtl: 300000,
    userProfileTtl: 600000,
    comparisonsTtl: 60000,
  },

  development: {
    enableDevTools: false,
    logLevel: 'error',
    mockApi: false,
    enableHotReload: false,
  }
}; 