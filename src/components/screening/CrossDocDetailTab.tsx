import React from 'react';
import {
  CopyCheck,
  AlertTriangle,
  CheckCircle2,
  FileSpreadsheet,
  ShieldAlert,
  ShieldCheck,
  FileText,
  Lock,
} from 'lucide-react';
import { CompleteScreeningData, DEMO_FAKE_PASSPORT, DEMO_REAL_DRIVING_LICENSE, DEMO_CROSS_DOCUMENT_VERIFICATION } from '../../data/screeningData';

interface CrossDocDetailTabProps {
  data: CompleteScreeningData['crossDoc'];
}

export const CrossDocDetailTab: React.FC<CrossDocDetailTabProps> = ({ data }) => {
  const { comparison } = DEMO_CROSS_DOCUMENT_VERIFICATION;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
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
              Cross-referencing Presented Passport against Verified State Reference Driving Licence
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="px-3 py-1 rounded bg-amber-100 dark:bg-amber-950/80 border border-amber-300 dark:border-amber-700/80 text-amber-800 dark:text-amber-300 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
            Overall: {comparison.overallResult}
          </span>
        </div>
      </div>

      {/* Cross-Verification Status Badges */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Name Match</span>
          <span className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300 mt-0.5 block">{comparison.nameMatch}</span>
        </div>
        <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">DOB Match</span>
          <span className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300 mt-0.5 block">{comparison.dateOfBirthMatch}</span>
        </div>
        <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Face Match</span>
          <span className="text-xs font-mono font-bold text-amber-600 dark:text-amber-400 mt-0.5 block">{comparison.faceMatch}</span>
        </div>
        <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Authenticity</span>
          <span className="text-xs font-mono font-bold text-rose-600 dark:text-rose-400 mt-0.5 block">{comparison.documentAuthenticity}</span>
        </div>
        <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-center col-span-2 sm:col-span-1">
          <span className="text-[10px] font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider block">Overall Action</span>
          <span className="text-xs font-mono font-bold text-amber-800 dark:text-amber-300 mt-0.5 block">{comparison.overallResult}</span>
        </div>
      </div>

      {/* Side-by-Side Document Previews */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Document 1: Fake Passport (Presented) */}
        <div className="p-4 rounded-xl border border-rose-200 dark:border-rose-900/60 bg-white dark:bg-slate-900 space-y-3 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-rose-500" />
              <h5 className="text-xs font-bold uppercase tracking-wider text-rose-700 dark:text-rose-300">
                Presented Document (Fake Passport)
              </h5>
            </div>
            <span className="px-2 py-0.5 rounded bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 text-[10px] font-bold uppercase">
              {DEMO_FAKE_PASSPORT.verification.status}
            </span>
          </div>

          <div className="w-full h-48 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-950 flex items-center justify-center">
            <img
              src={DEMO_FAKE_PASSPORT.image}
              alt="Fake Passport"
              className="w-full h-full object-contain"
            />
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-2 rounded bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800">
              <span className="text-[10px] text-slate-500 block">Name:</span>
              <span className="font-mono font-bold text-slate-900 dark:text-slate-100">{DEMO_FAKE_PASSPORT.fullName}</span>
            </div>
            <div className="p-2 rounded bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800">
              <span className="text-[10px] text-slate-500 block">Passport No (Synthetic):</span>
              <span className="font-mono font-bold text-rose-600 dark:text-rose-400">{DEMO_FAKE_PASSPORT.passportNumber}</span>
            </div>
            <div className="p-2 rounded bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800">
              <span className="text-[10px] text-slate-500 block">Date of Birth:</span>
              <span className="font-mono font-bold text-rose-600 dark:text-rose-400">{DEMO_FAKE_PASSPORT.dateOfBirth}</span>
            </div>
            <div className="p-2 rounded bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800">
              <span className="text-[10px] text-slate-500 block">Authenticity Score:</span>
              <span className="font-mono font-bold text-rose-600 dark:text-rose-400">{DEMO_FAKE_PASSPORT.verification.authenticityScore}/100</span>
            </div>
          </div>
        </div>

        {/* Document 2: Real Telangana Driving Licence (Reference) */}
        <div className="p-4 rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-white dark:bg-slate-900 space-y-3 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <h5 className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                Reference Document (Telangana DL)
              </h5>
            </div>
            <span className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold uppercase">
              {DEMO_REAL_DRIVING_LICENSE.verification.status}
            </span>
          </div>

          <div className="w-full h-48 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-950 flex items-center justify-center">
            <img
              src={DEMO_REAL_DRIVING_LICENSE.image}
              alt="Real Telangana Driving Licence"
              className="w-full h-full object-contain"
            />
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-2 rounded bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800">
              <span className="text-[10px] text-slate-500 block">Holder Name:</span>
              <span className="font-mono font-bold text-slate-900 dark:text-slate-100">
                {DEMO_REAL_DRIVING_LICENSE.holderName}
              </span>
            </div>
            <div className="p-2 rounded bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800">
              <span className="text-[10px] text-slate-500 block">Licence No:</span>
              <span className="font-mono font-bold text-slate-900 dark:text-slate-100">
                {DEMO_REAL_DRIVING_LICENSE.licenseNumber}
              </span>
            </div>
            <div className="p-2 rounded bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800">
              <span className="text-[10px] text-slate-500 block">Father / Guardian:</span>
              <span className="font-mono font-bold text-slate-900 dark:text-slate-100">
                {DEMO_REAL_DRIVING_LICENSE.fatherOrGuardianName}
              </span>
            </div>
            <div className="p-2 rounded bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800">
              <span className="text-[10px] text-slate-500 block">Issuing Authority:</span>
              <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
                {DEMO_REAL_DRIVING_LICENSE.issuingAuthority}
              </span>
            </div>
            <div className="p-2 rounded bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 col-span-2">
              <span className="text-[10px] text-slate-500 block">Registered Address:</span>
              <span className="font-mono text-[11px] text-slate-700 dark:text-slate-300">
                {DEMO_REAL_DRIVING_LICENSE.address}
              </span>
            </div>
          </div>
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
                <th className="px-4 py-3">Document 2 (Reference Telangana DL)</th>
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

