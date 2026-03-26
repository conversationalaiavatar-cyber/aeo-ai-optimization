import { aeoDataset, AeoDataset, UserRole } from "@aeo/shared";

export interface DemoUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  tenantId: string;
  password: string;
}

export const demoUsers: DemoUser[] = [
  {
    id: "user-admin",
    email: "admin@auroracloud.io",
    name: "Avery Stone",
    role: "admin",
    tenantId: aeoDataset.tenant.id,
    password: "demo-admin"
  },
  {
    id: "user-content",
    email: "content@auroracloud.io",
    name: "Mina Patel",
    role: "content_manager",
    tenantId: aeoDataset.tenant.id,
    password: "demo-content"
  },
  {
    id: "user-analyst",
    email: "analyst@auroracloud.io",
    name: "Jordan Lee",
    role: "analyst",
    tenantId: aeoDataset.tenant.id,
    password: "demo-analyst"
  }
];

export function getTenantDataset(tenantId: string): AeoDataset {
  if (tenantId !== aeoDataset.tenant.id) {
    return {
      ...aeoDataset,
      tenant: { ...aeoDataset.tenant, id: tenantId, slug: tenantId, name: "Demo Tenant" },
      company: { ...aeoDataset.company, tenantId, id: `company-${tenantId}` }
    };
  }

  return aeoDataset;
}

export function buildExecutiveSummary(dataset: AeoDataset) {
  return {
    tenant: dataset.tenant,
    company: dataset.company,
    topRecommendations: dataset.recommendations.slice(0, 3),
    highestRiskIssue: dataset.discoverabilityIssues[0],
    nextReport: "Weekly AI Citation Digest",
    generatedAt: new Date().toISOString()
  };
}

export function buildReportPayload(dataset: AeoDataset) {
  return {
    summary: buildExecutiveSummary(dataset),
    metrics: dataset.kpis,
    citations: dataset.citations,
    content: dataset.contentAssets,
    technical: dataset.technicalAudit,
    authority: dataset.authoritySignals
  };
}

