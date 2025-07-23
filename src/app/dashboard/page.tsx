"use client";
import React, { useState, useEffect, useCallback } from "react";
import { useRouter } from 'next/navigation';
import LanguageToggle from "../components/LanguageToggle";
import { useLanguage } from "../context/LanguageContext";
import { useAuth } from "../context/AuthContext";
import config from "../config";
import { useData } from "../hooks/useData";
// import { useTimers } from "../hooks/useTimers";

// Import refactored components
import Sidebar from "../components/dashboard/Sidebar";
import CCTVFeedSection from "../components/dashboard/CCTVFeedSection";
import MapSection from "../components/dashboard/MapSection";
// import TimersSection from "../components/dashboard/TimersSection";
import SuggestionsSection from "../components/dashboard/SuggestionsSection";
import SignalStatusSection from "../components/dashboard/SignalStatusSection";
import LoadingSpinner from "../components/ui/LoadingSpinner";
import ErrorDisplay from "../components/ui/ErrorDisplay";
import { getMockCCTVFeeds } from "../data/dashboard-data";

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('HOME');
  const [selectedStreet, setSelectedStreet] = useState<string>("");
  const [selectedIntersectionForSuggestions, setSelectedIntersectionForSuggestions] = useState<string>("");
  const [addCameraFromMap, setAddCameraFromMap] = useState<string>("");
  const [cameraLocations, setCameraLocations] = useState<string[]>([]);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(true); // Collapsed by default
  const [mapWidth, setMapWidth] = useState(40); // Map takes 60% width by default
  const { language } = useLanguage();
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/');
    }
  }, [isAuthenticated, isLoading, router]);

  /* Use timer management hook
  const {
    timers,
    startTimer,
    stopTimer,
    resetTimer
  } = useTimers();*/
  
  // Use the new data hook
  const {
    data,
    loading,
    error,
    refreshData
  } = useData({
    enableRealtime: config.ui.enableRealtime,
    refreshInterval: config.ui.refreshInterval,
    fallbackMode: config.api.fallbackMode
  });

  const handleStreetSelect = (streetName: string) => {
    setSelectedStreet(streetName);
  };

  const handleIntersectionClick = (intersectionName: string) => {
    setSelectedIntersectionForSuggestions(intersectionName);
    // You could also scroll to map or focus on the intersection here
  };

  const handleAddCamera = (intersectionName: string) => {
    setAddCameraFromMap(intersectionName);
    // Clear the trigger after a short delay
    setTimeout(() => setAddCameraFromMap(""), 100);
  };

  // Handle camera location updates from CCTV section
  const handleCameraLocationsUpdate = useCallback((locations: string[]) => {
    setCameraLocations(locations);
  }, []);

  // Handle resizing between map and CCTV sections
  const handleResize = useCallback((newMapWidth: number) => {
    setMapWidth(Math.max(40, Math.min(60, newMapWidth))); // Limit between 40% and 60%
  }, []);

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

  // Show data loading state
  if (loading) {
    return (
      <div className="h-screen w-screen flex overflow-hidden" style={{ backgroundColor: 'hsl(0, 0%, 98%)' }}>
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
        <div className="flex-1 flex items-center justify-center">
          <LoadingSpinner 
            size="lg" 
            className="h-64"
            text={language === 'th' ? 'กำลังโหลดข้อมูล...' : 'Loading data...'}
          />
        </div>
        <LanguageToggle />
      </div>
    );
  }

  // Show error state
  if (error && !data) {
    return (
      <div className="h-screen w-screen flex overflow-hidden" style={{ backgroundColor: 'hsl(0, 0%, 98%)' }}>
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
        <div className="flex-1 flex items-center justify-center">
          <ErrorDisplay 
            error={error} 
            onRetry={refreshData}
            className="h-64"
          />
        </div>
        <LanguageToggle />
      </div>
    );
  }

  return (
    <div className="h-screen w-screen flex overflow-hidden relative" style={{ backgroundColor: 'hsl(0, 0%, 98%)' }}>
      {/* Main Content */}
      <div className="flex-1 flex min-h-0">
        {/* Sidebar */}
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />

        {/* Main Section - Left Panel (CCTV, Suggestions, Status) and Map */}
        <div className="flex-1 flex min-h-0">
          {/* Left Panel - CCTV Feed, Suggestions, and Signal Status */}
          <div 
            className="flex-shrink-0 min-h-0 bg-white"
            style={{ width: `${100 - mapWidth}%` }}
          >
            <div className="flex flex-col h-full">
              {/* CCTV Feed Section - Takes 70% of height and fills completely */}
              <div className="h-[70%] overflow-hidden px-4 pt-4">
                <CCTVFeedSection 
                  mockupFeeds={getMockCCTVFeeds(language)}
                  onAddCamera={handleAddCamera}
                  addCameraFromMap={addCameraFromMap}
                  onCameraLocationsUpdate={handleCameraLocationsUpdate}
                />
              </div>

              {/* Bottom Section - Suggestions and Signal Status horizontally arranged */}
              <div className="h-[45%] flex gap-4 p-4">
                {/* Suggestions Section */}
                <div className="flex-1 rounded-lg flex flex-col overflow-hidden">
                  <div className="flex-1 overflow-y-auto">
                    <SuggestionsSection 
                      selectedIntersection={selectedIntersectionForSuggestions}
                      trafficData={data as unknown as Record<string, unknown> | undefined}
                    />
                  </div>
                </div>

                {/* Signal Status Section */}
                <div className="flex-1 rounded-lg flex flex-col overflow-hidden">
                  <div className="flex-1 overflow-y-auto">
                    <SignalStatusSection 
                      onIntersectionClick={handleIntersectionClick}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Resizable Bar */}
          <div 
            className="w-2 bg-gray-300 hover:bg-gray-400 cursor-col-resize transition-colors flex-shrink-0"
            onMouseDown={(e) => {
              e.preventDefault();
              const startX = e.clientX;
              const startWidth = mapWidth;
              const containerWidth = e.currentTarget.parentElement?.clientWidth || 1;

              const handleMouseMove = (e: MouseEvent) => {
                const deltaX = e.clientX - startX;
                const deltaPercent = (deltaX / containerWidth) * 100;
                handleResize(startWidth - deltaPercent); // Note: reversed delta for swapped layout
              };

              const handleMouseUp = () => {
                document.removeEventListener('mousemove', handleMouseMove);
                document.removeEventListener('mouseup', handleMouseUp);
              };

              document.addEventListener('mousemove', handleMouseMove);
              document.addEventListener('mouseup', handleMouseUp);
            }}
          />
        
          {/* Map Section - Right Side */}
          <div 
            className="flex-1 min-h-0">
            <MapSection 
              selectedStreet={selectedStreet}
              handleStreetSelect={handleStreetSelect}
              onAddCamera={handleAddCamera}
            />
          </div>
        </div>
      </div>
      
      {/* Timer Overlay - Bottom
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-50">
        <TimersSection
          timers={timers}
          startTimer={startTimer}
          stopTimer={stopTimer}
          resetTimer={resetTimer}
          compact={true}
        />
      </div>
      */}
      
      {/* Language Toggle Button */}
      <LanguageToggle />
    </div>
  );
}
