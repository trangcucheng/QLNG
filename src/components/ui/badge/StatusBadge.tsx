'use client';

import React from 'react';

type StatusBadgeProps = {
  label: string;
  variant: 'blue' | 'green' | 'purple' | 'orange' | 'red' | 'gray' | 'yellow';
  size?: 'sm' | 'md' | 'lg';
  withDot?: boolean;
};

const variantStyles = {
  blue: 'bg-blue-light-100 text-blue-light-700 dark:bg-blue-light-900 dark:text-blue-light-300',
  green: 'bg-success-100 text-success-700 dark:bg-success-900 dark:text-success-300',
  purple: 'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300',
  orange: 'bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300',
  red: 'bg-error-100 text-error-700 dark:bg-error-900 dark:text-error-300',
  gray: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300',
  yellow: 'bg-warning-100 text-warning-700 dark:bg-warning-900 dark:text-warning-300',
};

const dotColors = {
  blue: 'bg-blue-light-500',
  green: 'bg-success-500',
  purple: 'bg-purple-500',
  orange: 'bg-orange-500',
  red: 'bg-error-500',
  gray: 'bg-gray-500',
  yellow: 'bg-warning-500',
};

const sizeStyles = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-1 text-sm',
  lg: 'px-3 py-1.5 text-base',
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  label,
  variant,
  size = 'sm',
  withDot = false,
}) => {
  return (
    <span
      className={`inline-flex items-center gap-1.5 font-medium rounded-full ${variantStyles[variant]} ${sizeStyles[size]}`}
    >
      {withDot && (
        <span className={`w-1.5 h-1.5 rounded-full ${dotColors[variant]}`} />
      )}
      {label}
    </span>
  );
};
