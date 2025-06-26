// Configuration management for different environments
export interface AppConfig {
  api: {
    baseUrl: string;
    timeout: number;
    retryAttempts: number;
    fallbackMode: boolean;
  };
  map: {
    apiKey: string;
    defaultCenter: {
      lat: number;
      lng: number;
    };
    defaultZoom: number;
    updateInterval: number;
  };
  ui: {
    refreshInterval: number;
    timerUpdateInterval: number;
    enableRealtime: boolean;
    theme: 'light' | 'dark' | 'auto';
    defaultLanguage: 'th' | 'en';
  };  features: {
    enableTimers: boolean;
    enableCCTV: boolean;
    enableTrafficSignals: boolean;
    enableSuggestions: boolean;
    enableLocationTracking: boolean;
    enableCCTVManagement: boolean;
    enableSuggestionDismissal: boolean;
    enableSignalControl: boolean;
  };
  maps: {
    googleMapsApiKey: string;
  };
}

const defaultConfig: AppConfig = {
  api: {
    baseUrl: '/api',
    timeout: 10000,
    retryAttempts: 3,
    fallbackMode: false,
  },
  map: {
    apiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '',
    defaultCenter: {
      lat: 13.718,
      lng: 100.53,
    },
    defaultZoom: 14.7,
    updateInterval: 30000,
  },
  ui: {
    refreshInterval: 30000,
    timerUpdateInterval: 10,
    enableRealtime: true,
    theme: 'light',
    defaultLanguage: 'th',
  },  features: {
    enableTimers: true,
    enableCCTV: true,
    enableTrafficSignals: true,
    enableSuggestions: true,
    enableLocationTracking: false,
    enableCCTVManagement: true,
    enableSuggestionDismissal: true,
    enableSignalControl: false, // Disable by default for safety
  },
  maps: {
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || 'YOUR_GOOGLE_MAPS_API_KEY_HERE',
  },
};

const developmentConfig: Partial<AppConfig> = {
  api: {
    ...defaultConfig.api,
    fallbackMode: true,
  },
  ui: {
    ...defaultConfig.ui,
    refreshInterval: 10000, // Faster refresh in development
  },
};

const productionConfig: Partial<AppConfig> = {
  api: {
    ...defaultConfig.api,
    baseUrl: process.env.NEXT_PUBLIC_API_URL || '/api',
    fallbackMode: true, // Use fallback data in production until API is ready
  },
};

// Merge configuration based on environment
const getConfig = (): AppConfig => {
  const env = process.env.NODE_ENV;
  
  let envConfig: Partial<AppConfig> = {};
  
  switch (env) {
    case 'development':
      envConfig = developmentConfig;
      break;
    case 'production':
      envConfig = productionConfig;
      break;
    default:
      envConfig = {};
  }
  
  return {
    ...defaultConfig,
    ...envConfig,    api: { ...defaultConfig.api, ...envConfig.api },
    map: { ...defaultConfig.map, ...envConfig.map },
    ui: { ...defaultConfig.ui, ...envConfig.ui },
    features: { ...defaultConfig.features, ...envConfig.features },
    maps: { ...defaultConfig.maps, ...envConfig.maps },
  };
};

export const config = getConfig();

// Runtime configuration updates
export const updateConfig = (updates: Partial<AppConfig>) => {
  Object.assign(config, {
    ...config,
    ...updates,    api: { ...config.api, ...updates.api },
    map: { ...config.map, ...updates.map },
    ui: { ...config.ui, ...updates.ui },
    features: { ...config.features, ...updates.features },
    maps: { ...config.maps, ...updates.maps },
  });
};

export default config;
