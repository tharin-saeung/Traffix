"use client";
import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import translations from '../../i18n/translations';
import { useData } from '../../hooks/useData';
import config from '../../config';
import LoadingSpinner from '../ui/LoadingSpinner';

const SignalStatusSection: React.FC = () => {
  const { language } = useLanguage();
  const { trafficSignals, loading, updateSignalStatus } = useData({
    enableRealtime: config.ui.enableRealtime,
    fallbackMode: config.api.fallbackMode
  });

  // Helper function to get status color
  const getStatusColor = (status: string) => {
    switch(status) {
      case 'green':
        return 'bg-green-500';
      case 'yellow':
        return 'bg-yellow-500';
      case 'red':
        return 'bg-red-500';
      case 'flashing':
        return 'bg-orange-500 animate-pulse';
      case 'offline':
      default:
        return 'bg-gray-400';
    }
  };

  // Helper function to get translated status
  const getTranslatedStatus = (status: string) => {
    const statusMap: Record<string, Record<string, string>> = {
      green: { th: 'เขียว', en: 'Green' },
      yellow: { th: 'เหลือง', en: 'Yellow' },
      red: { th: 'แดง', en: 'Red' },
      flashing: { th: 'กระพริบ', en: 'Flashing' },
      offline: { th: 'ออฟไลน์', en: 'Offline' }
    };
    
    return statusMap[status]?.[language] || status;
  };

  const handleStatusUpdate = async (signalId: string, newStatus: string) => {
    if (config.features.enableSignalControl) {
      await updateSignalStatus(signalId, newStatus);
    }
  };
  // Show loading state
  if (loading) {
    return (
      <div className="bg-gray-200 rounded-lg p-5 lg:p-6 shadow-sm">
        <h3 className="font-bold mb-4 lg:mb-5 text-gray-900 text-lg">{translations.signalStatus.title[language]}</h3>
        <LoadingSpinner className="h-16" text={language === 'th' ? 'กำลังโหลดสัญญาณไฟ...' : 'Loading signals...'} />
      </div>
    );
  }
  return (
    <div className="bg-gray-200 rounded-lg p-5 lg:p-6 shadow-sm">
      <h3 className="font-bold mb-4 lg:mb-5 text-gray-900 text-lg">{translations.signalStatus.title[language]}</h3>
      <div className="space-y-3 lg:space-y-4">
        {trafficSignals.length === 0 ? (
          <div className="bg-white rounded-lg p-4 flex items-center justify-center shadow-sm">
            <span className="text-gray-500 font-medium">
              {language === 'th' ? 'ไม่มีข้อมูลสัญญาณไฟ' : 'No traffic signal data'}
            </span>
          </div>
        ) : (
          trafficSignals.map((signal) => (
            <div 
              key={signal.id} 
              className="bg-white rounded-lg p-4 flex items-center justify-between shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
              onClick={() => config.features.enableSignalControl && handleStatusUpdate(signal.id, signal.status)}
            >
              <div className="flex-1 mr-3">
                <span className="text-sm lg:text-base font-semibold text-gray-900 truncate block">
                  {signal.name[language] || signal.name.en || 'Unknown Signal'}
                </span>
                {signal.timeRemaining && signal.status !== 'offline' && (
                  <span className="text-xs text-gray-600 block mt-1">
                    {language === 'th' ? `เหลือ ${signal.timeRemaining} วินาที` : `${signal.timeRemaining}s remaining`}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-3 lg:gap-4 flex-shrink-0">
                <span className="text-sm text-gray-700 font-semibold uppercase tracking-wide">
                  {getTranslatedStatus(signal.status)}
                </span>
                <div className={`w-4 h-4 lg:w-5 lg:h-5 rounded-full shadow-sm ${getStatusColor(signal.status)}`}></div>
                {config.features.enableSignalControl && (
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default SignalStatusSection;
