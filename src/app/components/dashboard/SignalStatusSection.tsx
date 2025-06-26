"use client";
import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import translations from '../../i18n/translations';
import { Card, SectionHeader, StatusIndicator, LoadingSpinner } from '../ui';
import { BANGKOK_STREETS, getSignalStatus, getTranslatedIntersection } from '../../data/dashboard-data';

interface SignalStatusSectionProps {
  onIntersectionClick?: (intersectionName: string, coords: { lat: number; lng: number }) => void;
}

const SignalStatusSection: React.FC<SignalStatusSectionProps> = ({ onIntersectionClick }) => {
  const { language } = useLanguage();
  const [signals, setSignals] = useState(() => 
    BANGKOK_STREETS.map(street => {
      const signalData = getSignalStatus().find(s => s.name === street.name);
      return {
        ...street,
        status: signalData?.status || 'green',
        timeRemaining: signalData?.timeRemaining || Math.floor(Math.random() * 30) + 30
      };
    })
  );
  const [loading/*, setLoading*/] = useState(false);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setSignals(prev => prev.map(signal => ({
        ...signal,
        timeRemaining: Math.max(0, (signal.timeRemaining || 0) - 1)
      })));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Cycle through traffic light states
  useEffect(() => {
    const interval = setInterval(() => {
      setSignals(prev => prev.map(signal => {
        if ((signal.timeRemaining || 0) <= 0) {
          const newStatus = signal.status === 'green' ? 'yellow' : 
                           signal.status === 'yellow' ? 'red' : 'green';
          const newTime = newStatus === 'green' ? Math.floor(Math.random() * 30) + 30 :
                         newStatus === 'yellow' ? 3 : // Fixed to 3 seconds for yellow
                         Math.floor(Math.random() * 20) + 15;
          return { ...signal, status: newStatus, timeRemaining: newTime };
        }
        return signal;
      }));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const getTranslatedIntersectionName = (intersectionName: string) => {
    return getTranslatedIntersection(intersectionName, language);
  };

  const handleIntersectionClick = (signal: typeof signals[0]) => {
    if (onIntersectionClick) {
      onIntersectionClick(signal.name, { lat: signal.lat, lng: signal.lng });
    }
  };

  const getStatusText = (status: string) => {
    const statusMap: Record<string, Record<string, string>> = {
      green: { th: 'เขียว', en: 'Green' },
      yellow: { th: 'เหลือง', en: 'Yellow' }, 
      red: { th: 'แดง', en: 'Red' }
    };
    return statusMap[status]?.[language] || status;
  };

  // Show loading state
  if (loading) {
    return (
      <Card variant="gray">
        <SectionHeader
          title={translations.signalStatus.title[language]}
          variant="gray"
        />
        <LoadingSpinner className="h-16" text={language === 'th' ? 'กำลังโหลดสัญญาณไฟ...' : 'Loading signals...'} />
      </Card>
    );
  }

  return (
    <Card variant="gray">
      <SectionHeader
        title={translations.signalStatus.title[language]}
        variant="gray"
      />
      <div className="space-y-3 lg:space-y-4">
        {signals.map((signal, index) => (
          <div 
            key={`signal-${index}`} 
            className="bg-white rounded-lg p-4 flex items-center justify-between shadow-sm hover:shadow-md transition-all cursor-pointer group hover:bg-gray-50"
            onClick={() => handleIntersectionClick(signal)}
          >
            <div className="flex-1 mr-3">
              <span className="text-sm lg:text-base font-semibold text-gray-900 truncate block">
                {getTranslatedIntersectionName(signal.name)}
              </span>
              {signal.timeRemaining && (
                <span className="text-xs text-gray-600 block mt-1">
                  {language === 'th' ? `เหลือ ${signal.timeRemaining} วินาที` : `${signal.timeRemaining}s remaining`}
                </span>
              )}
            </div>
            <div className="flex items-center gap-3 lg:gap-4 flex-shrink-0">
              <StatusIndicator 
                status={signal.status === 'green' ? 'light' : signal.status === 'yellow' ? 'moderate' : 'heavy'}
                text={getStatusText(signal.status)}
                showText 
                size="md" 
              />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default SignalStatusSection;
