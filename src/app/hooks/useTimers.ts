import { useState, useEffect, useCallback } from 'react';
import { Timer } from '../components/dashboard/TimerDisplay';
import { useLanguage } from '../context/LanguageContext';
import translations from '../i18n/translations';
import config from '../config';

interface UseTimersReturn {
  timers: Timer[];
  addTimer: () => void;
  startTimer: (id: string) => void;
  stopTimer: (id: string) => void;
  resetTimer: (id: string) => void;
  deleteTimer: (id: string) => void;
}

export const useTimers = (): UseTimersReturn => {
  const [timers, setTimers] = useState<Timer[]>([]);
  const { language } = useLanguage();

  const addTimer = useCallback(() => {
    if (!config.features.enableTimers) return;
    
    // Find the highest current timer id
    const maxId = timers.length > 0
      ? Math.max(...timers.map(t => parseInt(t.id.replace('timer-', '')) || 0))
      : 0;
    const newId = maxId + 1;
    
    const newTimer: Timer = {
      id: `timer-${newId}`,
      name: `${translations.timers.timer[language]} ${newId}`,
      milliseconds: 0,
      isRunning: false
    };
    setTimers(prev => [...prev, newTimer]);
  }, [timers, language]);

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

  const deleteTimer = useCallback((id: string) => {
    setTimers(prev => {
      const filtered = prev.filter(timer => timer.id !== id);
      if (filtered.length === 0) return filtered; // No timers left
      
      // Always renumber remaining timers to maintain sequential IDs
      return filtered.map((timer, idx) => ({
        ...timer,
        id: `timer-${idx + 1}`,
        name: `${translations.timers.timer[language]} ${idx + 1}`
      }));
    });
  }, [language]);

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
    addTimer,
    startTimer,
    stopTimer,
    resetTimer,
    deleteTimer
  };
};

export default useTimers;
