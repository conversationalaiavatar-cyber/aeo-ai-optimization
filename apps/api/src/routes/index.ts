import { Router } from "express";
import { z } from "zod";
import { buildExecutiveSummary, buildReportPayload, demoUsers, getTenantDataset } from "../lib/data.js";
import { signToken } from "../lib/auth.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(3)
});

const recommendationSchema = z.object({
  tenantId: z.string().optional()
});

export const apiRouter = Router();

apiRouter.get("/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "aeo-api",
    timestamp: new Date().toISOString()
  });
});

apiRouter.post("/auth/login", (req, res) => {
  const parsed = loginSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({ message: "Invalid login payload.", issues: parsed.error.flatten() });
  }

  const user = demoUsers.find(
    (candidate) =>
      candidate.email.toLowerCase() === parsed.data.email.toLowerCase() &&
      candidate.password === parsed.data.password
  );

  if (!user) {
    return res.status(401).json({ message: "Invalid credentials." });
  }

  const token = signToken({
    sub: user.id,
    email: user.email,
    role: user.role,
    tenantId: user.tenantId
  });

  return res.json({
    token,
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      tenantId: user.tenantId
    }
  });
});

apiRouter.use(requireAuth);

apiRouter.get("/me", (req, res) => {
  res.json({ user: req.auth });
});

apiRouter.get("/dashboard", (req, res) => {
  const dataset = getTenantDataset(req.auth!.tenantId);
  res.json({
    tenant: dataset.tenant,
    company: dataset.company,
    kpis: dataset.kpis,
    auditScores: dataset.auditScores,
    visibilityTrend: dataset.visibilityTrend,
    citationTrend: dataset.citationTrend
  });
});

apiRouter.get("/analysis/discoverability", (req, res) => {
  const dataset = getTenantDataset(req.auth!.tenantId);
  res.json({
    issues: dataset.discoverabilityIssues,
    scores: dataset.auditScores,
    citations: dataset.citations,
    competitors: dataset.competitors
  });
});

apiRouter.get("/content/assets", (req, res) => {
  const dataset = getTenantDataset(req.auth!.tenantId);
  res.json({
    assets: dataset.contentAssets,
    opportunities: dataset.opportunities,
    tasks: dataset.tasks
  });
});

apiRouter.get("/technical/audit", (req, res) => {
  const dataset = getTenantDataset(req.auth!.tenantId);
  res.json({
    technicalAudit: dataset.technicalAudit,
    integrations: dataset.integrations
  });
});

apiRouter.get("/monitoring/citations", (req, res) => {
  const dataset = getTenantDataset(req.auth!.tenantId);
  res.json({
    citations: dataset.citations,
    authoritySignals: dataset.authoritySignals
  });
});

apiRouter.get("/training/authority", (req, res) => {
  const dataset = getTenantDataset(req.auth!.tenantId);
  res.json({
    authoritySignals: dataset.authoritySignals,
    recommendations: dataset.recommendations.filter((item) =>
      ["authority", "content"].includes(item.category)
    )
  });
});

apiRouter.get("/competitors", (req, res) => {
  const dataset = getTenantDataset(req.auth!.tenantId);
  res.json({ competitors: dataset.competitors });
});

apiRouter.get("/recommendations", (req, res) => {
  const parsed = recommendationSchema.safeParse(req.query);
  const tenantId = parsed.success && parsed.data.tenantId ? parsed.data.tenantId : req.auth!.tenantId;
  const dataset = getTenantDataset(tenantId);
  res.json({ recommendations: dataset.recommendations });
});

apiRouter.get("/reports", requireRole(["admin", "analyst"]), (req, res) => {
  const dataset = getTenantDataset(req.auth!.tenantId);
  res.json({
    reports: dataset.reports,
    executiveSummary: buildExecutiveSummary(dataset)
  });
});

apiRouter.get("/reports/:reportId/export", requireRole(["admin", "analyst"]), (req, res) => {
  const dataset = getTenantDataset(req.auth!.tenantId);
  const report = dataset.reports.find((item) => item.id === req.params.reportId);

  if (!report) {
    return res.status(404).json({ message: "Report not found." });
  }

  return res.json({
    report,
    payload: buildReportPayload(dataset)
  });
});

apiRouter.post("/tasks/:taskId/assign", requireRole(["admin", "content_manager"]), (req, res) => {
  const dataset = getTenantDataset(req.auth!.tenantId);
  const task = dataset.tasks.find((item) => item.id === req.params.taskId);

  if (!task) {
    return res.status(404).json({ message: "Task not found." });
  }

  return res.json({
    task: {
      ...task,
      assignee: typeof req.body?.assignee === "string" ? req.body.assignee : task.assignee
    },
    message: "Task assignment updated in demo mode."
  });
});

apiRouter.get("/integrations", (req, res) => {
  const dataset = getTenantDataset(req.auth!.tenantId);
  res.json({ integrations: dataset.integrations });
});

apiRouter.get("/onboarding/summary", (req, res) => {
  const dataset = getTenantDataset(req.auth!.tenantId);
  res.json({
    tenant: dataset.tenant,
    company: dataset.company,
    nextSteps: dataset.recommendations.slice(0, 4)
  });
});

