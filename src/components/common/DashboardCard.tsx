import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface DashboardCardProps {
  label: string;
  value: string | number;
  change?: string;
  isPositive?: boolean;
  trend?: string;
  subtext?: string;
  icon?: React.ReactNode;
  variant?: 'default' | 'danger' | 'warning' | 'success';
}

export const DashboardCard: React.FC<DashboardCardProps> = ({
  label,
  value,
  change,
  isPositive = true,
  trend,
  subtext,
  icon,
  variant = 'default',
}) => {
  const getCardBorder = () => {
    switch (variant) {
      case 'danger':
        return 'border-red-200 dark:border-rose-900/50 bg-red-50/40 dark:bg-slate-900/90 hover:border-red-300 dark:hover:border-rose-700/60';
      case 'warning':
        return 'border-amber-200 dark:border-amber-900/50 bg-amber-50/40 dark:bg-slate-900/90 hover:border-amber-300 dark:hover:border-amber-700/60';
      case 'success':
        return 'border-green-200 dark:border-emerald-900/50 bg-green-50/40 dark:bg-slate-900/90 hover:border-green-300 dark:hover:border-emerald-700/60';
      default:
        return 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 hover:border-slate-300 dark:hover:border-slate-700';
    }
  };

  return (
    <div
      id={`dash-card-${label.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
      className={`rounded-xl border p-5 transition-all shadow-sm ${getCardBorder()}`}
    >
      <div className="flex items-start justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {label}
        </span>
        {icon && <div className="text-slate-600 dark:text-slate-400 p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800/80">{icon}</div>}
      </div>

      <div className="mt-3 flex items-baseline gap-2">
        <span className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 font-mono">
          {value}
        </span>
        {change && (
          <span
            className={`inline-flex items-center text-xs font-medium px-1.5 py-0.5 rounded ${
              isPositive
                ? 'text-emerald-700 dark:text-emerald-400 bg-green-100 dark:bg-emerald-950/60'
                : 'text-rose-700 dark:text-rose-400 bg-red-100 dark:bg-rose-950/60'
            }`}
          >
            {isPositive ? (
              <ArrowUpRight className="w-3 h-3 mr-0.5" />
            ) : (
              <ArrowDownRight className="w-3 h-3 mr-0.5" />
            )}
            {change}
          </span>
        )}
      </div>

      {(trend || subtext) && (
        <div className="mt-2.5 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800/60 pt-2">
          {trend && <span className="font-medium text-slate-700 dark:text-slate-300">{trend}</span>}
          {subtext && <span className="text-slate-400 dark:text-slate-500 text-[11px]">{subtext}</span>}
        </div>
      )}
    </div>
  );
};
