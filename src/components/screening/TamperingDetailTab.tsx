import React, { useState } from 'react';
import { AlertTriangle, Layers, Eye, ShieldAlert, Sparkles, Cpu } from 'lucide-react';
import { CompleteScreeningData } from '../../data/screeningData';

interface TamperingDetailTabProps {
  data: CompleteScreeningData['tampering'];
  documentImage: string;
}

export const TamperingDetailTab: React.FC<TamperingDetailTabProps> = ({
  data,
  documentImage,
}) => {
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [selectedAnomalyIndex, setSelectedAnomalyIndex] = useState<number | null>(0);

  return (
    <div className="space-y-6">
      {/* Top Banner / Risk Card */}
      <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/80 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-rose-100 dark:bg-rose-900/60 border border-rose-200 dark:border-rose-700/80 text-rose-600 dark:text-rose-300">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              Deep Neural Forensic & Anti-Tampering Engine
              <span className="text-[10px] bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300 border border-rose-300 dark:border-rose-700 px-2 py-0.5 rounded font-mono uppercase">
                Tampering Detected
              </span>
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Multi-scale Error Level Analysis (ELA), frequency domain discrete cosine transform (DCT), & metadata inspection.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 border-t md:border-t-0 md:border-l border-rose-200 dark:border-rose-900/80 pt-3 md:pt-0 md:pl-4">
          <div>
            <span className="text-[11px] text-rose-700 dark:text-rose-300 uppercase tracking-wider block font-semibold">
              Manipulation Probability
            </span>
            <span className="text-3xl font-extrabold font-mono text-rose-600 dark:text-rose-400">
              {data.manipulationProbability}%
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Document Visual Forensic Heatmap */}
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between">
            <h5 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-2">
              <Layers className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              Document Forensics Heatmap & Region Overlay
            </h5>
            <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-950 p-1 rounded-lg border border-slate-200 dark:border-slate-800 text-xs">
              <button
                onClick={() => setShowHeatmap(false)}
                className={`px-2.5 py-1 rounded-md text-xs transition-colors cursor-pointer ${
                  !showHeatmap
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-200 font-semibold shadow-xs'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                Original View
              </button>
              <button
                onClick={() => setShowHeatmap(true)}
                className={`px-2.5 py-1 rounded-md text-xs flex items-center gap-1 transition-colors cursor-pointer ${
                  showHeatmap
                    ? 'bg-rose-100 dark:bg-rose-900/70 text-rose-800 dark:text-rose-200 font-semibold border border-rose-300 dark:border-rose-700/60 shadow-xs'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                Forensic Heatmap
              </button>
            </div>
          </div>

          <div className="relative rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-900 dark:bg-slate-950 overflow-hidden shadow-inner flex items-center justify-center p-4">
            <div className="relative max-w-md w-full rounded-lg overflow-hidden border border-slate-700 bg-slate-900">
              {/* Document Mock Representation */}
              <div className="p-4 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-700 pb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-[10px] font-bold text-amber-300">
                      IND
                    </div>
                    <span className="text-xs font-bold text-slate-100">PASSPORT / PASSEPORT</span>
                  </div>
                  <span className="text-[11px] font-mono text-slate-400">Z8891240</span>
                </div>

                <div className="flex gap-4">
                  {/* Photo with overlay */}
                  <div className="relative w-28 h-36 rounded border border-slate-700 overflow-hidden bg-slate-800 shrink-0">
                    <img
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80"
                      alt="Doc Photo"
                      className="w-full h-full object-cover"
                      crossOrigin="anonymous"
                    />
                    {showHeatmap && (
                      <div className="absolute inset-0 bg-gradient-to-tr from-rose-600/40 via-transparent to-amber-500/30 ring-2 ring-rose-500 animate-pulse">
                        <span className="absolute bottom-1 left-1 text-[9px] bg-rose-950/90 text-rose-300 px-1 rounded font-mono font-bold">
                          ELA: +86%
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Document Fields */}
                  <div className="flex-1 text-[11px] space-y-2 font-mono">
                    <div>
                      <span className="text-slate-500 block text-[9px]">NAME</span>
                      <span className="text-slate-200 font-bold">TARIQ MEHMOOD</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block text-[9px]">NATIONALITY</span>
                      <span className="text-slate-200">INDIAN</span>
                    </div>

                    {/* Tampered DOB Highlight */}
                    <div
                      className={`p-1.5 rounded transition-all ${
                        showHeatmap
                          ? 'bg-rose-950/80 border border-rose-500 ring-2 ring-rose-500/50'
                          : 'bg-slate-800'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400 text-[9px]">DATE OF BIRTH</span>
                        {showHeatmap && (
                          <span className="text-[8px] bg-rose-600 text-white px-1 rounded font-bold">
                            TAMPERED
                          </span>
                        )}
                      </div>
                      <span
                        className={`font-bold ${
                          showHeatmap ? 'text-rose-300 text-xs' : 'text-slate-200'
                        }`}
                      >
                        12/04/1988
                      </span>
                    </div>

                    <div>
                      <span className="text-slate-500 block text-[9px]">EXPIRY</span>
                      <span className="text-slate-200">11/04/2031</span>
                    </div>
                  </div>
                </div>

                {/* MRZ footer on card */}
                <div className="p-2 bg-slate-950 rounded border border-slate-800 font-mono text-[9px] text-emerald-400 leading-tight">
                  P&lt;INDMEHMOOD&lt;&lt;TARIQ&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;<br />
                  Z8891240&lt;2IND8804128M3104118&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;04
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Anomalies Breakdown */}
        <div className="lg:col-span-5 space-y-3">
          <h5 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center justify-between">
            <span>Detected Forensic Anomalies ({data.anomalies.length})</span>
            <span className="text-[11px] text-rose-600 dark:text-rose-400 font-mono font-bold">High Risk</span>
          </h5>

          <div className="space-y-2.5">
            {data.anomalies.map((anomaly, idx) => {
              const isSelected = selectedAnomalyIndex === idx;
              return (
                <div
                  key={idx}
                  onClick={() => setSelectedAnomalyIndex(idx)}
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'border-rose-500 bg-rose-50/80 dark:bg-rose-950/30 ring-1 ring-rose-500'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-rose-500" />
                      <h6 className="text-xs font-bold text-slate-900 dark:text-slate-100">{anomaly.type}</h6>
                    </div>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-rose-100 dark:bg-rose-950 border border-rose-300 dark:border-rose-800 text-rose-800 dark:text-rose-300">
                      {anomaly.confidence}% Conf.
                    </span>
                  </div>

                  <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-950/50 p-2 rounded-lg border border-slate-200 dark:border-slate-800/80">
                    {anomaly.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
