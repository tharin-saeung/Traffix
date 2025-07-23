"use client";
import React, { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  useTheme,
  Chip,
  LinearProgress
} from '@mui/material';
import {
  Map,
  TrendingUp,
  LocationOn,
  Timeline,
  DirectionsCar,
  Speed,
  Traffic
} from '@mui/icons-material';
import { useLanguage } from '../../context/LanguageContext';
import { HeatmapData } from '../../data/analytics-data';

interface HeatmapAnalyticsProps {
  data: HeatmapData[];
  expanded?: boolean;
}

const HeatmapAnalytics: React.FC<HeatmapAnalyticsProps> = ({ data, expanded = false }) => {
  const { language } = useLanguage();
  const [realTimeData, setRealTimeData] = useState({
    totalCars: 1247,
    lanes: [
      { id: 'lane1', name: 'Lane 1 (North)', cars: 23, capacity: 50, speed: 45 },
      { id: 'lane2', name: 'Lane 2 (North)', cars: 31, capacity: 50, speed: 38 },
      { id: 'lane3', name: 'Lane 3 (South)', cars: 28, capacity: 50, speed: 42 },
      { id: 'lane4', name: 'Lane 4 (South)', cars: 19, capacity: 50, speed: 51 },
      { id: 'lane5', name: 'Lane 5 (East)', cars: 35, capacity: 50, speed: 33 },
      { id: 'lane6', name: 'Lane 6 (West)', cars: 26, capacity: 50, speed: 47 }
    ],
    intersections: [
      { name: 'Sathorn-Silom', cars: 89, congestion: 'high' },
      { name: 'Asoke-Sukhumvit', cars: 76, congestion: 'medium' },
      { name: 'Ratchadamri-Ploenchit', cars: 63, congestion: 'medium' },
      { name: 'Siam-Phayathai', cars: 52, congestion: 'low' },
      { name: 'Victory Monument', cars: 41, congestion: 'low' }
    ],
    congestionLevel: {
      averageSpeed: 42.5,
      vehicleDensity: 0.75,
      greenTime: 45,
      redTime: 35
    },
    trafficVolume: {
      withTraffix: [20, 35, 45, 38, 25, 30, 42, 48, 35, 28, 22, 18],
      withoutTraffix: [35, 55, 65, 58, 45, 50, 62, 68, 55, 48, 42, 38]
    },
    congestionComparison: {
      withTraffix: [15, 25, 35, 28, 20, 18, 22],
      withoutTraffix: [25, 45, 55, 48, 35, 32, 38]
    },
    accidentReports: [
      { date: 'Apr 24', time: '08:23', location: 'Main St & 7th Ave', severity1: 'Minor', severity2: 'Major', type: 'Rear-end' },
      { date: 'Apr 23', time: '17:15', location: 'Elm St & 5th Ave', severity1: 'Moderate', severity2: 'Side-impact', type: 'T-bone' },
      { date: 'Apr 22', time: '12:42', location: 'Maple Ave & 3rd St', severity1: 'Moderate', severity2: 'Side-impact', type: 'Rear-end' },
      { date: 'Apr 21', time: '14:30', location: 'Oak St & 1st Ave', severity1: 'Minor', severity2: 'Minor', type: 'Fender-bender' },
      { date: 'Apr 20', time: '09:15', location: 'Pine St & 4th Ave', severity1: 'Major', severity2: 'Major', type: 'Head-on' }
    ]
  });

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setRealTimeData(prev => ({
        ...prev,
        totalCars: prev.totalCars + Math.floor(Math.random() * 10) - 5,
        lanes: prev.lanes.map(lane => ({
          ...lane,
          cars: Math.max(0, Math.min(lane.capacity, lane.cars + Math.floor(Math.random() * 6) - 3)),
          speed: Math.max(20, Math.min(60, lane.speed + Math.floor(Math.random() * 8) - 4))
        })),
        intersections: prev.intersections.map(intersection => ({
          ...intersection,
          cars: Math.max(0, intersection.cars + Math.floor(Math.random() * 8) - 4)
        }))
      }));
    }, 2000); // Update every 2 seconds

    return () => clearInterval(interval);
  }, []);

  const getCongestionColor = (cars: number, capacity: number) => {
    const ratio = cars / capacity;
    if (ratio > 0.8) return 'error';
    if (ratio > 0.6) return 'warning';
    return 'success';
  };

  const getCongestionLevel = (cars: number, capacity: number) => {
    const ratio = cars / capacity;
    if (ratio > 0.8) return 'High';
    if (ratio > 0.6) return 'Medium';
    return 'Low';
  };

  const translations = {
    title: {
      th: 'แผนที่ความหนาแน่นจราจร',
      en: 'Traffic Density Heatmap'
    },
    highDensity: {
      th: 'ความหนาแน่นสูง',
      en: 'High Density'
    },
    mediumDensity: {
      th: 'ความหนาแน่นปานกลาง',
      en: 'Medium Density'
    },
    lowDensity: {
      th: 'ความหนาแน่นต่ำ',
      en: 'Low Density'
    },
    hotspots: {
      th: 'จุดที่มีการจราจรหนาแน่น',
      en: 'Traffic Hotspots'
    },
    intensity: {
      th: 'ความเข้มข้น',
      en: 'Intensity'
    },
    location: {
      th: 'สถานที่',
      en: 'Location'
    },
    coordinates: {
      th: 'พิกัด',
      en: 'Coordinates'
    },
    averageIntensity: {
      th: 'ความเข้มข้นเฉลี่ย',
      en: 'Average Intensity'
    },
    totalHotspots: {
      th: 'จุดเร่งด่วนทั้งหมด',
      en: 'Total Hotspots'
    }
  };

  // Process data for analysis
  const sortedByIntensity = [...data].sort((a, b) => b.intensity - a.intensity);
  const highIntensityAreas = data.filter(point => point.intensity > 0.7);
  const mediumIntensityAreas = data.filter(point => point.intensity > 0.4 && point.intensity <= 0.7);
  const lowIntensityAreas = data.filter(point => point.intensity <= 0.4);
  
  const averageIntensity = data.reduce((sum, point) => sum + point.intensity, 0) / data.length;
  
  // Group by main locations
  const locationGroups = data.reduce((groups, point) => {
    const mainLocation = point.location.includes(' Area') 
      ? point.location.replace(' Area', '') 
      : point.location;
    
    if (!groups[mainLocation]) {
      groups[mainLocation] = [];
    }
    groups[mainLocation].push(point);
    return groups;
  }, {} as Record<string, HeatmapData[]>);

  const locationAverages = Object.entries(locationGroups).map(([location, points]) => ({
    location,
    averageIntensity: points.reduce((sum, point) => sum + point.intensity, 0) / points.length,
    pointCount: points.length,
    maxIntensity: Math.max(...points.map(p => p.intensity))
  })).sort((a, b) => b.averageIntensity - a.averageIntensity);

  const getIntensityColor = (intensity: number) => {
    if (intensity > 0.7) return 'error';
    if (intensity > 0.4) return 'warning';
    return 'success';
  };

  const getIntensityBgColor = (intensity: number) => {
    if (intensity > 0.7) return '#f44336';
    if (intensity > 0.4) return '#ff9800';
    return '#4caf50';
  };

  const getIntensityLabel = (intensity: number) => {
    if (intensity > 0.7) return translations.highDensity[language];
    if (intensity > 0.4) return translations.mediumDensity[language];
    return translations.lowDensity[language];
  };

  return (
    <Box sx={{ 
      bgcolor: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)', 
      minHeight: '100vh', 
      p: { xs: 2, md: 4 }
    }}>
      {/* Modern Header with Gradient */}
      <Box sx={{ 
        mb: 4, 
        textAlign: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #4b83a2ff 100%)',
        borderRadius: 4,
        p: 4,
        color: 'white',
        boxShadow: '0 20px 40px rgba(102, 126, 234, 0.3)'
      }}>
        <Typography variant="h2" fontWeight="800" sx={{ 
          mb: 2,
          background: 'linear-gradient(45deg, #6bfcfeff 30%, #53ffe8ff 90%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
        }}>
          🚦 Traffic Analytics Hub
        </Typography>
        <Typography variant="h6" sx={{ 
          opacity: 1, 
          fontWeight: 300,
          letterSpacing: 1,
          color: 'white'
        }}>
          Real-time intelligence for smart city traffic management
        </Typography>
        
        {/* Modern Live Indicator */}
        <Box sx={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          gap: 2, 
          mt: 3,
          backgroundColor: 'rgba(255,255,255,0.15)',
          backdropFilter: 'blur(10px)',
          borderRadius: 3,
          p: 2,
          border: '1px solid rgba(255,255,255,0.2)'
        }}>
          <Box sx={{ 
            width: 12, 
            height: 12, 
            background: 'linear-gradient(45deg, #00ff88, #00cc6a)',
            borderRadius: '50%',
            animation: 'pulse 2s infinite',
            boxShadow: '0 0 15px rgba(0,255,136,0.6)'
          }} />
          <Typography variant="body1" fontWeight="600" sx={{ color: '#66ff99' }}>
            LIVE DATA STREAM
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.8 }}>
            Updated: {new Date().toLocaleTimeString()}
          </Typography>
        </Box>
      </Box>

    
      {/* Modern Stats Dashboard */}
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 3, mb: 4 }}>
        {[
          { 
            title: "Active Vehicles", 
            value: realTimeData.totalCars.toLocaleString(), 
            icon: "🚗", 
            color: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            change: "+12.5%"
          },
          { 
            title: "Network Speed", 
            value: `${realTimeData.congestionLevel.averageSpeed} km/h`, 
            icon: "⚡", 
            color: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
            change: "+8.2%"
          },
          { 
            title: "Traffic Density", 
            value: `${Math.round(realTimeData.congestionLevel.vehicleDensity * 100)}%`, 
            icon: "📊", 
            color: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
            change: "-3.1%"
          },
          { 
            title: "Smart Signals", 
            value: realTimeData.intersections.length, 
            icon: "🚦", 
            color: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
            change: "+2"
          }
        ].map((stat, index) => (
          <Card key={index} sx={{ 
            background: stat.color,
            borderRadius: 4,
            p: 3,
            color: 'white',
            position: 'relative',
            overflow: 'hidden',
            boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
            transition: 'all 0.3s ease',
            '&:hover': {
              transform: 'translateY(-5px)',
              boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
            }
          }}>
            <Box sx={{ position: 'absolute', top: -20, right: -20, fontSize: '4rem', opacity: 0.2 }}>
              {stat.icon}
            </Box>
            <Typography variant="body2" sx={{ opacity: 0.9, fontWeight: 500 }}>
              {stat.title}
            </Typography>
            <Typography variant="h3" fontWeight="800" sx={{ my: 1 }}>
              {stat.value}
            </Typography>
            <Chip 
              label={stat.change}
              size="small"
              sx={{ 
                backgroundColor: 'rgba(255,255,255,0.2)',
                color: 'white',
                fontWeight: 'bold'
              }}
            />
          </Card>
        ))}
      </Box>
        <Card sx={{ 
          background: 'rgba(255, 255, 255, 0.9)',
          backdropFilter: 'blur(10px)',
          borderRadius: 4,
          p: 4,
          boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
          mb: 4
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
            <Box sx={{ 
              p: 2, 
              background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
              borderRadius: 2,
              color: 'white'
            }}>
              🛣️
            </Box>
            <Typography variant="h5" fontWeight="700">
              Live Lane Monitoring
            </Typography>
            <Chip 
              label="REAL-TIME" 
              sx={{ 
                ml: 'auto',
                background: 'linear-gradient(45deg, #FF6B6B, #4ECDC4)',
                color: 'white',
                fontWeight: 'bold',
                animation: 'pulse 2s infinite'
              }}
            />
          </Box>
          
          <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 3 }}>
            {realTimeData.lanes.map((lane, index) => (
              <Box key={lane.id} sx={{ 
                p: 3, 
                background: `linear-gradient(135deg, ${
                  index % 3 === 0 ? 'rgba(102, 126, 234, 0.1)' :
                  index % 3 === 1 ? 'rgba(240, 147, 251, 0.1)' :
                  'rgba(67, 233, 123, 0.1)'
                }, rgba(255, 255, 255, 0.2))`,
                borderRadius: 3,
                border: `2px solid ${
                  index % 3 === 0 ? 'rgba(102, 126, 234, 0.2)' :
                  index % 3 === 1 ? 'rgba(240, 147, 251, 0.2)' :
                  'rgba(67, 233, 123, 0.2)'
                }`,
                backdropFilter: 'blur(10px)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'scale(1.02)',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
                }
              }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                  <Typography variant="h6" fontWeight="700">
                    {lane.name}
                  </Typography>
                  <Chip 
                    label={getCongestionLevel(lane.cars, lane.capacity)}
                    color={getCongestionColor(lane.cars, lane.capacity) as any}
                    sx={{ fontWeight: 'bold' }}
                  />
                </Box>
                
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                  <DirectionsCar sx={{ fontSize: 24, color: 'primary.main' }} />
                  <Typography variant="h4" fontWeight="800" color="primary.main">
                    {lane.cars}
                  </Typography>
                  <Typography variant="body1" color="text.secondary" fontWeight="500">
                    / {lane.capacity} vehicles
                  </Typography>
                </Box>
                
                <LinearProgress
                  variant="determinate"
                  value={(lane.cars / lane.capacity) * 100}
                  color={getCongestionColor(lane.cars, lane.capacity) as any}
                  sx={{ 
                    height: 12, 
                    borderRadius: 6, 
                    mb: 2,
                    backgroundColor: 'rgba(0,0,0,0.1)',
                    '& .MuiLinearProgress-bar': {
                      borderRadius: 6
                    }
                  }}
                />
                
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="body2" fontWeight="600" color="text.secondary">
                    ⚡ {lane.speed} km/h
                  </Typography>
                  <Typography variant="body2" fontWeight="600" color="text.secondary">
                    {Math.round((lane.cars / lane.capacity) * 100)}% capacity
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Card>

      {/* Modern Charts Section */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' }, gap: 4, mb: 4 }}>
        {/* Traffic Volume Chart */}
        <Card sx={{ 
          background: 'rgba(255, 255, 255, 0.9)',
          backdropFilter: 'blur(10px)',
          borderRadius: 4,
          p: 4,
          boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)'
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
            <Box sx={{ 
              p: 2, 
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              borderRadius: 2,
              color: 'white'
            }}>
              📈
            </Box>
            <Typography variant="h6" fontWeight="700">
              Traffic Flow Analysis
            </Typography>
          </Box>
          
          <Box sx={{ height: 300, bgcolor: 'rgba(248, 250, 252, 0.8)', borderRadius: 3, p: 3, position: 'relative' }}>
            {/* Modern Legend */}
            <Box sx={{ 
              position: 'absolute', 
              top: 16, 
              right: 16, 
              display: 'flex', 
              gap: 2,
              backgroundColor: 'rgba(255,255,255,0.9)',
              backdropFilter: 'blur(10px)',
              borderRadius: 2,
              p: 2
            }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box sx={{ width: 20, height: 4, background: 'linear-gradient(90deg, #667eea, #764ba2)', borderRadius: 2 }} />
                <Typography variant="caption" fontWeight="600">With Traffix</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box sx={{ width: 20, height: 4, bgcolor: '#e0e7ff', borderRadius: 2, border: '2px dashed #a5b4fc' }} />
                <Typography variant="caption" fontWeight="600">Legacy System</Typography>
              </Box>
            </Box>
            
            <Box sx={{ width: '100%', height: '100%', position: 'relative', pt: 4 }}>
              <svg width="100%" height="220" style={{ position: 'absolute', top: 30 }}>
                <defs>
                  <linearGradient id="traffixGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#667eea" />
                    <stop offset="100%" stopColor="#764ba2" />
                  </linearGradient>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                    <feMerge> 
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>
                
                {/* Improved traffic volume lines with glow effect */}
                <path d="M50,180 L90,160 L130,140 L170,150 L210,170 L250,165 L290,145 L330,135 L370,150 L410,165 L450,175 L490,185" 
                      stroke="url(#traffixGradient)" 
                      strokeWidth="4" 
                      fill="none"
                      filter="url(#glow)" />
                <path d="M50,160 L90,130 L130,110 L170,120 L210,140 L250,135 L290,115 L330,105 L370,120 L410,135 L450,145 L490,155" 
                      stroke="#a5b4fc" 
                      strokeWidth="3" 
                      strokeDasharray="10,5" 
                      fill="none" />
              </svg>
              
              {/* Modern axis labels */}
              <Box sx={{ position: 'absolute', left: 0, top: 0, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', py: 2 }}>
                <Typography variant="caption" fontWeight="600" color="text.secondary">50</Typography>
                <Typography variant="caption" fontWeight="600" color="text.secondary">25</Typography>
                <Typography variant="caption" fontWeight="600" color="text.secondary">0</Typography>
              </Box>
              
              <Box sx={{ position: 'absolute', bottom: 0, left: 50, right: 0, display: 'flex', justifyContent: 'space-between' }}>
                {['6AM', '9AM', '12PM', '3PM', '6PM'].map((time, index) => (
                  <Typography key={index} variant="caption" fontWeight="600" color="text.secondary">{time}</Typography>
                ))}
              </Box>
            </Box>
          </Box>
        </Card>

        {/* Congestion Comparison Chart */}
        <Card sx={{ 
          background: 'rgba(255, 255, 255, 0.9)',
          backdropFilter: 'blur(10px)',
          borderRadius: 4,
          p: 4,
          boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)'
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
            <Box sx={{ 
              p: 2, 
              background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
              borderRadius: 2,
              color: 'white'
            }}>
              📊
            </Box>
            <Typography variant="h6" fontWeight="700">
              Weekly Performance
            </Typography>
          </Box>
          
          <Box sx={{ height: 300, bgcolor: 'rgba(248, 250, 252, 0.8)', borderRadius: 3, p: 3, position: 'relative' }}>
            <Box sx={{ width: '100%', height: '100%', position: 'relative' }}>
              <svg width="100%" height="220" style={{ position: 'absolute', top: 20 }}>
                <defs>
                  <linearGradient id="performanceGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#f093fb" />
                    <stop offset="100%" stopColor="#f5576c" />
                  </linearGradient>
                </defs>
                
                <path d="M50,170 L110,150 L170,130 L230,140 L290,160 L350,155 L410,145" 
                      stroke="url(#performanceGradient)" 
                      strokeWidth="4" 
                      fill="none"
                      filter="url(#glow)" />
                <path d="M50,150 L110,120 L170,100 L230,110 L290,130 L350,125 L410,115" 
                      stroke="#fbb6ce" 
                      strokeWidth="3" 
                      strokeDasharray="10,5" 
                      fill="none" />
              </svg>
              
              <Box sx={{ position: 'absolute', left: 0, top: 0, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', py: 2 }}>
                <Typography variant="caption" fontWeight="600" color="text.secondary">100</Typography>
                <Typography variant="caption" fontWeight="600" color="text.secondary">50</Typography>
                <Typography variant="caption" fontWeight="600" color="text.secondary">0</Typography>
              </Box>
              
              <Box sx={{ position: 'absolute', bottom: 0, left: 50, right: 0, display: 'flex', justifyContent: 'space-between' }}>
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => (
                  <Typography key={index} variant="caption" fontWeight="600" color="text.secondary">{day}</Typography>
                ))}
              </Box>
            </Box>
          </Box>
        </Card>
      </Box>

      {/* Modern Real-Time Lane Analysis */}
    </Box>
  );
};

export default HeatmapAnalytics;
