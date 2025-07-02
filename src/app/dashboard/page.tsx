"use client";
import React, { useState, useEffect, useCallback } from "react";
import { useRouter } from 'next/navigation';
import LanguageToggle from "../components/LanguageToggle";
import { useLanguage } from "../context/LanguageContext";
import { useAuth } from "../context/AuthContext";
import config from "../config";
import { useData } from "../hooks/useData";
import { useTimers } from "../hooks/useTimers";

// Import refactored components
import Sidebar from "../components/dashboard/Sidebar";
import CCTVFeedSection from "../components/dashboard/CCTVFeedSection";
import MapSection from "../components/dashboard/MapSection";
import TimersSection from "../components/dashboard/TimersSection";
import SuggestionsSection from "../components/dashboard/SuggestionsSection";
import SignalStatusSection from "../components/dashboard/SignalStatusSection";
import LoadingSpinner from "../components/ui/LoadingSpinner";
import ErrorDisplay from "../components/ui/ErrorDisplay";
import { getMockCCTVFeeds } from "../data/dashboard-data";

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("CCTV");
  const [selectedStreet, setSelectedStreet] = useState<string>("");
  const [selectedIntersectionForSuggestions, setSelectedIntersectionForSuggestions] = useState<string>("");
  const [addCameraFromMap, setAddCameraFromMap] = useState<string>("");
  const [cameraLocations, setCameraLocations] = useState<string[]>([]);
  const { language } = useLanguage();
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/');
    }
  }, [isAuthenticated, isLoading, router]);

  // Use timer management hook
  const {
    timers,
    addTimer,
    startTimer,
    stopTimer,
    resetTimer,
    deleteTimer
  } = useTimers();
  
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

  // Show loading state
  if (isLoading) {
    return (
      <div className="h-screen w-screen bg-gray-100 flex items-center justify-center">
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
      <div className="h-screen w-screen bg-gray-100 flex flex-col lg:flex-row overflow-hidden">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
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
      <div className="h-screen w-screen bg-gray-100 flex flex-col lg:flex-row overflow-hidden">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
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
    <div className="h-screen w-screen bg-gray-100 flex flex-col lg:flex-row overflow-hidden">
      {/* Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-y-auto">
        {/* Center Section - CCTV Feeds and Map */}
        <div className="w-full lg:flex-1 flex flex-col p-4 pr-2 lg:p-6 lg:pr-3 space-y-3 lg:space-y-4 min-h-0">
          {/* CCTV Feed Section */}
          <div id="cctv-section" className="flex-shrink-0">
            <CCTVFeedSection 
              mockupFeeds={getMockCCTVFeeds(language)}
              onAddCamera={handleAddCamera}
              addCameraFromMap={addCameraFromMap}
              onCameraLocationsUpdate={handleCameraLocationsUpdate}
            />
          </div>
          {/* Map Section */}            
          <div id="traffic-section" data-section="map" className="flex-1  lg:h-screen">
            <MapSection 
              selectedStreet={selectedStreet}
              handleStreetSelect={handleStreetSelect}
              onAddCamera={handleAddCamera}
            />
          </div>
        </div>

        {/* Right Sidebar - Timers, Suggestions and Signal Status */}
        <div className="w-full lg:w-[33%] p-4 pl-2 lg:p-6 lg:pl-3 flex-shrink-0">
          <div className="space-y-5 lg:space-y-7">
            {/* Suggestions */}
            <SuggestionsSection 
              selectedIntersection={selectedIntersectionForSuggestions}
              onAddCamera={handleAddCamera}
            />

            {/* Signal Status */}
            <SignalStatusSection 
              onIntersectionClick={handleIntersectionClick}
              cameraLocations={cameraLocations}
            />
            
            {/* Timers Section */}
            <TimersSection
              timers={timers}
              addTimer={addTimer}
              startTimer={startTimer}
              stopTimer={stopTimer}
              resetTimer={resetTimer}
              deleteTimer={deleteTimer}
            />
          </div>
        </div>
      </div>
      
      {/* Language Toggle Button */}
      <LanguageToggle />
    </div>
  );
}
