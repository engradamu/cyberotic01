
export interface SenderBehaviorProfile {
  communicationPattern: string;
  psychologicalPressure: string;
  scammerBehavior: string;
}

export interface MetadataInsight {
  languageAnalysis: string;
  timingAnalysis: string;
  linkAnalysis: string;
  mediaAnalysis: string;
  limitations: string[];
}

export interface ScriptMatch {
  scriptName: string;
  matchProbability: number;
  templateSnippet: string;
  commonBluffs: string[];
  reassuranceFactor: string;
}

export interface TruthEngineData {
  bluffProbability: number;
  scriptMatch?: ScriptMatch;
  technicalInconsistencies: string[];
  verifiableEvidenceFound: boolean;
  bottomLineConclusion: string;
}

export interface EndurancePoint {
  hour: number;
  attackerPersistence: number;
  victimLeverage: number;
  label: string;
}

export type AIPersona = 'Empathetic Counselor' | 'Direct Analyst' | 'Legal Expert' | 'Forensics Expert';

export interface ForensicReport {
  authenticityScore: number;
  technicalTraces: {
    label: string;
    description: string;
    confidence: number;
  }[];
  metadataConclusion: string;
  artifactSignals: string[];
  isAIModified: boolean;
  modelUsed?: string;
}

export interface EthicsReport {
  biasScore: number;
  regionalNeutrality: string;
  linguisticFairness: string;
  ethicalGuidance: string[];
  auditLog: string;
}

export interface TrajectoryPoint {
  event: string;
  probability: number;
  estimatedWindow: string;
  mitigationPriority: 'Low' | 'Medium' | 'High' | 'Critical';
  tacticType: string;
}

export interface SeaDeepResult {
  correlationMap: {
    nodeId: string;
    label: string;
    type: 'Handle' | 'IP' | 'Linguistic' | 'Infrastructure' | 'Payment';
    confidence: number;
    connections: string[];
  }[];
  threatRoadmap: TrajectoryPoint[];
  ethicsAudit: EthicsReport;
  behavioralSimilarityScore: number;
  intelligenceSummary: string;
  attributionEntity?: {
    likelyOrigin: string;
    tacticReuseHistory: string[];
    knownCampaignMarkers: string[];
  };
}

export interface APICEResult {
  extractionSignals: {
    usernamePatterns: string[];
    visualArtifacts: string[];
    linguisticMarkers: string[];
  };
  linkedProfiles: { platform: string; handle: string; correlationConfidence: number; evidenceNote: string; }[];
  threatClassification: string;
  estimatedTimezone: string;
  behavioralSummary: string;
  confidenceScore: number;
}

export interface CARDEResult {
  forensicSignals: {
    handles: string[];
    displayNames: string[];
    bioArtifacts: string[];
    emojiFingerprint: string[];
    metadataHints: string[];
  };
  crossPlatformFootprint: {
    platform: string;
    likelyHandle: string;
    confidence: string;
    evidenceSignals: string[];
    registrationStatus: string;
    visualSimilarityScore: number;
  }[];
  behavioralConsistency: {
    languageMatch: number;
    postingTimeInference: string;
    tacticReuse: string[];
  };
  threatLevel: string;
  investigativeSummary: string;
  inferenceLogs: string[];
  overallAttributionConfidence: number;
}

export interface ETAEResult {
  technicalForensics: {
    headerAnalysis: {
      originIP: string;
      routingHops: string[];
      spfStatus: string;
      dkimStatus: string;
      dmarcStatus: string;
    };
    domainIntel: {
      domainName: string;
      age: string;
      registrar: string;
      reputationScore: number;
    };
  };
  socialEngineering: {
    threatType: string;
    urgencyLevel: string;
    manipulationTactics: string[];
    linguisticFingerprint: string;
  };
  attributionConfidence: number;
  summary: string;
}

export interface DeepfakeArtifact {
  id: string;
  type: 'Visual' | 'Lighting' | 'Anatomy' | 'Logic';
  description: string;
  coordinates: { x: number; y: number };
  criticality: 'Minor' | 'Major' | 'Dead Giveaway';
}

