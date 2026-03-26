import { AeoDataset } from "./types";

export const aeoDataset: AeoDataset = {
  tenant: {
    id: "tenant-atlas",
    name: "Atlas Growth Partners",
    slug: "atlas-growth",
    industry: "B2B SaaS Agency",
    plan: "agency",
    regions: ["North America", "EMEA"],
    whiteLabelEnabled: true,
    supportedLanguages: ["en", "fr", "de", "es"]
  },
  company: {
    id: "company-aurora",
    tenantId: "tenant-atlas",
    name: "Aurora Cloud",
    domain: "auroracloud.io",
    description:
      "Cloud observability platform helping engineering teams improve reliability and incident response.",
    cms: "Contentful",
    knowledgeBaseCoverage: 82,
    aiReadinessScore: 74,
    authorityScore: 69,
    indexedEntities: 148
  },
  kpis: [
    {
      label: "AI discoverability score",
      value: "74/100",
      change: "+8.4%",
      trend: "up",
      detail: "Improved from structured FAQ expansion and fresh citations."
    },
    {
      label: "AI citation share",
      value: "18.6%",
      change: "+3.1%",
      trend: "up",
      detail: "Share of tracked AI answers that cite Aurora Cloud."
    },
    {
      label: "Authority delta vs competitors",
      value: "+11 pts",
      change: "+4 pts",
      trend: "up",
      detail: "Lead over median competitor authority across tracked prompts."
    },
    {
      label: "Content freshness risk",
      value: "12 assets",
      change: "-5",
      trend: "up",
      detail: "Assets older than 120 days with citation exposure."
    }
  ],
  auditScores: [
    {
      id: "score-readability",
      label: "AI readability",
      score: 79,
      benchmark: 71,
      narrative: "Paragraph structure and summaries are strong, but source inline attribution is inconsistent."
    },
    {
      id: "score-schema",
      label: "Schema coverage",
      score: 68,
      benchmark: 76,
      narrative: "FAQPage and Organization markup are present; SoftwareApplication and Dataset schema are missing."
    },
    {
      id: "score-knowledge",
      label: "Knowledge graph fit",
      score: 72,
      benchmark: 67,
      narrative: "Core entities are well-linked, though product-to-use-case relationships are too shallow."
    },
    {
      id: "score-freshness",
      label: "Freshness index",
      score: 64,
      benchmark: 69,
      narrative: "Technical docs perform well, but thought leadership content is aging past target windows."
    }
  ],
  discoverabilityIssues: [
    {
      id: "issue-1",
      area: "Citation reliability",
      severity: "high",
      scoreImpact: 9,
      title: "Top incident response page lacks explicit primary-source references",
      description:
        "AI engines summarize the page but avoid citing it on prompts requiring data-backed incident metrics.",
      recommendedAction:
        "Add source-backed benchmark tables and explicit methodology notes near claims."
    },
    {
      id: "issue-2",
      area: "Structured data",
      severity: "medium",
      scoreImpact: 6,
      title: "No SoftwareApplication schema on core platform pages",
      description:
        "Generative engines infer product positioning, but missing schema reduces confidence and feature extraction.",
      recommendedAction:
        "Generate SoftwareApplication, Offer, and Review snippets across product templates."
    },
    {
      id: "issue-3",
      area: "Knowledge graph",
      severity: "medium",
      scoreImpact: 5,
      title: "Entity relationships for authors and SMEs are incomplete",
      description:
        "Expert content exists, but author credentials are not consistently machine-readable.",
      recommendedAction:
        "Map authors to Person entities and connect them to role, employer, and topic expertise."
    }
  ],
  recommendations: [
    {
      id: "rec-1",
      category: "content",
      priority: "critical",
      title: "Refresh the AI observability buyer guide",
      impact: "+6 citation share on commercial prompts",
      ownerRole: "content_manager",
      dueInDays: 5,
      summary:
        "Rewrite the guide with dated benchmarks, linked evidence, and a short FAQ block answering comparison prompts."
    },
    {
      id: "rec-2",
      category: "technical",
      priority: "high",
      title: "Publish product, dataset, and FAQ schema package",
      impact: "+4 structured data score",
      ownerRole: "analyst",
      dueInDays: 7,
      summary:
        "Adopt schema templates for product pages, benchmark reports, FAQs, and glossary entities."
    },
    {
      id: "rec-3",
      category: "authority",
      priority: "high",
      title: "Standardize expert author attribution",
      impact: "+5 authority score",
      ownerRole: "admin",
      dueInDays: 10,
      summary:
        "Connect expert bios, credentials, and cited talks to high-value educational content."
    },
    {
      id: "rec-4",
      category: "discoverability",
      priority: "medium",
      title: "Expand question-led landing page intros",
      impact: "+3 readability score",
      ownerRole: "content_manager",
      dueInDays: 12,
      summary:
        "Add short answer-first intros for prompts commonly seen in AI engine comparisons."
    }
  ],
  citations: [
    {
      id: "cit-1",
      platform: "ChatGPT",
      prompt: "Best observability platforms for incident response automation",
      citedUrl: "https://auroracloud.io/platform/incident-response",
      competitorUrls: ["https://rivalops.com/incident-automation", "https://signalpeak.io/observability"],
      visibilityScore: 84,
      sentiment: "positive",
      capturedAt: "2026-03-25T10:15:00Z"
    },
    {
      id: "cit-2",
      platform: "Perplexity",
      prompt: "How to reduce mean time to resolution with runbook automation",
      citedUrl: "https://auroracloud.io/blog/runbook-automation-mttr",
      competitorUrls: ["https://stackpulse.ai/mttr-playbook"],
      visibilityScore: 76,
      sentiment: "positive",
      capturedAt: "2026-03-24T18:42:00Z"
    },
    {
      id: "cit-3",
      platform: "Gemini",
      prompt: "What metrics matter for SRE incident management",
      citedUrl: "https://auroracloud.io/resources/sre-metrics-benchmark",
      competitorUrls: ["https://opsatlas.dev/sre-metrics", "https://rivalops.com/research/sre-kpis"],
      visibilityScore: 62,
      sentiment: "neutral",
      capturedAt: "2026-03-23T14:08:00Z"
    }
  ],
  competitors: [
    {
      id: "comp-1",
      competitor: "RivalOps",
      aiVisibility: 71,
      authorityScore: 65,
      citationShare: 16.3,
      faqCoverage: 58
    },
    {
      id: "comp-2",
      competitor: "SignalPeak",
      aiVisibility: 67,
      authorityScore: 61,
      citationShare: 14.7,
      faqCoverage: 51
    },
    {
      id: "comp-3",
      competitor: "StackPulse",
      aiVisibility: 63,
      authorityScore: 57,
      citationShare: 11.9,
      faqCoverage: 49
    }
  ],
  contentAssets: [
    {
      id: "asset-1",
      title: "Incident Response Platform Overview",
      type: "landing_page",
      status: "needs_review",
      freshnessDays: 97,
      aiReadability: 78,
      sourceCoverage: 52,
      entityCoverage: 81,
      lastUpdated: "2025-12-19"
    },
    {
      id: "asset-2",
      title: "Runbook Automation for MTTR Reduction",
      type: "blog",
      status: "optimized",
      freshnessDays: 31,
      aiReadability: 88,
      sourceCoverage: 91,
      entityCoverage: 75,
      lastUpdated: "2026-02-24"
    },
    {
      id: "asset-3",
      title: "SRE Metrics Benchmark 2026",
      type: "knowledge_base",
      status: "outdated",
      freshnessDays: 141,
      aiReadability: 70,
      sourceCoverage: 84,
      entityCoverage: 69,
      lastUpdated: "2025-11-05"
    },
    {
      id: "asset-4",
      title: "Observability API Authentication Reference",
      type: "api_doc",
      status: "optimized",
      freshnessDays: 14,
      aiReadability: 83,
      sourceCoverage: 96,
      entityCoverage: 66,
      lastUpdated: "2026-03-12"
    }
  ],
  opportunities: [
    {
      id: "opp-1",
      assetTitle: "Incident Response Platform Overview",
      opportunity: "Add benchmark-backed FAQ answers for vendor comparison prompts",
      currentScore: 78,
      projectedScore: 87,
      confidence: 0.89
    },
    {
      id: "opp-2",
      assetTitle: "SRE Metrics Benchmark 2026",
      opportunity: "Refresh dated statistics and publish Dataset schema with downloadable CSV",
      currentScore: 70,
      projectedScore: 90,
      confidence: 0.92
    },
    {
      id: "opp-3",
      assetTitle: "Observability API Authentication Reference",
      opportunity: "Expose machine-readable examples for AI crawlers and developer assistants",
      currentScore: 83,
      projectedScore: 88,
      confidence: 0.76
    }
  ],
  technicalAudit: [
    {
      id: "tech-1",
      component: "Organization + Product schema",
      status: "warning",
      summary: "Organization schema is valid, but product pages omit SoftwareApplication properties.",
      action: "Deploy shared JSON-LD templates through the CMS rendering layer."
    },
    {
      id: "tech-2",
      component: "Robots directives for AI bots",
      status: "pass",
      summary: "Core documentation and FAQ areas are crawlable with explicit bot guidance.",
      action: "Maintain allow rules and monitor crawl anomalies."
    },
    {
      id: "tech-3",
      component: "Sitemap freshness",
      status: "fail",
      summary: "Benchmark content and glossary pages are missing from the XML sitemap index.",
      action: "Generate tenant-level sitemap partitions and ping search endpoints after publish."
    },
    {
      id: "tech-4",
      component: "Metadata completeness",
      status: "warning",
      summary: "High-value pages lack question-led titles and evidence-driven summaries.",
      action: "Adopt metadata recommendations from the content analysis engine."
    }
  ],
  authoritySignals: [
    {
      label: "Expert authorship coverage",
      score: 66,
      evidence: "14 of 22 strategic assets have person entities, bios, and credentials attached."
    },
    {
      label: "Source attribution density",
      score: 72,
      evidence: "Average of 3.7 external evidence links on benchmark and guide content."
    },
    {
      label: "Third-party syndication",
      score: 58,
      evidence: "Selective syndication to developer communities, limited analyst citation footprint."
    }
  ],
  tasks: [
    {
      id: "task-1",
      title: "Publish FAQ schema across product comparison pages",
      assignee: "Mina Patel",
      dueDate: "2026-03-29",
      status: "in_progress",
      priority: "high"
    },
    {
      id: "task-2",
      title: "Verify benchmark claims for the 2026 SRE metrics report",
      assignee: "Jordan Lee",
      dueDate: "2026-03-28",
      status: "blocked",
      priority: "critical"
    },
    {
      id: "task-3",
      title: "Connect expert bios to incident response content cluster",
      assignee: "Nadia Chen",
      dueDate: "2026-04-02",
      status: "todo",
      priority: "medium"
    }
  ],
  visibilityTrend: [
    { label: "Oct", value: 54 },
    { label: "Nov", value: 58 },
    { label: "Dec", value: 61 },
    { label: "Jan", value: 66 },
    { label: "Feb", value: 71 },
    { label: "Mar", value: 74 }
  ],
  citationTrend: [
    { label: "Oct", value: 8 },
    { label: "Nov", value: 11 },
    { label: "Dec", value: 13 },
    { label: "Jan", value: 15 },
    { label: "Feb", value: 17 },
    { label: "Mar", value: 19 }
  ],
  reports: [
    {
      id: "report-1",
      name: "Executive AEO Quarterly Review",
      format: "pdf",
      createdAt: "2026-03-22T09:00:00Z",
      description: "Board-level summary of authority, citations, and opportunity backlog."
    },
    {
      id: "report-2",
      name: "AI Citation Export",
      format: "csv",
      createdAt: "2026-03-25T08:30:00Z",
      description: "Prompt-level citation monitoring export for tracked AI platforms."
    },
    {
      id: "report-3",
      name: "Content Freshness Planner",
      format: "xlsx",
      createdAt: "2026-03-20T16:10:00Z",
      description: "Asset refresh schedule grouped by cluster, owner, and impact."
    }
  ],
  integrations: [
    {
      name: "Contentful",
      category: "cms",
      status: "connected",
      description: "Syncs page metadata, structured content models, and publish webhooks."
    },
    {
      name: "Google Search Console",
      category: "analytics",
      status: "connected",
      description: "Blends search impression data into AEO opportunity scoring."
    },
    {
      name: "Slack Alerts",
      category: "alerts",
      status: "connected",
      description: "Pushes citation spikes and high-severity content regressions to channel workflows."
    },
    {
      name: "Confluence",
      category: "data",
      status: "available",
      description: "Imports internal knowledge-base articles for AI readiness analysis."
    }
  ]
};

