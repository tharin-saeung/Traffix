import { 
  BANGKOK_STREETS, 
  getSignalStatus, 
  getMockCCTVFeeds, 
  getSuggestions,
  getTranslatedIntersection 
} from '../data/dashboard-data';

// API service layer for backend integration
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface Street {
  id: string;
  name: string;
  displayName: Record<string, string>;
  coordinates: {
    lat: number;
    lng: number;
  };
  status: 'active' | 'inactive' | 'maintenance';
  lastUpdated: string;
  cctvCount?: number;
  trafficLevel?: 'low' | 'medium' | 'high';
}

export interface CCTVFeed {
  id: string;
  streetId: string;
  title: Record<string, string>;
  streamUrl: string;
  thumbnailUrl: string;
  status: 'online' | 'offline' | 'maintenance';
  lastUpdated: string;
}

export interface TrafficSignal {
  id: string;
  streetId: string;
  name: Record<string, string>;
  status: 'green' | 'yellow' | 'red' | 'flashing' | 'offline';
  timeRemaining?: number;
  lastUpdated: string;
}

export interface Suggestion {
  id: string;
  title: Record<string, string>;
  description: Record<string, string>;
  priority: 'low' | 'medium' | 'high' | 'critical';
  category: string;
  createdAt: string;
  actionRequired?: boolean;
}

export interface DashboardData {
  streets: Street[];
  cctvFeeds: CCTVFeed[];
  trafficSignals: TrafficSignal[];
  suggestions: Suggestion[];
  systemStatus: {
    totalCameras: number;
    onlineCameras: number;
    activeSignals: number;
    lastUpdated: string;
  };
}

class ApiService {
  private baseUrl: string;
  private apiKey?: string;

  constructor(baseUrl: string = '/api', apiKey?: string) {
    this.baseUrl = baseUrl;
    this.apiKey = apiKey;
  }

  private async makeRequest<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        ...options.headers as Record<string, string>,
      };

      if (this.apiKey) {
        headers['Authorization'] = `Bearer ${this.apiKey}`;
      }

      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        ...options,
        headers,
      });

      const data = await response.json();

      if (!response.ok) {
        return {
          success: false,
          error: data.message || `HTTP ${response.status}`,
        };
      }

      return {
        success: true,
        data,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }

  // Dashboard data endpoints
  async getDashboardData(): Promise<ApiResponse<DashboardData>> {
    return this.makeRequest<DashboardData>('/dashboard');
  }

  async getStreets(): Promise<ApiResponse<Street[]>> {
    return this.makeRequest<Street[]>('/streets');
  }

  async getStreet(id: string): Promise<ApiResponse<Street>> {
    return this.makeRequest<Street>(`/streets/${id}`);
  }

  async getCCTVFeeds(streetId?: string): Promise<ApiResponse<CCTVFeed[]>> {
    const endpoint = streetId ? `/cctv?streetId=${streetId}` : '/cctv';
    return this.makeRequest<CCTVFeed[]>(endpoint);
  }

  async getTrafficSignals(streetId?: string): Promise<ApiResponse<TrafficSignal[]>> {
    const endpoint = streetId ? `/signals?streetId=${streetId}` : '/signals';
    return this.makeRequest<TrafficSignal[]>(endpoint);
  }

  async getSuggestions(): Promise<ApiResponse<Suggestion[]>> {
    return this.makeRequest<Suggestion[]>('/suggestions');
  }

  async updateSignalStatus(signalId: string, status: string): Promise<ApiResponse<void>> {
    return this.makeRequest<void>(`/signals/${signalId}`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  }

  async dismissSuggestion(suggestionId: string): Promise<ApiResponse<void>> {
    return this.makeRequest<void>(`/suggestions/${suggestionId}/dismiss`, {
      method: 'POST',
    });
  }
}

// Fallback data for development/offline mode
export const getFallbackData = (): DashboardData => {
  const currentTime = new Date().toISOString();
  const signalStatuses = getSignalStatus();
  const suggestions = getSuggestions('en'); // Default to English for API
  const cctvFeeds = getMockCCTVFeeds('en');
  
  return {
    streets: BANGKOK_STREETS.map((street, index) => ({
      id: `street-${index + 1}`,
      name: street.name,
      displayName: {
        th: getTranslatedIntersection(street.name, 'th'),
        en: getTranslatedIntersection(street.name, 'en')
      },
      coordinates: { lat: street.lat, lng: street.lng },
      status: 'active' as const,
      lastUpdated: currentTime,
      cctvCount: 1,
      trafficLevel: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)] as 'low' | 'medium' | 'high'
    })),
    cctvFeeds: cctvFeeds.map((feed, index) => ({
      id: feed.id,
      streetId: `street-${index + 1}`,
      title: {
        th: getMockCCTVFeeds('th')[index]?.title || feed.title,
        en: feed.title
      },
      streamUrl: `https://example.com/stream${index + 1}`,
      thumbnailUrl: '/api/placeholder/320/180',
      status: feed.status === 'online' ? 'online' as const : 
              feed.status === 'offline' ? 'offline' as const : 'maintenance' as const,
      lastUpdated: currentTime
    })),
    trafficSignals: signalStatuses.map((signal, index) => ({
      id: `signal-${index + 1}`,
      streetId: `street-${index + 1}`,
      name: {
        th: getTranslatedIntersection(signal.name, 'th'),
        en: getTranslatedIntersection(signal.name, 'en')
      },
      status: signal.status as 'green' | 'yellow' | 'red',
      timeRemaining: signal.timeRemaining,
      lastUpdated: currentTime
    })),
    suggestions: suggestions.map((suggestion, index) => ({
      id: `suggestion-${index + 1}`,
      title: {
        th: getSuggestions('th')[index]?.text || suggestion.text,
        en: suggestion.text
      },
      description: {
        th: getSuggestions('th')[index]?.text || suggestion.text,
        en: suggestion.text
      },
      priority: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)] as 'low' | 'medium' | 'high',
      category: 'traffic-optimization',
      createdAt: currentTime,
      actionRequired: Math.random() > 0.5
    })),
    systemStatus: {
      totalCameras: cctvFeeds.length,
      onlineCameras: cctvFeeds.filter(feed => feed.status === 'online').length,
      activeSignals: signalStatuses.length,
      lastUpdated: currentTime
    }
  };
};

export const apiService = new ApiService();
export default apiService;
