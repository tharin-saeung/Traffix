"use client";
import React, { useState, useEffect, useRef } from 'react';
import { FaLightbulb } from "react-icons/fa";
import { useLanguage } from '../../context/LanguageContext';
import translations from '../../i18n/translations';
import { Card, SectionHeader } from '../ui';
import { 
  getTrafficSignalsOrderedByStatus, 
  getTranslatedSignalName,
  type TrafficSignal 
} from '../../data/traffic-signals';

interface SquareSuggestionCardProps {
  signalName: string;
  time: number;
  direction: number;
  priority: 'low' | 'medium' | 'high' | 'critical';
  isActive: boolean; // Green if active, red if not
  isWarning: boolean; // Yellow warning state when time <= 5
}

const SquareSuggestionCard: React.FC<SquareSuggestionCardProps> = ({
  signalName,
  time,
  direction,
  isActive,
  isWarning,
}) => {
  // Determine card state and styling
  let cardClasses, numberClasses, timeClasses;
  
  if (isActive && isWarning) {
    // Yellow warning state (active but time <= 5)
    cardClasses = 'border-yellow-300 bg-gradient-to-br from-yellow-100 to-yellow-200';
    numberClasses = 'bg-gradient-to-br from-yellow-500 to-yellow-600';
    timeClasses = 'text-yellow-700';
  } else if (isActive) {
    // Green active state
    cardClasses = 'border-green-300 bg-gradient-to-br from-green-100 to-green-200';
    numberClasses = 'bg-gradient-to-br from-green-500 to-green-600';
    timeClasses = 'text-green-700';
  } else {
    // Red inactive state
    cardClasses = 'border-red-300 bg-gradient-to-br from-red-100 to-red-200';
    numberClasses = 'bg-gradient-to-br from-red-500 to-red-600';
    timeClasses = 'text-red-700';
  }

  // Format signal name with specific line breaks
  const formatSignalName = (name: string) => {
    // Special case for "นราธิวาส - สีลม สาทรเหนือ" - break after "สีลม"
    if (name.includes('นราธิวาส - สีลม สาทรเหนือ')) {
      return name.replace('นราธิวาส - สีลม สาทรเหนือ', 'นราธิวาส - สีลม\nสาทรเหนือ');
    }
    return name;
  };

  const formattedName = formatSignalName(signalName);

  return (
    <div className={`relative rounded-xl p-4 border-2 ${cardClasses} shadow-md hover:shadow-lg transition-all transform hover:scale-105 flex flex-col h-45`}>
      {/* Direction number */}
      <div className="text-center mb-2">
        <div className={`inline-flex items-center justify-center w-10 h-10 ${numberClasses} text-white rounded-full text-2xl font-bold shadow-md`}>
          {direction}
        </div>
      </div>
      
      {/* Time display */}
      <div className="text-center mb-2 flex-shrink-0">
        <div className={`text-3xl font-black ${timeClasses} leading-none`}>{time}</div>
        <div className="text-sm text-gray-600 font-medium">วินาที</div>
      </div>
      
      {/* Intersection name - takes remaining space */}
      <div className="text-center flex-1 flex items-center justify-center">
        <div className="text-sm text-gray-800 font-semibold px-1 leading-tight whitespace-pre-line" title={signalName}>
          {formattedName}
        </div>
      </div>
    </div>
  );
};

interface SuggestionCard {
  id: string;
  signalId: number;
  signalName: {
    th: string;
    en: string;
  };
  direction: number;
  time: number;
  priority: 'low' | 'medium' | 'high' | 'critical';
}

interface SuggestionsSectionProps {
  trafficData?: Record<string, unknown>;
}

const SuggestionSection: React.FC<SuggestionsSectionProps> = ({ 
  // trafficData = {},
}) => {
  const { language } = useLanguage();
  
  // Get traffic signals ordered by status (highest traffic first)
  const orderedSignals = getTrafficSignalsOrderedByStatus().slice(0, 4); // Take top 4
  
  // Initialize suggestions with real traffic signal data
  const [suggestions, setSuggestions] = useState<SuggestionCard[]>(
    orderedSignals.map((signal) => ({
      id: `card-${signal.id}`,
      signalId: signal.id,
      signalName: signal.name,
      direction: signal.direction,
      time: Math.floor(Math.random() * 60) + 30,
      priority: signal.priority
    }))
  );
  
  const [activeIndex, setActiveIndex] = useState(0); // Index of the currently active (green) card
  const activeIndexRef = useRef(0); // Ref to track active index without causing re-renders

  // Update ref when activeIndex changes
  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  // Timer effect - decrements time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setSuggestions(prev => {
        const currentActiveIndex = activeIndexRef.current;
        
        // Create completely new array and objects to ensure React detects changes
        const newSuggestions = prev.map((suggestion, index) => {
          if (index === currentActiveIndex) {
            if (suggestion.time > 0) {
              // Decrement time for active card - create new object
              const newTime = suggestion.time - 1;
              return { ...suggestion, time: newTime };
            } else {
              // Time reached 0, this card will be moved
              return { ...suggestion, time: Math.floor(Math.random() * 60) + 30 };
            }
          }
          return suggestion; // Return unchanged
        });
        
        // If active card timed out, move it to the end
        const activeCard = newSuggestions[currentActiveIndex];
        if (prev[currentActiveIndex].time <= 0) {
          // Remove the completed card from current position and add it to the end
          const reorderedSuggestions = [
            ...newSuggestions.slice(0, currentActiveIndex),
            ...newSuggestions.slice(currentActiveIndex + 1),
            activeCard
          ];
          
          // Active index stays the same (now points to the next card that moved up)
          // If we were at the last position, wrap to 0
          if (currentActiveIndex >= reorderedSuggestions.length - 1) {
            setActiveIndex(0);
          }
          
          return reorderedSuggestions;
        }
        
        return newSuggestions;
      });
    }, 1000); // Update every second

    return () => {
      clearInterval(timer);
    };
  }, []); // No dependencies to prevent timer recreation

  return (
    <Card variant="blue" border>
      <SectionHeader
        title={translations.suggestions.title[language]}
        icon={<FaLightbulb className="w-6 h-6 text-blue-600" />}
        variant="blue"
      />
      <div className="grid grid-cols-4 gap-4">
        {suggestions.map((suggestion, index) => (
          <SquareSuggestionCard
            key={suggestion.id}
            signalName={getTranslatedSignalName(
              { name: suggestion.signalName } as TrafficSignal, 
              language
            )}
            time={suggestion.time}
            direction={suggestion.direction}
            priority={suggestion.priority}
            isActive={index === activeIndex}
            isWarning={index === activeIndex && suggestion.time <= 5}
          />
        ))}
      </div>
    </Card>
  );
};

export default SuggestionSection;
