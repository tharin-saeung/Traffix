/**
 * StatusIndicator Component - Shows status with color-coded indicators
 */

import React from 'react';

interface StatusIndicatorProps {
  status: 'online' | 'offline' | 'warning' | 'heavy' | 'moderate' | 'light';
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  text?: string;
  animate?: boolean;
  className?: string;
}

export const StatusIndicator: React.FC<StatusIndicatorProps> = ({
  status,
  size = 'md',
  showText = false,
  text,
  animate = false,
  className = '',
}) => {
  const statusConfig = {
    online: { color: 'bg-green-500', text: 'Online' },
    offline: { color: 'bg-red-500', text: 'Offline' },
    warning: { color: 'bg-yellow-500', text: 'Warning' },
    heavy: { color: 'bg-red-500', text: 'Heavy' },
    moderate: { color: 'bg-yellow-500', text: 'Moderate' },
    light: { color: 'bg-green-500', text: 'Light' },
  };

  const sizeClasses = {
    sm: 'w-2 h-2',
    md: 'w-3 h-3',
    lg: 'w-4 h-4',
  };

  const config = statusConfig[status];
  const sizeClass = sizeClasses[size];
  const displayText = text || config.text;

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {showText && (
        <span className="text-sm text-gray-700 font-semibold uppercase tracking-wide">
          {displayText}
        </span>
      )}
      <div 
        className={`${sizeClass} rounded-full shadow-sm ${config.color} ${
          animate ? 'animate-pulse' : ''
        }`}
      />
    </div>
  );
};
