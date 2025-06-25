import { useState, useEffect, useCallback } from 'react';
import { apiService, DashboardData, getFallbackData, Street, CCTVFeed, TrafficSignal, Suggestion } from '../services/api';

interface UseDataOptions {
  enableRealtime?: boolean;
  refreshInterval?: number;
  fallbackMode?: boolean;
}

interface UseDataReturn {
  data: DashboardData | null;
  streets: Street[];
  cctvFeeds: CCTVFeed[];
  trafficSignals: TrafficSignal[];
  suggestions: Suggestion[];
  loading: boolean;
  error: string | null;
  refreshData: () => Promise<void>;
  selectStreet: (streetId: string) => void;
  selectedStreet: Street | null;
  dismissSuggestion: (suggestionId: string) => Promise<void>;
  updateSignalStatus: (signalId: string, status: string) => Promise<void>;
}

export const useData = (options: UseDataOptions = {}): UseDataReturn => {
  const {
    enableRealtime = true,
    refreshInterval = 30000, // 30 seconds
    fallbackMode = false
  } = options;

  const [data, setData] = useState<DashboardData | null>(null);
  const [selectedStreetId, setSelectedStreetId] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      if (fallbackMode) {
        // Use fallback data for development
        setData(getFallbackData());
        return;
      }

      const response = await apiService.getDashboardData();
      
      if (response.success && response.data) {
        setData(response.data);
      } else {
        // Fallback to static data if API fails
        console.warn('API failed, using fallback data:', response.error);
        setData(getFallbackData());
        setError(response.error || 'Failed to load data');
      }
    } catch (err) {
      console.error('Error loading data:', err);
      setData(getFallbackData());
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  }, [fallbackMode]);

  const refreshData = useCallback(async () => {
    await loadData();
  }, [loadData]);

  const selectStreet = useCallback((streetId: string) => {
    setSelectedStreetId(streetId);
  }, []);

  const dismissSuggestion = useCallback(async (suggestionId: string) => {
    if (!data) return;

    try {
      const response = await apiService.dismissSuggestion(suggestionId);
      
      if (response.success) {
        // Remove suggestion from local state
        setData(prev => prev ? {
          ...prev,
          suggestions: prev.suggestions.filter(s => s.id !== suggestionId)
        } : null);
      } else {
        setError(response.error || 'Failed to dismiss suggestion');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    }
  }, [data]);

  const updateSignalStatus = useCallback(async (signalId: string, status: string) => {
    if (!data) return;

    try {
      const response = await apiService.updateSignalStatus(signalId, status);
      
      if (response.success) {
        // Update signal status in local state
        setData(prev => prev ? {
          ...prev,
          trafficSignals: prev.trafficSignals.map(signal =>
            signal.id === signalId 
              ? { ...signal, status: status as TrafficSignal['status'], lastUpdated: new Date().toISOString() }
              : signal
          )
        } : null);
      } else {
        setError(response.error || 'Failed to update signal status');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    }
  }, [data]);

  // Initial data load
  useEffect(() => {
    loadData();
  }, [loadData]);

  // Setup realtime updates
  useEffect(() => {
    if (!enableRealtime || !refreshInterval) return;

    const interval = setInterval(() => {
      loadData();
    }, refreshInterval);

    return () => clearInterval(interval);
  }, [enableRealtime, refreshInterval, loadData]);

  // Derived data
  const streets = data?.streets || [];
  const cctvFeeds = data?.cctvFeeds || [];
  const trafficSignals = data?.trafficSignals || [];
  const suggestions = data?.suggestions || [];
  const selectedStreet = streets.find(street => street.id === selectedStreetId) || null;

  return {
    data,
    streets,
    cctvFeeds,
    trafficSignals,
    suggestions,
    loading,
    error,
    refreshData,
    selectStreet,
    selectedStreet,
    dismissSuggestion,
    updateSignalStatus
  };
};

export default useData;
