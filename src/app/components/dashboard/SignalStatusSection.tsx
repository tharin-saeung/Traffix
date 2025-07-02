"use client";
import React, { useState, useEffect } from 'react';
import { PiTrafficSignalFill, PiTrafficSignal } from "react-icons/pi";
import { useLanguage } from '../../context/LanguageContext';
import translations from '../../i18n/translations';
import { Card, SectionHeader, StatusIndicator, LoadingSpinner } from '../ui';
import { BANGKOK_STREETS, getSignalStatus, getTranslatedIntersection } from '../../data/dashboard-data';

interface SignalStatusSectionProps {
  onIntersectionClick?: (intersectionName: string, coords: { lat: number; lng: number }) => void;
  cameraLocations?: string[]; // Array of locations where cameras are active
}

const SignalStatusSection: React.FC<SignalStatusSectionProps> = ({ 
  onIntersectionClick,
  cameraLocations = []
}) => {
  const { language } = useLanguage();
  
  // Initialize signals based on camera locations
  const [signals, setSignals] = useState(() => {
    if (cameraLocations.length === 0) return [];
    
    return cameraLocations.map(location => {
      const street = BANGKOK_STREETS.find(s => s.name === location);
      const signalData = getSignalStatus().find(s => s.name === location);
      
      if (street) {
        return {
          ...street,
          status: signalData?.status || 'green',
          timeRemaining: signalData?.timeRemaining || Math.floor(Math.random() * 30) + 30
        };
      }
      
      // Create a basic signal for unknown locations
      return {
        name: location,
        lat: 13.7563, // Default Bangkok coordinates
        lng: 100.5018,
        status: 'green',
        timeRemaining: Math.floor(Math.random() * 30) + 30
      };
    });
  });
  const [loading] = useState(false);

  // Update signals when camera locations change
  useEffect(() => {
    if (cameraLocations.length === 0) {
      setSignals([]);
      return;
    }

    setSignals(prevSignals => {
      // Get current signal locations
      const currentLocations = prevSignals.map(s => s.name);
      
      // Add new signals for camera locations that don't have signals yet
      const newSignals = cameraLocations.filter(location => 
        !currentLocations.includes(location)
      ).map(location => {
        const street = BANGKOK_STREETS.find(s => s.name === location);
        const signalData = getSignalStatus().find(s => s.name === location);
        
        if (street) {
          return {
            ...street,
            status: signalData?.status || 'green',
            timeRemaining: signalData?.timeRemaining || Math.floor(Math.random() * 30) + 30
          };
        }
        
        // Create a basic signal for unknown locations
        return {
          name: location,
          lat: 13.7563, // Default Bangkok coordinates
          lng: 100.5018,
          status: 'green' as const,
          timeRemaining: Math.floor(Math.random() * 30) + 30
        };
      });

      // Remove signals for camera locations that no longer exist
      const filteredSignals = prevSignals.filter(signal => 
        cameraLocations.includes(signal.name)
      );

      return [...filteredSignals, ...newSignals];
    });
  }, [cameraLocations]);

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
      <Card variant="gray" border>
        <SectionHeader
          title={translations.signalStatus.title[language]}
          icon={<PiTrafficSignalFill className="w-6 h-6 text-gray-600" />}
          variant="gray"
        />
        <LoadingSpinner className="h-16" text={language === 'th' ? 'กำลังโหลดสัญญาณไฟ...' : 'Loading signals...'} />
      </Card>
    );
  }

  // Show empty state when no camera locations
  if (signals.length === 0) {
    return (
      <Card variant="gray" border>
        <SectionHeader
          title={translations.signalStatus.title[language]}
          icon={<PiTrafficSignalFill className="w-6 h-6 text-gray-600" />}
          variant="gray"
        />
        <div className="text-center py-8">
          <div className="w-[100%] h-16 mx-auto mb-4 flex items-center justify-center relative">
            <PiTrafficSignal className="w-16 h-16 text-gray-300" />
            {/* Diagonal line through the icon */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-21 h-1.5 bg-gray-300 transform rotate-135 rounded"></div>
            </div>
          </div>
          <h3 className="text-lg font-medium text-gray-800 mb-2">
            {language === 'th' ? 'ไม่มีสัญญาณไฟจราจร' : 'No Traffic Signals'}
          </h3>
          <p className="text-gray-600 text-sm">
            {language === 'th' 
              ? 'เพิ่มกล้องวงจรปิดเพื่อดูสัญญาณไฟจราจรสำหรับจุดนั้น'
              : 'Add CCTV cameras to see traffic signals for those locations'
            }
          </p>
        </div>
      </Card>
    );
  }

  return (
    <Card variant="gray" border>
      <SectionHeader
        title={`${translations.signalStatus.title[language]} (${signals.length})`}
        icon={<PiTrafficSignalFill className="w-6 h-6 text-gray-600" />}
        variant="gray"
      />
      <div className="space-y-3 lg:space-y-4">
        {signals.map((signal, index) => (
          <div 
            key={`signal-${index}`} 
            className="bg-white rounded-lg p-4 flex items-center justify-between shadow-sm hover:shadow-md transition-all cursor-pointer group hover:bg-gray-50 border border-gray-100"
            onClick={() => handleIntersectionClick(signal)}
          >
            <div className="flex-1 mr-3">
              <span className="text-sm lg:text-base font-semibold text-gray-800 truncate block">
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
