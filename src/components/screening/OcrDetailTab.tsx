import React from 'react';
import { FileText, AlertTriangle, CheckCircle2, Shield } from 'lucide-react';
import { CompleteScreeningData } from '../../data/screeningData';

interface OcrDetailTabProps {
  data: CompleteScreeningData['ocr'];
}

export const OcrDetailTab: React.FC<OcrDetailTabProps> = ({ data }) => {
  return (
    <div className="space-y-6">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-950/80 border border-blue-200 dark:border-blue-800/60 text-blue-600 dark:text-blue-400">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Optical Character Recognition & MRZ Parser
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Bi-directional multi-engine character extraction (Tesseract + Custom Neural OCR)
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <span className="text-xs text-slate-500 dark:text-slate-400 block">OCR Confidence</span>
            <span className="text-base font-bold font-mono text-amber-600 dark:text-amber-400">
              {data.overallConfidence}%
            </span>
          </div>
          <span className="px-2.5 py-1 rounded bg-amber-100 dark:bg-amber-950/80 border border-amber-300 dark:border-amber-800/60 text-amber-800 dark:text-amber-300 text-xs font-semibold">
            Warning: Parity Mismatch
          </span>
        </div>
      </div>

      {/* MRZ Segment Box */}
      <div className="p-4 rounded-xl bg-slate-900 dark:bg-slate-950 border border-slate-800/90 font-mono text-slate-100">
        <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
          <span className="uppercase tracking-wider font-semibold text-slate-300">
            Raw Machine Readable Zone (MRZ 2-Line Format)
          </span>
          <span className="text-[11px] text-amber-400 flex items-center gap-1">
            <AlertTriangle className="w-3.5 h-3.5" /> Parity bit checksum fail on line 2
          </span>
        </div>
        <div className="p-3 bg-slate-950 rounded-lg text-xs tracking-widest text-emerald-400 overflow-x-auto space-y-1 select-all border border-slate-800">
          <div>{data?.mrzLine1 || 'P<INDMEHMOOD<<TARIQ<<<<<<<<<<<<<<<<<<<<<<<<<<<'}</div>
          <div>
            {data?.mrzLine2 ? (
              <>
                {data.mrzLine2.substring(0, Math.min(13, data.mrzLine2.length))}
                {data.mrzLine2.length > 13 && (
                  <span className="bg-amber-950 text-amber-300 px-1 py-0.5 rounded border border-amber-600 underline">
                    {data.mrzLine2.substring(13, Math.min(21, data.mrzLine2.length))}
                  </span>
                )}
                {data.mrzLine2.length > 21 && data.mrzLine2.substring(21)}
              </>
            ) : (
              'Z8891240<2IND8804128M3104118<<<<<<<<<<<<<<04'
            )}
          </div>
        </div>
      </div>

      {/* Extracted Fields Table */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h5 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
            Extracted Fields vs Submission Form Comparison
          </h5>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Highlighting mismatches in amber
          </span>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-white dark:bg-slate-900/90 shadow-sm">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/80 text-slate-600 dark:text-slate-400 uppercase tracking-wider font-semibold">
                <th className="px-4 py-3">Document Field</th>
                <th className="px-4 py-3">OCR Extracted Value</th>
                <th className="px-4 py-3">Input Form Value</th>
                <th className="px-4 py-3">Confidence</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800/60 font-sans">
              {data.extractedFields.map((field, idx) => (
                <tr
                  key={idx}
                  className={`transition-colors ${
                    field.isMismatch
                      ? 'bg-amber-50/70 dark:bg-amber-950/20 hover:bg-amber-100/70 dark:hover:bg-amber-950/30'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                  }`}
                >
                  <td className="px-4 py-3 font-semibold text-slate-800 dark:text-slate-200">
                    {field.fieldName}
                  </td>
                  <td className="px-4 py-3 font-mono text-slate-700 dark:text-slate-300">
                    {field.documentValue}
                  </td>
                  <td className="px-4 py-3 font-mono text-slate-700 dark:text-slate-300">
                    {field.inputFormValue}
                  </td>
                  <td className="px-4 py-3 font-mono">
                    <span
                      className={`font-semibold ${
                        field.confidence < 85
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-emerald-600 dark:text-emerald-400'
                      }`}
                    >
                      {field.confidence}%
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {field.isMismatch ? (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 dark:text-amber-400 bg-amber-100 dark:bg-amber-950/80 px-2 py-0.5 rounded border border-amber-300 dark:border-amber-700/60">
                        <AlertTriangle className="w-3 h-3" /> Mismatch
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-300 dark:border-emerald-700/60">
                        <CheckCircle2 className="w-3 h-3" /> Match
                      </span>
                    )}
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
