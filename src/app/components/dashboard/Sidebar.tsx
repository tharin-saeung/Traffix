"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { Camera, Map, Menu, LogOut } from 'lucide-react';
import translations from '../../i18n/translations';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const { language } = useLanguage();
  const { user, logout } = useAuth();
  const router = useRouter();
  const [activeSection, setActiveSection] = useState('cctv-section');
  const [isCollapsed, setIsCollapsed] = useState(false);

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  const getDistrictName = (district: string) => {
    const districtMap: { [key: string]: { en: string; th: string } } = {
      'sathon': { en: 'Sathon', th: 'สาทร' }
    };
    return districtMap[district]?.[language] || district;
  };

  const scrollToSection = (sectionId: string, tabName: string) => {
    setActiveTab(tabName);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  // Intersection Observer to track active section
  useEffect(() => {
    const observerOptions = {
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0.1
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
          // Update activeTab based on section
          if (entry.target.id === 'cctv-section') {
            setActiveTab('CCTV');
          } else if (entry.target.id === 'traffic-section') {
            setActiveTab('TRAFFIC');
          }
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    const cctvSection = document.getElementById('cctv-section');
    const trafficSection = document.getElementById('traffic-section');
    
    if (cctvSection) observer.observe(cctvSection);
    if (trafficSection) observer.observe(trafficSection);

    return () => {
      observer.disconnect();
    };
  }, [setActiveTab]);

  const navigationItems = [
    {
      id: 'CCTV',
      icon: Camera,
      label: translations.nav.cctv[language],
      sectionId: 'cctv-section'
    },
    {
      id: 'TRAFFIC',
      icon: Map,
      label: translations.nav.traffic[language],
      sectionId: 'traffic-section'
    }
  ];

  return (
    <div className={`${
      isCollapsed ? 'w-16' : 'w-full lg:w-52'
    } bg-green-500 text-white flex flex-col lg:h-screen flex-shrink-0 lg:sticky lg:top-0 transition-all duration-300 ease-in-out`}>
      
      {/* Header with Burger Menu */}
      <div className={`px-2 lg:px-3 py-3 lg:py-4 ${isCollapsed ? 'lg:px-2 lg:pt-2' : ''} transition-all duration-300`}>
        {!isCollapsed ? (
          <button
            onClick={toggleSidebar}
            className="w-full cursor-pointer hover:bg-green-600 transition-all duration-200 rounded-lg px-3 py-3 text-center"
            title="Collapse sidebar"
          >
            <h1 className="text-6xl lg:text-5xl tracking-wider font-jersey uppercase">
              {translations.appName[language]}
            </h1>
          </button>
        ) : (
          <div className="flex justify-center">
            <button
              onClick={toggleSidebar}
              className="w-full p-2 hover:bg-green-600 rounded-lg transition-colors duration-200 flex items-center justify-center"
              title="Expand sidebar"
            >
              <Menu size={24} />
            </button>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1">
        <div className={`px-2 lg:px-3 space-y-2 lg:space-y-3 pb-4 lg:pb-0 ${isCollapsed ? 'lg:px-2' : ''} transition-all duration-300`}>
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.sectionId;
            
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.sectionId, item.id)}
                className={`w-full flex items-center px-2 lg:px-3 py-3 rounded-lg font-semibold cursor-pointer transition-all duration-200 text-sm lg:text-base ${
                  isCollapsed ? 'lg:px-2 lg:justify-center' : 'text-left'
                } ${
                  isActive ? "bg-green-600 shadow-lg" : "hover:bg-green-600 hover:shadow-md"
                }`}
                title={isCollapsed ? item.label : undefined}
              >
                <Icon size={20} className={`${isCollapsed ? '' : 'mr-3'} flex-shrink-0`} />
                {!isCollapsed && (
                  <span className="transition-opacity duration-300 opacity-100">
                    {item.label}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>
      
      {/* User Info Section - Hidden when collapsed */}
      {user && !isCollapsed && (
        <div className="border-t border-green-400 p-4 transition-all duration-300">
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
            <LogOut className="w-4 h-4" />
            <span>{language === 'th' ? 'ออกจากระบบ' : 'Logout'}</span>
          </button>
        </div>
      )}

      {/* Collapsed Logout Button */}
      {user && isCollapsed && (
        <div className="border-t border-green-400 p-2">
          <button
            onClick={handleLogout}
            className="w-full p-2 bg-green-600 hover:bg-green-700 rounded-lg transition-colors duration-200 flex items-center justify-center cursor-pointer"
            title={language === 'th' ? 'ออกจากระบบ' : 'Logout'}
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};

export default Sidebar;
