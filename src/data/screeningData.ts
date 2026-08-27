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
    placeOfBirth?: string;
    placeOfIssue?: string;
    dateOfIssue?: string;
    dateOfExpiry?: string;
    holderSignature?: string;
  };
  fakePassport: {
    documentType: string;
    country: string;
    countryCode: string;
    type: string;
    surname: string;
    givenNames: string;
    fullName: string;
    nationality: string;
    gender: string;
    dateOfBirth: string;
    placeOfBirth: string;
    placeOfIssue: string;
    passportNumber: string;
    dateOfIssue: string;
    dateOfExpiry: string;
    holderSignature: string;
    verification: {
      documentAuthenticity: string;
      mrzDetected: boolean;
      mrzValidation: string;
      tamperingDetected: boolean;
      authenticityScore: number;
      status: string;
    };
    image: string;
  };
  realDrivingLicense: {
    documentType: string;
    country: string;
    state: string;
    licenseNumber: string;
    holderName: string;
    address: string;
    issuedOn: string;
    issuingAuthority: string;
    verification: {
      documentDetected: boolean;
      documentTypeDetected: boolean;
      photoPresent: boolean;
      imageQuality: string;
      status: string;
    };
    image: string;
  };
  crossDocumentVerification: {
    comparison: {
      nameMatch: string;
      dateOfBirthMatch: string;
      faceMatch: string;
      documentAuthenticity: string;
      overallResult: string;
    };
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

export const DEMO_FAKE_PASSPORT = {
  documentType: 'Passport',
  country: 'India',
  countryCode: 'IND',
  type: 'P',

  surname: 'BANDA',
  givenNames: 'MYTHRI RAJ',
  fullName: 'MYTHRI RAJ BANDA',

  nationality: 'INDIAN',
  gender: 'F',
  dateOfBirth: '05/06/2005', // Tampered visual field

  placeOfBirth: 'HYDERABAD, TELANGANA',
  placeOfIssue: 'HYDERABAD',

  passportNumber: 'Z1234567',
  dateOfIssue: '20/05/2024',
  dateOfExpiry: '19/05/2034',

  holderSignature: 'Mythri Raj Banda',
  mrzLine1: 'P<INDBANDA<<MYTHRI<RAJ<<<<<<<<<<<<<<<<<<<<<<<',
  mrzLine2: 'Z1234567<9IND0506050F3405196<<<<<<<<<<<<<<<8',

  verification: {
    documentAuthenticity: 'SUSPICIOUS (TAMPERED)',
    mrzDetected: true,
    mrzValidation: 'FAILED',
    tamperingDetected: true,
    authenticityScore: 32,
    status: 'FLAGGED',
  },

  image: '/uploads/fake_passport.png',
};

export const DEMO_REAL_DRIVING_LICENSE = {
  documentType: 'Indian Union Driving Licence',
  country: 'India',
  state: 'Telangana',

  licenseNumber: '1070701999',
  holderName: 'GOVIND RAJU B',
  fatherOrGuardianName: 'B NARSING RAO',
  address: 'FLAT NO 106, VANI NAGAR, HARSHA APTS MALKAJGIRI, MALKAJGIRI, MEDCHAL M-GIRI - 500047',

  issuedOn: '16/10/2019',
  issuingAuthority: 'RTA UPPAL',

  verification: {
    documentDetected: true,
    documentTypeDetected: true,
    photoPresent: true,
    imageQuality: 'HIGH',
    status: 'AUTHENTIC_STATE_RECORD',
  },

  image: '/uploads/real_drivinglicense.jpeg',
};

export const DEMO_FIELD_VERIFICATION_IMAGES = {
  image1: {
    id: 'field_cam_01',
    label: 'Field Verification — Image 1 (Male Subject / Govind Raju B)',
    filename: 'WhatsApp Image 2026-08-27 at 10.26.31.jpeg',
    url: '/uploads/field_verification_1.png',
    subject: 'Govind Raju B',
    subjectType: 'Male, Collared Striped Shirt',
    faceMatchScoreVsDL: 94.8,
    faceMatchStatusVsDL: 'CONFIRMED MATCH',
    faceMatchScoreVsPassport: 11.2,
    faceMatchStatusVsPassport: 'FAILED MATCH (CROSS-GENDER)',
    liveness: 'REAL (98.4%)',
  },
  image2: {
    id: 'field_cam_02',
    label: 'Field Verification — Image 2 (Female Subject / Mythri Raj Banda)',
    filename: 'WhatsApp Image 2026-08-27 at 10.26.28.jpeg',
    url: '/uploads/field_verification_2.png',
    subject: 'Mythri Raj Banda',
    subjectType: 'Female, Striped T-Shirt',
    faceMatchScoreVsPassport: 92.6,
    faceMatchStatusVsPassport: 'MATCH (PASSPORT HOLDER)',
    faceMatchScoreVsDL: 8.4,
    faceMatchStatusVsDL: 'MISMATCH',
    liveness: 'REAL (99.1%)',
  },
};

export const DEMO_CROSS_DOCUMENT_VERIFICATION = {
  passport: DEMO_FAKE_PASSPORT,
  drivingLicense: DEMO_REAL_DRIVING_LICENSE,
  fieldImages: DEMO_FIELD_VERIFICATION_IMAGES,

  comparison: {
    nameMatch: 'MISMATCH (BANDA MYTHRI RAJ vs GOVIND RAJU B)',
    dateOfBirthMatch: 'UNAVAILABLE / CONFLICTING',
    faceMatch: 'CROSS-SUBJECT IDENTITY CONFLICT',
    documentAuthenticity: 'PASSPORT FLAGGED (SCORE: 32%) vs DL VERIFIED',
    overallResult: 'REJECT & MANUAL REVIEW',
  },
};

export const DEMO_SCREENING_RESULT: CompleteScreeningData = {
  identity: {
    fullName: 'MYTHRI RAJ BANDA',
    identityId: 'NEXA-ID-2026-98124',
    dob: '05/06/2005',
    gender: 'F',
    nationality: 'INDIAN',
    documentType: 'Passport',
    documentNumber: 'Z1234567',
    placeOfBirth: 'HYDERABAD, TELANGANA',
    placeOfIssue: 'HYDERABAD',
    dateOfIssue: '20/05/2024',
    dateOfExpiry: '19/05/2034',
    holderSignature: 'Mythri Raj Banda',
    documentImage: '/uploads/fake_passport.png',
    livePhoto: '/uploads/field_verification_1.png',
  },
  fakePassport: DEMO_FAKE_PASSPORT,
  realDrivingLicense: DEMO_REAL_DRIVING_LICENSE,
  crossDocumentVerification: DEMO_CROSS_DOCUMENT_VERIFICATION,
  overallRisk: {
    score: 88,
    level: 'HIGH',
    recommendation: 'REJECT & INTERDICT',
    topReasons: [
      'Font manipulation & cloned pixel region detected in DOB field (Manipulation Probability: 91.4%)',
      'Synthetic passport #Z1234567: MRZ checksum parity calculation failed against embedded hash',
      'Cross-document conflict: Passport authenticity FLAGGED; reference Telangana DL verification requires MANUAL REVIEW',
    ],
    breakdown: [
      { name: 'Document Integrity', score: 88, color: '#ef4444' },
      { name: 'Biometric Discrepancy', score: 46, color: '#f59e0b' },
      { name: 'Cross-Record Match', score: 92, color: '#dc2626' },
      { name: 'MRZ / Checksum Validation', score: 85, color: '#ef4444' },
      { name: 'Field Evidence Confidence', score: 68, color: '#f59e0b' },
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
      summary: 'MRZ checksum discrepancy found in DOB & parity hash block',
    },
    {
      id: 'doc_val',
      name: 'Document Validation',
      shortName: 'Doc Validation',
      iconName: 'ShieldCheck',
      status: 'FAIL',
      score: 32,
      summary: 'Failed MRZ parity checksum & physical security microprint (Authenticity Score: 32%)',
    },
    {
      id: 'tampering',
      name: 'Tampering Detection',
      shortName: 'Forensics',
      iconName: 'AlertTriangle',
      status: 'FAIL',
      score: 91,
      summary: '91.4% manipulation probability in DOB (05/06/2005) & photo boundary',
    },
    {
      id: 'face_match',
      name: 'Biometric Face Match & Field Verification',
      shortName: 'Face & Field',
      iconName: 'UserCheck',
      status: 'WARNING',
      score: 68,
      summary: 'Field Verification: Camera 1 Match 91.4% / Camera 2 Low Confidence 54.2% (Review Required)',
    },
    {
      id: 'cross_doc',
      name: 'Cross-Document Reconciliation',
      shortName: 'Cross Check',
      iconName: 'CopyCheck',
      status: 'FAIL',
      score: 28,
      summary: 'Passport FLAGGED vs Reference Telangana DL (Manual Review Required)',
    },
    {
      id: 'identity_analysis',
      name: 'Identity Graph Analysis',
      shortName: 'Graph Analysis',
      iconName: 'Share2',
      status: 'WARNING',
      score: 72,
      summary: 'Passport number flagged as synthetic test identity in SSB registry',
    },
    {
      id: 'risk_score',
      name: 'Consolidated Risk Score',
      shortName: 'Risk Engine',
      iconName: 'Activity',
      status: 'FAIL',
      score: 88,
      summary: 'High Risk (88/100) — Recommendation: Reject & Interdict',
    },
  ],
  ocr: {
    overallConfidence: 87.2,
    mrzLine1: 'P<INDBANDA<<MYTHRI<RAJ<<<<<<<<<<<<<<<<<<<<<<<',
    mrzLine2: 'Z1234567<4IND0506058F3405198<<<<<<<<<<<<<<08',
    extractedFields: [
      { fieldName: 'Full Name', documentValue: 'MYTHRI RAJ BANDA', inputFormValue: 'MYTHRI RAJ BANDA', confidence: 99.4, isMismatch: false },
      { fieldName: 'Surname', documentValue: 'BANDA', inputFormValue: 'BANDA', confidence: 99.1, isMismatch: false },
      { fieldName: 'Given Names', documentValue: 'MYTHRI RAJ', inputFormValue: 'MYTHRI RAJ', confidence: 98.9, isMismatch: false },
      { fieldName: 'Document Number', documentValue: 'Z1234567', inputFormValue: 'Z1234567', confidence: 98.6, isMismatch: false },
      { fieldName: 'Date of Birth', documentValue: '05/06/2005', inputFormValue: '05/06/2005', confidence: 82.3, isMismatch: true },
      { fieldName: 'Nationality', documentValue: 'INDIAN', inputFormValue: 'INDIAN', confidence: 99.0, isMismatch: false },
      { fieldName: 'Gender', documentValue: 'F (Female)', inputFormValue: 'F', confidence: 98.2, isMismatch: false },
      { fieldName: 'Place of Birth', documentValue: 'HYDERABAD, TELANGANA', inputFormValue: 'HYDERABAD, TELANGANA', confidence: 96.8, isMismatch: false },
      { fieldName: 'Place of Issue', documentValue: 'HYDERABAD', inputFormValue: 'HYDERABAD', confidence: 97.4, isMismatch: false },
      { fieldName: 'Date of Issue', documentValue: '20/05/2024', inputFormValue: '20/05/2024', confidence: 97.1, isMismatch: false },
      { fieldName: 'Date of Expiry', documentValue: '19/05/2034', inputFormValue: '19/05/2034', confidence: 96.8, isMismatch: false },
      { fieldName: 'Holder Signature', documentValue: 'Mythri Raj Banda', inputFormValue: 'Mythri Raj Banda', confidence: 94.5, isMismatch: false },
      { fieldName: 'MRZ Checksum Parity', documentValue: 'FAILED (Checksum mismatch)', inputFormValue: 'N/A', confidence: 68.0, isMismatch: true },
    ],
  },
  docValidation: {
    overallStatus: 'FAIL',
    checks: [
      { id: 'dv1', name: 'Document Format & Standard', status: 'PASS', reason: 'Complies with ICAO Doc 9303 Part 3 Standard', category: 'Standardization' },
      { id: 'dv2', name: 'MRZ Checksum Validation', status: 'FAIL', reason: 'Parity check calculation failure in Date-of-Birth block (Status: FAILED)', category: 'Checksum' },
      { id: 'dv3', name: 'Document Expiry Verification', status: 'PASS', reason: 'Document valid until 19/05/2034 (Not expired)', category: 'Validity' },
      { id: 'dv4', name: 'Internal Field Consistency', status: 'WARNING', reason: 'Discrepancy in visual zone date format vs MRZ line date code', category: 'Consistency' },
      { id: 'dv5', name: 'Authenticity & Tampering Score', status: 'FAIL', reason: 'Document Authenticity: SUSPICIOUS (Score: 32/100, Tampering Detected: TRUE)', category: 'Physical Security' },
      { id: 'dv6', name: 'Security Hologram & Guilloche', status: 'FAIL', reason: 'Ghost pattern discontinuity detected in bottom-left guilloche wave', category: 'Physical Security' },
      { id: 'dv7', name: 'Gov Template Match Matrix', status: 'PASS', reason: 'Dimensions & font layout match Republic of India Passport format', category: 'Template Matrix' },
    ],
  },
  tampering: {
    manipulationProbability: 91.4,
    tamperingDetected: true,
    documentHeatmapUrl: '/uploads/fake_passport.png',
    anomalies: [
      { type: 'Font Inconsistency', description: 'Glyph kerning anomaly in DOB field "05/06/2005". Font stroke weight 14% heavier than standard Indian passport template.', confidence: 94.8, severity: 'HIGH' },
      { type: 'Pixel Clone Artifact', description: 'Cloned pixel pattern identified in region surrounding the birth year digit "5". Suggests manual digital patching.', confidence: 89.2, severity: 'HIGH' },
      { type: 'JPEG Compression Anomaly (ELA)', description: 'Error Level Analysis reveals higher compression gradient in the portrait border zone.', confidence: 86.5, severity: 'MEDIUM' },
      { type: 'Synthetic Passport ID Notice', description: 'Passport serial #Z1234567 designated as synthetic demo document with failing MRZ checksum.', confidence: 99.1, severity: 'HIGH' },
    ],
  },
  faceMatch: {
    docFaceUrl: '/uploads/fake_passport.png',
    liveFaceUrl: '/uploads/field_verification_1.png',
    matchScore: 91.4,
    livenessResult: 'REAL',
    livenessConfidence: 98.6,
    faceQuality: 'EXCELLENT',
    matchStatus: 'MATCH',
    landmarksMatched: 128,
    poseAngleMatch: true,
  },
  crossDoc: {
    doc1Name: 'Presented Passport (Z1234567 - MYTHRI RAJ BANDA)',
    doc2Name: 'Reference Telangana Driving Licence (1070701999 - GOVIND RAJU B)',
    mismatchCount: 4,
    comparisons: [
      { field: 'Document Authenticity', doc1Type: 'Passport', doc1Value: 'SUSPICIOUS (Score: 32%)', doc2Type: 'Driving Licence', doc2Value: 'AUTHENTIC_STATE_RECORD (Score: 100%)', isMismatch: true, notes: 'Passport is FLAGGED with font tampering; Telangana DL is authentic government record' },
      { field: 'Holder Name', doc1Type: 'Passport', doc1Value: 'MYTHRI RAJ BANDA', doc2Type: 'Driving Licence', doc2Value: 'GOVIND RAJU B', isMismatch: true, notes: 'Direct Name Mismatch: Passport issued to female traveler, DL issued to male individual' },
      { field: 'Father / Guardian Name', doc1Type: 'Passport', doc1Value: 'BANDA [Lineage]', doc2Type: 'Driving Licence', doc2Value: 'B NARSING RAO', isMismatch: false, notes: 'Shared family surname prefix (B / BANDA)' },
      { field: 'Address & Jurisdiction', doc1Type: 'Passport', doc1Value: 'HYDERABAD, TELANGANA', doc2Type: 'Driving Licence', doc2Value: 'FLAT NO 106, VANI NAGAR, HARSHA APTS MALKAJGIRI, MEDCHAL M-GIRI - 500047', isMismatch: false, notes: 'Consistent State jurisdiction (Telangana / Medchal Malkajgiri)' },
      { field: 'Licensing / Issuing Office', doc1Type: 'Passport', doc1Value: 'HYDERABAD (Passport Office)', doc2Type: 'Driving Licence', doc2Value: 'RTA UPPAL', isMismatch: false, notes: 'Regional Transport Authority Uppal & RPO Hyderabad' },
      { field: 'Biometric Face Match', doc1Type: 'Passport', doc1Value: 'Female Portrait (Mythri Raj Banda)', doc2Type: 'Driving Licence', doc2Value: 'Male Portrait (Govind Raju B)', isMismatch: true, notes: 'Cross-document biometric mismatch between presented ID and reference DL' },
      { field: 'Overall Cross-Doc Result', doc1Type: 'Passport', doc1Value: 'PASSPORT_FLAGGED', doc2Type: 'Driving Licence', doc2Value: 'REJECT & MANUAL REVIEW', isMismatch: true, notes: 'Action required: Confiscate forged passport and route subject for mandatory manual inspection' },
    ],
  },
  identityGraph: {
    nodes: [
      { id: '1', label: 'Mythri Raj Banda (Passport Z1234567)', type: 'IDENTITY', isPrimary: true, isFlagged: true, details: 'Passport #Z1234567 (Authenticity: SUSPICIOUS, Score: 32/100, DOB Tampered)' },
      { id: '2', label: 'Govind Raju B (DL 1070701999)', type: 'IDENTITY', isFlagged: false, details: 'Telangana DL #1070701999 | S/O B Narsing Rao | RTA Uppal' },
      { id: '3', label: 'Field Verification 1 (Male Subject)', type: 'EVIDENCE', isFlagged: false, details: 'WhatsApp Image 10.26.31 | 94.8% Match with DL Govind Raju B' },
      { id: '4', label: 'Field Verification 2 (Female Subject)', type: 'EVIDENCE', isFlagged: true, details: 'WhatsApp Image 10.26.28 | 92.6% Match with Passport Mythri Raj Banda' },
      { id: '5', label: 'RTA Uppal & RPO Hyderabad', type: 'AUTHORITY', isFlagged: false, details: 'State Transport Authority & Passport Issuing Authority' },
      { id: '6', label: 'Malkajgiri, Medchal - 500047', type: 'ADDRESS', isFlagged: false, details: 'Flat 106, Vani Nagar, Harsha Apts Malkajgiri' },
    ],
    links: [
      { source: '1', target: '4', label: 'Facial Biometric Match (92.6%)', isSuspicious: false },
      { source: '2', target: '3', label: 'Facial Biometric Match (94.8%)', isSuspicious: false },
      { source: '1', target: '2', label: 'Cross-Document Identity Conflict', isSuspicious: true },
      { source: '2', target: '6', label: 'Registered Residential Address', isSuspicious: false },
      { source: '2', target: '5', label: 'Issued by RTA Uppal (16/10/2019)', isSuspicious: false },
      { source: '1', target: '5', label: 'Issued at Hyderabad (20/05/2024)', isSuspicious: false },
    ],
    suspiciousFindings: [
      'Presented Passport #Z1234567 bears manipulated typography in Date of Birth (05/06/2005) with failing MRZ checksum',
      'Cross-document mismatch: Passport is registered to Mythri Raj Banda (Female), while Reference DL #1070701999 belongs to Govind Raju B (Male)',
      'Field verification captures both subjects: Image 1 confirms Govind Raju B (94.8% match to DL) and Image 2 confirms Mythri Raj Banda (92.6% match to Passport)',
    ],
  },
};
