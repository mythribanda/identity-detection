import {
  PipelineStepData,
  OcrExtractedField,
  DocValidationCheck,
  TamperingAnomaly,
  FaceMatchResult,
  CrossDocComparison,
  NetworkNode,
  NetworkLink,
} from '../types';

export interface CompleteScreeningData {
  identity: {
    fullName: string;
    identityId: string;
    dob: string;
    gender: string;
    nationality: string;
    documentType: string;
    documentNumber: string;
    documentImage: string;
    livePhoto: string;
  };
  overallRisk: {
    score: number;
    level: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
    recommendation: 'REJECT & INTERDICT' | 'FURTHER INVESTIGATION' | 'FAST TRACK APPROVAL';
    topReasons: string[];
    breakdown: { name: string; score: number; color: string }[];
  };
  steps: PipelineStepData[];
  ocr: {
    overallConfidence: number;
    mrzLine1: string;
    mrzLine2: string;
    extractedFields: OcrExtractedField[];
  };
  docValidation: {
    overallStatus: 'FAIL' | 'WARNING' | 'PASS';
    checks: DocValidationCheck[];
  };
  tampering: {
    manipulationProbability: number;
    tamperingDetected: boolean;
    anomalies: TamperingAnomaly[];
    documentHeatmapUrl: string;
  };
  faceMatch: FaceMatchResult;
  crossDoc: {
    doc1Name: string;
    doc2Name: string;
    mismatchCount: number;
    comparisons: CrossDocComparison[];
  };
  identityGraph: {
    nodes: NetworkNode[];
    links: NetworkLink[];
    suspiciousFindings: string[];
  };
}

