"use client";
import React from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import translations from '../../i18n/translations';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const { language } = useLanguage();
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const getDistrictName = (district: string) => {
    const districtMap: { [key: string]: { en: string; th: string } } = {
      'sathon': { en: 'Sathon', th: 'สาทร' }
    };
    return districtMap[district]?.[language] || district;
  };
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
      
      {/* User Info Section */}
      {user && (
        <div className="border-t border-green-400 p-4">
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
              <span className="text-white font-semibold text-lg">
                {user.firstName.charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">
                {user.firstName} {user.lastName}
              </p>
              <p className="text-xs text-green-100 truncate">
                {getDistrictName(user.district)}
              </p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full px-3 py-2 text-sm bg-green-600 hover:bg-green-700 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2 cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            <span>{language === 'th' ? 'ออกจากระบบ' : 'Logout'}</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default Sidebar;
