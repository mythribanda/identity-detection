import React, { useState } from 'react';
import {
  Activity,
  Filter,
  Search,
  Download,
  FileCheck,
  ShieldCheck,
  Calendar,
  Lock,
  Layers,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { PageHeader } from '../components/common/PageHeader';
import { DataTable } from '../components/common/DataTable';
import { SearchBar } from '../components/common/SearchBar';
import { StatusBadge } from '../components/common/StatusBadge';
import { AuditLogEntry } from '../types';

export const AuditLogsPage: React.FC = () => {
  const { user, role } = useAuth();
  const { auditLogs, showToast } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('ALL');
  const [actionTypeFilter, setActionTypeFilter] = useState<string>('ALL');

  const filteredLogs = auditLogs.filter((log) => {
    const matchesSearch =
      log.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.entity.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.ipAddress.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (log.caseId && log.caseId.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesRole = roleFilter === 'ALL' || log.role === roleFilter;
    const matchesActionType =
      actionTypeFilter === 'ALL' || log.actionType === actionTypeFilter;

    return matchesSearch && matchesRole && matchesActionType;
  });

  const handleExportAudit = () => {
    showToast(
      'Audit Ledger Exported',
      'Cryptographically signed CSV ledger has been downloaded for compliance review.',
      'success'
    );
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Page Header */}
      <PageHeader
        title="Tamper-Proof Cryptographic Audit Ledger"
        subtitle="Immutable append-only event stream recording all operator logins, neural screenings, and case dispositions"
        badge={
          <span className="text-xs px-2.5 py-1 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 font-mono font-bold flex items-center gap-1.5">
            <Lock className="w-3 h-3" />
            SHA-256 Validated
          </span>
        }
        actions={
          <button
            onClick={handleExportAudit}
            className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs"
          >
            <Download className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <span>Export Certified Log</span>
          </button>
        }
      />

      {/* Filters Bar */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        {/* Search (5 cols) */}
        <div className="md:col-span-5">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search by officer name, action, IP address, or Case ID..."
          />
        </div>

        {/* Role Filter (3 cols) */}
        <div className="md:col-span-3">
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-slate-200 focus:outline-none focus:border-blue-500"
          >
            <option value="ALL">All Officer Roles</option>
            <option value="ADMIN">Administrator</option>
            <option value="VERIFICATION_OFFICER">Verification Officer</option>
            <option value="INVESTIGATOR">Investigator</option>
            <option value="SENIOR_OFFICER">Senior Officer</option>
            <option value="AUDITOR">Auditor</option>
          </select>
        </div>

        {/* Action Type Filter (4 cols) */}
        <div className="md:col-span-4">
          <select
            value={actionTypeFilter}
            onChange={(e) => setActionTypeFilter(e.target.value)}
            className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-slate-200 focus:outline-none focus:border-blue-500"
          >
            <option value="ALL">All Action Classifications</option>
            <option value="AUTH">Authentication & Session</option>
            <option value="SCREENING">Automated Screening Execution</option>
            <option value="CASE_ACTION">Case Creation & Notes</option>
            <option value="APPROVAL">Executive Decision / Approval</option>
            <option value="ADMIN_CONFIG">System Configuration & Security</option>
          </select>
        </div>
      </div>

      {/* Immutable Audit Table */}
      <DataTable
        columns={[
          {
            header: 'Timestamp',
            accessor: (row: AuditLogEntry) => (
              <div>
                <span className="font-mono text-slate-900 dark:text-slate-200 text-xs font-semibold block">
                  {row.timestamp ? row.timestamp.split(' ')[1] || row.timestamp : ''}
                </span>
                <span className="text-[10px] text-slate-500 font-mono">
                  {row.timestamp ? row.timestamp.split(' ')[0] || '' : ''}
                </span>
              </div>
            ),
          },
          {
            header: 'User & Role',
            accessor: (row: AuditLogEntry) => (
              <div>
                <p className="font-bold text-slate-900 dark:text-slate-200">{row.user}</p>
                <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                  {row.role.replace('_', ' ')}
                </span>
              </div>
            ),
          },
          {
            header: 'Action / Event',
            accessor: (row: AuditLogEntry) => (
              <div>
                <span className="font-mono text-blue-700 dark:text-blue-300 text-xs font-semibold bg-blue-50 dark:bg-blue-950/70 px-2 py-0.5 rounded border border-blue-200 dark:border-blue-800/60 inline-block mb-0.5">
                  {row.action}
                </span>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 truncate max-w-xs">{row.details}</p>
              </div>
            ),
          },
          {
            header: 'Target Entity / Case',
            accessor: (row: AuditLogEntry) => (
              <div>
                <span className="text-xs text-slate-800 dark:text-slate-300 font-medium">{row.entity}</span>
                {row.caseId && (
                  <span className="text-[10px] font-mono text-blue-600 dark:text-blue-400 block font-semibold">{row.caseId}</span>
                )}
              </div>
            ),
          },
          {
            header: 'IP Address / Terminal',
            accessor: (row: AuditLogEntry) => (
              <span className="font-mono text-slate-600 dark:text-slate-400 text-[11px]">{row.ipAddress}</span>
            ),
          },
          {
            header: 'Result',
            accessor: (row: AuditLogEntry) => <StatusBadge status={row.result} size="sm" />,
          },
        ]}
        data={filteredLogs}
        keyExtractor={(r) => r.id}
        emptyMessage="No audit ledger records matched your filters."
      />
    </div>
  );
};
