"use client";
import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  useTheme,
  Chip
} from '@mui/material';
import {
  Map,
  TrendingUp,
  LocationOn,
  Timeline
} from '@mui/icons-material';
import { useLanguage } from '../../context/LanguageContext';
import { HeatmapData } from '../../data/analytics-data';

interface HeatmapAnalyticsProps {
  data: HeatmapData[];
  expanded?: boolean;
}

const HeatmapAnalytics: React.FC<HeatmapAnalyticsProps> = ({ data, expanded = false }) => {
  const { language } = useLanguage();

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
    <Card sx={{ height: expanded ? '100%' : 400 }}>
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Map sx={{ mr: 1, fontSize: 20, color: 'secondary.main' }} />
            <Typography variant="h6" fontWeight="semibold">
              {translations.title[language]}
            </Typography>
          </Box>
        </Box>

        {/* Statistics Cards */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' }, gap: 2, mb: 3 }}>
          <Box sx={{ bgcolor: 'secondary.light', p: 1.5, borderRadius: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}>
              <Timeline sx={{ fontSize: 16, color: 'secondary.main', mr: 1 }} />
              <Typography variant="caption" color="secondary.main">
                {translations.averageIntensity[language]}
              </Typography>
            </Box>
            <Typography variant="h6" fontWeight="bold" color="secondary.dark">
              {(averageIntensity * 100).toFixed(1)}%
            </Typography>
          </Box>
          
          <Box sx={{ bgcolor: 'error.light', p: 1.5, borderRadius: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}>
              <TrendingUp sx={{ fontSize: 16, color: 'error.main', mr: 1 }} />
              <Typography variant="caption" color="error.main">
                {translations.highDensity[language]}
              </Typography>
            </Box>
            <Typography variant="h6" fontWeight="bold" color="error.dark">
              {highIntensityAreas.length}
            </Typography>
          </Box>
          
          <Box sx={{ bgcolor: 'warning.light', p: 1.5, borderRadius: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}>
              <LocationOn sx={{ fontSize: 16, color: 'warning.main', mr: 1 }} />
              <Typography variant="caption" color="warning.main">
                {translations.mediumDensity[language]}
              </Typography>
            </Box>
            <Typography variant="h6" fontWeight="bold" color="warning.dark">
              {mediumIntensityAreas.length}
            </Typography>
          </Box>
          
          <Box sx={{ bgcolor: 'success.light', p: 1.5, borderRadius: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}>
              <Map sx={{ fontSize: 16, color: 'success.main', mr: 1 }} />
              <Typography variant="caption" color="success.main">
                {translations.lowDensity[language]}
              </Typography>
            </Box>
            <Typography variant="h6" fontWeight="bold" color="success.dark">
              {lowIntensityAreas.length}
            </Typography>
          </Box>
        </Box>

        {/* Heatmap Visualization */}
        <Box sx={{ 
          height: expanded ? 256 : 128, 
          bgcolor: 'grey.100', 
          borderRadius: 1, 
          p: 2, 
          mb: 2, 
          position: 'relative', 
          overflow: 'hidden' 
        }}>
          <Box sx={{ position: 'absolute', inset: 0, p: 2 }}>
            {/* Simulated map grid */}
            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: 0.125, height: '100%' }}>
              {Array.from({ length: 64 }).map((_, index) => {
                const intensity = Math.random() * 0.8 + 0.1;
                const opacity = intensity;
                return (
                  <Box
                    key={index}
                    sx={{ 
                      borderRadius: 0.5, 
                      bgcolor: getIntensityBgColor(intensity),
                      opacity,
                      cursor: 'pointer',
                      '&:hover': {
                        opacity: 1,
                        transform: 'scale(1.1)',
                        zIndex: 1
                      }
                    }}
                    title={`${translations.intensity[language]}: ${(intensity * 100).toFixed(1)}%`}
                  />
                );
              })}
            </Box>
            
            {/* Overlay hotspot markers */}
            {sortedByIntensity.slice(0, 6).map((point, index) => (
              <Box
                key={index}
                sx={{
                  position: 'absolute',
                  width: 12,
                  height: 12,
                  bgcolor: 'error.main',
                  borderRadius: '50%',
                  border: 2,
                  borderColor: 'white',
                  boxShadow: 2,
                  left: `${20 + (index % 3) * 25}%`,
                  top: `${20 + Math.floor(index / 3) * 30}%`,
                  cursor: 'pointer',
                  '&:hover': {
                    transform: 'scale(1.3)',
                    zIndex: 2
                  }
                }}
                title={`${point.location}: ${(point.intensity * 100).toFixed(1)}%`}
              />
            ))}
          </Box>
        </Box>

        {/* Legend */}
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 3, mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Box sx={{ width: 12, height: 12, bgcolor: 'error.main', borderRadius: 0.5, mr: 1 }} />
            <Typography variant="body2" color="text.secondary">
              {translations.highDensity[language]} (&gt;70%)
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Box sx={{ width: 12, height: 12, bgcolor: 'warning.main', borderRadius: 0.5, mr: 1 }} />
            <Typography variant="body2" color="text.secondary">
              {translations.mediumDensity[language]} (40-70%)
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Box sx={{ width: 12, height: 12, bgcolor: 'success.main', borderRadius: 0.5, mr: 1 }} />
            <Typography variant="body2" color="text.secondary">
              {translations.lowDensity[language]} (&lt;40%)
            </Typography>
          </Box>
        </Box>

        {/* Top Hotspots */}
        <Box sx={{ maxHeight: expanded ? 256 : 128, overflowY: 'auto' }}>
          <Typography variant="subtitle1" fontWeight="semibold" gutterBottom>
            {translations.hotspots[language]}
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            {locationAverages.map((location, index) => (
              <Box 
                key={index} 
                sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'space-between', 
                  p: 1.5, 
                  bgcolor: 'grey.50', 
                  borderRadius: 1,
                  '&:hover': {
                    bgcolor: 'grey.100'
                  }
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Box 
                    sx={{ 
                      width: 12, 
                      height: 12, 
                      borderRadius: '50%', 
                      mr: 1.5, 
                      bgcolor: getIntensityBgColor(location.averageIntensity)
                    }} 
                  />
                  <Box>
                    <Typography variant="body2" fontWeight="medium">
                      {location.location}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {location.pointCount} {language === 'th' ? 'จุด' : 'points'}
                    </Typography>
                  </Box>
                </Box>
                <Box sx={{ textAlign: 'right' }}>
                  <Typography variant="body2" fontWeight="bold">
                    {(location.averageIntensity * 100).toFixed(1)}%
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {getIntensityLabel(location.averageIntensity)}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default HeatmapAnalytics;
