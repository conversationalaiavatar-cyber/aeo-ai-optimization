export type UserRole = "admin" | "content_manager" | "analyst";

export type AlertSeverity = "critical" | "high" | "medium" | "low";

export type RecommendationCategory =
  | "discoverability"
  | "content"
  | "technical"
  | "authority"
  | "monitoring";

export interface Tenant {
  id: string;
  name: string;
  slug: string;
  industry: string;
  plan: "agency" | "enterprise";
  regions: string[];
  whiteLabelEnabled: boolean;
  supportedLanguages: string[];
}

export interface CompanyProfile {
  id: string;
  tenantId: string;
  name: string;
  domain: string;
  description: string;
  cms: string;
  knowledgeBaseCoverage: number;
  aiReadinessScore: number;
  authorityScore: number;
  indexedEntities: number;
}

export interface DashboardKpi {
  label: string;
  value: string;
  change: string;
  trend: "up" | "down";
  detail: string;
}

export interface DiscoverabilityIssue {
  id: string;
  area: string;
  severity: AlertSeverity;
  scoreImpact: number;
  title: string;
  description: string;
  recommendedAction: string;
}

export interface AuditScore {
  id: string;
  label: string;
  score: number;
  benchmark: number;
  narrative: string;
}

export interface Recommendation {
  id: string;
  category: RecommendationCategory;
  priority: AlertSeverity;
  title: string;
  impact: string;
  ownerRole: UserRole;
  dueInDays: number;
  summary: string;
}

export interface CitationMention {
  id: string;
  platform: string;
  prompt: string;
  citedUrl: string;
  competitorUrls: string[];
  visibilityScore: number;
  sentiment: "positive" | "neutral";
  capturedAt: string;
}

export interface CompetitorBenchmark {
  id: string;
  competitor: string;
  aiVisibility: number;
  authorityScore: number;
  citationShare: number;
  faqCoverage: number;
}

export interface ContentAsset {
  id: string;
  title: string;
  type: "landing_page" | "blog" | "faq" | "knowledge_base" | "api_doc";
  status: "optimized" | "needs_review" | "outdated";
  freshnessDays: number;
  aiReadability: number;
  sourceCoverage: number;
  entityCoverage: number;
  lastUpdated: string;
}

export interface ContentOpportunity {
  id: string;
  assetTitle: string;
  opportunity: string;
  currentScore: number;
  projectedScore: number;
  confidence: number;
}

export interface TechnicalAuditItem {
  id: string;
  component: string;
  status: "pass" | "warning" | "fail";
  summary: string;
  action: string;
}

export interface AuthoritySignal {
  label: string;
  score: number;
  evidence: string;
}

export interface WorkflowTask {
  id: string;
  title: string;
  assignee: string;
  dueDate: string;
  status: "todo" | "in_progress" | "blocked" | "done";
  priority: AlertSeverity;
}

export interface TimelinePoint {
  label: string;
  value: number;
}

export interface ReportArtifact {
  id: string;
  name: string;
  format: "pdf" | "csv" | "xlsx" | "json";
  createdAt: string;
  description: string;
}

export interface IntegrationSummary {
  name: string;
  category: "cms" | "analytics" | "alerts" | "data";
  status: "connected" | "available";
  description: string;
}

export interface AeoDataset {
  tenant: Tenant;
  company: CompanyProfile;
  kpis: DashboardKpi[];
  auditScores: AuditScore[];
  discoverabilityIssues: DiscoverabilityIssue[];
  recommendations: Recommendation[];
  citations: CitationMention[];
  competitors: CompetitorBenchmark[];
  contentAssets: ContentAsset[];
  opportunities: ContentOpportunity[];
  technicalAudit: TechnicalAuditItem[];
  authoritySignals: AuthoritySignal[];
  tasks: WorkflowTask[];
  visibilityTrend: TimelinePoint[];
  citationTrend: TimelinePoint[];
  reports: ReportArtifact[];
  integrations: IntegrationSummary[];
}

