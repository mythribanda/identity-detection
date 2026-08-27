import React, { useState } from 'react';
import {
  BarChart3,
  FileText,
  Download,
  Calendar,
  Sparkles,
  TrendingUp,
  ShieldAlert,
  Activity,
  CheckCircle2,
  Layers,
  ArrowUpRight,
  Filter,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Cell,
} from 'recharts';
import { useApp } from '../context/AppContext';
import { PageHeader } from '../components/common/PageHeader';

export const AnalyticsPage: React.FC = () => {
  const { showToast } = useApp();
  const [activeTab, setActiveTab] = useState<'analytics' | 'reports'>('analytics');
  const [generatingReportId, setGeneratingReportId] = useState<string | null>(null);

  // Mock analytics dataset
  const volumeData = [
    { month: 'Jan', verifications: 14200, fraudDetected: 430 },
    { month: 'Feb', verifications: 15800, fraudDetected: 510 },
    { month: 'Mar', verifications: 18900, fraudDetected: 680 },
    { month: 'Apr', verifications: 17400, fraudDetected: 590 },
    { month: 'May', verifications: 21200, fraudDetected: 820 },
    { month: 'Jun', verifications: 24500, fraudDetected: 930 },
    { month: 'Jul', verifications: 28400, fraudDetected: 1120 },
  ];

  const riskDistribution = [
    { range: '0-20 Low', count: 78400, color: '#10b981' },
    { range: '21-50 Medium', count: 32100, color: '#3b82f6' },
    { range: '51-75 Warning', count: 12900, color: '#f59e0b' },
    { range: '76-100 High', count: 5020, color: '#ef4444' },
  ];

  const fraudRateData = [
    { week: 'W1', rate: 3.1 },
    { week: 'W2', rate: 3.4 },
    { week: 'W3', rate: 2.9 },
    { week: 'W4', rate: 3.8 },
    { week: 'W5', rate: 4.2 },
    { week: 'W6', rate: 3.9 },
    { week: 'W7', rate: 4.5 },
  ];

  const casesByStatus = [
    { status: 'Under Review', count: 42, color: '#3b82f6' },
    { status: 'Escalated', count: 18, color: '#f59e0b' },
    { status: 'Rejected / Fraud', count: 64, color: '#ef4444' },
    { status: 'Approved / Cleared', count: 128, color: '#10b981' },
  ];

  const docFailureByType = [
    { type: 'Passport', failureRate: 4.2 },
    { type: 'National ID', failureRate: 7.8 },
    { type: 'Driving License', failureRate: 9.4 },
    { type: 'Visa / Border Pass', failureRate: 11.2 },
  ];

  const reportsList = [
    {
      id: 'rep_1',
      title: 'National Border Screening & Throughput Audit',
      description: 'Full monthly breakdown of verified passports, ICAO compliance ratios, and false rejection logs.',
      category: 'Operations',
      frequency: 'Monthly',
      size: '3.4 MB (PDF/CSV)',
    },
    {
      id: 'rep_2',
      title: 'AI Forensic Tampering & Synthetic Identity Report',
      description: 'Comprehensive analysis of detected font forgeries, Error Level Anomalies (ELA), and photo clone regions.',
      category: 'Threat Intelligence',
      frequency: 'Weekly',
      size: '6.1 MB (Encrypted PDF)',
    },
    {
      id: 'rep_3',
      title: 'Syndicate Knowledge Graph & Multi-Hop Network Dossier',
      description: 'High-risk entity clusters, shared telephone nodes, and linked dummy addresses flagged by neural graph.',
      category: 'Investigative',
      frequency: 'On-Demand',
      size: '8.7 MB (Data Package)',
    },
    {
      id: 'rep_4',
      title: 'Cryptographic Chain-of-Custody Compliance Ledger',
      description: 'SHA-256 tamper-proof log of all officer access, manual overrides, and senior authorizations for SIH/CBI compliance.',
      category: 'Compliance & Audit',
      frequency: 'Daily',
      size: '1.8 MB (CSV/JSON)',
    },
  ];

  const handleGenerateReport = (rep: typeof reportsList[0]) => {
    setGeneratingReportId(rep.id);
    setTimeout(() => {
      setGeneratingReportId(null);
      showToast(
        'Report Generated & Downloaded',
        `File "${(rep?.title || 'Report').substring(0, 30)}..." has been compiled and downloaded securely.`,
        'success'
      );
    }, 800);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Page Header */}
      <PageHeader
        title="National Intelligence Analytics & Compliance Reports"
        subtitle="Aggregated pattern discovery, fraudulent document velocity, and official intelligence exports"
        badge={
          <span className="text-xs px-2.5 py-1 rounded bg-blue-950 text-blue-300 border border-blue-800 font-mono font-bold">
            Live Stream Analytics
          </span>
        }
        actions={
          <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-900 p-1 rounded-xl border border-slate-200 dark:border-slate-800">
            <button
              onClick={() => setActiveTab('analytics')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'analytics'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Visual Analytics
            </button>
            <button
              onClick={() => setActiveTab('reports')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'reports'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Official Reports & Exports
            </button>
          </div>
        }
      />

      {/* 1. VISUAL ANALYTICS TAB */}
      {activeTab === 'analytics' && (
        <div className="space-y-6">
          {/* Row 1: Volume & Fraud Detection Trend */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    Monthly Screening Volume & Fraud Interceptions
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Comparing total traveler verifications against confirmed forged identity documents
                  </p>
                </div>
                <span className="text-xs font-mono text-slate-400 dark:text-slate-500">2026 YTD</span>
              </div>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={volumeData}>
                    <defs>
                      <linearGradient id="volGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="fraudGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="month" stroke="#64748b" fontSize={11} />
                    <YAxis stroke="#64748b" fontSize={11} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0f172a',
                        borderColor: '#334155',
                        borderRadius: '8px',
                        fontSize: '12px',
                        color: '#f8fafc',
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                    <Area
                      type="monotone"
                      dataKey="verifications"
                      stroke="#3b82f6"
                      fillOpacity={1}
                      fill="url(#volGrad)"
                      name="Total Screened"
                    />
                    <Area
                      type="monotone"
                      dataKey="fraudDetected"
                      stroke="#ef4444"
                      fillOpacity={1}
                      fill="url(#fraudGrad)"
                      name="Fraud Intercepted"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Fraud Rate Trend */}
            <div className="lg:col-span-4 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4 flex flex-col justify-between shadow-sm">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                  Weekly Fraud Detection Rate (%)
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Percentage of total submissions flagged as critical risk
                </p>
              </div>

              <div className="h-44 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={fraudRateData}>
                    <XAxis dataKey="week" stroke="#64748b" fontSize={11} />
                    <YAxis domain={[0, 6]} stroke="#64748b" fontSize={11} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0f172a',
                        borderColor: '#334155',
                        borderRadius: '8px',
                        fontSize: '12px',
                        color: '#f8fafc',
                      }}
                      formatter={(val: number) => [`${val}%`, 'Fraud Rate']}
                    />
                    <Line
                      type="monotone"
                      dataKey="rate"
                      stroke="#ef4444"
                      strokeWidth={2.5}
                      dot={{ r: 4, fill: '#ef4444' }}
                      activeDot={{ r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 text-xs flex items-center justify-between">
                <span className="text-slate-600 dark:text-slate-400">Current Threat Index:</span>
                <span className="font-mono font-bold text-rose-600 dark:text-rose-400">4.5% High Velocity</span>
              </div>
            </div>
          </div>

          {/* Row 2: Risk Distribution + Cases Status + Failure by Doc Type */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Risk Distribution */}
            <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4 shadow-sm">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  Risk Score Distribution
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Population spread across risk brackets</p>
              </div>

              <div className="h-44 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={riskDistribution}>
                    <XAxis dataKey="range" stroke="#64748b" fontSize={9} />
                    <YAxis stroke="#64748b" fontSize={10} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0f172a',
                        borderColor: '#334155',
                        borderRadius: '8px',
                        fontSize: '11px',
                        color: '#f8fafc',
                      }}
                    />
                    <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                      {riskDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Cases by Status */}
            <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4 shadow-sm">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  Investigation Cases by Status
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Current disposition across 252 active dockets</p>
              </div>

              <div className="h-44 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={casesByStatus} layout="vertical">
                    <XAxis type="number" stroke="#64748b" fontSize={10} />
                    <YAxis
                      dataKey="status"
                      type="category"
                      stroke="#94a3b8"
                      fontSize={10}
                      width={90}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0f172a',
                        borderColor: '#334155',
                        borderRadius: '8px',
                        fontSize: '11px',
                        color: '#f8fafc',
                      }}
                    />
                    <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                      {casesByStatus.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Failure Rate by Doc Type */}
            <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4 shadow-sm">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  Failure Rate by Document Type (%)
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Discrepancy and tampering incidence</p>
              </div>

              <div className="h-44 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={docFailureByType}>
                    <XAxis dataKey="type" stroke="#64748b" fontSize={9} />
                    <YAxis stroke="#64748b" fontSize={10} domain={[0, 15]} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0f172a',
                        borderColor: '#334155',
                        borderRadius: '8px',
                        fontSize: '11px',
                        color: '#f8fafc',
                      }}
                      formatter={(v: number) => [`${v}%`, 'Failure Rate']}
                    />
                    <Bar dataKey="failureRate" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. OFFICIAL REPORTS TAB */}
      {activeTab === 'reports' && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 shadow-sm">
            Export certified cryptographic dossiers compliant with Ministry of Home Affairs data governance standards.
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {reportsList.map((rep) => (
              <div
                key={rep.id}
                className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold">
                      {rep.category}
                    </span>
                    <span className="text-[11px] text-slate-500 font-mono">{rep.frequency}</span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">{rep.title}</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">{rep.description}</p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
                  <span className="text-[11px] font-mono text-slate-500">{rep.size}</span>

                  <button
                    onClick={() => handleGenerateReport(rep)}
                    disabled={generatingReportId === rep.id}
                    className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-md transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{generatingReportId === rep.id ? 'Compiling...' : 'Download Dossier'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
