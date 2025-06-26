/**
 * CameraFeed Component - Reusable CCTV camera feed display
 */

import React from 'react';
import { Camera, X } from 'lucide-react';
import { StatusIndicator } from './StatusIndicator';

interface CameraFeedProps {
  title: string;
  location?: string;
  status?: 'online' | 'offline' | 'warning';
  onClick?: () => void;
  onRemove?: () => void;
  className?: string;
  showStatus?: boolean;
  showRemoveButton?: boolean;
}

export const CameraFeed: React.FC<CameraFeedProps> = ({
  title,
  location,
  status = 'online',
  onClick,
  onRemove,
  className = '',
  showStatus = true,
  showRemoveButton = false,
}) => {
  return (
    <div 
      className={`bg-gray-900 rounded-md relative overflow-hidden group cursor-pointer hover:ring-2 hover:ring-blue-500 transition-all aspect-[3/2] ${className}`}
      onClick={onClick}
    >
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
      
      {/* Main content */}
      <div className="w-full h-full bg-gray-800 flex items-center justify-center">
        <div className="text-white text-center">
          <Camera className="w-5 h-5 lg:w-6 lg:h-6 mx-auto mb-2 text-gray-400" />
          <p className="text-sm lg:text-base font-medium">{title}</p>
        </div>
      </div>
      
      {/* Location label */}
      {location && (
        <div className="absolute bottom-2 left-2 text-white z-20">
          <div className="bg-black/70 rounded px-2 py-1">
            <span className="text-sm">{location}</span>
          </div>
        </div>
      )}
      
      {/* Status indicator */}
      {showStatus && (
        <div className="absolute top-2 right-2 z-20">
          <StatusIndicator 
            status={status} 
            size="sm" 
            animate={status === 'online'} 
          />
        </div>
      )}

      {/* Remove button */}
      {showRemoveButton && onRemove && (
        <div className="absolute top-2 left-2 z-20">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onRemove();
            }}
            className="bg-black/70 rounded-full p-1 transition-all hover:bg-red-600"
            aria-label="Remove camera feed"
          >
            <X className="w-4 h-4 text-white" />
          </button>
        </div>
      )}
    </div>
  );
};
