"use client";
import React, { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';
import { FaLightbulb } from "react-icons/fa";
import { useLanguage } from '../../context/LanguageContext';
import translations from '../../i18n/translations';
import { Card, SectionHeader, SuggestionCard } from '../ui';
import { BANGKOK_STREETS, getTranslatedIntersection } from '../../data/dashboard-data';

interface Suggestion {
  id: string;
  type: 'signal-timing';
  priority: 'low' | 'medium' | 'high' | 'critical';
  intersection?: string;
  template: {
    th: string;
    en: string;
  };
  data?: {
    suggestedTime?: number;
    trafficLevel?: string;
  };
}

interface SuggestionsSectionProps {
  selectedIntersection?: string;
  trafficData?: Record<string, unknown>;
}

const SuggestionSection: React.FC<SuggestionsSectionProps> = ({ 
  selectedIntersection,
  // trafficData = {},
}) => {
  const { language } = useLanguage();
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);

  // Template suggestions based on intersection data
  const suggestionTemplates: Suggestion[] = React.useMemo(() => [
    {
      id: 'optimize-timing',
      type: 'signal-timing',
      priority: 'medium',
      template: {
        th: 'พิจารณาปรับเวลาสัญญาณไฟจราจรที่ {intersection} แนะนำให้เปิดไฟเขียว {suggestedTime} วินาที',
        en: 'Consider adjusting traffic signal timing at {intersection}. Recommended green light duration: {suggestedTime} seconds'
      }
    }
  ], []);

  // Generate suggestions based on current data
  useEffect(() => {
    const generateSuggestions = () => {
      const newSuggestions: Suggestion[] = [];
      
      // Always show multiple intersections with signal timing suggestions
      const numberOfSuggestions = selectedIntersection ? 3 : 6; // Show more when no specific intersection selected
      
      if (!selectedIntersection) {
        // Show suggestions for multiple random intersections
        const shuffledStreets = [...BANGKOK_STREETS].sort(() => Math.random() - 0.5);
        const selectedStreets = shuffledStreets.slice(0, numberOfSuggestions);
        
        selectedStreets.forEach((street, index) => {
          const template = suggestionTemplates[0]; // Use the single template
          newSuggestions.push({
            ...template,
            id: `general-${street.name}-${Date.now()}-${index}`,
            intersection: street.name,
            data: { 
              suggestedTime: Math.floor(Math.random() * 60) + 30, // 30-90 seconds
              trafficLevel: ['light', 'moderate', 'heavy'][Math.floor(Math.random() * 3)]
            }
          });
        });
      } else {
        // Show suggestions only for the selected intersection (don't add more when clicked)
        for (let i = 0; i < numberOfSuggestions; i++) {
          const template = suggestionTemplates[0]; // Use the single template
          newSuggestions.push({
            ...template,
            id: `${selectedIntersection}-${template.id}-${Date.now()}-${i}`,
            intersection: selectedIntersection,
            data: { 
              suggestedTime: Math.floor(Math.random() * 60) + 30, // 30-90 seconds
              trafficLevel: ['light', 'moderate', 'heavy'][Math.floor(Math.random() * 3)]
            }
          });
        }
      }
      
      setSuggestions(newSuggestions);
    };

    generateSuggestions();
    
    // Only refresh suggestions every 60 seconds to prevent too frequent updates
    const interval = setInterval(generateSuggestions, 60000);
    return () => clearInterval(interval);
  }, [selectedIntersection, suggestionTemplates]);

  // Helper function to render appropriate icon
  const renderIcon = () => {
    return <Clock className="w-4 h-4" />;
  };

  // Fill template with actual data
  const fillTemplate = (suggestion: Suggestion): string => {
    let text = suggestion.template[language];
    
    if (suggestion.intersection) {
      const translatedIntersection = getTranslatedIntersection(suggestion.intersection, language);
      text = text.replace('{intersection}', translatedIntersection);
    }
    
    if (suggestion.data?.suggestedTime) {
      text = text.replace('{suggestedTime}', suggestion.data.suggestedTime.toString());
    }
    
    return text;
  };

  const handleDismiss = (suggestionId: string) => {
    setSuggestions(prev => prev.filter(s => s.id !== suggestionId));
  };

  return (
    <Card variant="blue" border>
      <SectionHeader
        title={translations.suggestions.title[language]}
        icon={<FaLightbulb className="w-6 h-6 text-blue-600" />}
        variant="blue"
      />
      <div className="space-y-4">
        {suggestions.length === 0 ? (
          <div className="bg-white rounded-lg p-4 lg:p-5 text-base shadow-sm border border-blue-100">
            <div className="flex items-center justify-center gap-4 text-gray-500">
              <Clock className="w-4 h-4" />
              <p className="font-medium">
                {language === 'th' ? 'ไม่มีข้อเสนอแนะในขณะนี้' : 'No suggestions at this time'}
              </p>
            </div>
          </div>
        ) : (
          suggestions.map((suggestion) => (
            <SuggestionCard
              key={suggestion.id}
              text={fillTemplate(suggestion)}
              icon={renderIcon()}
              priority={suggestion.priority}
              onDismiss={() => handleDismiss(suggestion.id)}
              onClick={undefined}
              dismissible={true}
            />
          ))
        )}
      </div>
    </Card>
  );
};

export default SuggestionSection;
