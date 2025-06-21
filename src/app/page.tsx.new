"use client";
import React, { useState, useEffect, useMemo } from "react";
import TrafficMap from "./components/TrafficMap";
import { Play, Square, Camera, MapPin, Clock, AlertTriangle, X, Plus } from "lucide-react";

const GOOGLE_MAPS_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "YOUR_GOOGLE_MAPS_API_KEY_HERE";

// Timer interface
interface Timer {
  id: string;
  name: string;
  milliseconds: number;
  isRunning: boolean;
}

// Memoized Timer Display Component to prevent unnecessary re-renders
const TimerDisplay = React.memo(({ timer, onStart, onStop, onDelete, onReset }: { 
  timer: Timer; 
  onStart: (id: string) => void;
  onStop: (id: string) => void;
  onDelete: (id: string) => void;
  onReset: (id: string) => void;
}) => {
  const formatTime = useMemo(() => {
    const minutes = Math.floor(timer.milliseconds / 60000);
    const seconds = Math.floor((timer.milliseconds % 60000) / 1000);
    const ms = Math.floor((timer.milliseconds % 1000) / 10); // Show centiseconds (10ms precision)
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}:${ms.toString().padStart(2, '0')}`;
  }, [timer.milliseconds]);

  return (
    <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-2">
        <h4 className="text-sm font-semibold text-gray-800">{timer.name}</h4>
        <button
          onClick={() => onDelete(timer.id)}
          className="text-gray-400 hover:text-red-500 transition-colors"
          title="Delete Timer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      <div className="text-lg font-mono font-bold text-gray-900 bg-gray-50 px-3 py-2 rounded-md border border-gray-200 text-center mb-3">
        {formatTime}
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => timer.isRunning ? onStop(timer.id) : onStart(timer.id)}
          className={`flex-1 px-3 py-1.5 rounded-md flex items-center justify-center gap-1.5 font-semibold cursor-pointer shadow-sm hover:shadow-md transition-all duration-200 text-xs ${
            timer.isRunning 
              ? "bg-red-500 hover:bg-red-600 text-white" 
              : "bg-green-500 hover:bg-green-600 text-white"
          }`}
        >
          {timer.isRunning ? (
            <>
              <Square className="w-3 h-3" />
              Stop
            </>
          ) : (
            <>
              <Play className="w-3 h-3" />
              Start
            </>
          )}
        </button>
        <button
          onClick={() => onReset(timer.id)}
          className="px-3 py-1.5 bg-gray-500 hover:bg-gray-600 text-white rounded-md text-xs font-semibold cursor-pointer shadow-sm hover:shadow-md transition-all duration-200"
        >
          Reset
        </button>
      </div>
    </div>
  );
});

TimerDisplay.displayName = 'TimerDisplay';

// Memoized Map Component to prevent re-renders when timer changes
const MemoizedTrafficMap = React.memo(({ 
  apiKey, 
  onStreetSelect, 
  selectedStreet 
}: { 
  apiKey: string; 
  onStreetSelect?: (street: string) => void; 
  selectedStreet?: string; 
}) => {
  return (
    <TrafficMap 
      apiKey={apiKey} 
      onStreetSelect={onStreetSelect}
      selectedStreet={selectedStreet}
    />
  );
}, (prevProps, nextProps) => {
  // Only re-render if selectedStreet actually changes
  return prevProps.selectedStreet === nextProps.selectedStreet && 
         prevProps.apiKey === nextProps.apiKey;
});

MemoizedTrafficMap.displayName = 'MemoizedTrafficMap';

export default function Home() {
  const [activeTab, setActiveTab] = useState("OVERVIEW");
  const [timers, setTimers] = useState<Timer[]>([]);
  const [selectedStreet, setSelectedStreet] = useState<string>("");
  const [nextTimerId, setNextTimerId] = useState(1);

  const streetOptions = [
    "Sathon Road",
    "Silom Road", 
    "Sukhumvit Road",
    "Phloenchit Road",
    "Ratchadamri Road",
    "Wireless Road",
    "Rama IV Road",
    "Charoen Krung Road"
  ];

  const handleStreetSelect = (street: string) => {
    setSelectedStreet(street);
  };

  // Timer management functions
  const addTimer = (name: string = `Timer ${nextTimerId}`) => {
    const newTimer: Timer = {
      id: `timer-${nextTimerId}`,
      name,
      milliseconds: 0,
      isRunning: false
    };
    setTimers(prev => [...prev, newTimer]);
    setNextTimerId(prev => prev + 1);
  };

  const startTimer = (id: string) => {
    setTimers(prev => prev.map(timer => 
      timer.id === id ? { ...timer, isRunning: true } : timer
    ));
  };

  const stopTimer = (id: string) => {
    setTimers(prev => prev.map(timer => 
      timer.id === id ? { ...timer, isRunning: false } : timer
    ));
  };

  const resetTimer = (id: string) => {
    setTimers(prev => prev.map(timer => 
      timer.id === id ? { ...timer, milliseconds: 0, isRunning: false } : timer
    ));
  };

  const deleteTimer = (id: string) => {
    setTimers(prev => prev.filter(timer => timer.id !== id));
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setTimers(prev => prev.map(timer => 
        timer.isRunning 
          ? { ...timer, milliseconds: timer.milliseconds + 10 }
          : timer
      ));
    }, 10);

    return () => clearInterval(interval);
  }, []);

  const suggestions = [
    {
      text: "Sathon - Naradhiwas intersection should borrow 1 lane from westbound",
      icon: <MapPin className="w-4 h-4" />
    },
    {
      text: "Sathon - Surasak intersection should change to red light in 47 seconds.",
      icon: <Clock className="w-4 h-4" />
    },
    {
      text: "Sathon - Saint Louis should change to green light in 1 minute 8 seconds.",
      icon: <Clock className="w-4 h-4" />
    },
    {
      text: "Sathon - Convent intersection should change to green light in 19 seconds.",
      icon: <Clock className="w-4 h-4" />
    }
  ];

  const signalStatus = [
    { name: "Sathon - Naradhiwas", status: "Heavy", color: "bg-red-500" },
    { name: "Sathon - Saint Louis", status: "Moderate", color: "bg-yellow-500" },
    { name: "Sathon - Pramuan", status: "Heavy", color: "bg-red-500" },
    { name: "Suan Phlu", status: "Light", color: "bg-green-500" },
    { name: "Sathon - Surasak", status: "Moderate", color: "bg-yellow-500" },
    { name: "Sathu - Chan", status: "Light", color: "bg-green-500" },
    { name: "Sathon - Convent", status: "Heavy", color: "bg-red-500" }
  ];

  return (
    <div className="h-screen w-screen bg-gray-100 flex flex-col lg:flex-row">
      {/* Sidebar - Made Wider */}
      <div className="w-full lg:w-56 xl:w-64 bg-green-500 text-white flex flex-col lg:h-screen flex-shrink-0">
        <div className="p-3 lg:p-4">
          <h1 className="text-lg lg:text-xl font-bold tracking-wide">TRAFFIX</h1>
        </div>
        <nav className="flex-1">
          <div className="px-2 lg:px-3 space-y-1 lg:space-y-2 pb-4 lg:pb-0">
            <button
              onClick={() => setActiveTab("OVERVIEW")}
              className={`w-full text-left px-2 lg:px-3 py-2 rounded-lg font-semibold cursor-pointer transition-all duration-200 text-xs lg:text-sm ${
                activeTab === "OVERVIEW" ? "bg-green-600 shadow-lg" : "hover:bg-green-600 hover:shadow-md"
              }`}
            >
              OVERVIEW
            </button>
            <button
              onClick={() => setActiveTab("ACCIDENT")}
              className={`w-full text-left px-2 lg:px-3 py-2 rounded-lg font-semibold cursor-pointer transition-all duration-200 text-xs lg:text-sm ${
                activeTab === "ACCIDENT" ? "bg-green-600 shadow-lg" : "hover:bg-green-600 hover:shadow-md"
              }`}
            >
              ACCIDENT
            </button>
          </div>
        </nav>
      </div>

      {/* Main Content - Single Scrollable Area */}
      <div className="flex-1 overflow-y-auto lg:h-screen">
        <div className="flex flex-col lg:flex-row">
          {/* Center Section - CCTV Feeds and Map */}
          <div className="w-full lg:w-[50rem] xl:w-[55rem] 2xl:w-[60rem] flex flex-col p-4 lg:p-6 space-y-2 lg:space-y-3 flex-shrink-0">
            {/* CCTV Feed Section - 2x2 Grid Layout - Moderately Sized */}
            <div className="bg-white rounded-lg p-2 lg:p-3 shadow-sm">
              <div className="grid grid-cols-2 gap-2 lg:gap-3">
                {/* CCTV Feed 1 */}
                <div className="bg-gray-900 rounded-md relative overflow-hidden group cursor-pointer hover:ring-2 hover:ring-blue-500 transition-all aspect-[3/2]">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
                  <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                    <div className="text-white text-center">
                      <Camera className="w-4 h-4 lg:w-5 lg:h-5 mx-auto mb-1 text-gray-400" />
                      <p className="text-xs lg:text-sm font-medium">Feed 1</p>
                    </div>
                  </div>
                  <div className="absolute bottom-1 left-1 text-white text-xs z-20">
                    <div className="bg-black/60 rounded px-1 py-0.5">
                      <span className="text-xs">Naradhiwas</span>
                    </div>
                  </div>
                  <div className="absolute top-1 right-1 z-20">
                    <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></div>
                  </div>
                </div>

                {/* CCTV Feed 2 */}
                <div className="bg-gray-900 rounded-md relative overflow-hidden group cursor-pointer hover:ring-2 hover:ring-blue-500 transition-all aspect-[3/2]">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
                  <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                    <div className="text-white text-center">
                      <Camera className="w-4 h-4 lg:w-5 lg:h-5 mx-auto mb-1 text-gray-400" />
                      <p className="text-xs lg:text-sm font-medium">Feed 2</p>
                    </div>
                  </div>
                  <div className="absolute bottom-1 left-1 text-white text-xs z-20">
                    <div className="bg-black/60 rounded px-1 py-0.5">
                      <span className="text-xs">Surasak</span>
                    </div>
                  </div>
                  <div className="absolute top-1 right-1 z-20">
                    <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></div>
                  </div>
                </div>

                {/* CCTV Feed 3 */}
                <div className="bg-gray-900 rounded-md relative overflow-hidden group cursor-pointer hover:ring-2 hover:ring-blue-500 transition-all aspect-[3/2]">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
                  <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                    <div className="text-white text-center">
                      <Camera className="w-4 h-4 lg:w-5 lg:h-5 mx-auto mb-1 text-gray-400" />
                      <p className="text-xs lg:text-sm font-medium">Feed 3</p>
                    </div>
                  </div>
                  <div className="absolute bottom-1 left-1 text-white text-xs z-20">
                    <div className="bg-black/60 rounded px-1 py-0.5">
                      <span className="text-xs">Convent</span>
                    </div>
                  </div>
                  <div className="absolute top-1 right-1 z-20">
                    <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></div>
                  </div>
                </div>

                {/* Add Camera Button */}
                <div className="bg-gray-100 border-2 border-dashed border-gray-300 rounded-md relative overflow-hidden group cursor-pointer hover:border-green-400 hover:bg-green-50 transition-all aspect-[3/2]">
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-center text-gray-600 group-hover:text-green-600">
                      <div className="w-4 h-4 lg:w-5 lg:h-5 mx-auto mb-1 bg-gray-200 group-hover:bg-green-100 rounded-full flex items-center justify-center">
                        <svg className="w-2.5 h-2.5 lg:w-3 lg:h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                      </div>
                      <p className="text-xs lg:text-sm font-medium">Add</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Section - Full Height and Width */}
            <div className="bg-white rounded-lg p-2 lg:p-3 shadow-sm flex-1 min-h-0">
              <div className="h-full w-full bg-gray-100 rounded-lg overflow-hidden relative min-h-[700px]">
                <MemoizedTrafficMap 
                  apiKey={GOOGLE_MAPS_API_KEY} 
                  onStreetSelect={handleStreetSelect}
                  selectedStreet={selectedStreet}
                />
                {/* Street Selector Overlay */}
                <div className="absolute top-3 left-3 z-10">
                  <select 
                    className="border-2 border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 bg-white/95 font-semibold cursor-pointer hover:border-gray-400 transition-colors shadow-lg backdrop-blur-sm"
                    value={selectedStreet}
                    onChange={(e) => handleStreetSelect(e.target.value)}
                  >
                    <option value="">Select Street</option>
                    {streetOptions.map((street) => (
                      <option key={street} value={street}>{street}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar - Timers, Suggestions and Signal Status - Much Wider */}
          <div className="flex-1 p-4 lg:p-6 space-y-4 lg:space-y-6 min-w-0">
            {/* Timers Section */}
            <div className="bg-blue-50 rounded-lg p-4 lg:p-5 shadow-sm border border-blue-200">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold flex items-center gap-2 text-blue-800 text-base lg:text-lg">
                  <Clock className="w-5 h-5 text-blue-600" />
                  Timers
                </h3>
                <button
                  onClick={() => addTimer()}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1.5 rounded-md flex items-center gap-1.5 text-xs font-semibold shadow-sm hover:shadow-md transition-all duration-200"
                >
                  <Plus className="w-3 h-3" />
                  Add Timer
                </button>
              </div>
              <div className="space-y-3">
                {timers.length === 0 ? (
                  <div className="text-center py-4 text-gray-500 text-sm">
                    No timers yet. Click &quot;Add Timer&quot; to create one.
                  </div>
                ) : (
                  timers.map((timer) => (
                    <TimerDisplay
                      key={timer.id}
                      timer={timer}
                      onStart={startTimer}
                      onStop={stopTimer}
                      onDelete={deleteTimer}
                      onReset={resetTimer}
                    />
                  ))
                )}
              </div>
            </div>

            {/* Suggestions */}
            <div className="bg-yellow-50 rounded-lg p-4 lg:p-5 shadow-sm border border-yellow-200">
              <h3 className="font-bold mb-4 flex items-center gap-2 text-yellow-800 text-base lg:text-lg">
                <AlertTriangle className="w-5 h-5 text-yellow-600" />
                Live Suggestions
              </h3>
              <div className="space-y-3">
                {suggestions.map((suggestion, index) => (
                  <div key={index} className="bg-white rounded-lg p-3 lg:p-4 text-sm shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-yellow-100">
                    <div className="flex items-start gap-3">
                      <div className="text-yellow-600 mt-1 flex-shrink-0">
                        {suggestion.icon}
                      </div>
                      <p className="text-gray-800 font-medium leading-relaxed">{suggestion.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Signal Status */}
            <div className="bg-gray-200 rounded-lg p-4 lg:p-5 shadow-sm">
              <h3 className="font-bold mb-3 lg:mb-4 text-gray-900 text-base lg:text-lg">Signal Status</h3>
              <div className="space-y-2 lg:space-y-3">
                {signalStatus.map((signal, index) => (
                  <div key={index} className="bg-white rounded-lg p-3 lg:p-4 flex items-center justify-between shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                    <span className="text-xs lg:text-sm font-semibold text-gray-900 truncate mr-2">{signal.name}</span>
                    <div className="flex items-center gap-2 lg:gap-3 flex-shrink-0">
                      <span className="text-xs text-gray-700 font-semibold uppercase tracking-wide">{signal.status}</span>
                      <div className={`w-3 h-3 lg:w-4 lg:h-4 rounded-full shadow-sm ${signal.color}`}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
