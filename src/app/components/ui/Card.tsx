/**
 * Card Component - Reusable container with consistent styling
 */

import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'blue' | 'yellow' | 'gray' | 'green' | 'red';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  shadow?: 'none' | 'sm' | 'md' | 'lg';
  border?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  variant = 'default',
  padding = 'md',
  shadow = 'sm',
  border = false,
}) => {
  const baseClasses = "rounded-lg";
  
  const variantClasses = {
    default: "bg-white",
    blue: "bg-blue-50",
    yellow: "bg-yellow-50", 
    gray: "bg-gray-100",
    green: "bg-green-50",
    red: "bg-red-50",
  };
  
  const paddingClasses = {
    none: "",
    sm: "px-3 lg:px-4 py-2 lg:px-3",
    md: "p-4 lg:p-5",
    lg: "p-5 lg:p-6",
  };

  const shadowClasses = {
    none: "",
    sm: "shadow-sm",
    md: "shadow-md",
    lg: "shadow-lg",
  };

  const borderClasses = {
    default: border ? "border border-gray-200" : "",
    blue: border ? "border border-blue-200" : "",
    yellow: border ? "border border-yellow-200" : "",
    gray: border ? "border border-gray-300" : "",
    green: border ? "border border-green-200" : "",
    red: border ? "border border-red-200" : "",
  };

  const classes = [
    baseClasses,
    variantClasses[variant],
    paddingClasses[padding],
    shadowClasses[shadow],
    borderClasses[variant],
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className={classes}>
      {children}
    </div>
  );
};
