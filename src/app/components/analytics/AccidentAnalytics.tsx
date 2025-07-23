"use client";
import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Paper,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  LinearProgress,
  useTheme
} from '@mui/material';
import {
  Warning,
  CheckCircle,
  Schedule,
  LocationOn
} from '@mui/icons-material';
import { useLanguage } from '../../context/LanguageContext';
import { AccidentData } from '../../data/analytics-data';

interface AccidentAnalyticsProps {
  data: AccidentData[];
  dateRange: string;
}

const AccidentAnalytics: React.FC<AccidentAnalyticsProps> = ({ data, dateRange }) => {
  const { language } = useLanguage();
  const theme = useTheme();

  const translations = {
    title: {
      th: 'การวิเคราะห์อุบัติเหตุ',
      en: 'Accident Analytics'
    },
    totalAccidents: {
      th: 'อุบัติเหตุทั้งหมด',
      en: 'Total Accidents'
    },
    resolved: {
      th: 'แก้ไขแล้ว',
      en: 'Resolved'
    },
    pending: {
      th: 'รอดำเนินการ',
      en: 'Pending'
    },
    severity: {
      th: 'ความรุนแรง',
      en: 'Severity'
    },
    high: {
      th: 'สูง',
      en: 'High'
    },
    medium: {
      th: 'ปานกลาง',
      en: 'Medium'
    },
    low: {
      th: 'ต่ำ',
      en: 'Low'
    },
    location: {
      th: 'สถานที่',
      en: 'Location'
    },
    type: {
      th: 'ประเภท',
      en: 'Type'
    },
    time: {
      th: 'เวลา',
      en: 'Time'
    },
    status: {
      th: 'สถานะ',
      en: 'Status'
    },
    recentAccidents: {
      th: 'อุบัติเหตุล่าสุด',
      en: 'Recent Accidents'
    }
  };

  // Calculate statistics
  const totalAccidents = data.length;
  const resolvedAccidents = data.filter(acc => acc.resolved).length;
  const pendingAccidents = totalAccidents - resolvedAccidents;
  
  const severityCount = {
    high: data.filter(acc => acc.severity === 'high').length,
    medium: data.filter(acc => acc.severity === 'medium').length,
    low: data.filter(acc => acc.severity === 'low').length
  };

  // Group by location for hotspots
  const locationCount = data.reduce((acc, accident) => {
    acc[accident.location] = (acc[accident.location] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const topLocations = Object.entries(locationCount)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 5);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'error';
      case 'medium': return 'warning';
      case 'low': return 'success';
      default: return 'default';
    }
  };

  const formatTime = (timeString: string) => {
    const date = new Date(timeString);
    return date.toLocaleDateString(language === 'th' ? 'th-TH' : 'en-US') + ' ' +
           date.toLocaleTimeString(language === 'th' ? 'th-TH' : 'en-US', { 
             hour: '2-digit', 
             minute: '2-digit' 
           });
  };

  return (
    <Box sx={{ space: 3 }}>
      {/* Statistics Overview */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' }, gap: 2, mb: 3 }}>
        <Card>
          <CardContent sx={{ display: 'flex', alignItems: 'center', p: 2 }}>
            <Warning sx={{ fontSize: 32, color: theme.palette.warning.main, mr: 2 }} />
            <Box>
              <Typography variant="body2" color="text.secondary">
                {translations.totalAccidents[language]}
              </Typography>
              <Typography variant="h4" fontWeight="bold">
                {totalAccidents}
              </Typography>
            </Box>
          </CardContent>
        </Card>

        <Card>
          <CardContent sx={{ display: 'flex', alignItems: 'center', p: 2 }}>
            <CheckCircle sx={{ fontSize: 32, color: theme.palette.success.main, mr: 2 }} />
            <Box>
              <Typography variant="body2" color="text.secondary">
                {translations.resolved[language]}
              </Typography>
              <Typography variant="h4" fontWeight="bold" color="success.main">
                {resolvedAccidents}
              </Typography>
            </Box>
          </CardContent>
        </Card>

        <Card>
          <CardContent sx={{ display: 'flex', alignItems: 'center', p: 2 }}>
            <Schedule sx={{ fontSize: 32, color: theme.palette.error.main, mr: 2 }} />
            <Box>
              <Typography variant="body2" color="text.secondary">
                {translations.pending[language]}
              </Typography>
              <Typography variant="h4" fontWeight="bold" color="error.main">
                {pendingAccidents}
              </Typography>
            </Box>
          </CardContent>
        </Card>

        <Card>
          <CardContent sx={{ display: 'flex', alignItems: 'center', p: 2 }}>
            <LocationOn sx={{ fontSize: 32, color: theme.palette.info.main, mr: 2 }} />
            <Box>
              <Typography variant="body2" color="text.secondary">
                Hotspots
              </Typography>
              <Typography variant="h4" fontWeight="bold" color="info.main">
                {topLocations.length}
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: 'repeat(2, 1fr)' }, gap: 3, mb: 3 }}>
        {/* Severity Distribution */}
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              {translations.severity[language]}
            </Typography>
            <Box sx={{ space: 2 }}>
              {Object.entries(severityCount).map(([severity, count]) => (
                <Box key={severity} sx={{ mb: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                    <Typography variant="body2" color="text.secondary">
                      {translations[severity as keyof typeof translations][language]}
                    </Typography>
                    <Typography variant="body2" fontWeight="medium">
                      {count}
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={totalAccidents > 0 ? (count / totalAccidents) * 100 : 0}
                    color={getSeverityColor(severity) as any}
                    sx={{ height: 8, borderRadius: 4 }}
                  />
                </Box>
              ))}
            </Box>
          </CardContent>
        </Card>

        {/* Top Accident Locations */}
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Accident Hotspots
            </Typography>
            <Box sx={{ space: 2 }}>
              {topLocations.map(([location, count]) => (
                <Box key={location} sx={{ mb: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                    <Typography variant="body2" color="text.secondary" noWrap>
                      {location}
                    </Typography>
                    <Typography variant="body2" fontWeight="medium">
                      {count}
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={(count / Math.max(...Object.values(locationCount))) * 100}
                    color="primary"
                    sx={{ height: 8, borderRadius: 4 }}
                  />
                </Box>
              ))}
            </Box>
          </CardContent>
        </Card>
      </Box>

      {/* Recent Accidents Table */}
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            {translations.recentAccidents[language]}
          </Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>{translations.time[language]}</TableCell>
                  <TableCell>{translations.location[language]}</TableCell>
                  <TableCell>{translations.type[language]}</TableCell>
                  <TableCell>{translations.severity[language]}</TableCell>
                  <TableCell>{translations.status[language]}</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {data.slice(0, 10).map((accident) => (
                  <TableRow key={accident.id} hover>
                    <TableCell>
                      <Typography variant="body2" fontWeight="medium">
                        {formatTime(accident.time)}
                      </Typography>
                    </TableCell>
                    <TableCell>{accident.location}</TableCell>
                    <TableCell>{accident.type}</TableCell>
                    <TableCell>
                      <Chip
                        label={translations[accident.severity as keyof typeof translations][language]}
                        color={getSeverityColor(accident.severity) as any}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={accident.resolved ? translations.resolved[language] : translations.pending[language]}
                        color={accident.resolved ? 'success' : 'error'}
                        size="small"
                        variant="outlined"
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </Box>
  );
};

export default AccidentAnalytics;
