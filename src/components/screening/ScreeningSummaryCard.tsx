import React from 'react';
import {
  ShieldAlert,
  ShieldCheck,
  Briefcase,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  User,
  FileCheck2,
} from 'lucide-react';
import { CompleteScreeningData } from '../../data/screeningData';
import { RiskBadge } from '../common/RiskBadge';
import { StatusBadge } from '../common/StatusBadge';

interface ScreeningSummaryCardProps {
  data: CompleteScreeningData;
  onCreateCase: () => void;
  onMarkSafe: () => void;
}

export const ScreeningSummaryCard: React.FC<ScreeningSummaryCardProps> = ({
  data,
  onCreateCase,
  onMarkSafe,
}) => {
  return (
    <div
      id="screening-result-summary"
      className="p-6 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-lg dark:shadow-xl space-y-6"
    >
      {/* Header Info */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div className="flex items-center gap-3.5">
          <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-blue-600 dark:text-blue-400">
            <User className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">{data.identity.fullName}</h3>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                ({data.identity.identityId})
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              DOB: <span className="text-slate-800 dark:text-slate-200 font-mono">{data.identity.dob}</span> |{' '}
              {data.identity.documentType}:{' '}
              <span className="text-slate-800 dark:text-slate-200 font-mono">{data.identity.documentNumber}</span> |{' '}
              Nationality: <span className="text-slate-800 dark:text-slate-200">{data.identity.nationality}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <RiskBadge
            level={data.overallRisk.level}
            score={data.overallRisk.score}
            size="lg"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Results Table (All checks in one table) */}
        <div className="lg:col-span-7 space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-2">
            <FileCheck2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            Consolidated 6-Check Pipeline Results
          </h4>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-50/50 dark:bg-slate-950/60">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950 text-slate-600 dark:text-slate-400 font-semibold uppercase tracking-wider">
                  <th className="px-4 py-2.5">Verification Check</th>
                  <th className="px-4 py-2.5">Outcome</th>
                  <th className="px-4 py-2.5">Confidence / Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800/60">
                {data.steps.slice(0, 6).map((step) => (
                  <tr key={step.id} className="hover:bg-slate-100/60 dark:hover:bg-slate-900/60">
                    <td className="px-4 py-2.5 font-semibold text-slate-800 dark:text-slate-200">
                      {step.name}
                    </td>
                    <td className="px-4 py-2.5">
                      <StatusBadge status={step.status} size="sm" />
                    </td>
                    <td className="px-4 py-2.5 font-mono text-slate-700 dark:text-slate-300 font-medium">
                      {step.score}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Risk Summary + Top 3 Reasons */}
        <div className="lg:col-span-5 space-y-3 flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-2 mb-2">
              <AlertTriangle className="w-4 h-4 text-amber-500 dark:text-amber-400" />
              Primary Risk Indicators
            </h4>

            <div className="space-y-2">
              {data.overallRisk.topReasons.map((reason, idx) => (
                <div
                  key={idx}
                  className="p-2.5 rounded-lg bg-rose-50/70 dark:bg-slate-950/80 border border-rose-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 flex items-start gap-2 leading-snug"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-1.5 shrink-0" />
                  <span>{reason}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 pt-3 border-t border-slate-200 dark:border-slate-800">
            <button
              onClick={onMarkSafe}
              className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>Mark Safe (Override)</span>
            </button>
            <button
              onClick={onCreateCase}
              className="flex-1 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-md dark:shadow-lg dark:shadow-blue-900/50 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Briefcase className="w-4 h-4 text-white" />
              <span>Create Investigation Case</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
