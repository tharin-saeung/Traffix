"use client";
import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { TH } from 'country-flag-icons/react/3x2'
import { GB } from 'country-flag-icons/react/3x2'

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage();
  
  const toggleLanguage = () => {
    setLanguage(language === 'th' ? 'en' : 'th');
  };  return (
    <button
      onClick={toggleLanguage}
      className="fixed bottom-20 left-14 z-50 bg-black/30 border border-gray-500 
                 rounded-lg px-5 py-3 text-lg font-medium shadow-lg hover:bg-black/40
                 transition-all duration-200 flex items-center gap-2 cursor-pointer"
    >
      <div className="flex items-center rounded-md overflow-hidden">
        <div className={`pl-1 pr-2 pt-1 text-base ${language === 'th' ? 'font-bold text-white' : 'font-normal text-gray-300'}`}>
          <TH title="Thai" /> TH
        </div>
        <div className="text-gray-400 px-2">|</div>
        <div className={`pl-2 pr-1 pt-1 text-base ${language === 'en' ? 'font-bold text-white' : 'font-normal text-gray-300'}`}>
          <GB title="English" /> EN
        </div>
      </div>
    </button>
  );
}
