"use client";
import React, { useMemo } from "react";
import { FaPlay, FaStop } from "react-icons/fa";
import { MdRefresh } from "react-icons/md";
import { X } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import translations from "../../i18n/translations";
import { Card, Button } from "../ui";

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
        <button
          onClick={() => onDelete(timer.id)}
          className="w-8 h-8 rounded-full text-gray-400 hover:text-red-500 hover:bg-gray-100 transition-colors cursor-pointer flex items-center justify-center"
          title={translations.timers.delete[language]}
        >
          <X className="w-6 h-6" />
        </button>
      </div>
      <div className="text-xl font-mono font-bold text-gray-900 bg-gray-50 px-4 py-3 rounded-md border border-gray-200 text-center mb-4">
        {formatTime}
      </div>
      <div className="flex gap-3">
        <div className="flex-3" title={timer.isRunning ? translations.timers.stop[language] : translations.timers.start[language]}>
          <Button
            onClick={() => timer.isRunning ? onStop(timer.id) : onStart(timer.id)}
            variant={timer.isRunning ? 'danger' : 'success'}
            size="md"
            fullWidth
            icon={timer.isRunning ? <FaStop  className="w-4 h-4" /> : <FaPlay className="w-4 h-4" />}
          >
            {/* Empty but required */}
            <span className="sr-only">
              {timer.isRunning ? translations.timers.stop[language] : translations.timers.start[language]}
            </span>
          </Button>
        </div>
        <div className="flex-1" title={translations.timers.reset[language]}>
          <Button
            onClick={() => onReset(timer.id)}
            variant="secondary"
            size="md"
            fullWidth
            icon={<MdRefresh className="w-6 h-6 -m-1" />}
          >
            {/* Empty but required */}
            <span className="sr-only">{translations.timers.reset[language]}</span>
          </Button>
        </div>
      </div>
    </Card>
  );
});

TimerDisplay.displayName = 'TimerDisplay';

export default TimerDisplay;
