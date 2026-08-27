import React from 'react';
import {
  Activity,
  AlertTriangle,
  ShieldAlert,
  ArrowRight,
  TrendingUp,
  CheckCircle2,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { CompleteScreeningData } from '../../data/screeningData';
import { RiskBadge } from '../common/RiskBadge';

interface RiskScoreDetailTabProps {
  data: CompleteScreeningData['overallRisk'];
}

export const RiskScoreDetailTab: React.FC<RiskScoreDetailTabProps> = ({ data }) => {
  return (
    <div className="space-y-6">
      {/* Top Banner with Big Score and Recommendation */}
      <div className="p-6 rounded-2xl bg-rose-50/80 dark:bg-gradient-to-r dark:from-rose-950/60 dark:via-slate-900 dark:to-slate-900 border border-rose-200 dark:border-rose-800/80 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-md dark:shadow-xl">
        <div className="flex items-center gap-5">
          <div className="relative flex items-center justify-center">
            {/* Big Risk Circular Dial / Score Display */}
            <div className="w-24 h-24 rounded-full border-4 border-rose-500/80 dark:border-rose-600/80 bg-white dark:bg-rose-950/80 flex flex-col items-center justify-center shadow-md dark:shadow-lg dark:shadow-rose-950/80">
              <span className="text-3xl font-black font-mono text-rose-600 dark:text-rose-400">
                {data.score}
              </span>
              <span className="text-[10px] uppercase font-bold tracking-wider text-rose-700 dark:text-rose-300">
                / 100
              </span>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-1">
              <RiskBadge level={data.level} score={data.score} size="lg" />
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400">Model: NEXA-Ensemble-4.2</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              High Probability of Synthetic / Tampered Identity
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 max-w-xl">
              Consolidated neural scoring combines physical document integrity, forensic metadata, biometric similarity, cross-register delta, and syndicate network vectors.
            </p>
          </div>
        </div>

        {/* Action Recommendation */}
        <div className="flex flex-col items-start md:items-end justify-center border-t md:border-t-0 md:border-l border-rose-200 dark:border-slate-800 pt-4 md:pt-0 md:pl-6">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            System Recommendation
          </span>
          <span className="mt-1 px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-black tracking-wider uppercase shadow-md shadow-rose-900/30 dark:shadow-rose-900/50 flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4" />
            {data.recommendation}
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 font-mono">
            Requires Senior Officer Approval
          </span>
        </div>
      </div>

      {/* Breakdown Bar Chart and Factor List */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Bar Chart of Risk Dimensions */}
        <div className="lg:col-span-7 p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              Multi-Dimensional Risk Vector Breakdown
            </h4>
            <span className="text-[10px] text-slate-500 font-mono">Threshold: 75 High</span>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={data.breakdown}
                layout="vertical"
                margin={{ top: 5, right: 30, left: 40, bottom: 5 }}
              >
                <XAxis type="number" domain={[0, 100]} stroke="#64748b" fontSize={11} />
                <YAxis
                  dataKey="name"
                  type="category"
                  stroke="#94a3b8"
                  fontSize={11}
                  width={110}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '8px',
                    fontSize: '12px',
                    color: '#f8fafc',
                  }}
                  formatter={(val: number) => [`${val}/100 Risk Score`, 'Risk']}
                />
                <Bar dataKey="score" radius={[0, 4, 4, 0]} barSize={16}>
                  {data.breakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right: Top 3 Risk Factors */}
        <div className="lg:col-span-5 p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 space-y-4 shadow-sm">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
            Top 3 High-Risk Root Causes
          </h4>

          <div className="space-y-3">
            {data.topReasons.map((reason, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800/80 flex items-start gap-3"
              >
                <div className="w-5 h-5 rounded-full bg-rose-100 dark:bg-rose-950 border border-rose-300 dark:border-rose-700 text-rose-800 dark:text-rose-300 flex items-center justify-center text-[10px] font-bold shrink-0 font-mono mt-0.5">
                  {idx + 1}
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed font-sans">
                  {reason}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
