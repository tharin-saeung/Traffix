"use client";
import React, { useState } from "react";
import LanguageToggle from "./components/LanguageToggle";
import { useLanguage } from "./context/LanguageContext";
import config from "./config";
import { useData } from "./hooks/useData";
import { useTimers } from "./hooks/useTimers";

// Import refactored components
import Sidebar from "./components/dashboard/Sidebar";
import CCTVFeedSection from "./components/dashboard/CCTVFeedSection";
import MapSection from "./components/dashboard/MapSection";
import TimersSection from "./components/dashboard/TimersSection";
import SuggestionsSection from "./components/dashboard/SuggestionsSection";
import SignalStatusSection from "./components/dashboard/SignalStatusSection";
import LoadingSpinner from "./components/ui/LoadingSpinner";
import ErrorDisplay from "./components/ui/ErrorDisplay";

export default function Home() {
  const [activeTab, setActiveTab] = useState("OVERVIEW");
  const [selectedStreet, setSelectedStreet] = useState<string>("");
  const { language } = useLanguage();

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
  // Show loading state
  if (loading) {
    return (
      <div className="h-screen w-screen bg-gray-100 flex flex-col lg:flex-row">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <div className="flex-1">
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
      <div className="h-screen w-screen bg-gray-100 flex flex-col lg:flex-row">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <div className="flex-1">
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
    <div className="h-screen w-screen bg-gray-100 flex flex-col lg:flex-row">
      {/* Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content - Single Scrollable Area */}
      <div className="flex-1 overflow-y-auto lg:h-screen">
        <div className="flex flex-col lg:flex-row">
          {/* Center Section - CCTV Feeds and Map */}
          <div className="w-full lg:w-[55%] 2xl:flex-1 flex flex-col p-4 pr-2 lg:p-6 lg:pr-3 space-y-3 lg:space-y-4">
            {/* CCTV Feed Section */}
            <CCTVFeedSection />
              {/* Map Section */}            <MapSection 
              selectedStreet={selectedStreet}
              handleStreetSelect={handleStreetSelect}
            />
          </div>

          {/* Right Sidebar - Timers, Suggestions and Signal Status */}
          <div className="w-full lg:w-[45%] xl:w-[500px] 2xl:w-[550px] p-4 pl-2 lg:p-6 lg:pl-3 space-y-5 lg:space-y-7 flex-shrink-0">
            {/* Timers Section */}
            <TimersSection
              timers={timers}
              addTimer={addTimer}
              startTimer={startTimer}
              stopTimer={stopTimer}
              resetTimer={resetTimer}
              deleteTimer={deleteTimer}
            />

            {/* Suggestions */}
            <SuggestionsSection />

            {/* Signal Status */}
            <SignalStatusSection />
          </div>
        </div>
      </div>
      
      {/* Language Toggle Button */}
      <LanguageToggle />
    </div>
  );
}
