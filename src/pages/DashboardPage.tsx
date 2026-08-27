import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ScanEye,
  Briefcase,
  AlertTriangle,
  Users,
  ShieldAlert,
  ArrowRight,
  TrendingUp,
  Activity,
  CheckCircle2,
  Clock,
  ExternalLink,
  PlusCircle,
  FileSearch,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { ROLE_DASHBOARD_DATA } from '../data/dashboardData';
import { PageHeader } from '../components/common/PageHeader';
import { DashboardCard } from '../components/common/DashboardCard';
import { DataTable, Column } from '../components/common/DataTable';
import { RiskBadge } from '../components/common/RiskBadge';
import { StatusBadge } from '../components/common/StatusBadge';
import { CaseItem, AuditLogEntry } from '../types';

export const DashboardPage: React.FC = () => {
  const { user, role } = useAuth();
  const { cases, auditLogs } = useApp();
  const navigate = useNavigate();

  if (!user || !role) return null;

  const roleData = ROLE_DASHBOARD_DATA[role] || ROLE_DASHBOARD_DATA['ADMIN'];

  // Verification Officer queue
  const officerQueue = cases.slice(0, 5);

  // Investigator critical cases
  const investigatorCases = cases.filter(
    (c) => c.priority === 'CRITICAL' || c.priority === 'HIGH'
  );

  // Senior Officer pending reviews
  const seniorReviewQueue = cases.filter(
    (c) => c.status === 'UNDER_REVIEW' || c.status === 'ESCALATED'
  );

  // Auditor recent logs
  const auditorRecentLogs = auditLogs.slice(0, 8);

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Page Header with Quick Role Actions */}
      <PageHeader
        title={`Operational Dashboard — ${user?.roleTitle ? user.roleTitle.split('/')[0] : 'Command'}`}
        subtitle={`${user?.department || 'National Security Branch'} • Active Duty Terminal • Badge ID: ${user?.badgeNumber || 'NEXA-ID'}`}
        badge={
          <span className="text-xs px-2.5 py-1 rounded-md bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-mono font-bold">
            {role.replace('_', ' ')}
          </span>
        }
        actions={
          <div className="flex items-center gap-2.5">
            {['ADMIN', 'VERIFICATION_OFFICER', 'INVESTIGATOR'].includes(role) && (
              <button
                onClick={() => navigate('/screening')}
                className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-md shadow-blue-500/20 dark:shadow-blue-900/40 flex items-center gap-2 cursor-pointer"
              >
                <ScanEye className="w-4 h-4" />
                <span>New Identity Screening</span>
              </button>
            )}
            {['ADMIN', 'SENIOR_OFFICER', 'INVESTIGATOR'].includes(role) && (
              <button
                onClick={() => navigate('/cases')}
                className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 text-xs font-bold transition-all flex items-center gap-2 cursor-pointer"
              >
                <Briefcase className="w-4 h-4" />
                <span>Review Active Cases</span>
              </button>
            )}
          </div>
        }
      />

      {/* Role-Specific Metric KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {roleData.kpis.map((kpi, idx) => (
          <DashboardCard
            key={idx}
            label={kpi.label}
            value={kpi.value}
            change={kpi.change}
            isPositive={kpi.isPositive}
            trend={kpi.trend}
            subtext={kpi.subtext}
          />
        ))}
      </div>

      {/* ROLE-SPECIFIC MAIN DASHBOARD CONTENT */}

      {/* 1. ADMIN DASHBOARD VIEW */}
      {role === 'ADMIN' && (
        <div className="space-y-6">
          {/* Main Chart + Risk Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    7-Day Screening Volume & Flagged Threat Velocity
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Realtime automated throughput across all 12 border surveillance sectors
                  </p>
                </div>
                <span className="text-xs text-slate-400 dark:text-slate-500 font-mono">Aggregation: Daily</span>
              </div>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={roleData.charts.verificationTrend}>
                    <defs>
                      <linearGradient id="colorVerified" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="colorFlagged" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
                    <YAxis stroke="#94a3b8" fontSize={11} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0f172a',
                        borderColor: '#334155',
                        borderRadius: '8px',
                        fontSize: '12px',
                        color: '#f8fafc',
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="verified"
                      stroke="#3b82f6"
                      fillOpacity={1}
                      fill="url(#colorVerified)"
                      name="Verified Clean"
                    />
                    <Area
                      type="monotone"
                      dataKey="flagged"
                      stroke="#f59e0b"
                      fillOpacity={1}
                      fill="url(#colorFlagged)"
                      name="Flagged For Review"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Risk Distribution Pie */}
            <div className="lg:col-span-4 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm space-y-4 flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  Monthly Threat Classification
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Breakdown of 128,420 total identity submissions</p>
              </div>

              <div className="h-44 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={roleData.charts.riskDistribution}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={45}
                      outerRadius={70}
                      paddingAngle={4}
                    >
                      {roleData.charts.riskDistribution?.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0f172a',
                        borderColor: '#334155',
                        borderRadius: '8px',
                        fontSize: '12px',
                        color: '#f8fafc',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="space-y-1 text-xs">
                {roleData.charts.riskDistribution?.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between text-[11px]">
                    <span className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                      {item.name}
                    </span>
                    <span className="font-mono text-slate-600 dark:text-slate-400 font-medium">
                      {item.value.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Alerts and Recent Cases */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                  Recent High-Risk Security Alerts
                </h3>
                <span className="text-xs text-rose-600 dark:text-rose-400 font-mono">Live Feed</span>
              </div>

              <div className="space-y-2.5">
                {roleData.alerts?.map((alert) => (
                  <div
                    key={alert.id}
                    className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs flex items-start justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-800 dark:text-slate-200">{alert.title}</span>
                        <span className="text-[9px] font-mono text-rose-700 dark:text-rose-400 uppercase bg-red-100 dark:bg-rose-950 px-1.5 py-0.2 rounded border border-red-200 dark:border-rose-800">
                          {alert.severity}
                        </span>
                      </div>
                      <p className="text-slate-600 dark:text-slate-400 text-[11px] mt-1 leading-snug">{alert.description}</p>
                      <span className="text-[10px] text-blue-600 dark:text-blue-400 font-mono mt-1 block">{alert.entity}</span>
                    </div>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 shrink-0 font-mono">{alert.time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  Active High-Priority Cases
                </h3>
                <button
                  onClick={() => navigate('/cases')}
                  className="text-xs text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <span>View All Cases</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="space-y-2.5">
                {cases.slice(0, 4).map((c) => (
                  <div
                    key={c.id}
                    onClick={() => navigate('/cases')}
                    className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 cursor-pointer transition-colors text-xs flex items-center justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-800 dark:text-slate-200 font-mono">{c.caseNumber}</span>
                        <span className="text-slate-600 dark:text-slate-400">• {c.identityName}</span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate max-w-sm">{c.summary}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <RiskBadge level={c.riskLevel} score={c.riskScore} size="sm" />
                      <div className="mt-1">
                        <StatusBadge status={c.status} size="sm" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. VERIFICATION OFFICER DASHBOARD VIEW */}
      {role === 'VERIFICATION_OFFICER' && (
        <div className="space-y-6">
          {/* Quick Action Prompt Banner */}
          <div className="p-5 rounded-2xl bg-gradient-to-r from-blue-50 dark:from-blue-950/80 via-white dark:via-slate-900 to-white dark:to-slate-900 border border-blue-200 dark:border-blue-800/80 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm dark:shadow-lg">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-blue-600 text-white shadow-md">
                <ScanEye className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  Ready to Screen New Traveler / Identity
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Load passport, national ID, or permit into the 7-step neural screening pipeline.
                </p>
              </div>
            </div>

            <button
              onClick={() => navigate('/screening')}
              className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-md shadow-blue-500/20 dark:shadow-blue-900/50 flex items-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Launch Screening Terminal</span>
            </button>
          </div>

          {/* Verification Queue Table */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  Your Active Verification Queue (Today)
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Submissions routed to your terminal requiring biometric & documentary check
                </p>
              </div>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400">7 Pending Checks</span>
            </div>

            <DataTable
              columns={[
                {
                  header: 'Case / Ref ID',
                  accessor: (row: CaseItem) => (
                    <span className="font-mono font-bold text-blue-600 dark:text-blue-400">{row.caseNumber}</span>
                  ),
                },
                {
                  header: 'Identity Name',
                  accessor: (row: CaseItem) => (
                    <div>
                      <p className="font-bold text-slate-800 dark:text-slate-200">{row.identityName}</p>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">{row.identityId}</p>
                    </div>
                  ),
                },
                {
                  header: 'Document Type',
                  accessor: (row: CaseItem) => (
                    <div>
                      <span className="text-slate-700 dark:text-slate-300 font-medium">{row.documentType}</span>
                      <span className="text-[10px] text-slate-500 dark:text-slate-500 font-mono block">{row.documentNumber}</span>
                    </div>
                  ),
                },
                {
                  header: 'Risk Score',
                  accessor: (row: CaseItem) => (
                    <RiskBadge level={row.riskLevel} score={row.riskScore} size="sm" />
                  ),
                },
                {
                  header: 'Status',
                  accessor: (row: CaseItem) => <StatusBadge status={row.status} size="sm" />,
                },
                {
                  header: 'Action',
                  accessor: (row: CaseItem) => (
                    <button
                      onClick={() => navigate('/cases')}
                      className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 text-[11px] font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      <span>Examine</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  ),
                },
              ]}
              data={officerQueue}
              keyExtractor={(r) => r.id}
            />
          </div>
        </div>
      )}

      {/* 3. INVESTIGATOR DASHBOARD VIEW */}
      {role === 'INVESTIGATOR' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                  Active Forensic Investigations & Identity Clusters
                </h3>
                <button
                  onClick={() => navigate('/identity-search')}
                  className="text-xs text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <FileSearch className="w-3.5 h-3.5" />
                  <span>Open Knowledge Graph Search</span>
                </button>
              </div>

              <div className="space-y-3">
                {investigatorCases.map((c) => (
                  <div
                    key={c.id}
                    onClick={() => navigate('/cases')}
                    className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 cursor-pointer transition-all space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-bold font-mono text-slate-900 dark:text-slate-100">{c.caseNumber}</span>
                        <span className="text-slate-700 dark:text-slate-300 font-semibold">• {c.identityName}</span>
                      </div>
                      <RiskBadge level={c.riskLevel} score={c.riskScore} size="sm" />
                    </div>

                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed bg-white dark:bg-slate-900/60 p-2 rounded-lg border border-slate-200 dark:border-slate-800/80">
                      {c.summary}
                    </p>

                    <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 font-mono pt-1">
                      <span>Assigned: {c.assignedOfficer}</span>
                      <span>Updated: {c.updatedAt}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Investigation Links */}
            <div className="lg:col-span-4 space-y-4">
              <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  Forensic Toolset
                </h4>
                <div className="space-y-2">
                  <button
                    onClick={() => navigate('/identity-search')}
                    className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-blue-500/60 text-left transition-colors flex items-center justify-between cursor-pointer"
                  >
                    <div>
                      <p className="text-xs font-bold text-slate-800 dark:text-slate-200">Identity Cluster Explorer</p>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400">Search graph connections across documents</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  </button>

                  <button
                    onClick={() => navigate('/screening')}
                    className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-blue-500/60 text-left transition-colors flex items-center justify-between cursor-pointer"
                  >
                    <div>
                      <p className="text-xs font-bold text-slate-800 dark:text-slate-200">Neural Forensic Pipeline</p>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400">Run ELA & deep document analysis</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. SENIOR OFFICER DASHBOARD VIEW */}
      {role === 'SENIOR_OFFICER' && (
        <div className="space-y-6">
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                  Executive Decision & Approval Queue
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Cases escalated from field verification officers and investigators awaiting final authorization
                </p>
              </div>
              <span className="text-xs font-mono text-purple-700 dark:text-purple-300 font-bold bg-purple-50 dark:bg-purple-950 px-2.5 py-1 rounded border border-purple-200 dark:border-purple-800">
                12 Pending Sign-offs
              </span>
            </div>

            <DataTable
              columns={[
                {
                  header: 'Case ID',
                  accessor: (row: CaseItem) => (
                    <span className="font-mono font-bold text-blue-600 dark:text-blue-400">{row.caseNumber}</span>
                  ),
                },
                {
                  header: 'Target Identity',
                  accessor: (row: CaseItem) => (
                    <div>
                      <p className="font-bold text-slate-800 dark:text-slate-200">{row.identityName}</p>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">{row.documentType} #{row.documentNumber}</p>
                    </div>
                  ),
                },
                {
                  header: 'Risk Level',
                  accessor: (row: CaseItem) => (
                    <RiskBadge level={row.riskLevel} score={row.riskScore} size="sm" />
                  ),
                },
                {
                  header: 'Investigator Summary',
                  accessor: (row: CaseItem) => (
                    <span className="text-xs text-slate-700 dark:text-slate-300 line-clamp-1 max-w-xs">{row.summary}</span>
                  ),
                },
                {
                  header: 'Status',
                  accessor: (row: CaseItem) => <StatusBadge status={row.status} size="sm" />,
                },
                {
                  header: 'Action',
                  accessor: (row: CaseItem) => (
                    <button
                      onClick={() => navigate('/cases')}
                      className="px-3 py-1 rounded bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-sm transition-all cursor-pointer"
                    >
                      Review & Decide
                    </button>
                  ),
                },
              ]}
              data={seniorReviewQueue}
              keyExtractor={(r) => r.id}
            />
          </div>
        </div>
      )}

      {/* 5. AUDITOR DASHBOARD VIEW */}
      {role === 'AUDITOR' && (
        <div className="space-y-6">
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  Realtime Cryptographic Audit Trail Stream
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Read-only compliance audit stream validating officer actions and system events
                </p>
              </div>
              <button
                onClick={() => navigate('/audit')}
                className="text-xs text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-semibold flex items-center gap-1 cursor-pointer"
              >
                <span>Full Audit Ledger</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <DataTable
              columns={[
                {
                  header: 'Timestamp',
                  accessor: (row: AuditLogEntry) => (
                    <span className="font-mono text-slate-700 dark:text-slate-300 text-[11px]">{row.timestamp}</span>
                  ),
                },
                {
                  header: 'Officer / User',
                  accessor: (row: AuditLogEntry) => (
                    <div>
                      <p className="font-bold text-slate-800 dark:text-slate-200">{row.user}</p>
                      <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">{row.role}</span>
                    </div>
                  ),
                },
                {
                  header: 'Action Type',
                  accessor: (row: AuditLogEntry) => (
                    <span className="font-mono text-blue-700 dark:text-blue-300 text-[11px] bg-blue-50 dark:bg-blue-950/60 px-2 py-0.5 rounded border border-blue-200 dark:border-blue-800/60">
                      {row.action}
                    </span>
                  ),
                },
                {
                  header: 'Entity / Target',
                  accessor: (row: AuditLogEntry) => (
                    <span className="text-xs text-slate-700 dark:text-slate-300">{row.entity}</span>
                  ),
                },
                {
                  header: 'Result',
                  accessor: (row: AuditLogEntry) => <StatusBadge status={row.result} size="sm" />,
                },
              ]}
              data={auditorRecentLogs}
              keyExtractor={(r) => r.id}
            />
          </div>
        </div>
      )}
    </div>
  );
};
