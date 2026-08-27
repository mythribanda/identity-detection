import React from 'react';
import { CheckCircle2, AlertTriangle, XCircle, Clock, ShieldAlert } from 'lucide-react';
import { CheckStatus } from '../../types';

interface StatusBadgeProps {
  status: CheckStatus | 'APPROVED' | 'REJECTED' | 'ESCALATED' | 'UNDER_REVIEW' | 'CLOSED' | 'ACTIVE' | 'DISABLED' | 'SUSPENDED' | 'VERIFIED' | 'SUSPICIOUS' | 'FLAGGED' | string;
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  size = 'md',
  showIcon = true,
  className = '',
}) => {
  const norm = (status || '').toUpperCase();

  const getStyleAndIcon = () => {
    switch (norm) {
      case 'PASS':
      case 'APPROVED':
      case 'VERIFIED':
      case 'ACTIVE':
      case 'REAL':
        return {
          classes: 'bg-green-50 dark:bg-emerald-950/60 text-green-700 dark:text-emerald-300 border-green-200 dark:border-emerald-600/50',
          icon: <CheckCircle2 className="w-3.5 h-3.5 text-green-600 dark:text-emerald-400" />,
          label: norm === 'PASS' ? 'Passed' : norm,
        };
      case 'WARNING':
      case 'UNDER_REVIEW':
      case 'SUSPICIOUS':
      case 'PENDING':
      case 'POSSIBLE MATCH':
        return {
          classes: 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-500/50',
          icon: <AlertTriangle className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />,
          label: norm === 'UNDER_REVIEW' ? 'Under Review' : norm === 'WARNING' ? 'Warning' : norm,
        };
      case 'FAIL':
      case 'REJECTED':
      case 'FLAGGED':
      case 'DISABLED':
      case 'SPOOF_DETECTED':
      case 'NO MATCH':
        return {
          classes: 'bg-red-50 dark:bg-rose-950/60 text-red-700 dark:text-rose-300 border-red-200 dark:border-rose-600/50',
          icon: <XCircle className="w-3.5 h-3.5 text-red-600 dark:text-rose-400" />,
          label: norm === 'FAIL' ? 'Failed' : norm,
        };
      case 'ESCALATED':
        return {
          classes: 'bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-500/50',
          icon: <ShieldAlert className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400 animate-pulse" />,
          label: 'Escalated',
        };
      case 'RUNNING':
        return {
          classes: 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/50',
          icon: <Clock className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 animate-spin" />,
          label: 'Processing',
        };
      default:
        return {
          classes: 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700',
          icon: <Clock className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />,
          label: norm,
        };
    }
  };

  const { classes, icon, label } = getStyleAndIcon();

  const sizeClasses =
    size === 'sm'
      ? 'text-[11px] px-2 py-0.5 gap-1 font-medium'
      : size === 'lg'
      ? 'text-xs px-3 py-1.5 gap-1.5 font-semibold'
      : 'text-xs px-2.5 py-1 gap-1.5 font-medium';

  return (
    <span
      id={`status-badge-${norm.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
      className={`inline-flex items-center rounded-md border tracking-wide whitespace-nowrap ${classes} ${sizeClasses} ${className}`}
    >
      {showIcon && icon}
      <span>{label}</span>
    </span>
  );
};
