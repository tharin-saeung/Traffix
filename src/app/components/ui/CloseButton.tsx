/**
 * CloseButton Component - Reusable close/delete button
 */

import React from 'react';
import { X } from 'lucide-react';

interface CloseButtonProps {
  onClick: (e?: React.MouseEvent) => void;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'danger' | 'warning';
  className?: string;
  title?: string;
  disabled?: boolean;
}

export const CloseButton: React.FC<CloseButtonProps> = ({
  onClick,
  size = 'md',
  variant = 'default',
  className = '',
  title = 'Close',
  disabled = false,
}) => {
  const sizeClasses = {
    sm: 'w-4 h-4 p-0.5',
    md: 'w-5 h-5 p-1',
    lg: 'w-6 h-6 p-1.5',
  };

  const variantClasses = {
    default: 'text-gray-400 hover:text-gray-600',
    danger: 'text-gray-400 hover:text-red-500',
    warning: 'text-gray-400 hover:text-yellow-500',
  };

  const iconSizes = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  const classes = [
    'rounded-full transition-colors cursor-pointer flex items-center justify-center',
    sizeClasses[size],
    variantClasses[variant],
    disabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-100',
    className,
  ].filter(Boolean).join(' ');

  return (
    <button
      onClick={!disabled ? (e) => onClick(e) : undefined}
      className={classes}
      title={title}
      disabled={disabled}
    >
      <X className={iconSizes[size]} />
    </button>
  );
};
