/**
 * SectionHeader Component - Reusable section header with title, icon, and actions
 */

import React from 'react';

interface SectionHeaderProps {
  title: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
  variant?: 'default' | 'blue' | 'yellow' | 'gray' | 'green' | 'red';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  icon,
  action,
  className = '',
  variant = 'default',
}) => {
  const variantClasses = {
    default: 'text-gray-900',
    blue: 'text-blue-800',
    yellow: 'text-yellow-800',
    gray: 'text-gray-900',
    green: 'text-green-800',
    red: 'text-red-800',
  };

  const classes = [
    'flex items-center justify-between mb-4 lg:mb-5',
    variantClasses[variant],
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className={classes}>
      <h3 className="font-bold flex items-center gap-3 text-lg">
        {icon && <span className="w-6 h-6 flex items-center justify-center">{icon}</span>}
        {title}
      </h3>
      {action && <div>{action}</div>}
    </div>
  );
};
