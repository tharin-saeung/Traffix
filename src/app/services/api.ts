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
export const getFallbackData = (): DashboardData => ({
  streets: [
    {
      id: 'sarasin-rd',
      name: 'สาทร - สนามพลู',
      displayName: {
        th: 'สาทร - สนามพลู',
        en: 'Sathorn - Sanam Phlau'
      },
      coordinates: { lat: 13.7244, lng: 100.5331 },
      status: 'active',
      lastUpdated: new Date().toISOString(),
      cctvCount: 3,
      trafficLevel: 'medium'
    },
    {
      id: 'silom-rd',
      name: 'สาทร - วิทยุ',
      displayName: {
        th: 'สาทร - วิทยุ',
        en: 'Sathorn - Witthayu'
      },
      coordinates: { lat: 13.7211, lng: 100.5302 },
      status: 'active',
      lastUpdated: new Date().toISOString(),
      cctvCount: 2,
      trafficLevel: 'high'
    }
  ],
  cctvFeeds: [
    {
      id: 'cctv-1',
      streetId: 'sarasin-rd',
      title: {
        th: 'กล้องวงจรปิด สาทร - สนามพลู',
        en: 'CCTV Sathorn - Sanam Phlau'
      },
      streamUrl: 'https://example.com/stream1',
      thumbnailUrl: '/api/placeholder/320/180',
      status: 'online',
      lastUpdated: new Date().toISOString()
    }
  ],
  trafficSignals: [
    {
      id: 'signal-1',
      streetId: 'sarasin-rd',
      name: {
        th: 'สัญญาณไฟ สาทร - สนามพลู',
        en: 'Traffic Light Sathorn - Sanam Phlau'
      },
      status: 'green',
      timeRemaining: 45,
      lastUpdated: new Date().toISOString()
    }
  ],
  suggestions: [
    {
      id: 'suggestion-1',
      title: {
        th: 'ปรับเวลาสัญญาณไฟ',
        en: 'Adjust Traffic Light Timing'
      },
      description: {
        th: 'พิจารณาปรับเวลาสัญญาณไฟในช่วงเวลาเร่งด่วน',
        en: 'Consider adjusting traffic light timing during rush hours'
      },
      priority: 'medium',
      category: 'traffic-optimization',
      createdAt: new Date().toISOString(),
      actionRequired: true
    }
  ],
  systemStatus: {
    totalCameras: 12,
    onlineCameras: 11,
    activeSignals: 8,
    lastUpdated: new Date().toISOString()
  }
});

export const apiService = new ApiService();
export default apiService;
