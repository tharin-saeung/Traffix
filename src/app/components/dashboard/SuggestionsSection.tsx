"use client";
import React, { useState, useEffect } from 'react';
import { AlertTriangle, MapPin, Clock, TrendingUp, Info } from 'lucide-react';
import { FaLightbulb } from "react-icons/fa";
import { useLanguage } from '../../context/LanguageContext';
import translations from '../../i18n/translations';
import { Card, SectionHeader, SuggestionCard } from '../ui';
import { BANGKOK_STREETS, getTranslatedIntersection } from '../../data/dashboard-data';

interface Suggestion {
  id: string;
  type: 'traffic-optimization' | 'signal-timing' | 'route-suggestion' | 'maintenance' | 'general';
  priority: 'low' | 'medium' | 'high' | 'critical';
  intersection?: string;
  template: {
    th: string;
    en: string;
  };
  data?: {
    timeRemaining?: number;
    trafficLevel?: string;
  };
}

interface SuggestionsSectionProps {
  selectedIntersection?: string;
  trafficData?: Record<string, unknown>;
  onAddCamera?: (intersectionName: string) => void;
}

const SuggestionSection: React.FC<SuggestionsSectionProps> = ({ 
  selectedIntersection,
  // trafficData = {},
  onAddCamera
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
        th: 'พิจารณาปรับเวลาไฟแดงที่ {intersection} เพื่อลดการจราจรติดขัด ปัจจุบันเหลือ {timeRemaining} วินาที',
        en: 'Consider optimizing signal timing at {intersection} to reduce congestion. Currently {timeRemaining} seconds remaining'
      }
    },
    {
      id: 'peak-hour-adjustment',
      type: 'traffic-optimization',
      priority: 'high',
      template: {
        th: 'แนะนำให้ปรับช่วงเวลาเร่งด่วนที่ {intersection} เพื่อรองรับการจราจรหนาแน่น',
        en: 'Recommend adjusting peak hour timings at {intersection} to handle heavy traffic flow'
      }
    },
    {
      id: 'route-alternative',
      type: 'route-suggestion',
      priority: 'medium',
      template: {
        th: 'พบการจราจรหนาแน่นที่ {intersection} - แนะนำเส้นทางทางเลือกผ่านถนนข้างเคียง',
        en: 'Heavy traffic detected at {intersection} - suggest alternative routes via nearby streets'
      }
    },
    {
      id: 'signal-maintenance',
      type: 'maintenance',
      priority: 'critical',
      template: {
        th: 'ตรวจพบสัญญาณไฟเหลืองนานผิดปกติที่ {intersection} - ต้องการการตรวจสอบ',
        en: 'Unusual yellow signal duration detected at {intersection} - requires inspection'
      }
    },
    {
      id: 'cctv-suggestion',
      type: 'general',
      priority: 'low',
      template: {
        th: 'พิจารณาติดตั้งกล้องวงจรปิดเพิ่มเติมที่ {intersection} เพื่อการตรวจสอบที่ดีขึ้น',
        en: 'Consider installing additional CCTV cameras at {intersection} for better monitoring'
      }
    }
  ], []);

  // Generate suggestions based on current data
  useEffect(() => {
    const generateSuggestions = () => {
      const newSuggestions: Suggestion[] = [];
      
      // If no intersection selected, show general suggestions
      if (!selectedIntersection) {
        newSuggestions.push({
          ...suggestionTemplates[4], // CCTV suggestion
          id: `general-${Date.now()}`,
          intersection: BANGKOK_STREETS[Math.floor(Math.random() * BANGKOK_STREETS.length)].name
        });
        newSuggestions.push({
          ...suggestionTemplates[0], // Timing optimization
          id: `timing-${Date.now()}`,
          intersection: BANGKOK_STREETS[Math.floor(Math.random() * BANGKOK_STREETS.length)].name,
          data: { timeRemaining: Math.floor(Math.random() * 30) + 15 }
        });
      } else {
        // Generate suggestions for selected intersection
        const randomSuggestions = suggestionTemplates
          .sort(() => Math.random() - 0.5)
          .slice(0, Math.floor(Math.random() * 3) + 1);
          
        randomSuggestions.forEach((template, index) => {
          newSuggestions.push({
            ...template,
            id: `${selectedIntersection}-${template.type}-${Date.now()}-${index}`,
            intersection: selectedIntersection,
            data: { 
              timeRemaining: Math.floor(Math.random() * 45) + 15,
              trafficLevel: ['light', 'moderate', 'heavy'][Math.floor(Math.random() * 3)]
            }
          });
        });
      }
      
      setSuggestions(newSuggestions);
    };

    generateSuggestions();
    
    // Refresh suggestions every 30 seconds
    const interval = setInterval(generateSuggestions, 30000);
    return () => clearInterval(interval);
  }, [selectedIntersection, suggestionTemplates]);

  // Helper function to render appropriate icon
  const renderIcon = (type: string) => {
    switch(type) {
      case 'traffic-optimization':
        return <TrendingUp className="w-4 h-4" />;
      case 'signal-timing':
        return <Clock className="w-4 h-4" />;
      case 'route-suggestion':
        return <MapPin className="w-4 h-4" />;
      case 'maintenance':
        return <AlertTriangle className="w-4 h-4" />;
      case 'general':
      default:
        return <Info className="w-4 h-4" />;
    }
  };

  // Fill template with actual data
  const fillTemplate = (suggestion: Suggestion): string => {
    let text = suggestion.template[language];
    
    if (suggestion.intersection) {
      const translatedIntersection = getTranslatedIntersection(suggestion.intersection, language);
      text = text.replace('{intersection}', translatedIntersection);
    }
    
    if (suggestion.data?.timeRemaining) {
      text = text.replace('{timeRemaining}', suggestion.data.timeRemaining.toString());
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
              icon={renderIcon(suggestion.type)}
              priority={suggestion.priority}
              onDismiss={() => handleDismiss(suggestion.id)}
              onClick={suggestion.type === 'general' && suggestion.intersection && onAddCamera ? () => {
                onAddCamera(suggestion.intersection!);
                handleDismiss(suggestion.id);
              } : undefined}
              dismissible={true}
            />
          ))
        )}
      </div>
    </Card>
  );
};

export default SuggestionSection;
