// Mock analytics data for the traffic management system

export interface TrafficFlowData {
  time: string;
  inbound: number;
  outbound: number;
  intersection: string;
}

export interface AccidentData {
  id: string;
  location: string;
  time: string;
  severity: 'low' | 'medium' | 'high';
  type: string;
  resolved: boolean;
}

export interface SignalEfficiencyData {
  intersection: string;
  efficiency: number;
  averageWaitTime: number;
  throughput: number;
}

export interface HeatmapData {
  lat: number;
  lng: number;
  intensity: number;
  location: string;
}

export interface AnalyticsData {
  trafficFlow: TrafficFlowData[];
  accidents: AccidentData[];
  signalEfficiency: SignalEfficiencyData[];
  heatmap: HeatmapData[];
  summary: {
    totalVehicles: number;
    avgSpeed: number;
    accidentCount: number;
    signalUptime: number;
  };
}

// Generate mock traffic flow data
const generateTrafficFlowData = (days: number): TrafficFlowData[] => {
  const data: TrafficFlowData[] = [];
  const intersections = [
    'Sathon - Naradhiwas',
    'Sathon - Convent', 
    'Sathon - Surasak',
    'Sala Daeng',
    'Taksin Bridge'
  ];
  
  const now = new Date();
  for (let i = days * 24; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 60 * 60 * 1000);
    intersections.forEach(intersection => {
      // Simulate traffic patterns (higher during rush hours)
      const hour = time.getHours();
      let baseTraffic = 50;
      if ((hour >= 7 && hour <= 9) || (hour >= 17 && hour <= 19)) {
        baseTraffic = 200; // Rush hour
      } else if (hour >= 10 && hour <= 16) {
        baseTraffic = 120; // Day time
      } else if (hour >= 20 && hour <= 23) {
        baseTraffic = 80; // Evening
      }
      
      data.push({
        time: time.toISOString(),
        inbound: Math.floor(baseTraffic + Math.random() * 50),
        outbound: Math.floor(baseTraffic + Math.random() * 50),
        intersection
      });
    });
  }
  
  return data.sort((a, b) => new Date(a.time).getTime() - new Date(b.time).getTime());
};

// Generate mock accident data
const generateAccidentData = (days: number): AccidentData[] => {
  const locations = [
    'Sathon - Naradhiwas',
    'Sathon - Convent',
    'Sathon - Surasak', 
    'Sala Daeng',
    'Taksin Bridge',
    'Witthayu'
  ];
  
  const types = ['Vehicle Collision', 'Motorcycle Accident', 'Pedestrian Incident', 'Object on Road'];
  const severities: ('low' | 'medium' | 'high')[] = ['low', 'medium', 'high'];
  
  const data: AccidentData[] = [];
  const accidentCount = Math.floor(days * 2.5); // Average 2-3 accidents per day
  
  for (let i = 0; i < accidentCount; i++) {
    const randomDate = new Date(Date.now() - Math.random() * days * 24 * 60 * 60 * 1000);
    data.push({
      id: `ACC-${Date.now()}-${i}`,
      location: locations[Math.floor(Math.random() * locations.length)],
      time: randomDate.toISOString(),
      severity: severities[Math.floor(Math.random() * severities.length)],
      type: types[Math.floor(Math.random() * types.length)],
      resolved: Math.random() > 0.3 // 70% resolved
    });
  }
  
  return data.sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime());
};

// Generate mock signal efficiency data
const generateSignalEfficiencyData = (): SignalEfficiencyData[] => {
  const intersections = [
    'Sathon - Naradhiwas',
    'Sathon - Convent',
    'Sathon - Surasak',
    'Sala Daeng',
    'Taksin Bridge',
    'Witthayu'
  ];
  
  return intersections.map(intersection => ({
    intersection,
    efficiency: Math.floor(75 + Math.random() * 20), // 75-95% efficiency
    averageWaitTime: Math.floor(30 + Math.random() * 60), // 30-90 seconds
    throughput: Math.floor(800 + Math.random() * 400) // 800-1200 vehicles/hour
  }));
};

// Generate mock heatmap data
const generateHeatmapData = (): HeatmapData[] => {
  const locations = [
    { name: 'Sathon - Naradhiwas', lat: 13.7244, lng: 100.5418 },
    { name: 'Sathon - Convent', lat: 13.7225, lng: 100.5365 },
    { name: 'Sathon - Surasak', lat: 13.7199, lng: 100.5290 },
    { name: 'Sala Daeng', lat: 13.7284, lng: 100.5348 },
    { name: 'Taksin Bridge', lat: 13.7181, lng: 100.5108 },
    { name: 'Witthayu', lat: 13.7367, lng: 100.5448 }
  ];
  
  const data: HeatmapData[] = [];
  
  locations.forEach(location => {
    // Add main intersection point
    data.push({
      lat: location.lat,
      lng: location.lng,
      intensity: Math.random() * 0.8 + 0.2, // 0.2 to 1.0
      location: location.name
    });
    
    // Add surrounding points for more realistic heatmap
    for (let i = 0; i < 5; i++) {
      data.push({
        lat: location.lat + (Math.random() - 0.5) * 0.01,
        lng: location.lng + (Math.random() - 0.5) * 0.01,
        intensity: Math.random() * 0.6,
        location: `${location.name} Area`
      });
    }
  });
  
  return data;
};

export const getMockAnalyticsData = (dateRange: string): AnalyticsData => {
  const days = dateRange === '1d' ? 1 : dateRange === '7d' ? 7 : dateRange === '30d' ? 30 : 7;
  
  const trafficFlow = generateTrafficFlowData(days);
  const accidents = generateAccidentData(days);
  const signalEfficiency = generateSignalEfficiencyData();
  const heatmap = generateHeatmapData();
  
  // Calculate summary statistics
  const totalVehicles = trafficFlow.reduce((sum, data) => sum + data.inbound + data.outbound, 0);
  const avgSpeed = Math.floor(25 + Math.random() * 15); // 25-40 km/h
  const accidentCount = accidents.filter(acc => !acc.resolved).length;
  const signalUptime = Math.floor(95 + Math.random() * 4); // 95-99%
  
  return {
    trafficFlow,
    accidents,
    signalEfficiency,
    heatmap,
    summary: {
      totalVehicles,
      avgSpeed,
      accidentCount,
      signalUptime
    }
  };
};
