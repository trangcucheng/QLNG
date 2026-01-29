'use client';

import React from 'react';

type StatCardProps = {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: React.ReactNode;
  variant?: 'blue' | 'green' | 'purple' | 'orange' | 'red' | 'gray';
  trend?: {
    value: number;
    isPositive: boolean;
  };
};

const variantStyles = {
  blue: {
    bg: 'bg-blue-light-50 dark:bg-blue-light-950',
    iconBg: 'bg-brand-500',
    text: 'text-brand-600 dark:text-brand-400',
    titleText: 'text-gray-600 dark:text-gray-400',
  },
  green: {
    bg: 'bg-success-50 dark:bg-success-950',
    iconBg: 'bg-success-500',
    text: 'text-success-600 dark:text-success-400',
    titleText: 'text-gray-600 dark:text-gray-400',
  },
  purple: {
    bg: 'bg-purple-50 dark:bg-purple-950',
    iconBg: 'bg-theme-purple-500',
    text: 'text-purple-600 dark:text-purple-400',
    titleText: 'text-gray-600 dark:text-gray-400',
  },
  orange: {
    bg: 'bg-orange-50 dark:bg-orange-950',
    iconBg: 'bg-orange-500',
    text: 'text-orange-600 dark:text-orange-400',
    titleText: 'text-gray-600 dark:text-gray-400',
  },
  red: {
    bg: 'bg-error-50 dark:bg-error-950',
    iconBg: 'bg-error-500',
    text: 'text-error-600 dark:text-error-400',
    titleText: 'text-gray-600 dark:text-gray-400',
  },
  gray: {
    bg: 'bg-gray-50 dark:bg-gray-800',
    iconBg: 'bg-gray-500',
    text: 'text-gray-700 dark:text-gray-300',
    titleText: 'text-gray-600 dark:text-gray-400',
  },
};

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  icon,
  variant = 'blue',
  trend,
}) => {
  const styles = variantStyles[variant];

  return (
    <div className="bg-white dark:bg-gray-dark rounded-xl p-6 shadow-theme-sm border border-gray-200 dark:border-gray-700">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className={`text-sm font-medium ${styles.titleText} mb-2`}>
            {title}
          </p>
          <div className="flex items-baseline gap-2">
            <h3 className={`text-3xl font-bold ${styles.text}`}>{value}</h3>
            {trend && (
              <span
                className={`text-sm font-medium ${
                  trend.isPositive
                    ? 'text-success-600 dark:text-success-400'
                    : 'text-error-600 dark:text-error-400'
                }`}
              >
                {trend.isPositive ? '↑' : '↓'} {Math.abs(trend.value)}%
              </span>
            )}
          </div>
          {subtitle && (
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
              {subtitle}
            </p>
          )}
        </div>
        {icon && (
          <div
            className={`${styles.iconBg} rounded-lg p-3 text-white flex items-center justify-center`}
          >
            {icon}
          </div>
        )}
      </div>
    </div>
  );
};
