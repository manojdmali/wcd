export type Role =
  | 'citizen'
  | 'anganwadi_worker'
  | 'supervisor'
  | 'collector'
  | 'state_officer';

export type SupportedLanguage = 'en' | 'or' | 'hi';

export type LifeCycleStage =
  | 'pregnancy'
  | 'first_1000_days'
  | 'preschool'
  | 'school_years'
  | 'adolescence'
  | 'adult_woman';

export interface SourceReference {
  system: string;
  recordId: string;
  retrievedAt: string;
  freshness: string;
  status: 'authoritative' | 'replica' | 'derived' | 'user_submitted';
}

export interface MaskedIdentifier {
  type: 'Aadhaar' | 'RationCard' | 'BankAcc' | 'MCP_Card' | 'SHG_ID';
  maskedValue: string;
  verified: boolean;
}

export interface Person {
  id: string; // e.g. NIR-OD-2026-90812
  displayName: string;
  displayNameOdia?: string;
  gender: 'Female' | 'Male' | 'Other';
  dateOfBirth: string;
  ageYears: number;
  lifeCycleStage: LifeCycleStage;
  verificationLevel: 'unverified' | 'partial' | 'verified';
  householdId: string;
  district: string;
  block: string;
  gp: string;
  village: string;
  awcId: string;
  awcName: string;
  identifiers: MaskedIdentifier[];
  sourceReferences: SourceReference[];
  schemesEnrolled: string[];
  nutritionStatus?: {
    heightCm: number;
    weightKg: number;
    muacMm: number;
    zScoreWeightForAge: number;
    category: 'Normal' | 'MAM' | 'SAM' | 'Overweight';
    lastMeasured: string;
  };
  maternalStatus?: {
    isPregnant: boolean;
    gestationalWeeks?: number;
    edd?: string;
    lactating: boolean;
    mcpCardNumber?: string;
    ancVisitsCompleted: number;
  };
  shgMembership?: {
    shgName: string;
    shgCode: string;
    role: string;
    bankLinked: boolean;
  };
}

export interface HouseholdMemberLink {
  personId: string;
  name: string;
  relationship: 'Head' | 'Wife' | 'Daughter' | 'Son' | 'Mother' | 'Father' | 'Guardian';
  age: number;
  gender: string;
  schemesCount: number;
}

export interface Household {
  id: string;
  headName: string;
  rationCardNumber: string;
  socialCategory: 'ST' | 'SC' | 'OBC' | 'General';
  address: {
    habitation: string;
    village: string;
    gp: string;
    block: string;
    district: string;
    pincode: string;
  };
  members: HouseholdMemberLink[];
  verificationStatus: 'verified' | 'partial' | 'pending';
  totalAnnualBenefits: number;
  lastWorkerVisit: string;
}

export interface Scheme {
  id: string;
  name: string;
  nameOdia: string;
  nameHindi?: string;
  shortName: string;
  category: 'dbt' | 'nutrition' | 'maternity' | 'infrastructure' | 'convergence';
  budgetCr: number;
  targetGroup: string;
  authoritativeSystem: string;
  description: string;
  descriptionOdia: string;
  benefitDetails: string;
  eligibilitySummary: string[];
  requiredDocuments: string[];
  applicationChannel: string;
  helpline: string;
  portalUrl: string;
}

export interface SchemeParticipation {
  schemeId: string;
  schemeName: string;
  applicationId: string;
  status: 'active' | 'under_review' | 'sanctioned' | 'pending_verification' | 'remediation_needed';
  totalSanctionedAmount: number;
  totalDisbursedAmount: number;
  nextInstallmentDate?: string;
  nextInstallmentAmount?: number;
  lastPaymentDate?: string;
  source: SourceReference;
  timeline: {
    stage: string;
    date: string;
    status: 'completed' | 'in_progress' | 'pending' | 'warning';
    notes?: string;
  }[];
}

export interface PaymentRecord {
  id: string;
  beneficiaryName: string;
  personId: string;
  schemeId: string;
  schemeName: string;
  amount: number;
  installmentNo: number;
  financialYear: string;
  sanctionOrderNo: string;
  pfmsReference: string;
  bankUtr?: string;
  status: 'paid' | 'in_treasury' | 'failed' | 'npci_pending' | 'under_remediation';
  failureReason?: string;
  paymentDate?: string;
  bankName: string;
  maskedAccount: string;
}

