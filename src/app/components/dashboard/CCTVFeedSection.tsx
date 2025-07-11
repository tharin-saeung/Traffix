"use client";
import React, { useState } from 'react';
import { Camera, Plus, Trash2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
// import translations from '../../i18n/translations';
import { Card, VideoWall, Button, SectionHeader } from '../ui';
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
  const [cameras, setCameras] = useState<CCTVCamera[]>([]);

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

  const addCamera = (cameraData: CCTVCamera) => {
    setCameras(prev => [...prev, cameraData]);
  };

  const removeCamera = (cameraId: string) => {
    setCameras(prev => prev.filter(cam => cam.id !== cameraId));
  };

  const clearAllCameras = () => {
    setCameras([]);
  };

  const scrollToMap = () => {
    const mapSection = document.querySelector('[data-section="map"]') || document.getElementById('traffic-section');
    if (mapSection) {
      mapSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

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
      <Card padding="sm">
        <SectionHeader
          title={language === 'th' ? 'กล้องวงจรปิด' : 'CCTV Feeds'}
          variant="default"
          action={
            <Button
              variant="success"
              size="sm"
              onClick={scrollToMap}
              className="bg-green-600 hover:bg-green-700 text-white"
            >
              <Plus className="w-4 h-4 mr-1" />
              {language === 'th' ? 'เพิ่มกล้อง' : 'Add Camera'}
            </Button>
          }
        />
        <div className="text-center py-12">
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
          <div className="space-y-2">
            <p className="text-sm text-gray-400">
              {language === 'th' ? 'ฟีดตัวอย่าง:' : 'Sample feeds:'}
            </p>
            {mockupFeeds
              .filter(feed => !cameras.some(cam => cam.location === feed.location))
              .slice(0, 3)
              .map((feed/*, index*/) => (
                <Button
                  key={feed.id}
                  variant="secondary"
                  size="sm"
                  onClick={() => addCamera(feed)}
                  className="mr-2 mb-2"
                >
                  <Plus className="w-4 h-4 mr-1" />
                  {feed.title}
                </Button>
              ))}
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card padding="sm">
      <SectionHeader
        title={`${language === 'th' ? 'กล้องวงจรปิด' : 'CCTV Feeds'} (${cameras.length})`}
        variant="default"
        action={
          <div className="flex gap-2">
            <Button
              variant="danger"
              size="sm"
              onClick={clearAllCameras}
              className="text-red-600 border-red-600 hover:bg-red-50"
            >
              <Trash2 className="w-4 h-4 mr-1" />
              {language === 'th' ? 'ลบทั้งหมด' : 'Clear All'}
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={scrollToMap}
              className="text-white"
            >
              <Plus className="w-4 h-4 mr-1" />
              {language === 'th' ? 'เพิ่มกล้อง' : 'Add Camera'}
            </Button>
          </div>
        }
      />
      
      {/* Fixed-size video wall container */}
      <div className="mb-4">
        <VideoWall
          items={videoWallItems}
          height="540px"
          onItemRemove={removeCamera}
          showRemoveButtons={true}
          className="w-full"
        />
      </div>
      
      {/* Show sample feeds if less than 6 cameras */}
      {cameras.length < 6 && mockupFeeds.length > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <p className="text-sm text-gray-500 mb-2">
            {language === 'th' ? 'ฟีดตัวอย่างที่มี:' : 'Available sample feeds:'}
          </p>
          <div className="flex flex-wrap gap-2">
            {mockupFeeds
              .filter(feed => !cameras.some(cam => cam.location === feed.location))
              .slice(0, 6 - cameras.length)
              .map((feed) => (
                <Button
                  key={feed.id}
                  variant="secondary"
                  size="sm"
                  onClick={() => addCamera({
                    ...feed,
                    id: `cam-${Date.now()}-${feed.id}`,
                  })}
                >
                  <Plus className="w-4 h-4 mr-1" />
                  {feed.title}
                </Button>
              ))}
          </div>
        </div>
      )}
    </Card>
  );
};

export default CCTVFeedSection;
