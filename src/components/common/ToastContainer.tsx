import React from 'react';
import { CheckCircle2, AlertTriangle, AlertCircle, Info, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => {
        const getStyle = () => {
          switch (toast.type) {
            case 'success':
              return {
                bg: 'bg-white dark:bg-slate-900 border-green-300 dark:border-emerald-500/60 text-slate-900 dark:text-slate-100',
                icon: <CheckCircle2 className="w-4 h-4 text-green-600 dark:text-emerald-400 shrink-0" />,
              };
            case 'error':
              return {
                bg: 'bg-white dark:bg-slate-900 border-red-300 dark:border-rose-500/60 text-slate-900 dark:text-slate-100',
                icon: <AlertCircle className="w-4 h-4 text-red-600 dark:text-rose-400 shrink-0" />,
              };
            case 'warning':
              return {
                bg: 'bg-white dark:bg-slate-900 border-amber-300 dark:border-amber-500/60 text-slate-900 dark:text-slate-100',
                icon: <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />,
              };
            case 'info':
            default:
              return {
                bg: 'bg-white dark:bg-slate-900 border-blue-300 dark:border-blue-500/60 text-slate-900 dark:text-slate-100',
                icon: <Info className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />,
              };
          }
        };

        const { bg, icon } = getStyle();

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start gap-3 p-3.5 rounded-xl border shadow-xl ${bg} animate-in slide-in-from-bottom-2 duration-200`}
          >
            <div className="mt-0.5">{icon}</div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-slate-900 dark:text-slate-100">{toast.title}</p>
              <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">{toast.message}</p>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-0.5 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