export interface RiskAlert {
  id: string;
  childId: string;
  childName: string;
  ageMonths: number;
  gender: 'Female' | 'Male';
  awcName: string;
  sectorName: string;
  block: string;
  district: string;
  riskTier: 'HIGH' | 'MEDIUM' | 'MONITOR';
  predictionConfidence: number; // 0-100%
  detectionDate: string;
  projectedFalteringDays: number;
  reasons: string[];
  historicalZScores: { month: string; zScore: number; weight: number }[];
  recommendedAction: string;
  assignedWorker: string;
  actionStatus: 'pending_visit' | 'visited_intervention_active' | 'escalated_to_nrc' | 'resolved';
  workerNotes?: string;
}

export interface ProtectionCase {
  id: string;
  caseRef: string; // e.g. RAK-2026-0812
  maskedChildId: string; // CH-******4821
  unmaskedChildName?: string;
  ageYears: number;
  gender: 'Female' | 'Male';
  incidentType: 'Child Marriage Prevention' | 'School Drop-out Risk' | 'Vulnerability / Orphan' | 'Child Labour' | 'Trafficking Alert';
  statutoryAct: 'PCM Act 2006 §16' | 'JJ Act 2015 §74' | 'POCSO Act 2012 §23' | 'RTE Act 2009';
  riskScore: 'CRITICAL' | 'HIGH' | 'MODERATE';
  statutoryRecipient: string; // e.g. "CMPO / CDPO Kaptipada"
  district: string;
  block: string;
  status: 'active_notice' | 'safety_plan_enacted' | 'counseling_ongoing' | 'closed_safely';
  isMasked: boolean;
  unmaskAuditLogs?: {
    unmaskedBy: string;
    role: string;
    timestamp: string;
    legalJustification: string;
  }[];
  notes: string;
}

export interface AWCRecord {
  id: string;
  code: string;
  name: string;
  sector: string;
  block: string;
  district: string;
  workerName: string;
  workerPhone: string;
  coordinates: { lat: number; lng: number };
  childrenEnrolled: number;
  pregnantMothers: number;
  lactatingMothers: number;
  adolescentGirls: number;
  infrastructureRating: number; // 1-5
  hasDrinkingWater: boolean;
  hasElectricity: boolean;
  hasFunctionalToilet: boolean;
  hasDigitalScale: boolean;
  underweightPercentage: number;
  stuntedPercentage: number;
  wastedPercentage: number;
}

export interface DistrictMetric {
  code: string;
  name: string;
  zone: 'Coastal' | 'Western' | 'Southern / Tribal' | 'Northern';
  totalPopulation: number;
  sanctionedAWCs: number;
  operationalAWCs: number;
  goldenRecordCoveragePercent: number;
  underweightNFHS5: number;
  stuntedNFHS5: number;
  wastedNFHS5: number;
  subhadraBeneficiaries: number;
  annualOutlayCr: number;
  prahariAccuracyPercent: number;
  activeProtectionCases: number;
  paymentSuccessRate: number;
}

export interface SystemIntegration {
  id: string;
  name: string;
  department: string;
  mode: 'API' | 'Scheduled Extract' | 'Citizen Pull' | 'SSO Deep Link';
  status: 'Connected' | 'Delayed' | 'Standalone' | 'Partial';
  lastSyncTime: string;
  recordsIngestedToday: number;
  errorCount: number;
  latencyMs: number;
  dataSiloRisk: string;
}

export interface Grievance {
  id: string;
  ticketNo: string;
  citizenName: string;
  maskedPhone: string;
  district: string;
  schemeId: string;
  schemeName: string;
  category: 'Payment Delay / Failed DBT' | 'NPCI Seeding Issue' | 'Ration Distribution' | 'Growth Card Correction' | 'Name Mismatch';
  description: string;
  filedDate: string;
  slaTargetDays: number;
  currentStatus: 'submitted' | 'under_inquiry' | 'officer_assigned' | 'resolved';
  assignedOfficer: string;
  resolutionNotes?: string;
}

export interface WorkerTask {
  id: string;
  type: 'priority_nutrition_visit' | 'anc_followup' | 'thr_distribution' | 'preschool_activity' | 'growth_measurement';
  title: string;
  titleOdia: string;
  householdName: string;
  beneficiaryName: string;
  targetTime: string;
  isUrgent: boolean;
  completed: boolean;
  address: string;
  details: string;
}
