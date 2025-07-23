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
    <Box sx={{ 
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      borderRadius: 4,
      p: 4
    }}>
      {/* Modern Header */}
      <Box sx={{ 
        mb: 4,
        textAlign: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: 3,
        p: 3,
        color: 'white',
        boxShadow: '0 15px 35px rgba(102, 126, 234, 0.3)'
      }}>
        <Typography variant="h4" fontWeight="800" sx={{ 
          mb: 1,
          background: 'linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          🚦 {translations.title[language]}
        </Typography>
        <Typography variant="body1" sx={{ opacity: 0.9 }}>
          Smart traffic signal performance analytics
        </Typography>
        <Typography variant="caption" sx={{ 
          opacity: 0.8,
          backgroundColor: 'rgba(255,255,255,0.1)',
          px: 2,
          py: 0.5,
          borderRadius: 2,
          mt: 1,
          display: 'inline-block'
        }}>
          📅 {dateRange}
        </Typography>
      </Box>

      {/* Performance Overview Cards */}
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 3, mb: 4 }}>
        {[
          { 
            title: "Average Efficiency", 
            value: `${Math.round(data.reduce((sum, d) => sum + d.efficiency, 0) / data.length)}%`, 
            icon: "⚡",
            color: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            trend: "+5.2%"
          },
          { 
            title: "Network Throughput", 
            value: `${Math.round(data.reduce((sum, d) => sum + d.throughput, 0) / data.length)} veh/hr`, 
            icon: "🚗",
            color: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
            trend: "+8.1%"
          },
          { 
            title: "Avg Wait Time", 
            value: `${Math.round(data.reduce((sum, d) => sum + d.averageWaitTime, 0) / data.length)}s`, 
            icon: "⏱️",
            color: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
            trend: "-12.3%"
          },
          { 
            title: "Active Signals", 
            value: data.length, 
            icon: "🔄",
            color: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
            trend: "+2"
          }
        ].map((stat, index) => (
          <Card key={index} sx={{ 
            background: stat.color,
            borderRadius: 3,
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
            <Box sx={{ position: 'absolute', top: -10, right: -10, fontSize: '3rem', opacity: 0.2 }}>
              {stat.icon}
            </Box>
            <Typography variant="body2" sx={{ opacity: 0.9, fontWeight: 500 }}>
              {stat.title}
            </Typography>
            <Typography variant="h4" fontWeight="800" sx={{ my: 1 }}>
              {stat.value}
            </Typography>
            <Typography variant="caption" sx={{ 
              backgroundColor: 'rgba(255,255,255,0.2)',
              px: 1.5,
              py: 0.5,
              borderRadius: 2,
              fontWeight: 'bold'
            }}>
              {stat.trend}
            </Typography>
          </Card>
        ))}
      </Box>

      {/* Signal Performance Grid */}
      <Card sx={{ 
        background: 'rgba(255, 255, 255, 0.9)',
        backdropFilter: 'blur(10px)',
        borderRadius: 4,
        p: 4,
        boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)'
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
          <Box sx={{ 
            p: 2, 
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: 2,
            color: 'white'
          }}>
            📊
          </Box>
          <Typography variant="h5" fontWeight="700">
            Intersection Performance Matrix
          </Typography>
        </Box>

        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: 4 }}>
          {data.map((signal, index) => (
            <Box key={signal.intersection} sx={{ 
              p: 3,
              background: `linear-gradient(135deg, ${
                index % 3 === 0 ? 'rgba(102, 126, 234, 0.1)' :
                index % 3 === 1 ? 'rgba(240, 147, 251, 0.1)' :
                'rgba(67, 233, 123, 0.1)'
              }, rgba(255, 255, 255, 0.5))`,
              borderRadius: 3,
              border: `2px solid ${
                index % 3 === 0 ? 'rgba(102, 126, 234, 0.3)' :
                index % 3 === 1 ? 'rgba(240, 147, 251, 0.3)' :
                'rgba(67, 233, 123, 0.3)'
              }`,
              backdropFilter: 'blur(5px)',
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'scale(1.02)',
                boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
              }
            }}>
              {/* Intersection Header */}
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6" fontWeight="700">
                  {signal.intersection}
                </Typography>
                <Box sx={{ 
                  px: 2, 
                  py: 1,
                  backgroundColor: getEfficiencyColor(signal.efficiency),
                  color: 'white',
                  borderRadius: 2,
                  fontWeight: 'bold',
                  fontSize: '0.875rem'
                }}>
                  {signal.efficiency}% 
                </Box>
              </Box>

              {/* Efficiency Progress */}
              <Box sx={{ mb: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                  <Typography variant="body2" fontWeight="600" color="text.secondary">
                    ⚡ Efficiency Rating
                  </Typography>
                  <Typography variant="body2" fontWeight="700">
                    {signal.efficiency}%
                  </Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={signal.efficiency}
                  sx={{
                    height: 12,
                    borderRadius: 6,
                    backgroundColor: 'rgba(0,0,0,0.1)',
                    '& .MuiLinearProgress-bar': {
                      borderRadius: 6,
                      background: `linear-gradient(90deg, ${
                        signal.efficiency >= 80 ? '#43e97b, #38f9d7' :
                        signal.efficiency >= 60 ? '#f093fb, #f5576c' :
                        '#667eea, #764ba2'
                      })`
                    }
                  }}
                />
              </Box>

              {/* Performance Metrics */}
              <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
                <Box sx={{ 
                  p: 2,
                  backgroundColor: 'rgba(255,255,255,0.7)',
                  borderRadius: 2,
                  textAlign: 'center'
                }}>
                  <Typography variant="caption" color="text.secondary" fontWeight="600">
                    ⏱️ WAIT TIME
                  </Typography>
                  <Typography variant="h6" fontWeight="800" color="primary.main">
                    {signal.averageWaitTime}s
                  </Typography>
                </Box>
                
                <Box sx={{ 
                  p: 2,
                  backgroundColor: 'rgba(255,255,255,0.7)',
                  borderRadius: 2,
                  textAlign: 'center'
                }}>
                  <Typography variant="caption" color="text.secondary" fontWeight="600">
                    🚗 THROUGHPUT
                  </Typography>
                  <Typography variant="h6" fontWeight="800" color="primary.main">
                    {signal.throughput}
                  </Typography>
                </Box>
              </Box>

              {/* Status Indicator */}
              <Box sx={{ 
                mt: 3,
                p: 2,
                backgroundColor: signal.efficiency >= 80 ? 'rgba(67, 233, 123, 0.2)' : 
                                signal.efficiency >= 60 ? 'rgba(255, 193, 7, 0.2)' : 
                                'rgba(244, 67, 54, 0.2)',
                borderRadius: 2,
                textAlign: 'center'
              }}>
                <Typography variant="body2" fontWeight="600" sx={{ 
                  color: signal.efficiency >= 80 ? '#2e7d32' : 
                         signal.efficiency >= 60 ? '#f57c00' : 
                         '#d32f2f'
                }}>
                  {signal.efficiency >= 80 ? '🟢 Optimal Performance' : 
                   signal.efficiency >= 60 ? '🟡 Good Performance' : 
                   '🔴 Needs Optimization'}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Card>
    </Box>
  );
};

export default SignalEfficiencyChart;
