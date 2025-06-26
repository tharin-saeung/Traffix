"use client";
import React, { useState } from 'react';
import { Camera, Plus } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
// import translations from '../../i18n/translations';
import { Card, CameraFeed, Button, SectionHeader } from '../ui';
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
}

const CCTVFeedSection: React.FC<CCTVFeedSectionProps> = ({ 
  mockupFeeds = [], 
  /*onAddCamera,*/
  addCameraFromMap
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

  const addCamera = (cameraData: CCTVCamera) => {
    setCameras(prev => [...prev, cameraData]);
  };

  const removeCamera = (cameraId: string) => {
    setCameras(prev => prev.filter(cam => cam.id !== cameraId));
  };

  // Calculate grid layout based on number of cameras
  const getGridClass = () => {
    const totalCameras = cameras.length;
    if (totalCameras === 0) return 'grid-cols-1';
    if (totalCameras === 1) return 'grid-cols-1';
    if (totalCameras === 2) return 'grid-cols-2';
    if (totalCameras <= 4) return 'grid-cols-2';
    if (totalCameras <= 6) return 'grid-cols-3';
    return 'grid-cols-4';
  };

  // Show add camera placeholder when no cameras
  if (cameras.length === 0) {
    return (
      <Card padding="sm">
        <SectionHeader
          title={language === 'th' ? 'กล้องวงจรปิด' : 'CCTV Feeds'}
          variant="default"
        />
        <div className="text-center py-12">
          <Camera className="w-16 h-16 mx-auto text-gray-300 mb-4" />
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
          <Button
            variant="success"
            size="sm"
            onClick={() => {
              // Only scroll to map section, don't add camera
              const mapSection = document.querySelector('[data-section="map"]');
              if (mapSection) {
                mapSection.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="bg-green-600 hover:bg-green-700 text-white"
          >
            <Plus className="w-4 h-4 mr-1" />
            {language === 'th' ? 'เพิ่มกล้อง' : 'Add Camera'}
          </Button>
        }
      />
      <div className={`grid ${getGridClass()} gap-3 lg:gap-4`}>
        {cameras.map((camera) => (
          <CameraFeed
            key={camera.id}
            title={camera.title}
            location={getTranslatedIntersection(camera.location, language)}
            status={camera.status}
            onRemove={() => removeCamera(camera.id)}
            showRemoveButton={true}
          />
        ))}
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
