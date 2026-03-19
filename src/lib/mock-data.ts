// Mock data for dashboard demo — replace with real DB queries in production

export interface DashboardStats {
  totalCost: number;
  totalRequests: number;
  activeAgents: number;
  budgetUsage: number;
  costChange: number;
  requestsChange: number;
}

export interface CostByDay {
  date: string;
  cost: number;
  requests: number;
}

export interface AgentCost {
  id: string;
  name: string;
  model: string;
  requests: number;
  totalCost: number;
  avgLatency: number;
}

export interface RecentRequest {
  id: string;
  agent: string;
  model: string;
  inputTokens: number;
  outputTokens: number;
  cost: number;
  latency: number;
  status: "completed" | "blocked" | "budget_exceeded";
  timestamp: string;
}

export interface ModelUsage {
  model: string;
  provider: string;
  cost: number;
  requests: number;
  percentage: number;
}

export function getDashboardStats(): DashboardStats {
  return {
    totalCost: 1247.83,
    totalRequests: 48392,
    activeAgents: 12,
    budgetUsage: 0.62,
    costChange: -12.3,
    requestsChange: 8.7,
  };
}

export function getCostByDay(): CostByDay[] {
  const days = 30;
  const data: CostByDay[] = [];
  const now = new Date();

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    const base = 30 + Math.random() * 40;
    data.push({
      date: date.toISOString().split("T")[0],
      cost: Math.round(base * 100) / 100,
      requests: Math.floor(1000 + Math.random() * 2000),
    });
  }
  return data;
}

export function getAgentCosts(): AgentCost[] {
  return [
    { id: "1", name: "customer-support-bot", model: "gpt-4o", requests: 12847, totalCost: 428.32, avgLatency: 1240 },
    { id: "2", name: "code-review-agent", model: "claude-opus-4-6", requests: 3291, totalCost: 312.18, avgLatency: 3420 },
    { id: "3", name: "data-extraction-pipeline", model: "gpt-4o-mini", requests: 18432, totalCost: 184.21, avgLatency: 890 },
    { id: "4", name: "email-classifier", model: "claude-haiku-4-5", requests: 8234, totalCost: 82.34, avgLatency: 340 },
    { id: "5", name: "document-summarizer", model: "gemini-2.0-flash", requests: 4521, totalCost: 67.84, avgLatency: 720 },
    { id: "6", name: "content-moderator", model: "gpt-4o-mini", requests: 6723, totalCost: 52.11, avgLatency: 280 },
    { id: "7", name: "search-agent", model: "claude-sonnet-4-6", requests: 2134, totalCost: 78.42, avgLatency: 1890 },
    { id: "8", name: "translation-bot", model: "gpt-4o-mini", requests: 3210, totalCost: 42.41, avgLatency: 560 },
  ];
}

export function getRecentRequests(): RecentRequest[] {
  return [
    { id: "req-001", agent: "customer-support-bot", model: "gpt-4o", inputTokens: 1240, outputTokens: 580, cost: 0.0089, latency: 1120, status: "completed", timestamp: "2026-03-19T10:23:41Z" },
    { id: "req-002", agent: "code-review-agent", model: "claude-opus-4-6", inputTokens: 8420, outputTokens: 2140, cost: 0.0957, latency: 4230, status: "completed", timestamp: "2026-03-19T10:23:38Z" },
    { id: "req-003", agent: "data-extraction-pipeline", model: "gpt-4o-mini", inputTokens: 3200, outputTokens: 890, cost: 0.0010, latency: 780, status: "completed", timestamp: "2026-03-19T10:23:35Z" },
    { id: "req-004", agent: "content-moderator", model: "gpt-4o-mini", inputTokens: 450, outputTokens: 12, cost: 0.0001, latency: 210, status: "blocked", timestamp: "2026-03-19T10:23:32Z" },
    { id: "req-005", agent: "customer-support-bot", model: "gpt-4o", inputTokens: 2100, outputTokens: 0, cost: 0.0, latency: 45, status: "budget_exceeded", timestamp: "2026-03-19T10:23:29Z" },
    { id: "req-006", agent: "search-agent", model: "claude-sonnet-4-6", inputTokens: 5200, outputTokens: 1800, cost: 0.0213, latency: 2100, status: "completed", timestamp: "2026-03-19T10:23:25Z" },
    { id: "req-007", agent: "email-classifier", model: "claude-haiku-4-5", inputTokens: 800, outputTokens: 45, cost: 0.0003, latency: 180, status: "completed", timestamp: "2026-03-19T10:23:20Z" },
    { id: "req-008", agent: "document-summarizer", model: "gemini-2.0-flash", inputTokens: 12000, outputTokens: 3200, cost: 0.0025, latency: 1540, status: "completed", timestamp: "2026-03-19T10:23:15Z" },
  ];
}

export function getModelUsage(): ModelUsage[] {
  return [
    { model: "gpt-4o", provider: "OpenAI", cost: 428.32, requests: 12847, percentage: 34.3 },
    { model: "claude-opus-4-6", provider: "Anthropic", cost: 312.18, requests: 3291, percentage: 25.0 },
    { model: "gpt-4o-mini", provider: "OpenAI", cost: 278.73, requests: 28365, percentage: 22.3 },
    { model: "claude-sonnet-4-6", provider: "Anthropic", cost: 78.42, requests: 2134, percentage: 6.3 },
    { model: "claude-haiku-4-5", provider: "Anthropic", cost: 82.34, requests: 8234, percentage: 6.6 },
    { model: "gemini-2.0-flash", provider: "Google", cost: 67.84, requests: 4521, percentage: 5.5 },
  ];
}
