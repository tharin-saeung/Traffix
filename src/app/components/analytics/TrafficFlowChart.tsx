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
    <Card sx={{ height: expanded ? '100%' : 400 }}>
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <Box display="flex" alignItems="center">
            <TrendingUp sx={{ mr: 1, color: theme.palette.primary.main }} />
            <Typography variant="h6" component="h3" color="text.primary">
              {translations.title[language]}
            </Typography>
          </Box>
          <Chip 
            label={getPeriodText()} 
            size="small" 
            variant="outlined"
            color="primary"
          />
        </Box>

        {/* Statistics Cards */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' }, gap: 2, mb: 3 }}>
          <Paper 
            sx={{ 
              p: 2, 
              bgcolor: theme.palette.success.light + '20',
              border: `1px solid ${theme.palette.success.light}`
            }}
          >
            <Box display="flex" alignItems="center" mb={1}>
              <DirectionsCar sx={{ fontSize: 16, color: theme.palette.success.main, mr: 1 }} />
              <Typography variant="caption" color="success.main">
                {translations.totalVehicles[language]}
              </Typography>
            </Box>
            <Typography variant="h6" fontWeight="bold" color="success.dark">
              {totalVehicles.toLocaleString()}
            </Typography>
          </Paper>
          
          <Paper 
            sx={{ 
              p: 2, 
              bgcolor: theme.palette.info.light + '20',
              border: `1px solid ${theme.palette.info.light}`
            }}
          >
            <Box display="flex" alignItems="center" mb={1}>
              <KeyboardArrowUp sx={{ fontSize: 16, color: theme.palette.info.main, mr: 1 }} />
              <Typography variant="caption" color="info.main">
                {translations.inbound[language]}
              </Typography>
            </Box>
            <Typography variant="h6" fontWeight="bold" color="info.dark">
              {totalInbound.toLocaleString()}
            </Typography>
          </Paper>
          
          <Paper 
            sx={{ 
              p: 2, 
              bgcolor: theme.palette.warning.light + '20',
              border: `1px solid ${theme.palette.warning.light}`
            }}
          >
            <Box display="flex" alignItems="center" mb={1}>
              <KeyboardArrowDown sx={{ fontSize: 16, color: theme.palette.warning.main, mr: 1 }} />
              <Typography variant="caption" color="warning.main">
                {translations.outbound[language]}
              </Typography>
            </Box>
            <Typography variant="h6" fontWeight="bold" color="warning.dark">
              {totalOutbound.toLocaleString()}
            </Typography>
          </Paper>
          
          <Paper 
            sx={{ 
              p: 2, 
              bgcolor: theme.palette.secondary.light + '20',
              border: `1px solid ${theme.palette.secondary.light}`
            }}
          >
            <Box display="flex" alignItems="center" mb={1}>
              <TrendingUp sx={{ fontSize: 16, color: theme.palette.secondary.main, mr: 1 }} />
              <Typography variant="caption" color="secondary.main">
                {translations.peakHour[language]}
              </Typography>
            </Box>
            <Typography variant="h6" fontWeight="bold" color="secondary.dark">
              {peakHour.hour}
            </Typography>
          </Paper>
        </Box>

        {/* Chart Area */}
        <Paper 
          sx={{ 
            height: expanded ? 400 : 200, 
            bgcolor: 'grey.50', 
            p: 2,
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center'
          }}
        >
          <Box 
            sx={{ 
              width: '100%', 
              height: '100%', 
              display: 'flex', 
              alignItems: 'flex-end', 
              justifyContent: 'space-around',
              gap: 0.5
            }}
          >
            {recentData.slice(-12).map((item, index) => {
              const totalFlow = item.inbound + item.outbound;
              const height = (totalFlow / maxFlow) * 100;
              const time = new Date(item.time);
              const timeString = time.getHours().toString().padStart(2, '0') + ':00';
              
              return (
                <Box key={index} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '6%' }}>
                  <Box 
                    sx={{ 
                      width: '100%', 
                      bgcolor: theme.palette.info.light,
                      borderRadius: '4px 4px 0 0',
                      height: `${height * 0.6}%`,
                      position: 'relative'
                    }}
                  >
                    <Box 
                      sx={{ 
                        width: '100%', 
                        bgcolor: theme.palette.info.main,
                        borderRadius: '4px 4px 0 0',
                        height: `${(item.inbound / totalFlow) * 100}%`
                      }}
                    />
                  </Box>
                  <Box 
                    sx={{ 
                      width: '100%', 
                      bgcolor: theme.palette.warning.light,
                      borderRadius: '0 0 4px 4px',
                      height: `${height * 0.4}%`,
                      position: 'relative'
                    }}
                  >
                    <Box 
                      sx={{ 
                        width: '100%', 
                        bgcolor: theme.palette.warning.main,
                        borderRadius: '0 0 4px 4px',
                        height: `${(item.outbound / totalFlow) * 100}%`
                      }}
                    />
                  </Box>
                  <Typography 
                    variant="caption" 
                    sx={{ 
                      transform: 'rotate(-45deg)', 
                      mt: 1,
                      fontSize: '10px'
                    }}
                  >
                    {timeString}
                  </Typography>
                </Box>
              );
            })}
          </Box>
        </Paper>

        {/* Legend */}
        <Box display="flex" justifyContent="center" gap={3} mt={2}>
          <Box display="flex" alignItems="center">
            <Box 
              sx={{ 
                width: 12, 
                height: 12, 
                bgcolor: theme.palette.info.main, 
                borderRadius: 1, 
                mr: 1 
              }} 
            />
            <Typography variant="body2" color="text.secondary">
              {translations.inbound[language]}
            </Typography>
          </Box>
          <Box display="flex" alignItems="center">
            <Box 
              sx={{ 
                width: 12, 
                height: 12, 
                bgcolor: theme.palette.warning.main, 
                borderRadius: 1, 
                mr: 1 
              }} 
            />
            <Typography variant="body2" color="text.secondary">
              {translations.outbound[language]}
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default TrafficFlowChart;
