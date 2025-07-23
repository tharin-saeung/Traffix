"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from 'next/navigation';
import { ThemeProvider } from '@mui/material/styles';
import { CssBaseline, Box, Container } from '@mui/material';
import { useLanguage } from "../context/LanguageContext";
import { useAuth } from "../context/AuthContext";
import LanguageToggle from "../components/LanguageToggle";
import LoadingSpinner from "../components/ui/LoadingSpinner";
import greenTheme from "../styles/theme";

// Import analytics components
import AnalyticsSidebar from "../components/analytics/AnalyticsSidebar";
import TrafficFlowChart from "../components/analytics/TrafficFlowChart";
import AccidentAnalytics from "../components/analytics/AccidentAnalytics";
import SignalEfficiencyChart from "../components/analytics/SignalEfficiencyChart";
import HeatmapAnalytics from "../components/analytics/HeatmapAnalytics";
import { getMockAnalyticsData } from "../data/analytics-data";

export default function AnalyticsPage() {
  const [activeTab, setActiveTab] = useState('OVERVIEW');
  const [selectedDateRange, setSelectedDateRange] = useState('7d');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { language } = useLanguage();
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/');
    }
  }, [isAuthenticated, isLoading, router]);

  // Mock analytics data
  const analyticsData = getMockAnalyticsData(selectedDateRange);

  // Show loading state
  if (isLoading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center" style={{ backgroundColor: 'hsl(0, 0%, 98%)' }}>
        <LoadingSpinner 
          size="lg" 
          className="h-64"
          text={language === 'th' ? 'กำลังโหลดข้อมูล...' : 'Loading...'}
        />
      </div>
    );
  }

  // Redirect if not authenticated
  if (!isAuthenticated) {
    return null;
  }

  const renderAnalyticsContent = () => {
    switch (activeTab) {
      case 'OVERVIEW':
        return (
          <div className="p-6 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <TrafficFlowChart data={analyticsData.trafficFlow} dateRange={selectedDateRange} />
              <SignalEfficiencyChart data={analyticsData.signalEfficiency} dateRange={selectedDateRange} />
            </div>
            <HeatmapAnalytics data={analyticsData.heatmap} />
          </div>
        );
      case 'TRAFFIC':
        return (
          <div className="p-6">
            <TrafficFlowChart data={analyticsData.trafficFlow} dateRange={selectedDateRange} expanded />
          </div>
        );
      case 'ACCIDENTS':
        return (
          <div className="p-6">
            <AccidentAnalytics data={analyticsData.accidents} dateRange={selectedDateRange} />
          </div>
        );
      case 'SIGNALS':
        return (
          <div className="p-6">
            <SignalEfficiencyChart data={analyticsData.signalEfficiency} dateRange={selectedDateRange} expanded />
          </div>
        );
      case 'HEATMAP':
        return (
          <div className="p-6">
            <HeatmapAnalytics data={analyticsData.heatmap} expanded />
          </div>
        );
      default:
        return (
          <div className="p-6 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <TrafficFlowChart data={analyticsData.trafficFlow} dateRange={selectedDateRange} />
              <SignalEfficiencyChart data={analyticsData.signalEfficiency} dateRange={selectedDateRange} />
            </div>
            <HeatmapAnalytics data={analyticsData.heatmap} />
          </div>
        );
    }
  };

  return (
    <ThemeProvider theme={greenTheme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', height: '100vh', backgroundColor: 'background.default' }}>
        {/* Analytics Sidebar */}
        <AnalyticsSidebar 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          collapsed={sidebarCollapsed} 
          onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
          selectedDateRange={selectedDateRange}
          setSelectedDateRange={setSelectedDateRange}
        />

        {/* Main Analytics Content */}
        <Box component="main" sx={{ flexGrow: 1, overflow: 'auto' }}>
          <Container maxWidth={false} sx={{ p: 3, height: '100%' }}>
            {renderAnalyticsContent()}
          </Container>
        </Box>

        {/* Language Toggle Button */}
        <LanguageToggle />
      </Box>
    </ThemeProvider>
  );
}
