import React, { createContext, useContext, useState } from 'react';
import {
  CaseItem,
  AuditLogEntry,
  AdminUserRecord,
  SystemSettings,
  Role,
} from '../types';
import { INITIAL_CASES } from '../data/casesData';
import { INITIAL_AUDIT_LOGS } from '../data/auditData';
import { DEMO_SCREENING_RESULT, CompleteScreeningData } from '../data/screeningData';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
}

interface AppContextType {
  cases: CaseItem[];
  auditLogs: AuditLogEntry[];
  adminUsers: AdminUserRecord[];
  settings: SystemSettings;
  activeScreening: CompleteScreeningData;
  toasts: ToastMessage[];
  showToast: (title: string, message: string, type?: 'success' | 'error' | 'warning' | 'info') => void;
  removeToast: (id: string) => void;
  createCaseFromScreening: (screening: CompleteScreeningData, assignedOfficerName: string, officerRole: string) => CaseItem;
  updateCaseStatus: (caseId: string, newStatus: CaseItem['status'], authorName: string, authorRole: string, reason?: string) => void;
  addCaseNote: (caseId: string, authorName: string, authorRole?: string, text?: string) => void;
  addAuditEntry: (entry: Omit<AuditLogEntry, 'id' | 'timestamp'>) => void;
  addAdminUser: (user: Omit<AdminUserRecord, 'id' | 'lastLogin'>) => void;
  updateUserRole: (userId: string, newRole: Role) => void;
  toggleUserStatus: (userId: string) => void;
  updateSettings: (newSettings: Partial<SystemSettings>) => void;
  setActiveScreening: React.Dispatch<React.SetStateAction<CompleteScreeningData>>;
}

const INITIAL_ADMIN_USERS: AdminUserRecord[] = [
  { id: 'usr-1', name: 'Rajesh Sharma', email: 'admin@nexa.gov', role: 'ADMIN', status: 'ACTIVE', lastLogin: '2026-08-26 18:14', department: 'MHA IT & Cyber Directorate', badgeNumber: 'NEXA-ADM-001' },
  { id: 'usr-2', name: 'Vikram Patil', email: 'officer@nexa.gov', role: 'VERIFICATION_OFFICER', status: 'ACTIVE', lastLogin: '2026-08-26 17:50', department: 'SSB Border Unit (Raxaul)', badgeNumber: 'SSB-VO-4421' },
  { id: 'usr-3', name: 'Ananya Roy', email: 'investigator@nexa.gov', role: 'INVESTIGATOR', status: 'ACTIVE', lastLogin: '2026-08-26 16:32', department: 'Identity Forensics Wing', badgeNumber: 'IIF-INV-8910' },
  { id: 'usr-4', name: 'Col. Sanjeev Menon', email: 'senior@nexa.gov', role: 'SENIOR_OFFICER', status: 'ACTIVE', lastLogin: '2026-08-26 17:15', department: 'National Border Security Council', badgeNumber: 'MHA-DIR-1102' },
  { id: 'usr-5', name: 'Pooja Deshmukh', email: 'auditor@nexa.gov', role: 'AUDITOR', status: 'ACTIVE', lastLogin: '2026-08-26 15:45', department: 'Central Vigilance Commission', badgeNumber: 'CVA-AUD-7703' },
  { id: 'usr-6', name: 'Major Hardeep Singh', email: 'hardeep.s@ssb.gov.in', role: 'VERIFICATION_OFFICER', status: 'ACTIVE', lastLogin: '2026-08-25 19:20', department: 'SSB Sector 3 (Panitanki)', badgeNumber: 'SSB-VO-9012' },
  { id: 'usr-7', name: 'Dr. Shruti Sen', email: 'shruti.sen@mha.gov.in', role: 'INVESTIGATOR', status: 'ACTIVE', lastLogin: '2026-08-25 14:05', department: 'Biometric Lab Division', badgeNumber: 'IIF-INV-3320' },
];

