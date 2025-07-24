"use client";
import React, { useState, useEffect } from 'react';
import { FaCar } from "react-icons/fa6";
import { useLanguage } from '../../context/LanguageContext';
import { Card, StatusIndicator, LoadingSpinner } from '../ui';
import { BANGKOK_STREETS, getTranslatedIntersection } from '../../data/dashboard-data';

interface TrafficData {
  name: string;
  lat: number;
  lng: number;
  trafficAmount: number; // Number of vehicles
  congestionLevel: 'light' | 'moderate' | 'heavy'; // Congestion status
}

const SignalStatusSection: React.FC = () => {
  const { language } = useLanguage();
  
  // Initialize traffic data with random values that simulate real traffic amounts
  const [trafficData, setTrafficData] = useState<TrafficData[]>(() => {
    return BANGKOK_STREETS.map(street => {
      const trafficAmount = Math.floor(Math.random() * 150) + 20; // 20-170 vehicles
      const congestionLevel: 'light' | 'moderate' | 'heavy' = 
        trafficAmount < 60 ? 'light' :
        trafficAmount < 120 ? 'moderate' : 'heavy';
      
      return {
        ...street,
        trafficAmount,
        congestionLevel
      };
    });
  });
  const [loading] = useState(false);

  // Simulate real-time traffic updates every second
  useEffect(() => {
    const interval = setInterval(() => {
      setTrafficData(prev => prev.map(traffic => {
        // Simulate traffic changes (±5 vehicles randomly)
        const change = Math.floor(Math.random() * 11) - 5; // -5 to +5
        const newTrafficAmount = Math.max(10, Math.min(200, traffic.trafficAmount + change));
        
        // Update congestion level based on new traffic amount
        const newCongestionLevel: 'light' | 'moderate' | 'heavy' = 
          newTrafficAmount < 60 ? 'light' :
          newTrafficAmount < 120 ? 'moderate' : 'heavy';
        
        return {
          ...traffic,
          trafficAmount: newTrafficAmount,
          congestionLevel: newCongestionLevel
        };
      }));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const getTranslatedIntersectionName = (intersectionName: string) => {
    return getTranslatedIntersection(intersectionName, language);
  };

  const getCongestionText = (level: 'light' | 'moderate' | 'heavy') => {
    const congestionMap: Record<string, Record<string, string>> = {
      light: { th: 'น้อย', en: 'Light' },
      moderate: { th: 'ปานกลาง', en: 'Moderate' }, 
      heavy: { th: 'หนาแน่น', en: 'Heavy' }
    };
    return congestionMap[level]?.[language] || level;
  };

  // Show loading state
  if (loading) {
    return (
      <Card variant="default" border>
        <LoadingSpinner className="h-16" text={language === 'th' ? 'กำลังโหลดข้อมูลจราจร...' : 'Loading traffic data...'} />
      </Card>
    );
  }

  // Show empty state when no traffic data
  if (trafficData.length === 0) {
    return (
      <Card variant="default" border>
        <div className="text-center py-8">
          <div className="w-[100%] h-16 mx-auto mb-4 flex items-center justify-center relative">
            <FaCar className="w-16 h-16 text-gray-300" />
            {/* Diagonal line through the icon */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-21 h-1.5 bg-gray-300 transform rotate-135 rounded"></div>
            </div>
          </div>
          <h3 className="text-lg font-medium text-gray-800 mb-2">
            {language === 'th' ? 'ไม่มีข้อมูลจราจร' : 'No Traffic Data'}
          </h3>
          <p className="text-gray-600 text-sm">
            {language === 'th' 
              ? 'เพิ่มกล้องวงจรปิดเพื่อดูข้อมูลจราจรสำหรับจุดนั้น'
              : 'Add CCTV cameras to see traffic data for those locations'
            }
          </p>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-2 lg:space-y-3">
      {trafficData.map((traffic, index) => (
        <Card key={`traffic-${index}`} variant="default" padding="sm" border>
          <div 
            className="flex items-center justify-between transition-all"
          >
            <div className="flex-1 mr-3">
              <span className="text-md lg:text-base font-semibold text-gray-800 truncate block">
                {getTranslatedIntersectionName(traffic.name)}
              </span>
              <span className="text-sm text-gray-700 block mt-1">
                {traffic.trafficAmount} {language === 'th' ? 'คัน' : 'vehicles'}
              </span>
            </div>
            <div className="flex items-center gap-3 lg:gap-4 flex-shrink-0">
              <StatusIndicator 
                status={traffic.congestionLevel}
                text={getCongestionText(traffic.congestionLevel)}
                showText 
                size="md" 
              />
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default SignalStatusSection;