export interface DeepfakeTrainingResult {
  imageUrl: string;
  scenario: string;
  artifacts: DeepfakeArtifact[];
  detectionTips: string[];
  expertAnalysis: string;
}

export interface TakedownNotice {
  platform: string;
  reportType: string;
  subject: string;
  body: string;
  technicalCitations: string[];
  policyReference: string;
}

export interface TakedownPackage {
  summary: string;
  notices: TakedownNotice[];
  legalBrief: string;
  safetyScore: number;
}

export interface DECTRImpact {
  containmentSummary: string;
  notices: { recipient: string; purpose: string; content: string; priority: string; }[];
  disputeCertificate: string;
  incidentHash: string;
  safetyRating: number;
  forensicHandoffPacket: string;
}

export interface StressTestResult {
  score: number;
  critique: string;
  risks: string[];
  suggestions: string[];
}

export interface ADOSResult {
  action: string;
  probabilityOfEscalation: number;
  likelyOutcome: string;
  tacticalAdvice: string;
}

export interface AnalysisResponse {
  riskScore: number;
  patternsDetected: string[];
  explanation: string;
  senderProfile?: SenderBehaviorProfile;
  metadata?: MetadataInsight;
  truthEngine?: TruthEngineData;
  enduranceData?: EndurancePoint[];
  safetyAdvice: string[];
  recommendedActions: string[];
  groundingLinks?: string[];
  modelUsed?: string;
  videoAnalysis?: string;
}

export interface TimelinePrediction {
  currentStage: { stage: number; label: string; indicators: string[]; };
  prediction: { nextStage: string; timeWindow: string; probability: number; };
  riskSummary: { level: string; drivers: string[]; };
  actions: { immediate: string[]; shortTerm: string[]; avoid: string[]; };
  safetyNote: string;
  trendData?: { stage: string; risk: number; timeEstimate?: string }[];
  modelUsed?: string;
}

export interface ConfidenceTracking {
  confidenceScore: number;
  trend: string;
  powerShift: string;
  behavioralSignals: string[];
  isDisengagementSafe: boolean;
  actions: { immediate: string[]; avoid: string[]; };
  modelUsed?: string;
}

export interface BuddyBriefing {
  situationSummary: string;
  suggestedActionItems: string[];
  conversationStarters: string[];
  buddySupportTips: string[];
  modelUsed?: string;
}

export interface PrivacyRiskPoint {
  infoType: string;
  leveragePotential: 'Low' | 'Medium' | 'High';
  explanation: string;
  mitigation: string;
}

export interface PrivacyScanResult {
  overallExposure: number;
  leveragePoints: PrivacyRiskPoint[];
  summary: string;
  hardeningSteps: string[];
  radarData?: { subject: string; A: number; fullMark: number }[];
  modelUsed?: string;
}

export interface AnalysisState {
  isLoading: boolean;
  error: string | null;
  data: AnalysisResponse | null;
}

export enum RiskLevel {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High',
  CRITICAL = 'Critical'
}

export interface ResponseStrategy {
  type: 'Gray Rock' | 'Firm Boundary' | 'Stall Tactic' | 'Legal/Formal';
  content: string;
  rationale: string;
}

export interface RecoveryTask {
  id: string;
  text: string;
  isCompleted: boolean;
}

export interface CaseStudy {
  id: string;
  date: Date;
  inputText: string;
  image?: string;
  audio?: string;
  video?: string;
  riskScore: number;
  patterns: string[];
  result: AnalysisResponse;
  evidenceReport?: string;
  generatedResponses?: ResponseStrategy[];
  roadmap?: RecoveryTask[];
  timelinePrediction?: TimelinePrediction;
  confidenceTracking?: ConfidenceTracking;
  buddyBriefing?: BuddyBriefing;
  forensicReport?: ForensicReport;
  adosResults?: ADOSResult[];
  takedownPackage?: TakedownPackage;
  dectrImpact?: DECTRImpact;
  cardeResult?: CARDEResult;
  etaeResult?: ETAEResult;
  apiceResult?: APICEResult;
  seaDeepResult?: SeaDeepResult;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  image?: string;
  timestamp: Date;
  isError?: boolean;
  groundingLinks?: { title: string; uri: string; type: 'web' | 'map' }[];
}
