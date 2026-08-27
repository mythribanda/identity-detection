export type Role = 'ADMIN' | 'VERIFICATION_OFFICER' | 'INVESTIGATOR' | 'SENIOR_OFFICER' | 'AUDITOR';

export type Permission = 
  | 'view_dashboard'
  | 'run_screening'
  | 'view_cases'
  | 'manage_cases'
  | 'approve_cases'
  | 'search_identity'
  | 'view_analytics'
  | 'export_reports'
  | 'view_audit_logs'
  | 'manage_users'
  | 'manage_settings';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  roleTitle: string;
  department: string;
  badgeNumber: string;
  avatarUrl?: string;
  permissions: Permission[];
  lastLogin: string;
  status?: 'ACTIVE' | 'INACTIVE' | 'DISABLED';
}

export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export type CheckStatus = 'PASS' | 'WARNING' | 'FAIL' | 'PENDING' | 'RUNNING';

export type CaseStatus = 'UNDER_REVIEW' | 'ESCALATED' | 'APPROVED' | 'REJECTED' | 'CLOSED';


export interface PipelineStepData {
  id: string;
  name: string;
  shortName: string;
  iconName: string;
  status: CheckStatus;
  score: number; // 0-100
  summary: string;
  details?: Record<string, any>;
}

export interface OcrExtractedField {
  fieldName: string;
  documentValue: string;
  inputFormValue: string;
  confidence: number;
  isMismatch: boolean;
}

export interface DocValidationCheck {
  id: string;
  name: string;
  status: 'PASS' | 'WARNING' | 'FAIL';
  reason: string;
  category: string;
}

export interface TamperingAnomaly {
  type: string;
  description: string;
  confidence: number;
  severity: 'HIGH' | 'MEDIUM' | 'LOW';
  regionCoordinates?: { x: number; y: number; width: number; height: number };
}

export interface FaceMatchResult {
  docFaceUrl: string;
  liveFaceUrl: string;
  matchScore: number;
  livenessResult: 'REAL' | 'SPOOF_DETECTED' | 'UNCERTAIN';
  livenessConfidence: number;
  faceQuality: 'EXCELLENT' | 'GOOD' | 'POOR';
  matchStatus: 'MATCH' | 'POSSIBLE MATCH' | 'NO MATCH';
  landmarksMatched: number;
  poseAngleMatch: boolean;
}

export interface CrossDocComparison {
  field: string;
  doc1Type: string;
  doc1Value: string;
  doc2Type: string;
  doc2Value: string;
  isMismatch: boolean;
  notes: string;
}

export interface NetworkNode {
  id: string;
  label: string;
  type: 'IDENTITY' | 'PHONE' | 'ADDRESS' | 'BANK_ACCOUNT' | 'COMPANY' | 'DOCUMENT' | 'EVIDENCE' | 'AUTHORITY';
  isFlagged?: boolean;
  isPrimary?: boolean;
  details?: string;
  x?: number;
  y?: number;
}

export interface NetworkLink {
  source: string;
  target: string;
  label: string;
  isSuspicious?: boolean;
}

export interface CaseItem {
  id: string;
  caseNumber: string;
  identityName: string;
  identityId: string;
  documentType: string;
  documentNumber: string;
  riskScore: number;
  riskLevel: RiskLevel;
  status: 'UNDER_REVIEW' | 'ESCALATED' | 'APPROVED' | 'REJECTED' | 'CLOSED';
  assignedOfficer: string;
  assignedOfficerRole: string;
  priority: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  createdAt: string;
  updatedAt: string;
  summary: string;
  riskFactors: string[];
  timeline: {
    id: string;
    timestamp: string;
    action: string;
    author: string;
    authorRole: string;
    notes?: string;
  }[];
  notes: {
    id: string;
    timestamp: string;
    author: string;
    role: string;
    text: string;
  }[];
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  user: string;
  role: string;
  action: string;
  actionType: 'SCREENING' | 'CASE_MODIFICATION' | 'APPROVAL' | 'LOGIN' | 'SYSTEM_CONFIG' | 'USER_MANAGEMENT';
  entity: string;
  caseId?: string;
  result: 'SUCCESS' | 'WARNING' | 'FAILED' | 'FLAGGED';
  status: 'COMPLETED' | 'LOGGED' | 'ALERT';
  ipAddress: string;
  details: string;
}

export interface IdentityRecord {
  id: string;
  fullName: string;
  nationalId: string;
  dob: string;
  gender: string;
  nationality: string;
  documentType: string;
  documentNumber: string;
  riskScore: number;
  riskLevel: RiskLevel;
  verificationStatus: 'VERIFIED' | 'SUSPICIOUS' | 'FLAGGED' | 'PENDING';
  linkedCasesCount: number;
  lastActivity: string;
  photoUrl: string;
  address: string;
  phone: string;
  linkedIdentities: {
    name: string;
    relation: string;
    risk: RiskLevel;
  }[];
}

export interface AdminUserRecord {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: 'ACTIVE' | 'DISABLED' | 'SUSPENDED';
  lastLogin: string;
  department: string;
  badgeNumber: string;
}

export interface SystemSettings {
  systemName: string;
  organization: string;
  deploymentEnv: string;
  sessionTimeoutMinutes: number;
  mfaEnforced: boolean;
  minPasswordLength: number;
  highRiskThreshold: number;
  criticalRiskThreshold: number;
  tamperingConfidenceCutoff: number;
  faceMatchCutoff: number;
  emailNotifications: boolean;
  smsAlerts: boolean;
  auditStreamSync: boolean;
  webhookEnabled: boolean;
}
