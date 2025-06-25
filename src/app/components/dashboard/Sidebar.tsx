"use client";
import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import translations from '../../i18n/translations';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const { language } = useLanguage();
    return (
    <div className="w-full lg:w-64 xl:w-72 bg-green-500 text-white flex flex-col lg:h-screen flex-shrink-0 lg:sticky lg:top-0">
      <div className="p-4 lg:p-5">
        <h1 className="text-6xl lg:text-5xl tracking-wider font-jersey uppercase text-center lg:text-left">
          {translations.appName[language]}
        </h1>
      </div>
      <nav className="flex-1">
        <div className="px-3 lg:px-4 space-y-2 lg:space-y-3 pb-4 lg:pb-0">
          <button
            onClick={() => setActiveTab("OVERVIEW")}
            className={`w-full text-left px-3 lg:px-4 py-3 rounded-lg font-semibold cursor-pointer transition-all duration-200 text-sm lg:text-base ${
              activeTab === "OVERVIEW" ? "bg-green-600 shadow-lg" : "hover:bg-green-600 hover:shadow-md"
            }`}
          >
            {translations.nav.overview[language]}
          </button>
          <button
            onClick={() => setActiveTab("ACCIDENT")}
            className={`w-full text-left px-3 lg:px-4 py-3 rounded-lg font-semibold cursor-pointer transition-all duration-200 text-sm lg:text-base ${
              activeTab === "ACCIDENT" ? "bg-green-600 shadow-lg" : "hover:bg-green-600 hover:shadow-md"
            }`}
          >
            {translations.nav.accident[language]}
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Sidebar;
