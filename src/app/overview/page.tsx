"use client";
import React from 'react';
import { Box, Card, Typography } from '@mui/material';
import { useLanguage } from '../context/LanguageContext';
import TrafficFlowChart from '../components/analytics/TrafficFlowChart';

// Mock traffic flow data
const mockTrafficFlowData = [
  { time: '2024-01-01T06:00:00', inbound: 45, outbound: 32, intersection: 'Sathorn-Silom' },
  { time: '2024-01-01T07:00:00', inbound: 78, outbound: 56, intersection: 'Sathorn-Silom' },
  { time: '2024-01-01T08:00:00', inbound: 125, outbound: 89, intersection: 'Sathorn-Silom' },
  { time: '2024-01-01T09:00:00', inbound: 98, outbound: 112, intersection: 'Sathorn-Silom' },
  { time: '2024-01-01T10:00:00', inbound: 67, outbound: 78, intersection: 'Sathorn-Silom' },
  { time: '2024-01-01T11:00:00', inbound: 82, outbound: 71, intersection: 'Sathorn-Silom' },
  { time: '2024-01-01T12:00:00', inbound: 95, outbound: 87, intersection: 'Sathorn-Silom' },
  { time: '2024-01-01T13:00:00', inbound: 88, outbound: 93, intersection: 'Sathorn-Silom' },
  { time: '2024-01-01T14:00:00', inbound: 76, outbound: 84, intersection: 'Sathorn-Silom' },
  { time: '2024-01-01T15:00:00', inbound: 89, outbound: 76, intersection: 'Sathorn-Silom' },
  { time: '2024-01-01T16:00:00', inbound: 112, outbound: 95, intersection: 'Sathorn-Silom' },
  { time: '2024-01-01T17:00:00', inbound: 134, outbound: 118, intersection: 'Sathorn-Silom' },
  { time: '2024-01-01T18:00:00', inbound: 156, outbound: 142, intersection: 'Sathorn-Silom' },
  { time: '2024-01-01T19:00:00', inbound: 98, outbound: 87, intersection: 'Sathorn-Silom' },
  { time: '2024-01-01T20:00:00', inbound: 67, outbound: 54, intersection: 'Sathorn-Silom' },
  { time: '2024-01-01T21:00:00', inbound: 43, outbound: 38, intersection: 'Sathorn-Silom' }
];

export default function OverviewPage() {
  const { language } = useLanguage();

  return (
    <Box sx={{ 
      p: 3, 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 50%, #cbd5e1 100%)' 
    }}>
      <Typography 
        variant="h3" 
        sx={{ 
          background: 'linear-gradient(135deg, #00695C, #2196F3)',
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          color: 'transparent',
          mb: 4, 
          textAlign: 'center',
          fontWeight: 700
        }}
      >
        🚦 Traffic System Overview
      </Typography>
      
      <Card sx={{ 
        p: 3, 
        background: 'rgba(255, 255, 255, 0.8)', 
        backdropFilter: 'blur(10px)',
        borderRadius: '20px',
        border: '1px solid rgba(0, 105, 92, 0.2)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
      }}>
        <Typography 
          variant="h5" 
          sx={{ 
            background: 'linear-gradient(135deg, #00695C, #2196F3)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            color: 'transparent',
            mb: 3,
            fontWeight: 600
          }}
        >
          📊 Traffic Flow Analysis
        </Typography>
        <TrafficFlowChart 
          data={mockTrafficFlowData} 
          dateRange="7d"
          expanded={true}
        />
      </Card>
    </Box>
  );
}
