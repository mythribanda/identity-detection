import React from 'react';
import { ShieldCheck, CheckCircle2, AlertTriangle, XCircle, FileCheck } from 'lucide-react';
import { CompleteScreeningData } from '../../data/screeningData';

interface DocValidationDetailTabProps {
  data: CompleteScreeningData['docValidation'];
}

export const DocValidationDetailTab: React.FC<DocValidationDetailTabProps> = ({ data }) => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-rose-100 dark:bg-rose-950/80 border border-rose-200 dark:border-rose-800/60 text-rose-600 dark:text-rose-400">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Government Document Standards & Security Feature Verification
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              ICAO 9303, Guilloche micro-patterns, security hologram & checksum audits
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded bg-rose-100 dark:bg-rose-950/80 border border-rose-300 dark:border-rose-800/60 text-rose-800 dark:text-rose-300 text-xs font-bold uppercase">
            Overall: Failed Security Verification
          </span>
        </div>
      </div>

      {/* Checks List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {data.checks.map((check) => {
          const getStatusDetails = () => {
            switch (check.status) {
              case 'PASS':
                return {
                  badge: 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-600/60',
                  icon: <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
                  border: 'border-slate-200 dark:border-slate-800 hover:border-emerald-300 dark:hover:border-emerald-900/60 bg-white dark:bg-slate-900/80',
                  label: 'PASS',
                };
              case 'WARNING':
                return {
                  badge: 'bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-600/60',
                  icon: <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" />,
                  border: 'border-amber-300 dark:border-amber-900/40 bg-amber-50/30 dark:bg-slate-900/90',
                  label: 'WARNING',
                };
              case 'FAIL':
              default:
                return {
                  badge: 'bg-rose-100 dark:bg-rose-950/80 text-rose-800 dark:text-rose-300 border-rose-300 dark:border-rose-600/60',
                  icon: <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400" />,
                  border: 'border-rose-300 dark:border-rose-900/60 bg-rose-50/30 dark:bg-slate-900/90',
                  label: 'FAIL',
                };
            }
          };

          const s = getStatusDetails();

          return (
            <div
              key={check.id}
              className={`p-4 rounded-xl border transition-all ${s.border}`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div>{s.icon}</div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-900 dark:text-slate-100">{check.name}</h5>
                    <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider">
                      {check.category}
                    </span>
                  </div>
                </div>

                <span
                  className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded border font-mono ${s.badge}`}
                >
                  {s.label}
                </span>
              </div>

              <p className="mt-2.5 text-xs text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-950/60 p-2.5 rounded-lg border border-slate-200 dark:border-slate-800/80 leading-relaxed">
                {check.reason}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