export const DEMO_SCREENING_RESULT: CompleteScreeningData = {
  identity: {
    fullName: 'Tariq Mehmood',
    identityId: 'NEXA-ID-2026-98124',
    dob: '1988-04-12',
    gender: 'Male',
    nationality: 'Indian',
    documentType: 'Passport',
    documentNumber: 'Z8891240',
    documentImage: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=600&auto=format&fit=crop&q=80',
    livePhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=80',
  },
  overallRisk: {
    score: 87,
    level: 'HIGH',
    recommendation: 'REJECT & INTERDICT',
    topReasons: [
      'Font manipulation & cloned pixel region detected in DOB field (Manipulation Probability: 91.4%)',
      'Critical Date-of-Birth mismatch: Passport says 1988-04-12 while Driving License record holds 1991-09-03',
      'Identity node linked via shared mobile number (+91 98765 43210) to 2 blacklisted fraud clusters',
    ],
    breakdown: [
      { name: 'Document Integrity', score: 82, color: '#ef4444' },
      { name: 'Biometric Discrepancy', score: 12, color: '#10b981' },
      { name: 'Cross-Record Match', score: 91, color: '#dc2626' },
      { name: 'Network / Syndicate', score: 88, color: '#ef4444' },
      { name: 'Behavioral Velocity', score: 74, color: '#f59e0b' },
    ],
  },
  steps: [
    {
      id: 'ocr',
      name: 'Optical Character Recognition',
      shortName: 'OCR',
      iconName: 'FileText',
      status: 'WARNING',
      score: 86,
      summary: 'MRZ checksum discrepancy found in DOB parity block',
    },
    {
      id: 'doc_val',
      name: 'Document Validation',
      shortName: 'Doc Validation',
      iconName: 'ShieldCheck',
      status: 'FAIL',
      score: 41,
      summary: 'Failed security microprint & MRZ parity checksum',
    },
    {
      id: 'tampering',
      name: 'Tampering Detection',
      shortName: 'Forensics',
      iconName: 'AlertTriangle',
      status: 'FAIL',
      score: 91,
      summary: '91.4% manipulation probability in DOB and photo borders',
    },
    {
      id: 'face_match',
      name: 'Biometric Face Match',
      shortName: 'Face Match',
      iconName: 'UserCheck',
      status: 'PASS',
      score: 94,
      summary: '94.2% facial similarity; Liveness confirmed (Real)',
    },
    {
      id: 'cross_doc',
      name: 'Cross-Document Check',
      shortName: 'Cross Check',
      iconName: 'CopyCheck',
      status: 'FAIL',
      score: 28,
      summary: 'Severe DOB mismatch vs State Transport Driving License record',
    },
    {
      id: 'identity_analysis',
      name: 'Identity Graph Analysis',
      shortName: 'Graph Analysis',
      iconName: 'Share2',
      status: 'FAIL',
      score: 88,
      summary: 'Phone number linked to 3 alternate identities across 2 states',
    },
    {
      id: 'risk_score',
      name: 'Consolidated Risk Score',
      shortName: 'Risk Engine',
      iconName: 'Activity',
      status: 'FAIL',
      score: 87,
      summary: 'High Risk (87/100) — Recommendation: Reject & Interdict',
    },
  ],
  ocr: {
    overallConfidence: 86.4,
    mrzLine1: 'P<INDMEHMOOD<<TARIQ<<<<<<<<<<<<<<<<<<<<<<<<<',
    mrzLine2: 'Z8891240<2IND8804128M3104118<<<<<<<<<<<<<<04',
    extractedFields: [
      { fieldName: 'Full Name', documentValue: 'TARIQ MEHMOOD', inputFormValue: 'Tariq Mehmood', confidence: 99.2, isMismatch: false },
      { fieldName: 'Document Number', documentValue: 'Z8891240', inputFormValue: 'Z8891240', confidence: 98.4, isMismatch: false },
      { fieldName: 'Date of Birth', documentValue: '12/04/1988', inputFormValue: '12/04/1988', confidence: 84.1, isMismatch: true },
      { fieldName: 'Nationality', documentValue: 'IND (Indian)', inputFormValue: 'Indian', confidence: 99.0, isMismatch: false },
      { fieldName: 'Gender', documentValue: 'MALE (M)', inputFormValue: 'Male', confidence: 97.6, isMismatch: false },
      { fieldName: 'Expiry Date', documentValue: '11/04/2031', inputFormValue: '11/04/2031', confidence: 96.3, isMismatch: false },
      { fieldName: 'Place of Issue', documentValue: 'NEW DELHI', inputFormValue: 'New Delhi', confidence: 94.8, isMismatch: false },
      { fieldName: 'MRZ Checksum Parity', documentValue: 'FAIL (Checksum 8 != Calculated 4)', inputFormValue: 'N/A', confidence: 71.0, isMismatch: true },
    ],
  },
  docValidation: {
    overallStatus: 'FAIL',
    checks: [
      { id: 'dv1', name: 'Document Format & Standard', status: 'PASS', reason: 'Complies with ICAO Doc 9303 Part 3 Standard', category: 'Standardization' },
      { id: 'dv2', name: 'MRZ Checksum Validation', status: 'FAIL', reason: 'Parity check calculation failure in Date-of-Birth block', category: 'Checksum' },
      { id: 'dv3', name: 'Document Expiry Verification', status: 'PASS', reason: 'Document valid until April 2031 (Not expired)', category: 'Validity' },
      { id: 'dv4', name: 'Internal Field Consistency', status: 'WARNING', reason: 'Discrepancy in visual zone date format vs MRZ line date code', category: 'Consistency' },
      { id: 'dv5', name: 'Barcode / 2D QR Verification', status: 'PASS', reason: 'Digital signature from India Passport Authority verified', category: 'Digital Seal' },
      { id: 'dv6', name: 'Security Hologram & Guilloche', status: 'FAIL', reason: 'Ghost pattern discontinuity detected in bottom-left guilloche wave', category: 'Physical Security' },
      { id: 'dv7', name: 'Gov Template Match Matrix', status: 'PASS', reason: 'Dimensions, font layout match 2021 Indian Passport Series V3', category: 'Template Matrix' },
    ],
  },
  tampering: {
    manipulationProbability: 91.4,
    tamperingDetected: true,
    documentHeatmapUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=800&auto=format&fit=crop&q=80',
    anomalies: [
      { type: 'Font Inconsistency', description: 'Glyph kerning and anti-aliasing anomaly in DOB field "1988". Font weight 14% heavier than standard template.', confidence: 94.8, severity: 'HIGH' },
      { type: 'Pixel Clone Artifact', description: 'Cloned pixel pattern identified in region surrounding the birth year digit "8". Suggests manual digital patching.', confidence: 89.2, severity: 'HIGH' },
      { type: 'JPEG Compression Anomaly (ELA)', description: 'Error Level Analysis reveals higher compression gradient in the portrait border zone.', confidence: 86.5, severity: 'MEDIUM' },
      { type: 'Metadata Exif Anomaly', description: 'Software metadata tag "Adobe Photoshop 24.1 (Windows)" embedded in EXIF segment.', confidence: 99.1, severity: 'HIGH' },
    ],
  },
  faceMatch: {
    docFaceUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
    liveFaceUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80',
    matchScore: 94.2,
    livenessResult: 'REAL',
    livenessConfidence: 98.6,
    faceQuality: 'EXCELLENT',
    matchStatus: 'MATCH',
    landmarksMatched: 128,
    poseAngleMatch: true,
  },
  crossDoc: {
    doc1Name: 'Indian Passport (Presented: Z8891240)',
    doc2Name: 'State Transport Driving License (DL-14-201889)',
    mismatchCount: 2,
    comparisons: [
      { field: 'Full Name', doc1Type: 'Passport', doc1Value: 'TARIQ MEHMOOD', doc2Type: 'Driving License', doc2Value: 'TARIQ MEHMOOD', isMismatch: false, notes: 'Exact match' },
      { field: 'Date of Birth', doc1Type: 'Passport', doc1Value: '12/04/1988 (1988)', doc2Type: 'Driving License', doc2Value: '03/09/1991 (1991)', isMismatch: true, notes: 'CRITICAL: 3-year age discrepancy between official records' },
      { field: 'Father Name', doc1Type: 'Passport', doc1Value: 'FAROOQ MEHMOOD', doc2Type: 'Driving License', doc2Value: 'FAROOQ MEHMOOD', isMismatch: false, notes: 'Exact match' },
      { field: 'Permanent Address', doc1Type: 'Passport', doc1Value: 'Flat 402, Green Avenue, Delhi', doc2Type: 'Driving License', doc2Value: 'H-18, Sector 12, Noida, UP', isMismatch: true, notes: 'Cross-state residence difference (Secondary flag)' },
      { field: 'Gender', doc1Type: 'Passport', doc1Value: 'MALE', doc2Type: 'Driving License', doc2Value: 'MALE', isMismatch: false, notes: 'Exact match' },
    ],
  },
  identityGraph: {
    nodes: [
      { id: '1', label: 'Tariq Mehmood (Current)', type: 'IDENTITY', isPrimary: true, isFlagged: true, details: 'Passport Z8891240 (Risk: 87)' },
      { id: '2', label: '+91 98765 43210', type: 'PHONE', isFlagged: true, details: 'Linked to 3 national IDs' },
      { id: '3', label: 'Tariq M. Khan', type: 'IDENTITY', isFlagged: true, details: 'Voter ID VTR-99014 (Blacklisted 2024)' },
      { id: '4', label: 'Flat 402, Green Ave, Delhi', type: 'ADDRESS', isFlagged: false, details: 'Registered address' },
      { id: '5', label: 'Ravi S. Verma', type: 'IDENTITY', isFlagged: true, details: 'Passport P339011 (SSB Case CAS-2025-119)' },
      { id: '6', label: 'Alpha Trans Cargo Ltd', type: 'COMPANY', isFlagged: true, details: 'Shell entity under ED inquiry' },
    ],
    links: [
      { source: '1', target: '2', label: 'Registered Mobile', isSuspicious: true },
      { source: '2', target: '3', label: 'Alternate Identity (Same SIM)', isSuspicious: true },
      { source: '1', target: '4', label: 'Document Address', isSuspicious: false },
      { source: '4', target: '5', label: 'Shared Co-tenant (Red-Flag)', isSuspicious: true },
      { source: '3', target: '6', label: 'Authorised Signatory', isSuspicious: true },
    ],
    suspiciousFindings: [
      'Phone number +91 98765 43210 is shared simultaneously by "Tariq Mehmood" and blacklisted identity "Tariq M. Khan"',
      'Co-tenant linkage at Flat 402 with convicted document forger "Ravi S. Verma" (Case #CAS-2025-119)',
      'Shell corporation Alpha Trans Cargo Ltd detected as employer in banking cross-reference',
    ],
  },
};
