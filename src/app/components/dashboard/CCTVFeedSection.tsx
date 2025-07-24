"use client";
import React, { useState } from 'react';
import { Camera } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
// import translations from '../../i18n/translations';
import { VideoWall } from '../ui';
import { getTranslatedIntersection } from '../../data/dashboard-data';

interface CCTVCamera {
  id: string;
  title: string;
  location: string;
  status: 'online' | 'offline' | 'warning';
}

interface CCTVFeedSectionProps {
  mockupFeeds?: CCTVCamera[];
  onAddCamera?: (intersectionName: string) => void;
  addCameraFromMap?: string; // New prop to trigger adding camera from map
  onCameraLocationsUpdate?: (locations: string[]) => void; // Callback for camera location updates
}

const CCTVFeedSection: React.FC<CCTVFeedSectionProps> = ({ 
  mockupFeeds = [], 
  /*onAddCamera,*/
  addCameraFromMap,
  onCameraLocationsUpdate
}) => {
  const { language } = useLanguage();
  
  // Default cameras to show on initialization
  const getDefaultCameras = (): CCTVCamera[] => [
    {
      id: 'default-001',
      title: `${language === 'th' ? 'กล้องวงจรปิด' : 'CCTV'} North Sathon`,
      location: 'North Sathon',
      status: 'online' as const
    },
    {
      id: 'default-002',
      title: `${language === 'th' ? 'กล้องวงจรปิด' : 'CCTV'} South Sathon`,
      location: 'South Sathon',
      status: 'online' as const
    },
    {
      id: 'default-003',
      title: `${language === 'th' ? 'กล้องวงจรปิด' : 'CCTV'} Naradhiwas - Silom`,
      location: 'Naradhiwas - Silom',
      status: 'online' as const
    },
    {
      id: 'default-004',
      title: `${language === 'th' ? 'กล้องวงจรปิด' : 'CCTV'} Naradhiwas - Chan`,
      location: 'Naradhiwas - Chan',
      status: 'online' as const
    }
  ];

  const [cameras, setCameras] = useState<CCTVCamera[]>(getDefaultCameras());

  // Update camera titles when language changes
  React.useEffect(() => {
    setCameras(prev => prev.map(camera => {
      // Only update default cameras, leave user-added cameras unchanged
      if (camera.id.startsWith('default-')) {
        return {
          ...camera,
          title: `${language === 'th' ? 'กล้องวงจรปิด' : 'CCTV'} ${camera.location}`
        };
      }
      return camera;
    }));
  }, [language]);

  // Effect to handle adding camera from map
  React.useEffect(() => {
    if (addCameraFromMap && mockupFeeds.length > 0) {
      // Find matching feed or create one
      const matchingFeed = mockupFeeds.find(feed => 
        feed.location === addCameraFromMap || feed.title.includes(addCameraFromMap)
      );
      
      if (matchingFeed) {
        const newCamera = {
          ...matchingFeed,
          id: `cam-${Date.now()}`,
          title: matchingFeed.title,
          location: addCameraFromMap
        };
        setCameras(prev => {
          // Check if camera for this location already exists
          const exists = prev.some(cam => cam.location === addCameraFromMap);
          if (!exists) {
            return [...prev, newCamera];
          }
          return prev;
        });
      } else {
        // Create a generic camera for the intersection
        const newCamera = {
          id: `cam-${Date.now()}`,
          title: `${addCameraFromMap} ${language === 'th' ? 'กล้องวงจรปิด' : 'CCTV'}`,
          location: addCameraFromMap,
          status: 'online' as const
        };
        setCameras(prev => {
          const exists = prev.some(cam => cam.location === addCameraFromMap);
          if (!exists) {
            return [...prev, newCamera];
          }
          return prev;
        });
      }
    }
  }, [addCameraFromMap, mockupFeeds, language]);

  // Notify parent component when camera locations change
  React.useEffect(() => {
    if (onCameraLocationsUpdate) {
      const locations = cameras.map(camera => camera.location);
      onCameraLocationsUpdate(locations);
    }
  }, [cameras, onCameraLocationsUpdate]);

  // const addCamera = (cameraData: CCTVCamera) => {
  //   setCameras(prev => [...prev, cameraData]);
  // };

  const removeCamera = (cameraId: string) => {
    setCameras(prev => prev.filter(cam => cam.id !== cameraId));
  };

  // const clearAllCameras = () => {
  //   setCameras([]);
  // };

  // const scrollToMap = () => {
  //   const mapSection = document.querySelector('[data-section="map"]') || document.getElementById('traffic-section');
  //   if (mapSection) {
  //     mapSection.scrollIntoView({ behavior: 'smooth' });
  //   }
  // };

  // Convert cameras to VideoWall items
  const videoWallItems = cameras.map(camera => ({
    id: camera.id,
    title: camera.title,
    location: getTranslatedIntersection(camera.location, language),
    originalLocation: camera.location, // Keep original English name for image lookup
    status: camera.status
  }));

  // Show add camera placeholder when no cameras
  if (cameras.length === 0) {
    return (
      <div className="h-full w-full bg-white overflow-hidden relative">
        <div className="text-center py-12 flex flex-col items-center justify-center h-full">
          <div className="w-[100%] h-16 mx-auto mb-4 flex items-center justify-center relative">
            <Camera className="w-16 h-16 text-gray-300" />
            {/* Diagonal line through the icon */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-1.5 bg-gray-300 transform rotate-135 rounded"></div>
            </div>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {language === 'th' ? 'ไม่มีกล้องวงจรปิด' : 'No CCTV Cameras'}
          </h3>
          <p className="text-gray-500 mb-6">
            {language === 'th' 
              ? 'คลิกที่จุดตัดถนนในแผนที่เพื่อเพิ่มกล้องวงจรปิด'
              : 'Click on map intersections to add CCTV cameras'
            }
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full bg-white overflow-hidden relative" style={{ borderRadius: '0' }}>
      {/* Full-size video wall container */}
      <div className="h-full w-full">
        <VideoWall
          items={videoWallItems}
          height="100%"
          onItemRemove={removeCamera}
          showRemoveButtons={true}
          className="w-full h-full"
        />
      </div>
    </div>
  );
};

export default CCTVFeedSection;
