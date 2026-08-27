import React, { useState } from 'react';
import {
  Briefcase,
  Filter,
  Search,
  Eye,
  CheckCircle2,
  XCircle,
  AlertOctagon,
  MessageSquare,
  Clock,
  User,
  FileText,
  ShieldAlert,
  Send,
  Plus,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { PageHeader } from '../components/common/PageHeader';
import { DataTable } from '../components/common/DataTable';
import { RiskBadge } from '../components/common/RiskBadge';
import { StatusBadge } from '../components/common/StatusBadge';
import { SlideDrawer } from '../components/common/SlideDrawer';
import { SearchBar } from '../components/common/SearchBar';
import { ConfirmModal } from '../components/common/ConfirmModal';
import { CaseItem, CaseStatus, RiskLevel } from '../types';

export const CasesPage: React.FC = () => {
  const { user, role } = useAuth();
  const { cases, updateCaseStatus, addCaseNote, showToast } = useApp();

  const [selectedCase, setSelectedCase] = useState<CaseItem | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  // Modal decision states
  const [decisionModal, setDecisionModal] = useState<{
    isOpen: boolean;
    type: 'APPROVE' | 'REJECT' | 'ESCALATE';
    caseItem: CaseItem | null;
  }>({
    isOpen: false,
    type: 'APPROVE',
    caseItem: null,
  });

  // Note input state
  const [newNote, setNewNote] = useState('');

  // Filtering
  const filteredCases = cases.filter((c) => {
    const matchesSearch =
      c.caseNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.identityName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.documentNumber.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      statusFilter === 'ALL' ||
      (statusFilter === 'HIGH_RISK' && c.riskLevel === 'HIGH') ||
      c.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const handleOpenDrawer = (item: CaseItem) => {
    setSelectedCase(item);
    setIsDrawerOpen(true);
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNote.trim() || !selectedCase || !user) return;

    addCaseNote(selectedCase.id, user.name, user.role, newNote.trim());
    setNewNote('');
    // Refresh selectedCase from updated cases
    const updated = cases.find((c) => c.id === selectedCase.id);
    if (updated) setSelectedCase(updated);
  };

  const handleConfirmDecision = () => {
    if (!decisionModal.caseItem || !user) return;

    let newStatus: CaseStatus = 'APPROVED';
    if (decisionModal.type === 'REJECT') newStatus = 'REJECTED';
    if (decisionModal.type === 'ESCALATE') newStatus = 'ESCALATED';

    updateCaseStatus(decisionModal.caseItem.id, newStatus, user.name, user.role);

    // Update locally selected
    if (selectedCase && selectedCase.id === decisionModal.caseItem.id) {
      setSelectedCase({
        ...selectedCase,
        status: newStatus,
      });
    }

    setDecisionModal({ isOpen: false, type: 'APPROVE', caseItem: null });
  };

  // Permission check for decision buttons: Only Senior Officer and Admin
  const canMakeDecisions = role === 'SENIOR_OFFICER' || role === 'ADMIN';

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Page Header */}
      <PageHeader
        title="Case Management & Investigation Docket"
        subtitle="Comprehensive review ledger for suspicious identity submissions and cross-agency escalations"
        badge={
          <span className="text-xs px-2.5 py-1 rounded bg-blue-950 text-blue-300 border border-blue-800 font-mono font-bold">
            {filteredCases.length} Active Records
          </span>
        }
      />

      {/* Filter and Search Controls */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        {/* Search */}
        <div className="w-full sm:w-80">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search by Case ID, name, or document..."
          />
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto">
          {[
            { id: 'ALL', label: 'All Cases' },
            { id: 'HIGH_RISK', label: 'High Risk' },
            { id: 'UNDER_REVIEW', label: 'Under Review' },
            { id: 'APPROVED', label: 'Approved' },
            { id: 'REJECTED', label: 'Rejected' },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setStatusFilter(f.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                statusFilter === f.id
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-950 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 border border-slate-200 dark:border-slate-800'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Cases Data Table */}
      <DataTable
        columns={[
          {
            header: 'Case ID',
            accessor: (row: CaseItem) => (
              <span className="font-mono font-bold text-blue-600 dark:text-blue-400">{row.caseNumber}</span>
            ),
          },
          {
            header: 'Subject Identity',
            accessor: (row: CaseItem) => (
              <div>
                <p className="font-bold text-slate-900 dark:text-slate-200">{row.identityName}</p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                  {row.documentType} #{row.documentNumber}
                </p>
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
            header: 'Assigned Officer',
            accessor: (row: CaseItem) => (
              <span className="text-xs text-slate-700 dark:text-slate-300 font-medium">{row.assignedOfficer}</span>
            ),
          },
          {
            header: 'Priority',
            accessor: (row: CaseItem) => (
              <span
                className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded border ${
                  row.priority === 'CRITICAL'
                    ? 'bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300 border-rose-300 dark:border-rose-700'
                    : row.priority === 'HIGH'
                    ? 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-700'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700'
                }`}
              >
                {row.priority}
              </span>
            ),
          },
          {
            header: 'Date Created',
            accessor: (row: CaseItem) => (
              <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{row.createdAt}</span>
            ),
          },
          {
            header: 'Actions',
            accessor: (row: CaseItem) => (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleOpenDrawer(row);
                }}
                className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <Eye className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                <span>Examine</span>
              </button>
            ),
          },
        ]}
        data={filteredCases}
        keyExtractor={(r) => r.id}
        onRowClick={(r) => handleOpenDrawer(r)}
        emptyMessage="No case records found matching your filters."
      />

      {/* Slide-In Detail Drawer */}
      <SlideDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        title={`Case File: ${selectedCase?.caseNumber}`}
        subtitle={`Target Subject: ${selectedCase?.identityName}`}
        width="max-w-2xl"
      >
        {selectedCase && (
          <div className="space-y-6">
            {/* Top Status & Risk Bar */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <RiskBadge
                  level={selectedCase.riskLevel}
                  score={selectedCase.riskScore}
                  size="md"
                />
                <div>
                  <span className="text-[10px] text-slate-500 uppercase font-mono block">
                    Current Docket Status
                  </span>
                  <StatusBadge status={selectedCase.status} size="md" />
                </div>
              </div>

              <div className="text-right">
                <span className="text-[10px] text-slate-500 uppercase font-mono block">
                  Priority
                </span>
                <span className="text-xs font-mono font-bold text-rose-600 dark:text-rose-400">
                  {selectedCase.priority} PRIORITY
                </span>
              </div>
            </div>

            {/* Senior Officer Decision Controls (Only if Senior Officer or Admin) */}
            {canMakeDecisions && (
              <div className="p-4 rounded-xl bg-gradient-to-r from-blue-50 to-indigo-50/70 dark:from-slate-950 dark:to-blue-950/40 border border-blue-200 dark:border-blue-800/60 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200 flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    Authorized Executive Action
                  </h4>
                  <span className="text-[10px] text-blue-700 dark:text-blue-400 font-mono font-semibold">
                    Role: {role.replace('_', ' ')}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() =>
                      setDecisionModal({ isOpen: true, type: 'APPROVE', caseItem: selectedCase })
                    }
                    className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition-all flex items-center justify-center gap-1.5"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Approve Clean</span>
                  </button>

                  <button
                    onClick={() =>
                      setDecisionModal({ isOpen: true, type: 'REJECT', caseItem: selectedCase })
                    }
                    className="px-3 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-sm transition-all flex items-center justify-center gap-1.5"
                  >
                    <XCircle className="w-3.5 h-3.5" />
                    <span>Reject / Block</span>
                  </button>

                  <button
                    onClick={() =>
                      setDecisionModal({ isOpen: true, type: 'ESCALATE', caseItem: selectedCase })
                    }
                    className="px-3 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold shadow-sm transition-all flex items-center justify-center gap-1.5"
                  >
                    <AlertOctagon className="w-3.5 h-3.5" />
                    <span>Escalate (SSB)</span>
                  </button>
                </div>
              </div>
            )}

            {/* Subject Summary Card */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-2">
                <User className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                Target Identity Overview
              </h4>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-slate-500 text-[10px] block uppercase">Full Name</span>
                  <span className="font-bold text-slate-900 dark:text-slate-200">{selectedCase.identityName}</span>
                </div>
                <div>
                  <span className="text-slate-500 text-[10px] block uppercase">Identity ID</span>
                  <span className="font-mono text-slate-800 dark:text-slate-300">{selectedCase.identityId}</span>
                </div>
                <div>
                  <span className="text-slate-500 text-[10px] block uppercase">Document Info</span>
                  <span className="font-mono text-slate-800 dark:text-slate-300">
                    {selectedCase.documentType} ({selectedCase.documentNumber})
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 text-[10px] block uppercase">Assigned To</span>
                  <span className="text-slate-800 dark:text-slate-300">{selectedCase.assignedOfficer}</span>
                </div>
              </div>
            </div>

            {/* Screening Summary & Primary Risk Factors */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-2">
                <FileText className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                Forensic Case Summary & Risk Factors
              </h4>

              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed bg-white dark:bg-slate-900/60 p-3 rounded-lg border border-slate-200 dark:border-slate-800">
                {selectedCase.summary}
              </p>

              <div className="space-y-2 pt-1">
                <span className="text-[11px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                  Flagged Indicators:
                </span>
                {selectedCase.riskFactors.map((factor, idx) => (
                  <div
                    key={idx}
                    className="p-2 rounded-lg bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800/60 text-xs text-rose-800 dark:text-rose-200 flex items-start gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-1.5 shrink-0" />
                    <span>{factor}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Timeline of Actions */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-2">
                <Clock className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                Case Action & Chain of Custody Timeline
              </h4>

              <div className="relative pl-4 space-y-3 before:absolute before:left-1.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-800">
                {selectedCase.timeline.map((item, idx) => (
                  <div key={idx} className="relative text-xs">
                    <div className="absolute -left-[19px] top-1 w-2.5 h-2.5 rounded-full bg-blue-500 ring-4 ring-slate-50 dark:ring-slate-950" />
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900 dark:text-slate-200">{item.action}</span>
                      <span className="text-[10px] font-mono text-slate-500">{item.timestamp}</span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">By {item.user}</p>
                    {item.notes && (
                      <p className="text-[11px] text-slate-700 dark:text-slate-300 italic mt-0.5 bg-white dark:bg-slate-900/60 p-1.5 rounded border border-slate-200 dark:border-slate-800">
                        "{item.notes}"
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Investigator Notes Section */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                Investigator Notes & Comments ({selectedCase.notes.length})
              </h4>

              <div className="space-y-2">
                {selectedCase.notes.map((n) => (
                  <div
                    key={n.id}
                    className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400">
                      <span className="font-bold text-slate-800 dark:text-slate-300">{n.author}</span>
                      <span className="font-mono">{n.timestamp}</span>
                    </div>
                    <p className="text-slate-700 dark:text-slate-200 leading-relaxed">{n.text}</p>
                  </div>
                ))}
              </div>

              {/* Add note input */}
              <form onSubmit={handleAddNote} className="flex gap-2 pt-2">
                <input
                  type="text"
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  placeholder="Append forensic observation or note..."
                  className="flex-1 px-3.5 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
                <button
                  type="submit"
                  disabled={!newNote.trim()}
                  className="px-3.5 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition-colors disabled:opacity-40 flex items-center gap-1.5 shadow-sm"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Post</span>
                </button>
              </form>
            </div>
          </div>
        )}
      </SlideDrawer>

      {/* Confirmation Modal for Senior Officer Decision */}
      <ConfirmModal
        isOpen={decisionModal.isOpen}
        onClose={() => setDecisionModal({ isOpen: false, type: 'APPROVE', caseItem: null })}
        onConfirm={handleConfirmDecision}
        title={
          decisionModal.type === 'APPROVE'
            ? 'Authorize Case Approval'
            : decisionModal.type === 'REJECT'
            ? 'Confirm Permanent Rejection'
            : 'Escalate to SSB Command'
        }
        description={`Are you sure you want to ${decisionModal.type.toLowerCase()} case ${
          decisionModal.caseItem?.caseNumber
        } for ${decisionModal.caseItem?.identityName}? This will update the national verification ledger.`}
        variant={
          decisionModal.type === 'APPROVE'
            ? 'success'
            : decisionModal.type === 'REJECT'
            ? 'danger'
            : 'warning'
        }
        confirmText={
          decisionModal.type === 'APPROVE'
            ? 'Confirm Approval'
            : decisionModal.type === 'REJECT'
            ? 'Confirm Rejection'
            : 'Confirm Escalation'
        }
      />
    </div>
  );
};
