import React, { useState } from 'react';
import {
  Users,
  UserPlus,
  Shield,
  KeyRound,
  CheckCircle2,
  XCircle,
  MoreHorizontal,
  Mail,
  UserCheck,
  Edit2,
  Trash2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { PageHeader } from '../components/common/PageHeader';
import { DataTable } from '../components/common/DataTable';
import { SlideDrawer } from '../components/common/SlideDrawer';
import { ConfirmModal } from '../components/common/ConfirmModal';
import { AdminUserRecord, Role } from '../types';

export const AdminUsersPage: React.FC = () => {
  const { adminUsers, addAdminUser, toggleUserStatus, updateUserRole, showToast } = useApp();
  const { user: currentUser } = useAuth();

  const [isAddDrawerOpen, setIsAddDrawerOpen] = useState(false);
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserRole, setNewUserRole] = useState<Role>('VERIFICATION_OFFICER');
  const [newUserDept, setNewUserDept] = useState('SSB Border Sector 4');
  const [newUserBadge, setNewUserBadge] = useState('SSB-2026-');

  // Confirmation modal state
  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean;
    user: AdminUserRecord | null;
  }>({
    isOpen: false,
    user: null,
  });

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserName || !newUserEmail) return;

    addAdminUser({
      name: newUserName,
      email: newUserEmail,
      role: newUserRole,
      department: newUserDept,
      badgeNumber: newUserBadge,
      status: 'ACTIVE',
    });

    setIsAddDrawerOpen(false);
    setNewUserName('');
    setNewUserEmail('');
  };

  const handleToggleStatus = () => {
    if (!confirmModal.user) return;
    toggleUserStatus(confirmModal.user.id);
    setConfirmModal({ isOpen: false, user: null });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Page Header */}
      <PageHeader
        title="Personnel & Role Access Governance"
        subtitle="Manage authorized verification officers, forensic investigators, senior executives, and auditors"
        badge={
          <span className="text-xs px-2.5 py-1 rounded bg-purple-100 dark:bg-purple-950 text-purple-800 dark:text-purple-300 border border-purple-200 dark:border-purple-800 font-mono font-bold">
            {adminUsers.length} Authorized Users
          </span>
        }
        actions={
          <button
            onClick={() => setIsAddDrawerOpen(true)}
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-md flex items-center gap-2 transition-all cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            <span>Provision New Officer</span>
          </button>
        }
      />

      {/* Users Data Table */}
      <DataTable
        columns={[
          {
            header: 'Officer / Name',
            accessor: (row: AdminUserRecord) => (
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center font-bold text-xs text-slate-700 dark:text-slate-200">
                  {row.name ? row.name.split(' ').map((n) => n[0]).filter(Boolean).join('') : 'U'}
                </div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-slate-200">{row.name}</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">{row.email}</p>
                </div>
              </div>
            ),
          },
          {
            header: 'Assigned Role',
            accessor: (row: AdminUserRecord) => (
              <div>
                <select
                  value={row.role}
                  onChange={(e) => updateUserRole(row.id, e.target.value as Role)}
                  className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1 text-xs text-blue-700 dark:text-blue-300 font-mono focus:border-blue-500"
                >
                  <option value="ADMIN">ADMIN</option>
                  <option value="VERIFICATION_OFFICER">VERIFICATION_OFFICER</option>
                  <option value="INVESTIGATOR">INVESTIGATOR</option>
                  <option value="SENIOR_OFFICER">SENIOR_OFFICER</option>
                  <option value="AUDITOR">AUDITOR</option>
                </select>
              </div>
            ),
          },
          {
            header: 'Department / Badge',
            accessor: (row: AdminUserRecord) => (
              <div>
                <p className="text-xs text-slate-800 dark:text-slate-300">{row.department}</p>
                <span className="text-[10px] font-mono text-slate-500">{row.badgeNumber}</span>
              </div>
            ),
          },
          {
            header: 'Account Status',
            accessor: (row: AdminUserRecord) => (
              <span
                className={`inline-flex items-center gap-1 text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded border ${
                  row.status === 'ACTIVE'
                    ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-700'
                    : 'bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300 border-rose-200 dark:border-rose-700'
                }`}
              >
                {row.status}
              </span>
            ),
          },
          {
            header: 'Last Login',
            accessor: (row: AdminUserRecord) => (
              <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{row.lastLogin}</span>
            ),
          },
          {
            header: 'Actions',
            accessor: (row: AdminUserRecord) => (
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() =>
                    setConfirmModal({
                      isOpen: true,
                      user: row,
                    })
                  }
                  className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-colors cursor-pointer ${
                    row.status === 'ACTIVE'
                      ? 'bg-slate-100 dark:bg-slate-800 hover:bg-rose-50 dark:hover:bg-rose-950 text-slate-700 dark:text-slate-300 hover:text-rose-700 dark:hover:text-rose-300 border border-slate-200 dark:border-slate-700'
                      : 'bg-emerald-100 dark:bg-emerald-950 hover:bg-emerald-200 dark:hover:bg-emerald-900 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-700'
                  }`}
                >
                  {row.status === 'ACTIVE' ? 'Disable' : 'Enable'}
                </button>
              </div>
            ),
          },
        ]}
        data={adminUsers}
        keyExtractor={(r) => r.id}
      />

      {/* Slide Drawer: Add Officer Form */}
      <SlideDrawer
        isOpen={isAddDrawerOpen}
        onClose={() => setIsAddDrawerOpen(false)}
        title="Provision New Official Access Account"
        subtitle="Configure credential authority and access matrix"
      >
        <form onSubmit={handleCreateUser} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
              Officer Full Name
            </label>
            <input
              type="text"
              required
              value={newUserName}
              onChange={(e) => setNewUserName(e.target.value)}
              placeholder="Inspector Ananya Sen"
              className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
              Official Email (@nexa.gov)
            </label>
            <input
              type="email"
              required
              value={newUserEmail}
              onChange={(e) => setNewUserEmail(e.target.value)}
              placeholder="ananya.sen@nexa.gov"
              className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 font-mono focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
              Role Authority Level
            </label>
            <select
              value={newUserRole}
              onChange={(e) => setNewUserRole(e.target.value as Role)}
              className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-slate-100 focus:border-blue-500"
            >
              <option value="VERIFICATION_OFFICER">Verification Officer</option>
              <option value="INVESTIGATOR">Forensic Investigator</option>
              <option value="SENIOR_OFFICER">Senior Approving Officer</option>
              <option value="AUDITOR">Compliance Auditor</option>
              <option value="ADMIN">System Administrator</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
              Command Department / Sector
            </label>
            <input
              type="text"
              value={newUserDept}
              onChange={(e) => setNewUserDept(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-slate-100 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
              Badge / Service ID
            </label>
            <input
              type="text"
              value={newUserBadge}
              onChange={(e) => setNewUserBadge(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-slate-100 font-mono focus:border-blue-500"
            />
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setIsAddDrawerOpen(false)}
              className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold shadow-md"
            >
              Provision Account
            </button>
          </div>
        </form>
      </SlideDrawer>

      {/* Confirmation Modal */}
      <ConfirmModal
        isOpen={confirmModal.isOpen}
        onClose={() => setConfirmModal({ isOpen: false, user: null })}
        onConfirm={handleToggleStatus}
        title="Modify Account State"
        description={`Are you sure you want to change the status of ${confirmModal.user?.name} (${confirmModal.user?.email})?`}
        variant={confirmModal.user?.status === 'ACTIVE' ? 'danger' : 'success'}
        confirmText={confirmModal.user?.status === 'ACTIVE' ? 'Disable Account' : 'Reactivate'}
      />
    </div>
  );
};

