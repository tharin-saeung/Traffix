"use client";
import React from 'react';
import { Clock, Plus } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import translations from '../../i18n/translations';
import TimerDisplay, { Timer } from './TimerDisplay';
import { Card, SectionHeader, Button } from '../ui';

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
    <Card variant="yellow" border>
      <SectionHeader
        title={translations.timers.title[language]}
        icon={<Clock className="w-6 h-6 text-yellow-600" />}
        variant="yellow"
        action={
          <Button
            onClick={addTimer}
            variant="primary"
            size="sm"
            icon={<Plus className="w-4 h-4" />}
          >
            {translations.timers.addTimer[language]}
          </Button>
        }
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
              onDelete={deleteTimer}
              onReset={resetTimer}
            />
          ))
        )}
      </div>
    </Card>
  );
};

export default TimersSection;
