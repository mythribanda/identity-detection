import React from 'react';
import {
  FileText,
  ShieldCheck,
  AlertTriangle,
  UserCheck,
  CopyCheck,
  Share2,
  Activity,
  Check,
  AlertCircle,
  X,
  Loader2,
} from 'lucide-react';
import { PipelineStepData, CheckStatus } from '../../types';

interface PipelineStepStripProps {
  steps: PipelineStepData[];
  activeStepId: string;
  onSelectStep: (stepId: string) => void;
  processingStepIndex: number; // -1 if not running, 0..6 if running
}

const ICONS_MAP: Record<string, React.ReactNode> = {
  FileText: <FileText className="w-4 h-4" />,
  ShieldCheck: <ShieldCheck className="w-4 h-4" />,
  AlertTriangle: <AlertTriangle className="w-4 h-4" />,
  UserCheck: <UserCheck className="w-4 h-4" />,
  CopyCheck: <CopyCheck className="w-4 h-4" />,
  Share2: <Share2 className="w-4 h-4" />,
  Activity: <Activity className="w-4 h-4" />,
};

export const PipelineStepStrip: React.FC<PipelineStepStripProps> = ({
  steps,
  activeStepId,
  onSelectStep,
  processingStepIndex,
}) => {
  return (
    <div className="w-full bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 rounded-xl p-3 shadow-sm dark:shadow-md overflow-x-auto">
      <div className="min-w-[760px] grid grid-cols-7 gap-2">
        {steps.map((step, idx) => {
          const isSelected = activeStepId === step.id;
          const isCurrentlyProcessing = processingStepIndex === idx;
          const isPending = processingStepIndex !== -1 && idx > processingStepIndex;
          const isCompleted = processingStepIndex === -1 || idx < processingStepIndex;

          const getStatusBadge = () => {
            if (isCurrentlyProcessing) {
              return (
                <span className="flex items-center gap-1 text-[10px] text-blue-600 dark:text-blue-400 font-medium">
                  <Loader2 className="w-3 h-3 animate-spin" />
                  <span>Scanning</span>
                </span>
              );
            }
            if (isPending) {
              return <span className="text-[10px] text-slate-400 dark:text-slate-500">Queued</span>;
            }

            switch (step.status) {
              case 'PASS':
                return (
                  <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                    <Check className="w-3 h-3" /> Pass ({step.score}%)
                  </span>
                );
              case 'WARNING':
                return (
                  <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-amber-600 dark:text-amber-400">
                    <AlertCircle className="w-3 h-3" /> Warn ({step.score}%)
                  </span>
                );
              case 'FAIL':
              default:
                return (
                  <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-rose-600 dark:text-rose-400">
                    <X className="w-3 h-3" /> Fail ({step.score}%)
                  </span>
                );
            }
          };

          const getCardBorder = () => {
            if (isSelected) {
              return 'border-blue-500 bg-blue-50/80 dark:bg-blue-950/40 ring-1 ring-blue-500';
            }
            if (isCurrentlyProcessing) {
              return 'border-blue-500/80 bg-blue-50/50 dark:bg-slate-800 animate-pulse';
            }
            if (isPending) {
              return 'border-slate-200 dark:border-slate-800/80 bg-slate-50/60 dark:bg-slate-950/40 opacity-50';
            }
            switch (step.status) {
              case 'FAIL':
                return 'border-rose-200 dark:border-rose-900/60 bg-white dark:bg-slate-900 hover:border-rose-400 dark:hover:border-rose-700/80';
              case 'WARNING':
                return 'border-amber-200 dark:border-amber-900/60 bg-white dark:bg-slate-900 hover:border-amber-400 dark:hover:border-amber-700/80';
              case 'PASS':
                return 'border-emerald-200 dark:border-emerald-900/60 bg-white dark:bg-slate-900 hover:border-emerald-400 dark:hover:border-emerald-700/80';
              default:
                return 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900';
            }
          };

          return (
            <button
              key={step.id}
              onClick={() => onSelectStep(step.id)}
              disabled={isPending || isCurrentlyProcessing}
              className={`flex flex-col items-start p-2.5 rounded-lg border text-left transition-all relative ${getCardBorder()} ${
                isPending ? 'cursor-not-allowed' : 'cursor-pointer hover:scale-[1.01]'
              }`}
            >
              {/* Step Number & Icon */}
              <div className="w-full flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                  <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500">0{idx + 1}</span>
                  {ICONS_MAP[step.iconName] || <FileText className="w-4 h-4" />}
                </div>
                {isSelected && (
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400 ring-2 ring-blue-400/40" />
                )}
              </div>

              {/* Step Name */}
              <p className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate w-full mb-1">
                {step.shortName}
              </p>

              {/* Status & Score */}
              <div className="mt-auto">{getStatusBadge()}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
