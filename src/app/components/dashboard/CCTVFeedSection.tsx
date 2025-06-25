"use client";
import React from 'react';
import { Camera } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import translations from '../../i18n/translations';
import { useData } from '../../hooks/useData';
import config from '../../config';
import LoadingSpinner from '../ui/LoadingSpinner';

const CCTVFeedSection: React.FC = () => {
  const { language } = useLanguage();
  const { cctvFeeds, loading } = useData({
    enableRealtime: config.ui.enableRealtime,
    fallbackMode: config.api.fallbackMode
  });  // Show loading state
  if (loading) {
    return (
      <div className="bg-white rounded-lg p-3 lg:p-4 shadow-sm">
        <LoadingSpinner className="h-32" text={language === 'th' ? 'กำลังโหลดกล้อง...' : 'Loading cameras...'} />
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg p-3 lg:p-4 shadow-sm">
      <div className="grid grid-cols-2 gap-3 lg:gap-4">
        {/* Dynamic CCTV Feeds */}
        {cctvFeeds.slice(0, 3).map((feed) => (
          <div 
            key={feed.id}
            className="bg-gray-900 rounded-md relative overflow-hidden group cursor-pointer hover:ring-2 hover:ring-blue-500 transition-all aspect-[3/2]"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
            <div className="w-full h-full bg-gray-800 flex items-center justify-center">                    
              <div className="text-white text-center">
                <Camera className="w-5 h-5 lg:w-6 lg:h-6 mx-auto mb-2 text-gray-400" />
                <p className="text-sm lg:text-base font-medium">{feed.title[language] || 'CCTV Feed'}</p>
              </div>
            </div>
            <div className="absolute bottom-2 left-2 text-white z-20">
              <div className="bg-black/70 rounded px-2 py-1">
                <span className="text-sm">{feed.title[language]}</span>
              </div>
            </div>
            <div className="absolute top-2 right-2 z-20">
              <div className={`w-2 h-2 rounded-full ${
                feed.status === 'online' ? 'bg-green-500 animate-pulse' : 
                feed.status === 'offline' ? 'bg-red-500' : 'bg-yellow-500'
              }`}></div>
            </div>
          </div>
        ))}

        {/* Fill remaining slots with placeholder feeds if needed */}
        {cctvFeeds.length < 3 && [...Array(3 - cctvFeeds.length)].map((_, index) => (
          <div 
            key={`placeholder-${index}`}
            className="bg-gray-900 rounded-md relative overflow-hidden group cursor-pointer hover:ring-2 hover:ring-blue-500 transition-all aspect-[3/2]"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
            <div className="w-full h-full bg-gray-800 flex items-center justify-center">                    
              <div className="text-white text-center">
                <Camera className="w-5 h-5 lg:w-6 lg:h-6 mx-auto mb-2 text-gray-400" />
                <p className="text-sm lg:text-base font-medium">{translations.feed.feed[language]} {cctvFeeds.length + index + 1}</p>
              </div>
            </div>
            <div className="absolute bottom-2 left-2 text-white z-20">
              <div className="bg-black/70 rounded px-2 py-1">
                <span className="text-sm">No Feed</span>
              </div>
            </div>
            <div className="absolute top-2 right-2 z-20">
              <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
            </div>
          </div>
        ))}

        {/* Add Camera Button */}
        {config.features.enableCCTVManagement && (
          <div className="bg-gray-100 border-2 border-dashed border-gray-300 rounded-md relative overflow-hidden group cursor-pointer hover:border-green-400 hover:bg-green-50 transition-all aspect-[3/2]">
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-center text-gray-600 group-hover:text-green-600">
                <div className="w-5 h-5 lg:w-6 lg:h-6 mx-auto mb-2 bg-gray-200 group-hover:bg-green-100 rounded-full flex items-center justify-center">
                  <svg className="w-3 h-3 lg:w-4 lg:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </div>
                <p className="text-sm lg:text-base font-medium">{translations.feed.add[language]}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CCTVFeedSection;