const INITIAL_SETTINGS: SystemSettings = {
  systemName: 'NEXA (AI Identity & Document Screening System)',
  organization: 'Ministry of Home Affairs / Sashastra Seema Bal',
  deploymentEnv: 'PRODUCTION-GOV-CLOUD (Air-Gapped Node)',
  sessionTimeoutMinutes: 15,
  mfaEnforced: true,
  minPasswordLength: 12,
  highRiskThreshold: 75,
  criticalRiskThreshold: 90,
  tamperingConfidenceCutoff: 85,
  faceMatchCutoff: 80,
  emailNotifications: true,
  smsAlerts: true,
  auditStreamSync: true,
  webhookEnabled: false,
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cases, setCases] = useState<CaseItem[]>(INITIAL_CASES);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(INITIAL_AUDIT_LOGS);
  const [adminUsers, setAdminUsers] = useState<AdminUserRecord[]>(INITIAL_ADMIN_USERS);
  const [settings, setSettings] = useState<SystemSettings>(INITIAL_SETTINGS);
  const [activeScreening, setActiveScreening] = useState<CompleteScreeningData>(DEMO_SCREENING_RESULT);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = (title: string, message: string, type: 'success' | 'error' | 'warning' | 'info' = 'info') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
    setToasts((prev) => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const addAuditEntry = (entry: Omit<AuditLogEntry, 'id' | 'timestamp'>) => {
    const now = new Date();
    const dateStr = now.toISOString().replace('T', ' ').substring(0, 19);
    const newEntry: AuditLogEntry = {
      id: `aud-${Date.now()}`,
      timestamp: dateStr,
      ...entry,
    };
    setAuditLogs((prev) => [newEntry, ...prev]);
  };

  const createCaseFromScreening = (
    screening: CompleteScreeningData,
    assignedOfficerName: string,
    officerRole: string
  ): CaseItem => {
    const caseNum = `CAS-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const now = new Date().toISOString().replace('T', ' ').substring(0, 19);
    
    const newCase: CaseItem = {
      id: `case-${Date.now()}`,
      caseNumber: caseNum,
      identityName: screening.identity.fullName,
      identityId: screening.identity.identityId,
      documentType: screening.identity.documentType,
      documentNumber: screening.identity.documentNumber,
      riskScore: screening.overallRisk.score,
      riskLevel: screening.overallRisk.level,
      status: 'UNDER_REVIEW',
      assignedOfficer: 'Ananya Roy',
      assignedOfficerRole: 'Investigator',
      priority: screening.overallRisk.score >= 80 ? 'CRITICAL' : 'HIGH',
      createdAt: now,
      updatedAt: now,
      summary: screening.overallRisk.topReasons[0] || 'High risk screening anomalies identified by automated pipeline.',
      riskFactors: screening.overallRisk.topReasons,
      timeline: [
        {
          id: `t-${Date.now()}`,
          timestamp: now,
          action: 'Case Created from Automated Screening',
          author: assignedOfficerName,
          authorRole: officerRole,
          notes: `Automated 7-step screening generated risk score of ${screening.overallRisk.score}/100. Routed for forensic analysis.`,
        },
      ],
      notes: [
        {
          id: `n-${Date.now()}`,
          timestamp: now,
          author: assignedOfficerName,
          role: officerRole,
          text: `Auto-generated case summary: ${screening.overallRisk.topReasons.join('; ')}`,
        },
      ],
    };

    setCases((prev) => [newCase, ...prev]);

    addAuditEntry({
      user: assignedOfficerName,
      role: officerRole,
      action: 'CASE_CREATED',
      actionType: 'CASE_MODIFICATION',
      entity: `${screening.identity.documentType} #${screening.identity.documentNumber} (${screening.identity.fullName})`,
      caseId: caseNum,
      result: 'FLAGGED',
      status: 'ALERT',
      ipAddress: '10.22.10.45 (Border-Screening-Terminal)',
      details: `Created investigation case with risk score ${screening.overallRisk.score} (${screening.overallRisk.level}).`,
    });

    showToast('Case Created Successfully', `Investigation ${caseNum} registered and queued for forensics.`, 'success');
    return newCase;
  };

  const updateCaseStatus = (
    caseId: string,
    newStatus: CaseItem['status'],
    authorName: string,
    authorRole: string,
    reason?: string
  ) => {
    const now = new Date().toISOString().replace('T', ' ').substring(0, 19);

    setCases((prev) =>
      prev.map((c) => {
        if (c.id === caseId || c.caseNumber === caseId) {
          const actionName =
            newStatus === 'APPROVED'
              ? 'Case Approved & Cleared'
              : newStatus === 'REJECTED'
              ? 'Case Rejected & Interdiction Ordered'
              : newStatus === 'ESCALATED'
              ? 'Case Escalated to Council'
              : 'Status Updated';

          const updatedTimeline = [
            ...c.timeline,
            {
              id: `t-${Date.now()}`,
              timestamp: now,
              action: actionName,
              author: authorName,
              authorRole: authorRole,
              notes: reason || `Status changed to ${newStatus} by ${authorName}.`,
            },
          ];

          return {
            ...c,
            status: newStatus,
            updatedAt: now,
            timeline: updatedTimeline,
          };
        }
        return c;
      })
    );

    const targetCase = cases.find((c) => c.id === caseId || c.caseNumber === caseId);

    addAuditEntry({
      user: authorName,
      role: authorRole,
      action: newStatus === 'APPROVED' ? 'CASE_APPROVED' : newStatus === 'REJECTED' ? 'CASE_REJECTED' : 'CASE_STATUS_CHANGED',
      actionType: 'APPROVAL',
      entity: `Case #${targetCase?.caseNumber || caseId}`,
      caseId: targetCase?.caseNumber || caseId,
      result: 'SUCCESS',
      status: 'COMPLETED',
      ipAddress: '10.10.5.12 (Executive-Review-Node)',
      details: `Case status transitioned to ${newStatus}. Note: ${reason || 'Decision recorded and cryptographically logged.'}`,
    });

    showToast('Case Updated', `Case ${targetCase?.caseNumber || caseId} marked as ${newStatus}.`, 'success');
  };

  const addCaseNote = (
    caseId: string,
    authorNameOrNote: string,
    authorRoleOrName?: string,
    text?: string
  ) => {
    const now = new Date().toISOString().replace('T', ' ').substring(0, 19);
    let finalAuthor = authorNameOrNote;
    let finalRole = authorRoleOrName || 'Officer';
    let finalText = text || '';

    // Handle overload if called with (caseId, noteText, authorName)
    if (text === undefined && authorRoleOrName !== undefined) {
      finalText = authorNameOrNote;
      finalAuthor = authorRoleOrName;
      finalRole = 'Officer';
    }

    setCases((prev) =>
      prev.map((c) => {
        if (c.id === caseId || c.caseNumber === caseId) {
          return {
            ...c,
            updatedAt: now,
            notes: [
              ...c.notes,
              {
                id: `n-${Date.now()}`,
                timestamp: now,
                author: finalAuthor,
                role: finalRole,
                text: finalText,
              },
            ],
          };
        }
        return c;
      })
    );

    const targetCase = cases.find((c) => c.id === caseId || c.caseNumber === caseId);

    addAuditEntry({
      user: finalAuthor,
      role: (finalRole as Role) || 'VERIFICATION_OFFICER',
      action: 'CASE_NOTE_ADDED',
      actionType: 'CASE_MODIFICATION',
      entity: `Case #${targetCase?.caseNumber || caseId}`,
      caseId: targetCase?.caseNumber || caseId,
      result: 'SUCCESS',
      status: 'COMPLETED',
      ipAddress: '10.14.82.90 (Investigator-Terminal)',
      details: `Added note: "${(finalText || '').substring(0, 80)}${(finalText || '').length > 80 ? '...' : ''}"`,
    });

    showToast('Note Added', 'Investigator log updated.', 'info');
  };

  const addAdminUser = (user: Omit<AdminUserRecord, 'id' | 'lastLogin'>) => {
    const newRecord: AdminUserRecord = {
      ...user,
      id: `usr-${Date.now()}`,
      lastLogin: 'Never logged in (New)',
    };
    setAdminUsers((prev) => [newRecord, ...prev]);

    addAuditEntry({
      user: 'Rajesh Sharma',
      role: 'ADMIN',
      action: 'USER_CREATED',
      actionType: 'USER_MANAGEMENT',
      entity: `User: ${user.name} (${user.email})`,
      result: 'SUCCESS',
      status: 'COMPLETED',
      ipAddress: '10.14.82.1 (MHA-HQ-VLAN)',
      details: `Created user account with role ${user.role} and badge ${user.badgeNumber}.`,
    });

    showToast('User Created', `Account created for ${user.name} (${user.role}).`, 'success');
  };

  const updateUserRole = (userId: string, newRole: Role) => {
    setAdminUsers((prev) =>
      prev.map((u) => {
        if (u.id === userId) {
          return { ...u, role: newRole };
        }
        return u;
      })
    );

    const target = adminUsers.find((u) => u.id === userId);
    addAuditEntry({
      user: 'Rajesh Sharma',
      role: 'ADMIN',
      action: 'USER_ROLE_UPDATED',
      actionType: 'USER_MANAGEMENT',
      entity: `User: ${target?.name || userId}`,
      result: 'SUCCESS',
      status: 'COMPLETED',
      ipAddress: '10.14.82.1 (MHA-HQ-VLAN)',
      details: `Updated role to ${newRole}.`,
    });

    showToast('Role Updated', `User role changed to ${newRole}.`, 'info');
  };

  const toggleUserStatus = (userId: string) => {
    setAdminUsers((prev) =>
      prev.map((u) => {
        if (u.id === userId) {
          const nextStatus = u.status === 'ACTIVE' ? 'DISABLED' : 'ACTIVE';
          return { ...u, status: nextStatus };
        }
        return u;
      })
    );
    showToast('Status Toggled', 'User operational access status updated.', 'info');
  };

  const updateSettings = (newSettings: Partial<SystemSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
    addAuditEntry({
      user: 'Rajesh Sharma',
      role: 'ADMIN',
      action: 'SYSTEM_SETTINGS_UPDATED',
      actionType: 'SYSTEM_CONFIG',
      entity: 'Core System Configuration',
      result: 'SUCCESS',
      status: 'COMPLETED',
      ipAddress: '10.14.82.1 (MHA-HQ-VLAN)',
      details: 'Updated operational parameters and security thresholds.',
    });
    showToast('Settings Saved', 'System configurations updated and synchronized.', 'success');
  };

  return (
    <AppContext.Provider
      value={{
        cases,
        auditLogs,
        adminUsers,
        settings,
        activeScreening,
        toasts,
        showToast,
        removeToast,
        createCaseFromScreening,
        updateCaseStatus,
        addCaseNote,
        addAuditEntry,
        addAdminUser,
        updateUserRole,
        toggleUserStatus,
        updateSettings,
        setActiveScreening,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
