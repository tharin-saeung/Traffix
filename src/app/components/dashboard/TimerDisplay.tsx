"use client";
import React, { useMemo } from "react";
import { Play, Square } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import translations from "../../i18n/translations";
import { Card, Button, CloseButton } from "../ui";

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
    <Card>
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-base font-semibold text-gray-800">{timer.name}</h4>
        <CloseButton
          onClick={() => onDelete(timer.id)}
          variant="danger"
          title={translations.timers.delete[language]}
        />
      </div>
      <div className="text-xl font-mono font-bold text-gray-900 bg-gray-50 px-4 py-3 rounded-md border border-gray-200 text-center mb-4">
        {formatTime}
      </div>
      <div className="flex gap-3">
        <Button
          onClick={() => timer.isRunning ? onStop(timer.id) : onStart(timer.id)}
          variant={timer.isRunning ? 'danger' : 'success'}
          size="sm"
          fullWidth
          icon={timer.isRunning ? <Square className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        >
          {timer.isRunning ? translations.timers.stop[language] : translations.timers.start[language]}
        </Button>
        <Button
          onClick={() => onReset(timer.id)}
          variant="secondary"
          size="sm"
        >
          {translations.timers.reset[language]}
        </Button>
      </div>
    </Card>
  );
});

TimerDisplay.displayName = 'TimerDisplay';

export default TimerDisplay;
