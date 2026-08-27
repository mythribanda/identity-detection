import React from 'react';
import { CopyCheck, AlertTriangle, CheckCircle2, FileSpreadsheet } from 'lucide-react';
import { CompleteScreeningData } from '../../data/screeningData';

interface CrossDocDetailTabProps {
  data: CompleteScreeningData['crossDoc'];
}

export const CrossDocDetailTab: React.FC<CrossDocDetailTabProps> = ({ data }) => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-rose-100 dark:bg-rose-950/80 border border-rose-200 dark:border-rose-800/60 text-rose-600 dark:text-rose-400">
            <CopyCheck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Inter-Governmental Cross-Document Reconciliation
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Comparing Presented Passport against National Registry & State Transport Driving License
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="px-3 py-1 rounded bg-rose-100 dark:bg-rose-950/80 border border-rose-300 dark:border-rose-700/80 text-rose-800 dark:text-rose-300 text-xs font-bold uppercase tracking-wider">
            {data.mismatchCount} Discrepancies Detected
          </span>
        </div>
      </div>

      {/* Comparison Table */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-white dark:bg-slate-900 shadow-sm">
        <div className="px-4 py-3 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileSpreadsheet className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              Multi-Source Record Comparison Matrix
            </span>
          </div>
          <span className="text-xs text-rose-600 dark:text-rose-400 font-medium">
            Red rows indicate critical cross-record conflicts
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-950/80 text-slate-600 dark:text-slate-400 uppercase tracking-wider font-semibold">
                <th className="px-4 py-3">Attribute Field</th>
                <th className="px-4 py-3">Document 1 (Presented Passport)</th>
                <th className="px-4 py-3">Document 2 (National DL Record)</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Forensic Assessment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800 font-sans">
              {data.comparisons.map((item, idx) => (
                <tr
                  key={idx}
                  className={`transition-colors ${
                    item.isMismatch
                      ? 'bg-rose-50/70 dark:bg-rose-950/30 hover:bg-rose-100/60 dark:hover:bg-rose-950/40'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                  }`}
                >
                  <td className="px-4 py-3.5 font-bold text-slate-900 dark:text-slate-200">{item.field}</td>
                  <td
                    className={`px-4 py-3.5 font-mono ${
                      item.isMismatch ? 'text-rose-700 dark:text-rose-300 font-bold' : 'text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {item.doc1Value}
                  </td>
                  <td
                    className={`px-4 py-3.5 font-mono ${
                      item.isMismatch ? 'text-rose-700 dark:text-rose-300 font-bold' : 'text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {item.doc2Value}
                  </td>
                  <td className="px-4 py-3.5">
                    {item.isMismatch ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-800 dark:text-rose-300 bg-rose-100 dark:bg-rose-950/90 px-2 py-0.5 rounded border border-rose-300 dark:border-rose-600 uppercase">
                        <AlertTriangle className="w-3 h-3 text-rose-600 dark:text-rose-400" /> Conflict
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-950/90 px-2 py-0.5 rounded border border-emerald-300 dark:border-emerald-600 uppercase">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600 dark:text-emerald-400" /> Validated
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3.5 text-xs text-slate-600 dark:text-slate-300">
                    <span
                      className={
                        item.isMismatch
                          ? 'text-rose-700 dark:text-rose-300 font-medium'
                          : 'text-slate-500 dark:text-slate-400'
                      }
                    >
                      {item.notes}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
