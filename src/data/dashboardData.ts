import { Role } from '../types';

export interface DashboardStats {
  kpis: {
    label: string;
    value: string | number;
    change?: string;
    isPositive?: boolean;
    trend?: string;
    subtext?: string;
  }[];
  charts: {
    verificationTrend?: { name: string; verified: number; flagged: number; highRisk: number }[];
    riskDistribution?: { name: string; value: number; color: string }[];
    workloadMetrics?: { label: string; value: number; max: number }[];
  };
  alerts?: {
    id: string;
    title: string;
    time: string;
    severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
    description: string;
    entity: string;
  }[];
}

export const ROLE_DASHBOARD_DATA: Record<Role, DashboardStats> = {
  ADMIN: {
    kpis: [
      { label: 'Total Screened', value: '128,420', change: '+14.2%', isPositive: true, trend: 'vs last month', subtext: '99.98% System Uptime' },
      { label: 'Verified Clean', value: '118,900', change: '+12.8%', isPositive: true, trend: '92.6% pass rate', subtext: 'Instant pass rate' },
      { label: 'Suspicious Flagged', value: '4,892', change: '-2.4%', isPositive: true, trend: 'routed to officers', subtext: 'Under secondary check' },
      { label: 'High-Risk Detected', value: '1,284', change: '+8.1%', isPositive: false, trend: 'Critical threat rate', subtext: 'Forensic matches' },
      { label: 'Active System Users', value: '47', change: '5 roles', isPositive: true, trend: 'Across 12 border posts', subtext: 'All nodes synchronized' },
      { label: 'Fraud Detection Rate', value: '3.8%', change: '+0.4%', isPositive: true, trend: 'AI Forensics Model v4.2', subtext: 'False positive < 0.05%' },
    ],
    charts: {
      verificationTrend: [
        { name: 'Mon', verified: 4200, flagged: 180, highRisk: 42 },
        { name: 'Tue', verified: 4500, flagged: 195, highRisk: 38 },
        { name: 'Wed', verified: 4800, flagged: 220, highRisk: 61 },
        { name: 'Thu', verified: 5100, flagged: 210, highRisk: 49 },
        { name: 'Fri', verified: 5600, flagged: 280, highRisk: 78 },
        { name: 'Sat', verified: 6100, flagged: 310, highRisk: 84 },
        { name: 'Sun', verified: 5800, flagged: 290, highRisk: 65 },
      ],
      riskDistribution: [
        { name: 'Clean / Verified', value: 118900, color: '#10b981' },
        { name: 'Minor Discrepancy', value: 3344, color: '#3b82f6' },
        { name: 'Suspicious / In Review', value: 4892, color: '#f59e0b' },
        { name: 'High Risk / Synthetic', value: 1284, color: '#ef4444' },
      ],
    },
    alerts: [
      { id: 'ALT-991', title: 'Repeated Synthetic Face Cluster', time: '12 mins ago', severity: 'CRITICAL', description: 'Same generated facial portrait detected across 4 distinct national IDs at Raxaul checkpost.', entity: 'Passport #Z8891240' },
      { id: 'ALT-990', title: 'Font Manipulation Anomaly', time: '45 mins ago', severity: 'HIGH', description: 'Micro-font discrepancy detected in DOB region on Driving License DL-14-201889.', entity: 'Identity: Tariq Mehmood' },
      { id: 'ALT-989', title: 'Blacklist Identity Cross-Match', time: '2 hours ago', severity: 'CRITICAL', description: 'Biometric vector matches SSB Red-Notice watchlist (Confidence: 94.2%).', entity: 'Case: CAS-2026-8891' },
      { id: 'ALT-988', title: 'MRZ Checksum Check Failed', time: '4 hours ago', severity: 'MEDIUM', description: 'Passport MRZ calculation failed parity bit check in nationality segment.', entity: 'Doc #P8834190' },
    ],
  },
  VERIFICATION_OFFICER: {
    kpis: [
      { label: 'Assigned Verifications', value: '24', change: '8 high priority', isPositive: false, trend: 'Today queue', subtext: 'Border Checkpost 04' },
      { label: 'Pending Processing', value: '7', change: 'Avg 4.2m wait', isPositive: true, trend: 'In live buffer', subtext: 'Requires manual review' },
      { label: 'Today Completed', value: '11', change: '+3 vs yesterday', isPositive: true, trend: 'Target: 15/day', subtext: 'All reports filed' },
      { label: 'Flagged For Deep Check', value: '3', change: 'Sent to Forensic', isPositive: false, trend: 'High tampering score', subtext: 'Cases spawned' },
    ],
    charts: {
      workloadMetrics: [
        { label: 'Passports Screened', value: 14, max: 20 },
        { label: 'National IDs Screened', value: 8, max: 15 },
        { label: 'Driving Licenses', value: 5, max: 10 },
        { label: 'Visa Clearances', value: 4, max: 5 },
      ],
      verificationTrend: [
        { name: '08:00', verified: 2, flagged: 0, highRisk: 0 },
        { name: '10:00', verified: 3, flagged: 1, highRisk: 0 },
        { name: '12:00', verified: 2, flagged: 0, highRisk: 1 },
        { name: '14:00', verified: 3, flagged: 1, highRisk: 1 },
        { name: '16:00', verified: 1, flagged: 1, highRisk: 1 },
      ],
    },
    alerts: [
      { id: 'VO-ALT-01', title: 'Immediate Passport Review', time: 'Just now', severity: 'HIGH', description: 'Tariq Mehmood passport shows DOB discrepancy with driving license database.', entity: 'Passport #Z8891240' },
      { id: 'VO-ALT-02', title: 'Fast-Track Clearance Alert', time: '20 mins ago', severity: 'LOW', description: 'Diplomatic passport verified clean with valid digital MRZ seal.', entity: 'Passport #D992104' },
    ],
  },
  INVESTIGATOR: {
    kpis: [
      { label: 'Open Investigations', value: '18', change: '+2 this week', isPositive: false, trend: 'Active forensic files', subtext: '4 assigned to you' },
      { label: 'Critical Cases', value: '6', change: 'Cross-border nexus', isPositive: false, trend: 'High fraud certainty', subtext: 'Escalated to Senior Officers' },
      { label: 'Identity Clusters', value: '4', change: 'Multi-document syndicates', isPositive: false, trend: 'Graph analysis flagged', subtext: 'Shared phone / address' },
      { label: 'Evidence Pending', value: '9', change: 'Biometric lab queries', isPositive: true, trend: 'Awaiting lab forensics', subtext: 'Turnaround < 24h' },
    ],
    charts: {
      riskDistribution: [
        { name: 'Synthetic Identity', value: 8, color: '#ef4444' },
        { name: 'Document Forgery', value: 6, color: '#f59e0b' },
        { name: 'Impersonation / Ghost', value: 3, color: '#8b5cf6' },
        { name: 'Serial Smuggling Nexus', value: 1, color: '#dc2626' },
      ],
    },
    alerts: [
      { id: 'INV-ALT-01', title: 'Multi-Identity Phone Nexus', time: '18 mins ago', severity: 'CRITICAL', description: 'Phone +91 98765 43210 found associated with 3 conflicting voter IDs and 1 fake passport.', entity: 'Cluster #CL-402' },
      { id: 'INV-ALT-02', title: 'AI-Generated Portrait Found', time: '1 hour ago', severity: 'HIGH', description: 'StyleGAN artifact detected around earlobes and iris symmetry in passport photo.', entity: 'Case: CAS-2026-8891' },
    ],
  },
  SENIOR_OFFICER: {
    kpis: [
      { label: 'Pending Decisions', value: '12', change: 'Requires signing', isPositive: false, trend: 'Awaiting executive approval', subtext: 'Action required' },
      { label: 'Escalated Files', value: '5', change: 'Direct Intelligence inputs', isPositive: false, trend: 'High security risk', subtext: 'Ministry review' },
      { label: 'Approved Today', value: '8', change: 'Cleared with caution notes', isPositive: true, trend: 'Average review time 6m', subtext: 'Dispatched to border' },
      { label: 'Rejected Today', value: '2', change: 'Blacklisted & Reported', isPositive: false, trend: 'Detention orders issued', subtext: 'FIR / SSB logged' },
    ],
    charts: {
      workloadMetrics: [
        { label: 'Critical Escalate Queue', value: 5, max: 10 },
        { label: 'Standard Review Queue', value: 7, max: 15 },
        { label: 'Post-Verification Clearance', value: 8, max: 10 },
        { label: 'Inter-Agency Intel Requests', value: 3, max: 5 },
      ],
    },
    alerts: [
      { id: 'SO-ALT-01', title: 'Case Escalation for Approval: CAS-2026-8891', time: '10 mins ago', severity: 'CRITICAL', description: 'Investigator Ananya Roy recommended REJECTION and INTERDICTION for Tariq Mehmood (Risk Score: 87).', entity: 'Tariq Mehmood' },
      { id: 'SO-ALT-02', title: 'Diplomatic Clearance Review', time: '1 hour ago', severity: 'LOW', description: 'Embassy request verified clean across all 7 automated pipelines.', entity: 'Jean-Luc Moreau' },
    ],
  },
  AUDITOR: {
    kpis: [
      { label: 'Total Audit Events', value: '4,823', change: 'Immutable ledger', isPositive: true, trend: 'Last 30 days', subtext: 'Cryptographically hashed' },
      { label: 'Verification Actions', value: '217', change: 'Today', isPositive: true, trend: 'Across all 5 posts', subtext: 'Zero unauthorized breaches' },
      { label: 'Case Modifications', value: '32', change: 'Tracked & Signed', isPositive: true, trend: 'Full timeline fidelity', subtext: 'Audit grade AA+' },
      { label: 'Login & Session Events', value: '89', change: '100% MFA validated', isPositive: true, trend: 'Zero failed brute attempts', subtext: 'Zero IP anomalies' },
    ],
    charts: {
      verificationTrend: [
        { name: 'Mon', verified: 340, flagged: 18, highRisk: 4 },
        { name: 'Tue', verified: 410, flagged: 21, highRisk: 3 },
        { name: 'Wed', verified: 390, flagged: 19, highRisk: 5 },
        { name: 'Thu', verified: 480, flagged: 27, highRisk: 6 },
        { name: 'Fri', verified: 520, flagged: 34, highRisk: 8 },
        { name: 'Sat', verified: 490, flagged: 31, highRisk: 7 },
        { name: 'Sun', verified: 440, flagged: 22, highRisk: 4 },
      ],
    },
    alerts: [
      { id: 'AUD-ALT-01', title: 'Role Permission Verification Passed', time: '25 mins ago', severity: 'LOW', description: 'Automated policy validator verified 47 user privilege bounds with zero violations.', entity: 'Audit Routine #991' },
      { id: 'AUD-ALT-02', title: 'Session Timeout Enforced', time: '1 hour ago', severity: 'LOW', description: 'Investigator session terminated automatically after 15 minutes of idle time.', entity: 'IP: 10.14.82.11' },
    ],
  },
};
