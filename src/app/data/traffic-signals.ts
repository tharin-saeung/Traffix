/**
 * Traffic Signal Configuration
 * Maps signal numbers to their corresponding intersection names in Thai and English
 */

export interface TrafficSignal {
  id: number;
  direction: number;
  name: {
    th: string;
    en: string;
  };
  priority: 'low' | 'medium' | 'high' | 'critical';
  status?: 'active' | 'inactive' | 'warning';
}

export const TRAFFIC_SIGNALS: TrafficSignal[] = [
  {
    id: 1,
    direction: 1,
    name: {
      th: 'สาทรเหนือ - ใต้',
      en: 'North Sathon - South'
    },
    priority: 'high'
  },
  {
    id: 2,
    direction: 2,
    name: {
      th: 'สาทรเหนือ - จันทน์',
      en: 'North Sathon - Chan'
    },
    priority: 'medium'
  },
  {
    id: 3,
    direction: 3,
    name: {
      th: 'สาทรใต้',
      en: 'South Sathon'
    },
    priority: 'medium'
  },
  {
    id: 5,
    direction: 5,
    name: {
      th: 'นราธิวาส เข้า-ออก',
      en: 'Naradhiwas In-Out'
    },
    priority: 'critical'
  },
  {
    id: 6,
    direction: 6,
    name: {
      th: 'นราธิวาส - สีลม สาทรเหนือ',
      en: 'Naradhiwas - Silom North Sathon'
    },
    priority: 'high'
  },
  {
    id: 7,
    direction: 7,
    name: {
      th: 'นราธิวาส - จันทน์ สาทรใต้',
      en: 'Naradhiwas - Chan South Sathon'
    },
    priority: 'high'
  },
  {
    id: 8,
    direction: 8,
    name: {
      th: 'สาทรเหนือ - จันทน์',
      en: 'North Sathon - Chan'
    },
    priority: 'medium'
  }
];

/**
 * Get traffic signal by ID
 */
export const getTrafficSignalById = (id: number): TrafficSignal | undefined => {
  return TRAFFIC_SIGNALS.find(signal => signal.id === id);
};

/**
 * Get traffic signals ordered by priority
 * Critical -> High -> Medium -> Low
 */
export const getTrafficSignalsByPriority = (): TrafficSignal[] => {
  const priorityOrder = { 'critical': 0, 'high': 1, 'medium': 2, 'low': 3 };
  return [...TRAFFIC_SIGNALS].sort((a, b) => 
    priorityOrder[a.priority] - priorityOrder[b.priority]
  );
};

/**
 * Get translated traffic signal name
 */
export const getTranslatedSignalName = (signal: TrafficSignal, language: 'th' | 'en'): string => {
  return signal.name[language];
};

/**
 * Simulate traffic status data - replace with real API data
 * Based on the image from the dashboard showing current traffic levels:
 * Signal 1 (สาทรเหนือ): 55 วินาที
 * Signal 2 (สาทรใต้): 42 วินาที  
 * Signal 3 (นราธิวาส - สีลม): 89 วินาที
 * Signal 4 (นราธิวาส - จันทน์): 74 วินาที
 */
export const getTrafficSignalStatus = (): Record<number, number> => {
  return {
    1: 55, // สาทรเหนือ - ใต้
    2: 42, // สาทรเหนือ - จันทน์  
    3: 89, // สาทรใต้
    5: 74, // นราธิวาส เข้า-ออก
    6: 63, // นราธิวาส - สีลม สาทรเหนือ
    7: 78, // นราธิวาส - จันทน์ สาทรใต้
    8: 45  // สาทรเหนือ - จันทน์
  };
};

/**
 * Get traffic signals ordered by their current status/traffic level
 * Higher traffic = higher priority in suggestions
 */
export const getTrafficSignalsOrderedByStatus = (): TrafficSignal[] => {
  const statusData = getTrafficSignalStatus();
  
  return [...TRAFFIC_SIGNALS].sort((a, b) => {
    const statusA = statusData[a.id] || 0;
    const statusB = statusData[b.id] || 0;
    return statusB - statusA; // Descending order (higher traffic first)
  });
};
