"use client";
import React from 'react';
import { AlertTriangle, MapPin, Clock, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import translations from '../../i18n/translations';
import { useData } from '../../hooks/useData';
import config from '../../config';
import LoadingSpinner from '../ui/LoadingSpinner';

const SuggestionsSection: React.FC = () => {
  const { language } = useLanguage();
  const { suggestions, loading, dismissSuggestion } = useData({
    enableRealtime: config.ui.enableRealtime,
    fallbackMode: config.api.fallbackMode
  });

  // Helper function to render icon based on category
  const renderIcon = (category: string) => {
    switch(category) {
      case 'traffic-optimization':
      case 'location':
        return <MapPin className="w-4 h-4" />;
      case 'timing':
      case 'schedule':
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  // Helper function to get priority color
  const getPriorityColor = (priority: string) => {
    switch(priority) {
      case 'critical':
        return 'border-red-200 bg-red-50';
      case 'high':
        return 'border-orange-200 bg-orange-50';
      case 'medium':
        return 'border-yellow-100 bg-white';
      case 'low':
      default:
        return 'border-blue-100 bg-blue-50';
    }
  };

  const handleDismiss = async (suggestionId: string) => {
    if (config.features.enableSuggestionDismissal) {
      await dismissSuggestion(suggestionId);
    }
  };
  // Show loading state
  if (loading) {
    return (
      <div className="bg-yellow-50 rounded-lg p-5 lg:p-6 shadow-sm border border-yellow-200">
        <h3 className="font-bold mb-5 flex items-center gap-3 text-yellow-800 text-lg">
          <AlertTriangle className="w-6 h-6 text-yellow-600" />
          {translations.suggestions.title[language]}
        </h3>
        <LoadingSpinner className="h-16" text={language === 'th' ? 'กำลังโหลดข้อเสนอแนะ...' : 'Loading suggestions...'} />
      </div>
    );
  }
  return (
    <div className="bg-yellow-50 rounded-lg p-5 lg:p-6 shadow-sm border border-yellow-200">
      <h3 className="font-bold mb-5 flex items-center gap-3 text-yellow-800 text-lg">
        <AlertTriangle className="w-6 h-6 text-yellow-600" />
        {translations.suggestions.title[language]}
      </h3>
      <div className="space-y-4">
        {suggestions.length === 0 ? (
          <div className="bg-white rounded-lg p-4 lg:p-5 text-base shadow-sm border border-yellow-100">
            <div className="flex items-center justify-center gap-4 text-gray-500">
              <Clock className="w-4 h-4" />
              <p className="font-medium">
                {language === 'th' ? 'ไม่มีข้อเสนอแนะในขณะนี้' : 'No suggestions at this time'}
              </p>
            </div>
          </div>
        ) : (
          suggestions.map((suggestion) => (
            <div 
              key={suggestion.id} 
              className={`${getPriorityColor(suggestion.priority)} rounded-lg p-4 lg:p-5 text-base shadow-sm hover:shadow-md transition-shadow cursor-pointer border relative group`}
            >
              <div className="flex items-start gap-4">
                <div className="text-yellow-600 mt-1 flex-shrink-0">
                  {renderIcon(suggestion.category)}
                </div>
                <div className="flex-1">
                  <h4 className="text-gray-800 font-semibold mb-1">
                    {suggestion.title[language]}
                  </h4>
                  <p className="text-gray-700 leading-relaxed">
                    {suggestion.description[language]}
                  </p>
                  {suggestion.actionRequired && (
                    <div className="mt-2">
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
                        {language === 'th' ? 'ต้องดำเนินการ' : 'Action Required'}
                      </span>
                    </div>
                  )}
                </div>
                {config.features.enableSuggestionDismissal && (
                  <button
                    onClick={() => handleDismiss(suggestion.id)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-full hover:bg-gray-200 flex-shrink-0"
                    title={language === 'th' ? 'ปิดข้อเสนอแนะ' : 'Dismiss suggestion'}
                  >
                    <X className="w-4 h-4 text-gray-500 hover:text-gray-700" />
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default SuggestionsSection;
