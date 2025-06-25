"use client";
import React from 'react';
import { Clock, Plus } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import translations from '../../i18n/translations';
import TimerDisplay, { Timer } from './TimerDisplay';

interface TimersSectionProps {
  timers: Timer[];
  addTimer: () => void;
  startTimer: (id: string) => void;
  stopTimer: (id: string) => void;
  resetTimer: (id: string) => void;
  deleteTimer: (id: string) => void;
}

const TimersSection: React.FC<TimersSectionProps> = ({ 
  timers, 
  addTimer, 
  startTimer, 
  stopTimer, 
  resetTimer, 
  deleteTimer 
}) => {
  const { language } = useLanguage();

  return (
    <div className="bg-blue-50 rounded-lg p-5 lg:p-6 shadow-sm border border-blue-200">
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-bold flex items-center gap-3 text-blue-800 text-lg">
          <Clock className="w-6 h-6 text-blue-600" />
          {translations.timers.title[language]}
        </h3>
        <button
          onClick={addTimer}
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
  );
};

export default TimersSection;
