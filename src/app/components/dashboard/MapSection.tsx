"use client";
import React from 'react';
import TrafficMap from '../TrafficMap';
import { useLanguage } from '../../context/LanguageContext';
import translations from '../../i18n/translations';
import { BANGKOK_STREETS, getTranslatedIntersection } from '../../data/dashboard-data';
import { Card } from '../ui';

interface MapSectionProps {
  selectedStreet: string;
  handleStreetSelect: (street: string) => void;
  onAddCamera?: (intersectionName: string) => void;
}

// Memoized Map Component to prevent re-renders when timer changes
const MemoizedTrafficMap = React.memo(({ 
  onStreetSelect, 
  selectedStreet,
  onAddCamera
}: { 
  onStreetSelect?: (street: string) => void; 
  selectedStreet?: string;
  onAddCamera?: (intersectionName: string) => void;
}) => {
  return (
    <TrafficMap 
      onStreetSelect={onStreetSelect}
      selectedStreet={selectedStreet}
      onAddCamera={onAddCamera}
    />
  );
}, (prevProps, nextProps) => {
  // Only re-render if selectedStreet actually changes
  return prevProps.selectedStreet === nextProps.selectedStreet;
});

MemoizedTrafficMap.displayName = 'MemoizedTrafficMap';

const MapSection: React.FC<MapSectionProps> = ({ 
  selectedStreet, 
  handleStreetSelect, 
  onAddCamera 
}) => {
  const { language } = useLanguage();
  
  return (
    <Card padding="sm" className="h-full">
      <div className="h-full w-full bg-gray-100 rounded-lg overflow-hidden relative">
        <MemoizedTrafficMap 
          onStreetSelect={handleStreetSelect}
          selectedStreet={selectedStreet}
          onAddCamera={onAddCamera}
        />
        
        {/* Street Selector Overlay */}        
        <div className="absolute top-4 left-4 z-10">
          <select 
            className="border-2 border-gray-300 rounded-lg px-4 py-2 text-base text-gray-900 bg-white/95 font-semibold cursor-pointer hover:border-gray-400 transition-colors shadow-lg backdrop-blur-sm"                    
            value={selectedStreet}
            onChange={(e) => handleStreetSelect(e.target.value)}
          >
            <option value="">{translations.streetSelector.streets.select[language]}</option>
            {BANGKOK_STREETS.map((street) => (
              <option key={street.name} value={street.name}>
                {getTranslatedIntersection(street.name, language)}
              </option>
            ))}
          </select>
        </div>
      </div>
    </Card>
  );
};

export default MapSection;