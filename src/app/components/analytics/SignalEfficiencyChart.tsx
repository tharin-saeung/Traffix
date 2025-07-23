"use client";
import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  LinearProgress,
  useTheme
} from '@mui/material';
import {
  TrendingUp,
  Schedule,
  DirectionsCar,
  BarChart
} from '@mui/icons-material';
import { useLanguage } from '../../context/LanguageContext';
import { SignalEfficiencyData } from '../../data/analytics-data';

interface SignalEfficiencyChartProps {
  data: SignalEfficiencyData[];
  dateRange: string;
  expanded?: boolean;
}

const SignalEfficiencyChart: React.FC<SignalEfficiencyChartProps> = ({ 
  data, 
  dateRange, 
  expanded = false 
}) => {
  const { language } = useLanguage();

  const translations = {
    title: {
      th: 'ประสิทธิภาพสัญญาณไฟ',
      en: 'Signal Efficiency'
    },
    efficiency: {
      th: 'ประสิทธิภาพ',
      en: 'Efficiency'
    },
    waitTime: {
      th: 'เวลารอเฉลี่ย',
      en: 'Avg Wait Time'
    },
    throughput: {
      th: 'อัตราการผ่าน',
      en: 'Throughput'
    },
    intersection: {
      th: 'จุดตัด',
      en: 'Intersection'
    },
    seconds: {
      th: 'วินาที',
      en: 'seconds'
    },
    vehiclesPerHour: {
      th: 'คัน/ชม.',
      en: 'veh/hr'
    },
    averageEfficiency: {
      th: 'ประสิทธิภาพเฉลี่ย',
      en: 'Average Efficiency'
    },
    bestPerforming: {
      th: 'สมรรถนะดีที่สุด',
      en: 'Best Performing'
    },
    needsAttention: {
      th: 'ต้องการความสนใจ',
      en: 'Needs Attention'
    }
  };

  // Calculate statistics
  const averageEfficiency = Math.round(data.reduce((sum, item) => sum + item.efficiency, 0) / data.length);
  const averageWaitTime = Math.round(data.reduce((sum, item) => sum + item.averageWaitTime, 0) / data.length);
  const totalThroughput = data.reduce((sum, item) => sum + item.throughput, 0);

  // Find best and worst performing intersections
  const bestPerforming = data.reduce((best, current) => 
    current.efficiency > best.efficiency ? current : best
  );
  
  const needsAttention = data.filter(item => item.efficiency < 80);

  // Sort data by efficiency for display
  const sortedData = [...data].sort((a, b) => b.efficiency - a.efficiency);

  const getEfficiencyColor = (efficiency: number) => {
    if (efficiency >= 90) return 'success';
    if (efficiency >= 80) return 'warning';
    return 'error';
  };

  const getEfficiencyColorForBg = (efficiency: number) => {
    if (efficiency >= 90) return 'success.light';
    if (efficiency >= 80) return 'warning.light';
    return 'error.light';
  };

  return (
    <Card sx={{ height: expanded ? '100%' : 400 }}>
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <BarChart sx={{ mr: 1, fontSize: 20, color: 'primary.main' }} />
            <Typography variant="h6" fontWeight="semibold">
              {translations.title[language]}
            </Typography>
          </Box>
          <Typography variant="body2" color="text.secondary">
            {dateRange === '1d' ? (language === 'th' ? 'วันนี้' : 'Today') :
             dateRange === '7d' ? (language === 'th' ? '7 วัน' : '7 Days') :
             language === 'th' ? '30 วัน' : '30 Days'}
          </Typography>
        </Box>

        {/* Statistics Cards */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' }, gap: 2, mb: 3 }}>
          <Box sx={{ bgcolor: 'primary.light', p: 1.5, borderRadius: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}>
              <TrendingUp sx={{ fontSize: 16, color: 'primary.main', mr: 1 }} />
              <Typography variant="caption" color="primary.main">
                {translations.averageEfficiency[language]}
              </Typography>
            </Box>
            <Typography variant="h6" fontWeight="bold" color="primary.dark">
              {averageEfficiency}%
            </Typography>
          </Box>
          
          <Box sx={{ bgcolor: 'warning.light', p: 1.5, borderRadius: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}>
              <Schedule sx={{ fontSize: 16, color: 'warning.main', mr: 1 }} />
              <Typography variant="caption" color="warning.main">
                {translations.waitTime[language]}
              </Typography>
            </Box>
            <Typography variant="h6" fontWeight="bold" color="warning.dark">
              {averageWaitTime}s
            </Typography>
          </Box>
          
          <Box sx={{ bgcolor: 'success.light', p: 1.5, borderRadius: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}>
              <DirectionsCar sx={{ fontSize: 16, color: 'success.main', mr: 1 }} />
              <Typography variant="caption" color="success.main">
                {translations.throughput[language]}
              </Typography>
            </Box>
            <Typography variant="h6" fontWeight="bold" color="success.dark">
              {totalThroughput.toLocaleString()}
            </Typography>
          </Box>
          
          <Box sx={{ bgcolor: 'error.light', p: 1.5, borderRadius: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}>
              <BarChart sx={{ fontSize: 16, color: 'error.main', mr: 1 }} />
              <Typography variant="caption" color="error.main">
                {translations.needsAttention[language]}
              </Typography>
            </Box>
            <Typography variant="h6" fontWeight="bold" color="error.dark">
              {needsAttention.length}
            </Typography>
          </Box>
        </Box>

        {/* Efficiency Chart */}
        <Box sx={{ 
          height: expanded ? 256 : 128, 
          overflowY: 'auto', 
          display: 'flex', 
          flexDirection: 'column', 
          gap: 1.5 
        }}>
          {sortedData.map((item, index) => (
            <Box 
              key={index} 
              sx={{ 
                p: 1.5, 
                borderRadius: 1, 
                border: 1, 
                borderColor: `${getEfficiencyColor(item.efficiency)}.main`,
                bgcolor: `${getEfficiencyColor(item.efficiency)}.main`,
                color: 'white',
                '&:hover': {
                  bgcolor: `${getEfficiencyColor(item.efficiency)}.dark`,
                  transform: 'scale(1.02)',
                  boxShadow: 2
                }
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2" fontWeight="medium" color="inherit">
                  {item.intersection}
                </Typography>
                <Typography variant="body2" fontWeight="bold" color="inherit">
                  {item.efficiency}%
                </Typography>
              </Box>
              
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box sx={{ flex: 1 }}>
                  <LinearProgress
                    variant="determinate"
                    value={item.efficiency}
                    sx={{ 
                      height: 8, 
                      borderRadius: 4,
                      bgcolor: 'rgba(255,255,255,0.3)',
                      '& .MuiLinearProgress-bar': {
                        bgcolor: 'white'
                      }
                    }}
                  />
                </Box>
                
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Schedule sx={{ fontSize: 12, mr: 0.5, color: 'inherit' }} />
                    <Typography variant="caption" color="inherit">
                      {item.averageWaitTime}{translations.seconds[language]}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <DirectionsCar sx={{ fontSize: 12, mr: 0.5, color: 'inherit' }} />
                    <Typography variant="caption" color="inherit">
                      {item.throughput}{translations.vehiclesPerHour[language]}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Box>
          ))}
        </Box>

        {expanded && (
          <Box sx={{ mt: 3, display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' }, gap: 2 }}>
            {/* Best Performing */}
            <Box sx={{ bgcolor: 'success.light', p: 2, borderRadius: 1, border: 1, borderColor: 'success.main' }}>
              <Typography variant="subtitle2" fontWeight="semibold" color="success.dark" gutterBottom>
                {translations.bestPerforming[language]}
              </Typography>
              <Box sx={{ color: 'success.dark' }}>
                <Typography variant="body2" fontWeight="medium">
                  {bestPerforming.intersection}
                </Typography>
                <Typography variant="body2">
                  {bestPerforming.efficiency}% {translations.efficiency[language]}
                </Typography>
                <Typography variant="body2">
                  {bestPerforming.averageWaitTime}{translations.seconds[language]} {translations.waitTime[language]}
                </Typography>
              </Box>
            </Box>

            {/* Performance Summary */}
            <Box sx={{ bgcolor: 'primary.light', p: 2, borderRadius: 1, border: 1, borderColor: 'primary.main' }}>
              <Typography variant="subtitle2" fontWeight="semibold" color="primary.dark" gutterBottom>
                Performance Summary
              </Typography>
              <Box sx={{ color: 'primary.dark', display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                <Typography variant="body2">
                  High Performance (≥90%): {data.filter(d => d.efficiency >= 90).length}
                </Typography>
                <Typography variant="body2">
                  Good Performance (80-89%): {data.filter(d => d.efficiency >= 80 && d.efficiency < 90).length}
                </Typography>
                <Typography variant="body2">
                  Needs Improvement (&lt;80%): {data.filter(d => d.efficiency < 80).length}
                </Typography>
              </Box>
            </Box>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default SignalEfficiencyChart;
