"use client";
import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage();
  
  const toggleLanguage = () => {
    setLanguage(language === 'th' ? 'en' : 'th');
  };  return (
    <button
      onClick={toggleLanguage}
      className="fixed bottom-20 left-4 z-50 bg-black/40 border border-gray-500 
                 rounded-lg px-5 py-3 text-lg font-medium shadow-lg hover:bg-black/50 
                 transition-all duration-200 flex items-center gap-2 cursor-pointer"
    >
      <div className="flex items-center rounded-md overflow-hidden">
        <div className={`px-2 py-1 text-base ${language === 'th' ? 'font-bold text-white' : 'font-normal text-gray-300'}`}>
          TH
        </div>
        <div className="text-gray-400 px-2">|</div>
        <div className={`px-2 py-1 text-base ${language === 'en' ? 'font-bold text-white' : 'font-normal text-gray-300'}`}>
          EN
        </div>
      </div>
    </button>
  );
}
