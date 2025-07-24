"use client";
import React, { useState, useEffect, useCallback } from "react";
import { useRouter } from 'next/navigation';
import LanguageToggle from "../components/LanguageToggle";
import { useLanguage } from "../context/LanguageContext";
import { useAuth } from "../context/AuthContext";
import config from "../config";
import { useData } from "../hooks/useData";
// import { useTimers } from "../hooks/useTimers";
import { FaCar } from "react-icons/fa6";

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
  const [addCameraFromMap, setAddCameraFromMap] = useState<string>("");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(true); // Collapsed by default
  const [mapWidth, setMapWidth] = useState(40); // Map takes 60% width by default
  const [showTrafficSignalPopup, setShowTrafficSignalPopup] = useState(false);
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

  const handleAddCamera = (intersectionName: string) => {
    setAddCameraFromMap(intersectionName);
    // Clear the trigger after a short delay
    setTimeout(() => setAddCameraFromMap(""), 100);
  };

  // Handle resizing between map and CCTV sections
  const handleResize = useCallback((newMapWidth: number) => {
    setMapWidth(Math.max(20, Math.min(80, newMapWidth))); // Limit between 40% and 60%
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
                />
              </div>

              {/* Bottom Section - Suggestions Section (Full Width) */}
              <div className="h-[35%] p-4">
                <div className="h-full rounded-lg flex flex-col overflow-hidden">
                  <div className="flex-1 overflow-y-auto">
                    <SuggestionsSection 
                      trafficData={data as unknown as Record<string, unknown> | undefined}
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
            className="flex-1 min-h-0 relative">
            <MapSection 
              selectedStreet={selectedStreet}
              handleStreetSelect={handleStreetSelect}
              onAddCamera={handleAddCamera}
            />
            
            {/* Traffic Signal Button */}
            <button
              onClick={() => setShowTrafficSignalPopup(true)}
              className="absolute bottom-6 right-16 w-14 h-14 bg-green-500 hover:bg-green-600 border-4 rounded-full flex items-center justify-center shadow-lg transition-colors z-10 cursor-pointer"
              title={language === 'th' ? 'แสดงข้อมูลจราจร' : 'Show Traffic Data'}
            >
              <FaCar 
                size={21}
              />
            </button>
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
      
      {/* Language Toggle Button - Hidden for now */}
      {/* <LanguageToggle /> */}
      
      {/* Traffic Signal Popup */}
      {showTrafficSignalPopup && (
        <div className="absolute bottom-20 right-4 z-50">
          <div className="bg-white rounded-lg px-6 pt-4 pb-6 w-96 max-h-96 overflow-y-auto shadow-2xl border border-gray-200">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-800">
                  {language === 'th' ? 'ข้อมูลจราจร' : 'Traffic Data'}
                </h2>
              </div>
              <button
                onClick={() => setShowTrafficSignalPopup(false)}
                className="text-gray-500 hover:text-gray-700 text-xl font-bold w-6 h-6 flex items-center justify-center cursor-pointer"
              >
                ×
              </button>
            </div>
            <SignalStatusSection />
          </div>
        </div>
      )}
    </div>
  );
}
