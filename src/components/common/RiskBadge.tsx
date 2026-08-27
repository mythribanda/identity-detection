import React from 'react';
import { RiskLevel } from '../../types';

interface RiskBadgeProps {
  level: RiskLevel | string;
  score?: number;
  showScore?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const RiskBadge: React.FC<RiskBadgeProps> = ({
  level,
  score,
  showScore = true,
  size = 'md',
  className = '',
}) => {
  const normLevel = (level || 'LOW').toUpperCase();

  const getStyle = () => {
    switch (normLevel) {
      case 'CRITICAL':
        return 'bg-red-50 dark:bg-rose-950/80 text-red-700 dark:text-rose-300 border-red-300 dark:border-rose-600/60 ring-1 ring-red-500/20';
      case 'HIGH':
        return 'bg-red-50 dark:bg-red-950/80 text-red-700 dark:text-red-300 border-red-200 dark:border-red-500/60 ring-1 ring-red-500/20';
      case 'MEDIUM':
        return 'bg-amber-50 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-500/50 ring-1 ring-amber-500/20';
      case 'LOW':
      default:
        return 'bg-green-50 dark:bg-emerald-950/80 text-green-700 dark:text-emerald-300 border-green-200 dark:border-emerald-500/50 ring-1 ring-emerald-500/20';
    }
  };

  const getDotStyle = () => {
    switch (normLevel) {
      case 'CRITICAL':
        return 'bg-red-600 dark:bg-rose-400 animate-pulse';
      case 'HIGH':
        return 'bg-red-600 dark:bg-red-400';
      case 'MEDIUM':
        return 'bg-amber-500 dark:bg-amber-400';
      case 'LOW':
      default:
        return 'bg-green-600 dark:bg-emerald-400';
    }
  };

  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'text-xs px-2 py-0.5 gap-1.5 font-medium';
      case 'lg':
        return 'text-sm px-3.5 py-1.5 gap-2 font-semibold';
      case 'md':
      default:
        return 'text-xs px-2.5 py-1 gap-1.5 font-medium';
    }
  };

  return (
    <span
      id={`risk-badge-${normLevel.toLowerCase()}`}
      className={`inline-flex items-center rounded-md border tracking-wide whitespace-nowrap uppercase ${getStyle()} ${getSizeClasses()} ${className}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${getDotStyle()}`} />
      <span>{normLevel} RISK</span>
      {showScore && score !== undefined && (
        <span className="font-mono opacity-90 pl-1 border-l border-current/30 text-[11px]">
          {score}/100
        </span>
      )}
    </span>
  );
};
