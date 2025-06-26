/**
 * SuggestionCard Component - Reusable suggestion/notification card
 */

import React from 'react';
import { CloseButton } from './CloseButton';

interface SuggestionCardProps {
  text: string;
  icon?: React.ReactNode;
  priority?: 'low' | 'medium' | 'high' | 'critical';
  onDismiss?: () => void;
  onClick?: () => void;
  className?: string;
  dismissible?: boolean;
}

export const SuggestionCard: React.FC<SuggestionCardProps> = ({
  text,
  icon,
  priority = 'medium',
  onDismiss,
  onClick,
  className = '',
  dismissible = false,
}) => {
  const priorityClasses = {
    low: 'border-blue-100 bg-blue-50',
    medium: 'border-yellow-100 bg-white',
    high: 'border-orange-200 bg-orange-50',
    critical: 'border-red-200 bg-red-50',
  };

  const classes = [
    'rounded-lg p-4 lg:p-5 text-base shadow-sm hover:shadow-md transition-shadow border',
    priorityClasses[priority],
    onClick ? 'cursor-pointer' : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className={classes} onClick={onClick}>
      <div className="flex items-start gap-4">
        {/* Icon */}
        {icon && (
          <div className="text-yellow-600 mt-1 flex-shrink-0">
            {icon}
          </div>
        )}
        
        {/* Content */}
        <div className="flex-1">
          <p className="text-gray-800 font-medium leading-relaxed">{text}</p>
        </div>
        
        {/* Dismiss button */}
        {dismissible && onDismiss && (
          <div className="flex-shrink-0">
            <CloseButton 
              onClick={(e) => {
                e?.stopPropagation();
                onDismiss();
              }}
              variant="default"
              size="sm"
              title="Dismiss"
            />
          </div>
        )}
      </div>
    </div>
  );
};
