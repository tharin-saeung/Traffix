"use client";
import React, { useMemo } from "react";
import { Play, Square, X } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import translations from "../../i18n/translations";

export interface Timer {
  id: string;
  name: string;
  milliseconds: number;
  isRunning: boolean;
}

interface TimerDisplayProps {
  timer: Timer;
  onStart: (id: string) => void;
  onStop: (id: string) => void;
  onDelete: (id: string) => void;
  onReset: (id: string) => void;
}

// Memoized Timer Display Component to prevent unnecessary re-renders
const TimerDisplay = React.memo(({ timer, onStart, onStop, onDelete, onReset }: TimerDisplayProps) => {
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

export default TimerDisplay;
