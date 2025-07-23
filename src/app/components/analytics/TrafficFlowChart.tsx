"use client";
import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Paper,
  Chip,
  useTheme
} from '@mui/material';
import {
  TrendingUp,
  DirectionsCar,
  KeyboardArrowUp,
  KeyboardArrowDown
} from '@mui/icons-material';
import { useLanguage } from '../../context/LanguageContext';
import { TrafficFlowData } from '../../data/analytics-data';

interface TrafficFlowChartProps {
  data: TrafficFlowData[];
  dateRange: string;
  expanded?: boolean;
}

const TrafficFlowChart: React.FC<TrafficFlowChartProps> = ({ data, dateRange, expanded = false }) => {
  const { language } = useLanguage();
  const theme = useTheme();

  const translations = {
    title: {
      th: 'การไหลของจราจร',
      en: 'Traffic Flow'
    },
    inbound: {
      th: 'ขาเข้า',
      en: 'Inbound'
    },
    outbound: {
      th: 'ขาออก',
      en: 'Outbound'
    },
    vehicles: {
      th: 'คันต่อชั่วโมง',
      en: 'vehicles/hour'
    },
    totalVehicles: {
      th: 'รถทั้งหมด',
      en: 'Total Vehicles'
    },
    peakHour: {
      th: 'ชั่วโมงเร่งด่วน',
      en: 'Peak Hour'
    },
    averageFlow: {
      th: 'การไหลเฉลี่ย',
      en: 'Average Flow'
    }
  };

  // Calculate statistics
  const totalInbound = data.reduce((sum, item) => sum + item.inbound, 0);
  const totalOutbound = data.reduce((sum, item) => sum + item.outbound, 0);
  const totalVehicles = totalInbound + totalOutbound;
  const averageFlow = Math.round(totalVehicles / Math.max(data.length, 1));

  // Find peak hour
  const hourlyData = data.reduce((acc, item) => {
    const hour = new Date(item.time).getHours();
    const key = `${hour}:00`;
    if (!acc[key]) {
      acc[key] = { inbound: 0, outbound: 0, count: 0 };
    }
    acc[key].inbound += item.inbound;
    acc[key].outbound += item.outbound;
    acc[key].count += 1;
    return acc;
  }, {} as Record<string, { inbound: number; outbound: number; count: number }>);

  const peakHour = Object.entries(hourlyData).reduce((peak, [hour, data]) => {
    const total = data.inbound + data.outbound;
    return total > peak.total ? { hour, total } : peak;
  }, { hour: '0:00', total: 0 });

  // Get recent data for trend
  const recentData = data.slice(-24); // Last 24 hours
  const maxFlow = Math.max(...recentData.map(d => d.inbound + d.outbound));

  const getPeriodText = () => {
    switch (dateRange) {
      case '1d': return language === 'th' ? 'วันนี้' : 'Today';
      case '7d': return language === 'th' ? '7 วัน' : '7 Days';
      case '30d': return language === 'th' ? '30 วัน' : '30 Days';
      default: return language === 'th' ? '7 วัน' : '7 Days';
    }
  };

  return (
    <Card 
      sx={{ 
        height: expanded ? '100%' : 450,
        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 250, 252, 0.98) 100%)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(0, 150, 136, 0.2)',
        borderRadius: '20px',
        overflow: 'hidden',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
      }}
    >
      <CardContent sx={{ p: 4 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
          <Box display="flex" alignItems="center">
            <Box
              sx={{
                p: 2,
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #00695C, #2196F3)',
                color: 'white',
                mr: 2,
                boxShadow: '0 4px 20px rgba(0, 105, 92, 0.3)'
              }}
            >
              <TrendingUp sx={{ fontSize: 24 }} />
            </Box>
            <Typography 
              variant="h5" 
              component="h3" 
              sx={{
                background: 'linear-gradient(135deg, #00695C, #2196F3)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                color: 'transparent',
                fontWeight: 700
              }}
            >
              {translations.title[language]}
            </Typography>
          </Box>
          <Chip 
            label={getPeriodText()} 
            size="medium" 
            sx={{
              background: 'linear-gradient(135deg, rgba(0, 105, 92, 0.1) 0%, rgba(33, 150, 243, 0.1) 100%)',
              border: '1px solid rgba(0, 105, 92, 0.3)',
              color: '#00695C',
              fontWeight: 600,
              '& .MuiChip-label': {
                px: 2
              }
            }}
          />
        </Box>

        {/* Enhanced Statistics Cards */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' }, gap: 3, mb: 4 }}>
          <Paper 
            sx={{ 
              p: 3, 
              background: 'linear-gradient(135deg, rgba(76, 175, 80, 0.1) 0%, rgba(139, 195, 74, 0.05) 100%)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(76, 175, 80, 0.3)',
              borderRadius: '16px',
              position: 'relative',
              overflow: 'hidden',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '3px',
                background: 'linear-gradient(90deg, #4CAF50, #8BC34A)',
              }
            }}
          >
            <Box display="flex" alignItems="center" mb={2}>
              <Box
                sx={{
                  p: 1.5,
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #4CAF50, #8BC34A)',
                  color: 'white',
                  mr: 2
                }}
              >
                <DirectionsCar sx={{ fontSize: 20 }} />
              </Box>
              <Typography variant="caption" sx={{ color: '#4CAF50', fontWeight: 600 }}>
                {translations.totalVehicles[language]}
              </Typography>
            </Box>
            <Typography variant="h5" sx={{ fontWeight: 700, color: '#4CAF50' }}>
              {totalVehicles.toLocaleString()}
            </Typography>
          </Paper>
          
          <Paper 
            sx={{ 
              p: 3, 
              background: 'linear-gradient(135deg, rgba(33, 150, 243, 0.1) 0%, rgba(33, 150, 243, 0.05) 100%)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(33, 150, 243, 0.3)',
              borderRadius: '16px',
              position: 'relative',
              overflow: 'hidden',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '3px',
                background: 'linear-gradient(90deg, #2196F3, #42A5F5)',
              }
            }}
          >
            <Box display="flex" alignItems="center" mb={2}>
              <Box
                sx={{
                  p: 1.5,
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #2196F3, #42A5F5)',
                  color: 'white',
                  mr: 2
                }}
              >
                <KeyboardArrowUp sx={{ fontSize: 20 }} />
              </Box>
              <Typography variant="caption" sx={{ color: '#2196F3', fontWeight: 600 }}>
                {translations.inbound[language]}
              </Typography>
            </Box>
            <Typography variant="h5" sx={{ fontWeight: 700, color: '#2196F3' }}>
              {totalInbound.toLocaleString()}
            </Typography>
          </Paper>
          
          <Paper 
            sx={{ 
              p: 3, 
              background: 'linear-gradient(135deg, rgba(255, 152, 0, 0.1) 0%, rgba(255, 152, 0, 0.05) 100%)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 152, 0, 0.3)',
              borderRadius: '16px',
              position: 'relative',
              overflow: 'hidden',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '3px',
                background: 'linear-gradient(90deg, #FF9800, #FFB74D)',
              }
            }}
          >
            <Box display="flex" alignItems="center" mb={2}>
              <Box
                sx={{
                  p: 1.5,
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #FF9800, #FFB74D)',
                  color: 'white',
                  mr: 2
                }}
              >
                <KeyboardArrowDown sx={{ fontSize: 20 }} />
              </Box>
              <Typography variant="caption" sx={{ color: '#FF9800', fontWeight: 600 }}>
                {translations.outbound[language]}
              </Typography>
            </Box>
            <Typography variant="h5" sx={{ fontWeight: 700, color: '#FF9800' }}>
              {totalOutbound.toLocaleString()}
            </Typography>
          </Paper>
          
          <Paper 
            sx={{ 
              p: 3, 
              background: 'linear-gradient(135deg, rgba(156, 39, 176, 0.1) 0%, rgba(156, 39, 176, 0.05) 100%)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(156, 39, 176, 0.3)',
              borderRadius: '16px',
              position: 'relative',
              overflow: 'hidden',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '3px',
                background: 'linear-gradient(90deg, #9C27B0, #BA68C8)',
              }
            }}
          >
            <Box display="flex" alignItems="center" mb={2}>
              <Box
                sx={{
                  p: 1.5,
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #9C27B0, #BA68C8)',
                  color: 'white',
                  mr: 2
                }}
              >
                <TrendingUp sx={{ fontSize: 20 }} />
              </Box>
              <Typography variant="caption" sx={{ color: '#9C27B0', fontWeight: 600 }}>
                {translations.peakHour[language]}
              </Typography>
            </Box>
            <Typography variant="h5" sx={{ fontWeight: 700, color: '#9C27B0' }}>
              {peakHour.hour}
            </Typography>
          </Paper>
        </Box>

        {/* Enhanced Chart Area with SVG */}
        <Paper 
          sx={{ 
            height: expanded ? 400 : 300, 
            background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)', 
            p: 2,
            borderRadius: '16px',
            border: '1px solid rgba(0, 105, 92, 0.2)',
            position: 'relative',
            overflow: 'hidden',
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.1)'
          }}
        >
          <svg width="100%" height="100%" viewBox="0 0 800 300" style={{ background: 'transparent' }}>
            {/* Grid Lines */}
            <defs>
              <linearGradient id="areaGradientInbound" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" style={{ stopColor: '#2196F3', stopOpacity: 0.8 }} />
                <stop offset="100%" style={{ stopColor: '#2196F3', stopOpacity: 0.1 }} />
              </linearGradient>
              <linearGradient id="areaGradientOutbound" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" style={{ stopColor: '#FF9800', stopOpacity: 0.8 }} />
                <stop offset="100%" style={{ stopColor: '#FF9800', stopOpacity: 0.1 }} />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                <feMerge> 
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>
            
            {/* Background grid */}
            {[0, 1, 2, 3, 4, 5].map(i => (
              <g key={i}>
                <line 
                  x1="50" y1={50 + i * 40} 
                  x2="750" y2={50 + i * 40} 
                  stroke="rgba(0, 105, 92, 0.2)" 
                  strokeWidth="1"
                  strokeDasharray="2,2"
                />
              </g>
            ))}
            
            {/* Y-axis labels */}
            {[0, 1, 2, 3, 4, 5].map(i => (
              <text 
                key={i}
                x="40" 
                y={255 - i * 40} 
                fill="rgba(51, 65, 85, 0.7)" 
                fontSize="10" 
                textAnchor="end"
              >
                {Math.round((maxFlow / 5) * i)}
              </text>
            ))}

            {/* Chart Data - Inbound Line */}
            {recentData.length > 1 && (
              <path
                d={`M ${recentData.map((item, index) => {
                  const x = 50 + (index * (700 / (recentData.length - 1)));
                  const y = 250 - ((item.inbound / maxFlow) * 200);
                  return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
                }).join(' ')}`}
                fill="none"
                stroke="#2196F3"
                strokeWidth="3"
                filter="url(#glow)"
              />
            )}

            {/* Chart Data - Outbound Line */}
            {recentData.length > 1 && (
              <path
                d={`M ${recentData.map((item, index) => {
                  const x = 50 + (index * (700 / (recentData.length - 1)));
                  const y = 250 - ((item.outbound / maxFlow) * 200);
                  return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
                }).join(' ')}`}
                fill="none"
                stroke="#FF9800"
                strokeWidth="3"
                filter="url(#glow)"
              />
            )}

            {/* Area fills for Inbound */}
            {recentData.length > 1 && (
              <path
                d={`M 50 250 ${recentData.map((item, index) => {
                  const x = 50 + (index * (700 / (recentData.length - 1)));
                  const y = 250 - ((item.inbound / maxFlow) * 200);
                  return `L ${x} ${y}`;
                }).join(' ')} L 750 250 Z`}
                fill="url(#areaGradientInbound)"
                opacity="0.4"
              />
            )}

            {/* Area fills for Outbound */}
            {recentData.length > 1 && (
              <path
                d={`M 50 250 ${recentData.map((item, index) => {
                  const x = 50 + (index * (700 / (recentData.length - 1)));
                  const y = 250 - ((item.outbound / maxFlow) * 200);
                  return `L ${x} ${y}`;
                }).join(' ')} L 750 250 Z`}
                fill="url(#areaGradientOutbound)"
                opacity="0.3"
              />
            )}

            {/* Data points */}
            {recentData.map((item, index) => {
              const x = 50 + (index * (700 / Math.max(recentData.length - 1, 1)));
              const inboundY = 250 - ((item.inbound / maxFlow) * 200);
              const outboundY = 250 - ((item.outbound / maxFlow) * 200);
              
              return (
                <g key={index}>
                  {/* Inbound point */}
                  <circle
                    cx={x}
                    cy={inboundY}
                    r="4"
                    fill="#2196F3"
                    stroke="#fff"
                    strokeWidth="2"
                    filter="url(#glow)"
                  />
                  {/* Outbound point */}
                  <circle
                    cx={x}
                    cy={outboundY}
                    r="4"
                    fill="#FF9800"
                    stroke="#fff"
                    strokeWidth="2"
                    filter="url(#glow)"
                  />
                  
                  {/* X-axis labels */}
                  {index % 2 === 0 && (
                    <text 
                      x={x} 
                      y="275" 
                      fill="rgba(51, 65, 85, 0.7)" 
                      fontSize="10" 
                      textAnchor="middle"
                    >
                      {new Date(item.time).getHours().toString().padStart(2, '0')}:00
                    </text>
                  )}
                </g>
              );
            })}

            {/* Real-time pulse animation for latest data point */}
            {recentData.length > 0 && (
              <g>
                <circle
                  cx={50 + ((recentData.length - 1) * (700 / Math.max(recentData.length - 1, 1)))}
                  cy={250 - ((recentData[recentData.length - 1].inbound / maxFlow) * 200)}
                  r="8"
                  fill="none"
                  stroke="#2196F3"
                  strokeWidth="2"
                  opacity="0.6"
                >
                  <animate attributeName="r" values="4;12;4" dur="2s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="1;0;1" dur="2s" repeatCount="indefinite" />
                </circle>
                <circle
                  cx={50 + ((recentData.length - 1) * (700 / Math.max(recentData.length - 1, 1)))}
                  cy={250 - ((recentData[recentData.length - 1].outbound / maxFlow) * 200)}
                  r="8"
                  fill="none"
                  stroke="#FF9800"
                  strokeWidth="2"
                  opacity="0.6"
                >
                  <animate attributeName="r" values="4;12;4" dur="2s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="1;0;1" dur="2s" repeatCount="indefinite" />
                </circle>
              </g>
            )}
          </svg>
          
          {/* Live data overlay */}
          <Box
            sx={{
              position: 'absolute',
              top: 16,
              right: 16,
              background: 'rgba(255, 255, 255, 0.9)',
              borderRadius: '8px',
              p: 1,
              border: '1px solid rgba(0, 105, 92, 0.2)',
              backdropFilter: 'blur(10px)'
            }}
          >
            <Typography variant="caption" sx={{ color: '#4CAF50', fontWeight: 600 }}>
              🔴 LIVE
            </Typography>
          </Box>
        </Paper>

        {/* Enhanced Legend */}
        <Box 
          sx={{ 
            display: 'flex', 
            justifyContent: 'center', 
            gap: 4, 
            mt: 3,
            p: 2,
            background: 'linear-gradient(135deg, rgba(33, 150, 243, 0.05) 0%, rgba(255, 152, 0, 0.05) 100%)',
            borderRadius: '12px',
            border: '1px solid rgba(0, 105, 92, 0.1)'
          }}
        >
          <Box display="flex" alignItems="center">
            <Box 
              sx={{ 
                width: 16, 
                height: 16, 
                background: 'linear-gradient(135deg, #2196F3, #42A5F5)',
                borderRadius: '50%', 
                mr: 1,
                boxShadow: '0 0 10px rgba(33, 150, 243, 0.5)'
              }} 
            />
            <Typography variant="body2" sx={{ color: '#2196F3', fontWeight: 600 }}>
              {translations.inbound[language]}
            </Typography>
          </Box>
          <Box display="flex" alignItems="center">
            <Box 
              sx={{ 
                width: 16, 
                height: 16, 
                background: 'linear-gradient(135deg, #FF9800, #FFB74D)',
                borderRadius: '50%', 
                mr: 1,
                boxShadow: '0 0 10px rgba(255, 152, 0, 0.5)'
              }} 
            />
            <Typography variant="body2" sx={{ color: '#FF9800', fontWeight: 600 }}>
              {translations.outbound[language]}
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default TrafficFlowChart;
