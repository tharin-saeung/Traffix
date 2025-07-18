import { useState, useEffect, useCallback } from 'react';
import { Timer } from '../components/dashboard/TimerDisplay';
import { useLanguage } from '../context/LanguageContext';
import translations from '../i18n/translations';
import config from '../config';

interface UseTimersReturn {
  timers: Timer[];
  startTimer: (id: string) => void;
  stopTimer: (id: string) => void;
  resetTimer: (id: string) => void;
}

export const useTimers = (): UseTimersReturn => {
  const [timers, setTimers] = useState<Timer[]>([]);
  const { language } = useLanguage();

  // Initialize with a single default timer for better UX
  useEffect(() => {
    if (config.features.enableTimers && timers.length === 0) {
      const defaultTimer: Timer = {
        id: 'timer-default',
        name: `${translations.timers.timer[language]} 1`,
        milliseconds: 0,
        isRunning: false
      };
      setTimers([defaultTimer]);
    }
  }, [language, timers.length]);

  const startTimer = useCallback((id: string) => {
    setTimers(prev => prev.map(timer => 
      timer.id === id ? { ...timer, isRunning: true } : timer
    ));
  }, []);

  const stopTimer = useCallback((id: string) => {
    setTimers(prev => prev.map(timer => 
      timer.id === id ? { ...timer, isRunning: false } : timer
    ));
  }, []);

  const resetTimer = useCallback((id: string) => {
    setTimers(prev => prev.map(timer => 
      timer.id === id ? { ...timer, milliseconds: 0, isRunning: false } : timer
    ));
  }, []);

  // Timer update effect with configurable interval
  useEffect(() => {
    const interval = setInterval(() => {
      setTimers(prev => prev.map(timer => 
        timer.isRunning 
          ? { ...timer, milliseconds: timer.milliseconds + config.ui.timerUpdateInterval }
          : timer
      ));
    }, config.ui.timerUpdateInterval);

    return () => clearInterval(interval);
  }, []);

  return {
    timers,
    startTimer,
    stopTimer,
    resetTimer
  };
};

export default useTimers;
