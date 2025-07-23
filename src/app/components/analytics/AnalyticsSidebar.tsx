"use client";
import React from 'react';
import { useRouter } from 'next/navigation';
import {
  Drawer,
  Box,
  Typography,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Divider,
  IconButton,
  Button,
  Chip,
  useTheme
} from '@mui/material';
import {
  BarChart,
  DirectionsCar,
  Warning,
  TrendingUp,
  Map,
  Description,
  Menu,
  Logout,
  CalendarToday,
  ArrowBack
} from '@mui/icons-material';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';

interface AnalyticsSidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  collapsed?: boolean;
  onToggle?: () => void;
  selectedDateRange: string;
  setSelectedDateRange: (range: string) => void;
}

const AnalyticsSidebar: React.FC<AnalyticsSidebarProps> = ({ 
  activeTab, 
  setActiveTab, 
  collapsed = false, 
  onToggle,
  selectedDateRange,
  setSelectedDateRange
}) => {
  const { language } = useLanguage();
  const { user, logout } = useAuth();
  const router = useRouter();
  const theme = useTheme();

  const analyticsTranslations = {
    title: {
      th: 'วิเคราะห์ข้อมูล',
      en: 'Analytics'
    },
    overview: {
      th: 'ภาพรวม',
      en: 'Overview'
    },
    traffic: {
      th: 'การจราจร',
      en: 'Traffic Flow'
    },
    accidents: {
      th: 'อุบัติเหตุ',
      en: 'Accidents'
    },
    signals: {
      th: 'สัญญาณไฟ',
      en: 'Signal Efficiency'
    },
    heatmap: {
      th: 'แผนที่ความหนาแน่น',
      en: 'Heatmap'
    },
    dateRange: {
      th: 'ช่วงเวลา',
      en: 'Date Range'
    },
    today: {
      th: 'วันนี้',
      en: 'Today'
    },
    week: {
      th: '7 วัน',
      en: '7 Days'
    },
    month: {
      th: '30 วัน',
      en: '30 Days'
    },
    backToDashboard: {
      th: 'กลับไปแดชบอร์ด',
      en: 'Back to Dashboard'
    },
    logout: {
      th: 'ออกจากระบบ',
      en: 'Logout'
    }
  };

  const navigationItems = [
    {
      id: 'OVERVIEW',
      icon: BarChart,
      label: analyticsTranslations.overview[language]
    },
    {
      id: 'TRAFFIC',
      icon: DirectionsCar,
      label: analyticsTranslations.traffic[language]
    },
    {
      id: 'ACCIDENTS',
      icon: Warning,
      label: analyticsTranslations.accidents[language]
    },
    {
      id: 'SIGNALS',
      icon: TrendingUp,
      label: analyticsTranslations.signals[language]
    },
    {
      id: 'HEATMAP',
      icon: Map,
      label: analyticsTranslations.heatmap[language]
    }
  ];

  const dateRangeOptions = [
    { value: '1d', label: analyticsTranslations.today[language] },
    { value: '7d', label: analyticsTranslations.week[language] },
    { value: '30d', label: analyticsTranslations.month[language] }
  ];

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const goToDashboard = () => {
    router.push('/dashboard');
  };

  const toggleSidebar = () => {
    if (onToggle) {
      onToggle();
    }
  };

  const drawerWidth = collapsed ? 64 : 256;

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box',
          backgroundColor: 'var(--color-green-500)',
          color: 'white',
          transition: theme.transitions.create('width', {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.enteringScreen,
          }),
        },
      }}
    >
      {/* Header */}
      <Box sx={{ p: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {!collapsed ? (
          <Button
            onClick={toggleSidebar}
            sx={{ 
              color: 'white', 
              textTransform: 'none',
              '&:hover': { backgroundColor: 'rgba(255,255,2 55,0.1)' }
            }}
            fullWidth
          >
            <Typography variant="h6" component="h1" sx={{ fontWeight: 'bold' }}>
              {analyticsTranslations.title[language]}
            </Typography>
          </Button>
        ) : (
          <IconButton onClick={toggleSidebar} sx={{ color: 'white' }}>
            <Menu />
          </IconButton>
        )}
      </Box>

      {/* Date Range Selector */}
      {!collapsed && (
        <Box sx={{ px: 2, mb: 2 }}>
          <FormControl fullWidth size="small">
            <InputLabel sx={{ color: 'rgba(255,255,255,0.8)' }}>
              <CalendarToday sx={{ fontSize: 16, mr: 1 }} />
              {analyticsTranslations.dateRange[language]}
            </InputLabel>
            <Select
              value={selectedDateRange}
              onChange={(e) => setSelectedDateRange(e.target.value)}
              sx={{
                color: 'white',
                '& .MuiOutlinedInput-notchedOutline': {
                  borderColor: 'rgba(255,255,255,0.5)',
                },
                '&:hover .MuiOutlinedInput-notchedOutline': {
                  borderColor: 'rgba(255,255,255,0.8)',
                },
                '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                  borderColor: 'white',
                },
                '& .MuiSvgIcon-root': {
                  color: 'white',
                },
              }}
              MenuProps={{
                PaperProps: {
                  sx: {
                    bgcolor: 'grey.800',
                    '& .MuiMenuItem-root': {
                      color: 'white',
                      '&:hover': {
                        bgcolor: 'rgba(255,255,255,0.1)',
                      },
                      '&.Mui-selected': {
                        bgcolor: 'rgba(255,255,255,0.2)',
                        '&:hover': {
                          bgcolor: 'rgba(255,255,255,0.3)',
                        },
                      },
                    },
                  },
                },
              }}
            >
              {dateRangeOptions.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      )}

      {/* Navigation */}
      <Box sx={{ flexGrow: 1 }}>
        <List>
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <ListItem key={item.id} disablePadding>
                <ListItemButton
                  onClick={() => setActiveTab(item.id)}
                  sx={{
                    backgroundColor: isActive ? 'rgba(255,255,255,0.2)' : 'transparent',
                    '&:hover': {
                      backgroundColor: 'rgba(255,255,255,0.1)',
                    },
                    justifyContent: collapsed ? 'center' : 'flex-start',
                    px: collapsed ? 1 : 2,
                  }}
                >
                  <ListItemIcon sx={{ color: 'white', minWidth: collapsed ? 'auto' : 40 }}>
                    <Icon />
                  </ListItemIcon>
                  {!collapsed && (
                    <ListItemText 
                      primary={item.label}
                      sx={{ 
                        color: 'white',
                        '& .MuiTypography-root': {
                          color: 'white',
                          fontWeight: isActive ? 'bold' : 'normal'
                        }
                      }}
                    />
                  )}
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
      </Box>

      {/* Bottom Actions */}
      <Box sx={{ p: 1 }}>
        <Divider sx={{ backgroundColor: 'rgba(255,255,255,0.2)', mb: 1 }} />
        
        {/* Back to Dashboard */}
        <Button
          onClick={goToDashboard}
          fullWidth
          startIcon={<ArrowBack />}
          sx={{
            color: 'white',
            justifyContent: collapsed ? 'center' : 'flex-start',
            '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' },
            mb: 1,
          }}
        >
          {!collapsed && analyticsTranslations.backToDashboard[language]}
        </Button>

        {/* User Info */}
        {!collapsed && user && (
          <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)', display: 'block', px: 1, mb: 1 }}>
            {language === 'th' ? 'ผู้ใช้งาน:' : 'User:'} {user.email}
          </Typography>
        )}
        
        {/* Logout */}
        <Button
          onClick={handleLogout}
          fullWidth
          startIcon={<Logout />}
          sx={{
            color: 'rgba(255,255,255,0.8)',
            justifyContent: collapsed ? 'center' : 'flex-start',
            '&:hover': { 
              backgroundColor: theme.palette.error.main,
              color: 'white'
            },
          }}
        >
          {!collapsed && analyticsTranslations.logout[language]}
        </Button>
      </Box>
    </Drawer>
  );
};

export default AnalyticsSidebar;
