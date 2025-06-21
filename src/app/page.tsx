"use client";
import React, { useState, useEffect, useMemo } from "react";
import TrafficMap from "./components/TrafficMap";
import LanguageToggle from "./components/LanguageToggle";
import { Play, Square, Camera, MapPin, Clock, AlertTriangle, X, Plus } from "lucide-react";
import { useLanguage } from "./context/LanguageContext";
import translations from "./i18n/translations";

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
  const { language } = useLanguage();
  
  const formatTime = useMemo(() => {
    const minutes = Math.floor(timer.milliseconds / 60000);
    const seconds = Math.floor((timer.milliseconds % 60000) / 1000);
    const ms = Math.floor((timer.milliseconds % 1000) / 10); // Show centiseconds (10ms precision)
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}:${ms.toString().padStart(2, '0')}`;
  }, [timer.milliseconds]);
  return (
    <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-base font-semibold text-gray-800">{timer.name}</h4>
        <button
          onClick={() => onDelete(timer.id)}
          className="text-gray-400 hover:text-red-500 transition-colors cursor-pointer"
          title={translations.timers.delete[language]}
        >
          <X className="w-5 h-5" />
        </button>
      </div>
      <div className="text-xl font-mono font-bold text-gray-900 bg-gray-50 px-4 py-3 rounded-md border border-gray-200 text-center mb-4">
        {formatTime}
      </div>
      <div className="flex gap-3">
        <button
          onClick={() => timer.isRunning ? onStop(timer.id) : onStart(timer.id)}
          className={`flex-1 px-4 py-2 rounded-md flex items-center justify-center gap-2 font-semibold cursor-pointer shadow-sm hover:shadow-md transition-all duration-200 text-sm ${
            timer.isRunning 
              ? "bg-red-500 hover:bg-red-600 text-white" 
              : "bg-green-500 hover:bg-green-600 text-white"
          }`}
        >
          {timer.isRunning ? (
            <>
              <Square className="w-4 h-4" />
              {translations.timers.stop[language]}
            </>
          ) : (
            <>
              <Play className="w-4 h-4" />
              {translations.timers.start[language]}
            </>
          )}
        </button>
        <button
          onClick={() => onReset(timer.id)}
          className="px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-md text-sm font-semibold cursor-pointer shadow-sm hover:shadow-md transition-all duration-200"
        >
          {translations.timers.reset[language]}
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
  const { language } = useLanguage();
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

  // Function to get translated street name based on current language
  const getTranslatedStreet = (streetKey: string) => {
    const streetData = translations.streetSelector.streets[streetKey as keyof typeof translations.streetSelector.streets];
    return streetData ? streetData[language] : streetKey;
  };

  const handleStreetSelect = (street: string) => {
    setSelectedStreet(street);
  };
  // Timer management functions
  const addTimer = (name: string = `${translations.timers.timer[language]} ${nextTimerId}`) => {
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
      text: translations.suggestions.suggestions[0][language],
      icon: <MapPin className="w-4 h-4" />
    },
    {
      text: translations.suggestions.suggestions[1][language],
      icon: <Clock className="w-4 h-4" />
    },
    {
      text: translations.suggestions.suggestions[2][language],
      icon: <Clock className="w-4 h-4" />
    },
    {
      text: translations.suggestions.suggestions[3][language],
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
  
  // Function to get translated intersection name
  const getTranslatedIntersection = (intersectionKey: string) => {
    const intersectionData = translations.signalStatus.intersections[intersectionKey as keyof typeof translations.signalStatus.intersections];
    return intersectionData ? intersectionData[language] : intersectionKey;
  };
  
  // Function to get translated status
  const getTranslatedStatus = (statusKey: string) => {
    const statusData = translations.signalStatus.status[statusKey as keyof typeof translations.signalStatus.status];
    return statusData ? statusData[language] : statusKey;
  };
  return (
    <div className="h-screen w-screen bg-gray-100 flex flex-col lg:flex-row">      {/* Sidebar - Made Wider */}      <div className="w-full lg:w-64 xl:w-72 bg-green-500 text-white flex flex-col lg:h-screen flex-shrink-0">
        <div className="p-4 lg:p-5">
          <h1 className="text-6xl lg:text-5xl tracking-wider font-jersey uppercase text-center lg:text-left">{translations.appName[language]}</h1>
        </div>
        <nav className="flex-1">
          <div className="px-3 lg:px-4 space-y-2 lg:space-y-3 pb-4 lg:pb-0">
            <button
              onClick={() => setActiveTab("OVERVIEW")}
              className={`w-full text-left px-3 lg:px-4 py-3 rounded-lg font-semibold cursor-pointer transition-all duration-200 text-sm lg:text-base ${
                activeTab === "OVERVIEW" ? "bg-green-600 shadow-lg" : "hover:bg-green-600 hover:shadow-md"
              }`}
            >
              {translations.nav.overview[language]}
            </button>
            <button
              onClick={() => setActiveTab("ACCIDENT")}
              className={`w-full text-left px-3 lg:px-4 py-3 rounded-lg font-semibold cursor-pointer transition-all duration-200 text-sm lg:text-base ${
                activeTab === "ACCIDENT" ? "bg-green-600 shadow-lg" : "hover:bg-green-600 hover:shadow-md"
              }`}
            >
              {translations.nav.accident[language]}
            </button>
          </div>
        </nav>
      </div>

      {/* Main Content - Single Scrollable Area */}
      <div className="flex-1 overflow-y-auto lg:h-screen">        <div className="flex flex-col lg:flex-row">          {/* Center Section - CCTV Feeds and Map */}
          <div className="w-full lg:w-[55%] 2xl:flex-1 flex flex-col p-4 lg:p-6 space-y-3 lg:space-y-4">
            {/* CCTV Feed Section - 2x2 Grid Layout - Moderately Sized */}
            <div className="bg-white rounded-lg p-3 lg:p-4 shadow-sm">
              <div className="grid grid-cols-2 gap-3 lg:gap-4">
                {/* CCTV Feed 1 */}
                <div className="bg-gray-900 rounded-md relative overflow-hidden group cursor-pointer hover:ring-2 hover:ring-blue-500 transition-all aspect-[3/2]">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
                  <div className="w-full h-full bg-gray-800 flex items-center justify-center">                    
                    <div className="text-white text-center">
                      <Camera className="w-5 h-5 lg:w-6 lg:h-6 mx-auto mb-2 text-gray-400" />
                      <p className="text-sm lg:text-base font-medium">{translations.feed.feed[language]} 1</p>
                    </div>
                  </div>
                  <div className="absolute bottom-2 left-2 text-white z-20">
                    <div className="bg-black/70 rounded px-2 py-1">
                      <span className="text-sm">{translations.feed.naradhiwas[language]}</span>
                    </div>
                  </div>
                  <div className="absolute top-2 right-2 z-20">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  </div>
                </div>                {/* CCTV Feed 2 */}
                <div className="bg-gray-900 rounded-md relative overflow-hidden group cursor-pointer hover:ring-2 hover:ring-blue-500 transition-all aspect-[3/2]">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
                  <div className="w-full h-full bg-gray-800 flex items-center justify-center">                    
                    <div className="text-white text-center">
                      <Camera className="w-5 h-5 lg:w-6 lg:h-6 mx-auto mb-2 text-gray-400" />
                      <p className="text-sm lg:text-base font-medium">{translations.feed.feed[language]} 2</p>
                    </div>
                  </div>
                  <div className="absolute bottom-2 left-2 text-white z-20">
                    <div className="bg-black/70 rounded px-2 py-1">
                      <span className="text-sm">{translations.feed.surasak[language]}</span>
                    </div>
                  </div>
                  <div className="absolute top-2 right-2 z-20">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  </div>
                </div>

                {/* CCTV Feed 3 */}
                <div className="bg-gray-900 rounded-md relative overflow-hidden group cursor-pointer hover:ring-2 hover:ring-blue-500 transition-all aspect-[3/2]">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
                  <div className="w-full h-full bg-gray-800 flex items-center justify-center">                    
                    <div className="text-white text-center">
                      <Camera className="w-5 h-5 lg:w-6 lg:h-6 mx-auto mb-2 text-gray-400" />
                      <p className="text-sm lg:text-base font-medium">{translations.feed.feed[language]} 3</p>
                    </div>
                  </div>
                  <div className="absolute bottom-2 left-2 text-white z-20">
                    <div className="bg-black/70 rounded px-2 py-1">
                      <span className="text-sm">{translations.feed.convent[language]}</span>
                    </div>
                  </div>
                  <div className="absolute top-2 right-2 z-20">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  </div>
                </div>                {/* Add Camera Button */}
                <div className="bg-gray-100 border-2 border-dashed border-gray-300 rounded-md relative overflow-hidden group cursor-pointer hover:border-green-400 hover:bg-green-50 transition-all aspect-[3/2]">
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-center text-gray-600 group-hover:text-green-600">
                      <div className="w-5 h-5 lg:w-6 lg:h-6 mx-auto mb-2 bg-gray-200 group-hover:bg-green-100 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 lg:w-4 lg:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                      </div>
                      <p className="text-sm lg:text-base font-medium">{translations.feed.add[language]}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>            {/* Map Section - Full Height and Width */}
            <div className="bg-white rounded-lg p-3 lg:p-4 shadow-sm flex-1 min-h-0">
              <div className="h-full w-full bg-gray-100 rounded-lg overflow-hidden relative min-h-[550px] xl:min-h-[600px]">
                <MemoizedTrafficMap 
                  apiKey={GOOGLE_MAPS_API_KEY} 
                  onStreetSelect={handleStreetSelect}
                  selectedStreet={selectedStreet}
                />
                {/* Street Selector Overlay */}
                <div className="absolute top-4 left-4 z-10">
                  <select 
                    className="border-2 border-gray-300 rounded-lg px-4 py-2 text-base text-gray-900 bg-white/95 font-semibold cursor-pointer hover:border-gray-400 transition-colors shadow-lg backdrop-blur-sm"                    
                    value={selectedStreet}
                    onChange={(e) => handleStreetSelect(e.target.value)}
                  >
                    <option value="">{translations.streetSelector.select[language]}</option>
                    {streetOptions.map((street) => (
                      <option key={street} value={street}>
                        {getTranslatedStreet(street)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div></div>          {/* Right Sidebar - Timers, Suggestions and Signal Status */}
          <div className="w-full lg:w-[45%] xl:w-[500px] 2xl:w-[550px] p-4 lg:p-6 space-y-5 lg:space-y-7 flex-shrink-0">
            {/* Timers Section */}
            <div className="bg-blue-50 rounded-lg p-5 lg:p-6 shadow-sm border border-blue-200">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-bold flex items-center gap-3 text-blue-800 text-lg">
                  <Clock className="w-6 h-6 text-blue-600" />
                  {translations.timers.title[language]}
                </h3>
                <button
                  onClick={() => addTimer()}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md flex items-center gap-2 text-sm font-semibold shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  {translations.timers.addTimer[language]}
                </button>
              </div>
              <div className="space-y-4">
                {timers.length === 0 ? (
                  <div className="text-center py-5 text-gray-500 text-base">
                    {translations.timers.noTimers[language]}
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
            <div className="bg-yellow-50 rounded-lg p-5 lg:p-6 shadow-sm border border-yellow-200">
              <h3 className="font-bold mb-5 flex items-center gap-3 text-yellow-800 text-lg">
                <AlertTriangle className="w-6 h-6 text-yellow-600" />
                {translations.suggestions.title[language]}
              </h3>
              <div className="space-y-4">
                {suggestions.map((suggestion, index) => (
                  <div key={index} className="bg-white rounded-lg p-4 lg:p-5 text-base shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-yellow-100">
                    <div className="flex items-start gap-4">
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
            <div className="bg-gray-200 rounded-lg p-5 lg:p-6 shadow-sm">
              <h3 className="font-bold mb-4 lg:mb-5 text-gray-900 text-lg">{translations.signalStatus.title[language]}</h3>
              <div className="space-y-3 lg:space-y-4">
                {signalStatus.map((signal, index) => (
                  <div key={index} className="bg-white rounded-lg p-4 flex items-center justify-between shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                    <span className="text-sm lg:text-base font-semibold text-gray-900 truncate mr-3">
                      {getTranslatedIntersection(signal.name)}
                    </span>
                    <div className="flex items-center gap-3 lg:gap-4 flex-shrink-0">
                      <span className="text-sm text-gray-700 font-semibold uppercase tracking-wide">
                        {getTranslatedStatus(signal.status)}
                      </span>
                      <div className={`w-4 h-4 lg:w-5 lg:h-5 rounded-full shadow-sm ${signal.color}`}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
      </div>
      
      {/* Language Toggle Button */}
      <LanguageToggle />
    </div>
      </div>
    </div>
  );
}
