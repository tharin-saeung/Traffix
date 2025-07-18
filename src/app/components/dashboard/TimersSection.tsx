"use client";
import React from 'react';
import { Clock } from 'lucide-react';
import { FaPlay, FaStop } from 'react-icons/fa';
import { IoMdRefresh } from "react-icons/io";
import { useLanguage } from '../../context/LanguageContext';
import translations from '../../i18n/translations';
import TimerDisplay, { Timer } from './TimerDisplay';
import { Card, SectionHeader } from '../ui';

interface TimersSectionProps {
  timers: Timer[];
  startTimer: (id: string) => void;
  stopTimer: (id: string) => void;
  resetTimer: (id: string) => void;
  compact?: boolean;
}

const TimersSection: React.FC<TimersSectionProps> = ({ 
  timers,
  startTimer, 
  stopTimer, 
  resetTimer,
  compact = false
}) => {
  const { language } = useLanguage();

  if (compact) {
    // Compact horizontal layout for bottom section
    const timer = timers[0]; // Only show first timer
    if (!timer) return null;

    const minutes = Math.floor(timer.milliseconds / 60000);
    const seconds = Math.floor((timer.milliseconds % 60000) / 1000);
    const milliseconds = Math.floor((timer.milliseconds % 1000) / 10); // Show centiseconds

    return (
      <div className="flex items-center gap-3 p-2 bg-white rounded-lg shadow-sm border">
        {/* Time Display - 3 sections */}
        <div className="flex items-center gap-2">
          <div className="flex items-center">
            <div className="bg-gray-100 px-2 py-1 rounded text-2xl font-mono font-bold text-gray-900 text-center">
              {minutes.toString().padStart(2, '0')}
            </div>
          </div>
          <span className="text-gray-400 font-semibold text-2xl -mt-1.5">:</span>
          <div className="flex items-center">
            <div className="bg-gray-100 px-2 py-1 rounded text-2xl font-mono font-bold text-gray-900 text-center">
              {seconds.toString().padStart(2, '0')}
            </div>
          </div>
          <span className="text-gray-400 font-semibold text-2xl -mt-1.5">:</span>
          <div className="flex items-center">
            <div className="bg-gray-100 px-2 py-1 rounded text-2xl font-mono font-bold text-gray-900 text-center">
              {milliseconds.toString().padStart(2, '0')}
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2 ml-auto">
          <button
            onClick={() => timer.isRunning ? stopTimer(timer.id) : startTimer(timer.id)}
            className={`p-3 rounded-md text-sm font-medium transition-colors hover:cursor-pointer ${
              timer.isRunning
                ? 'bg-red-500 hover:bg-red-600 text-white'
                : 'bg-green-500 hover:bg-green-600 text-white'
            }`}
          >
            {timer.isRunning ? <FaStop /> : <FaPlay />}
          </button>
          <button
            onClick={() => resetTimer(timer.id)}
            className="p-2 rounded-md text-sm font-medium bg-gray-500 hover:bg-gray-600 text-white transition-colors hover:cursor-pointer"
          >
            <IoMdRefresh size={24} />
          </button>
        </div>
      </div>
    );
  }

  // Regular layout for sidebar
  return (
    <Card variant="yellow" border>
      <SectionHeader
        title={translations.timers.title[language]}
        icon={<Clock className="w-6 h-6 text-yellow-600" />}
        variant="yellow"
      />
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
              onReset={resetTimer}
            />
          ))
        )}
      </div>
    </Card>
  );
};

export default TimersSection;
