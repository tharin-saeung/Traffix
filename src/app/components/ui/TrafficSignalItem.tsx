/**
 * TrafficSignalItem Component - Individual traffic signal status display
 */

import React from 'react';
import { StatusIndicator } from './StatusIndicator';

interface TrafficSignalItemProps {
  name: string;
  status: 'green' | 'yellow' | 'red' | 'flashing' | 'offline';
  onClick?: () => void;
  className?: string;
}

export const TrafficSignalItem: React.FC<TrafficSignalItemProps> = ({
  name,
  status,
  onClick,
  className = '',
}) => {
  const statusMap = {
    green: 'light' as const,
    yellow: 'moderate' as const, 
    red: 'heavy' as const,
    flashing: 'warning' as const,
    offline: 'offline' as const,
  };

  const statusText = {
    green: 'Green',
    yellow: 'Yellow',
    red: 'Red', 
    flashing: 'Flashing',
    offline: 'Offline',
  };

  return (
    <div 
      className={`bg-white rounded-lg p-4 flex items-center justify-between shadow-sm hover:shadow-md transition-shadow cursor-pointer ${className}`}
      onClick={onClick}
    >
      <span className="text-sm lg:text-base font-semibold text-gray-900 truncate mr-3">
        {name}
      </span>
      <StatusIndicator 
        status={statusMap[status]} 
        text={statusText[status]}
        showText 
        size="md" 
        animate={status === 'flashing'}
      />
    </div>
  );
};
