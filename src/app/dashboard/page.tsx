"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  DollarSign,
  Activity,
  Bot,
  ShieldAlert,
  TrendingUp,
  TrendingDown,
  LayoutDashboard,
  Settings,
  Shield,
  ChevronRight,
  Clock,
  Zap,
} from "lucide-react";
import {
  getDashboardStats,
  getCostByDay,
  getAgentCosts,
  getRecentRequests,
  getModelUsage,
} from "@/lib/mock-data";
import { formatCurrency, formatNumber, cn } from "@/lib/utils";

// ─── Data ────────────────────────────────────────────────────────────────────

const stats = getDashboardStats();
const costByDay = getCostByDay();
const agentCosts = getAgentCosts();
const recentRequests = getRecentRequests();
const modelUsage = getModelUsage();

// ─── Sub-components ──────────────────────────────────────────────────────────

function StatCard({
  title,
  value,
  change,
  icon: Icon,
  suffix,
}: {
  title: string;
  value: string;
  change: number;
  icon: React.ElementType;
  suffix?: string;
}) {
  const positive = change >= 0;
  return (
    <div className="rounded-xl border border-[#27272a] bg-[#0a0a0f] p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-sm text-[#a1a1aa]">{title}</span>
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#6d28d9]/10">
          <Icon className="h-4 w-4 text-[#6d28d9]" />
        </div>
      </div>
      <div className="flex items-end justify-between gap-2">
        <span className="text-2xl font-semibold tracking-tight text-white">
          {value}
          {suffix && (
            <span className="ml-1 text-base font-normal text-[#a1a1aa]">
              {suffix}
            </span>
          )}
        </span>
        <div
          className={cn(
            "flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium",
            positive
              ? "bg-emerald-500/10 text-emerald-400"
              : "bg-red-500/10 text-red-400"
          )}
        >
          {positive ? (
            <TrendingUp className="h-3 w-3" />
          ) : (
            <TrendingDown className="h-3 w-3" />
          )}
          {Math.abs(change)}%
        </div>
      </div>
      <p className="text-xs text-[#52525b]">vs. last month</p>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { label: string; className: string }> = {
    completed: {
      label: "Completed",
      className: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    },
    blocked: {
      label: "Blocked",
      className: "bg-red-500/10 text-red-400 border-red-500/20",
    },
    budget_exceeded: {
      label: "Budget Exceeded",
      className: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    },
  };
  const s = map[status] ?? map.completed;
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium",
        s.className
      )}
    >
      {s.label}
    </span>
  );
}

function NavItem({
  icon: Icon,
  label,
  active,
}: {
  icon: React.ElementType;
  label: string;
  active?: boolean;
}) {
  return (
    <li>
      <button
        className={cn(
          "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
          active
            ? "bg-[#6d28d9]/15 text-white font-medium"
            : "text-[#a1a1aa] hover:bg-[#27272a]/50 hover:text-white"
        )}
      >
        <Icon className="h-4 w-4 flex-shrink-0" />
        {label}
        {active && <ChevronRight className="ml-auto h-3.5 w-3.5 text-[#6d28d9]" />}
      </button>
    </li>
  );
}

function SectionHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-4">
      <h2 className="text-base font-semibold text-white">{title}</h2>
      {subtitle && <p className="mt-0.5 text-xs text-[#a1a1aa]">{subtitle}</p>}
    </div>
  );
}

// Custom recharts tooltip
function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-[#27272a] bg-[#09090b] px-3 py-2 shadow-xl">
      <p className="mb-1 text-xs text-[#a1a1aa]">{label}</p>
      <p className="text-sm font-semibold text-white">
        {formatCurrency(payload[0].value)}
      </p>
    </div>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function DashboardPage() {
  return (
    <div className="flex h-screen overflow-hidden bg-[#09090b]">
      {/* ── Sidebar ─────────────────────────────────────────────────────── */}
      <aside className="hidden w-56 flex-shrink-0 flex-col border-r border-[#27272a] bg-[#09090b] lg:flex">
        {/* Logo */}
        <div className="flex h-14 items-center gap-2.5 border-b border-[#27272a] px-4">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#6d28d9]">
            <Zap className="h-4 w-4 text-white" />
          </div>
          <span className="text-sm font-semibold text-white tracking-tight">
            AnyAgent
          </span>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto p-3">
          <p className="mb-1 px-3 text-[10px] font-semibold uppercase tracking-widest text-[#52525b]">
            Menu
          </p>
          <ul className="space-y-0.5">
            <NavItem icon={LayoutDashboard} label="Dashboard" active />
            <NavItem icon={Bot} label="Agents" />
            <NavItem icon={Shield} label="Guardrails" />
            <NavItem icon={Settings} label="Settings" />
          </ul>
        </nav>

        {/* User */}
        <div className="border-t border-[#27272a] p-3">
          <button className="flex w-full items-center gap-3 rounded-lg px-2 py-2 hover:bg-[#27272a]/50 transition-colors">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#6d28d9]/20 text-xs font-semibold text-[#a78bfa]">
              JD
            </div>
            <div className="flex-1 text-left">
              <p className="text-xs font-medium text-white">Jin Dev</p>
              <p className="text-[10px] text-[#52525b]">Admin</p>
            </div>
          </button>
        </div>
      </aside>

      {/* ── Main ────────────────────────────────────────────────────────── */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top bar */}
        <header className="flex h-14 flex-shrink-0 items-center justify-between border-b border-[#27272a] bg-[#09090b] px-6">
          <div className="flex items-center gap-2 lg:hidden">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#6d28d9]">
              <Zap className="h-4 w-4 text-white" />
            </div>
            <span className="text-sm font-semibold text-white">AnyAgent</span>
          </div>

          {/* Mobile nav */}
          <nav className="hidden items-center gap-1 sm:flex lg:hidden">
            {["Dashboard", "Agents", "Guardrails", "Settings"].map((item) => (
              <button
                key={item}
                className={cn(
                  "rounded-md px-3 py-1.5 text-sm transition-colors",
                  item === "Dashboard"
                    ? "bg-[#6d28d9]/15 text-white font-medium"
                    : "text-[#a1a1aa] hover:text-white"
                )}
              >
                {item}
              </button>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-3">
            <div className="flex items-center gap-1.5 rounded-full border border-[#27272a] bg-[#0a0a0f] px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[11px] text-[#a1a1aa]">Live</span>
            </div>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#6d28d9]/20 text-xs font-semibold text-[#a78bfa]">
              JD
            </div>
          </div>
        </header>

        {/* Scrollable content */}
        <main className="flex-1 overflow-y-auto p-6">
          <div className="mx-auto max-w-7xl space-y-6">
            {/* Page title */}
            <div>
              <h1 className="text-xl font-semibold text-white">Dashboard</h1>
              <p className="mt-0.5 text-sm text-[#a1a1aa]">
                Cost control & guardrails overview — March 2026
              </p>
            </div>

            {/* ── Stats cards ─────────────────────────────────────────── */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard
                title="Total Cost (this month)"
                value={formatCurrency(stats.totalCost)}
                change={stats.costChange}
                icon={DollarSign}
              />
              <StatCard
                title="Total Requests"
                value={formatNumber(stats.totalRequests)}
                change={stats.requestsChange}
                icon={Activity}
              />
              <StatCard
                title="Active Agents"
                value={String(stats.activeAgents)}
                change={0}
                icon={Bot}
              />
              <StatCard
                title="Budget Used"
                value={`${Math.round(stats.budgetUsage * 100)}`}
                change={stats.costChange}
                icon={ShieldAlert}
                suffix="%"
              />
            </div>

            {/* ── Cost trend + Model usage ─────────────────────────────── */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
              {/* Cost trend chart */}
              <div className="col-span-2 rounded-xl border border-[#27272a] bg-[#0a0a0f] p-5">
                <SectionHeader
                  title="Cost Trend"
                  subtitle="Daily API spend over the last 30 days"
                />
                <ResponsiveContainer width="100%" height={220}>
                  <AreaChart
                    data={costByDay}
                    margin={{ top: 4, right: 4, left: -10, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id="costGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6d28d9" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#6d28d9" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis
                      dataKey="date"
                      tick={{ fill: "#52525b", fontSize: 11 }}
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={(v: string) => {
                        const d = new Date(v);
                        return `${d.getMonth() + 1}/${d.getDate()}`;
                      }}
                      interval={4}
                    />
                    <YAxis
                      tick={{ fill: "#52525b", fontSize: 11 }}
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={(v: number) => `$${v}`}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Area
                      type="monotone"
                      dataKey="cost"
                      stroke="#6d28d9"
                      strokeWidth={2}
                      fill="url(#costGrad)"
                      dot={false}
                      activeDot={{ r: 4, fill: "#6d28d9", strokeWidth: 0 }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Model usage breakdown */}
              <div className="rounded-xl border border-[#27272a] bg-[#0a0a0f] p-5">
                <SectionHeader
                  title="Model Usage"
                  subtitle="Cost split by model"
                />
                <div className="space-y-3">
                  {modelUsage.map((m) => (
                    <div key={m.model}>
                      <div className="mb-1.5 flex items-center justify-between">
                        <div>
                          <p className="text-xs font-medium text-white">{m.model}</p>
                          <p className="text-[10px] text-[#52525b]">{m.provider}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs font-semibold text-white">
                            {formatCurrency(m.cost)}
                          </p>
                          <p className="text-[10px] text-[#52525b]">
                            {m.percentage}%
                          </p>
                        </div>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#27272a]">
                        <div
                          className="h-full rounded-full bg-[#6d28d9]"
                          style={{ width: `${m.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ── Agent costs table ────────────────────────────────────── */}
            <div className="rounded-xl border border-[#27272a] bg-[#0a0a0f]">
              <div className="border-b border-[#27272a] px-5 py-4">
                <SectionHeader
                  title="Agent Costs"
                  subtitle="Top agents ranked by total spend"
                />
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#27272a]">
                      {["Agent Name", "Model", "Requests", "Total Cost", "Avg Latency"].map(
                        (h) => (
                          <th
                            key={h}
                            className="px-5 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-[#52525b]"
                          >
                            {h}
                          </th>
                        )
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {agentCosts.map((agent, i) => (
                      <tr
                        key={agent.id}
                        className={cn(
                          "transition-colors hover:bg-[#27272a]/20",
                          i < agentCosts.length - 1 && "border-b border-[#27272a]/50"
                        )}
                      >
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-2.5">
                            <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-[#6d28d9]/10">
                              <Bot className="h-3.5 w-3.5 text-[#6d28d9]" />
                            </div>
                            <span className="font-medium text-white">
                              {agent.name}
                            </span>
                          </div>
                        </td>
                        <td className="px-5 py-3.5">
                          <span className="rounded-md border border-[#27272a] bg-[#09090b] px-2 py-0.5 text-xs text-[#a1a1aa]">
                            {agent.model}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-[#a1a1aa]">
                          {formatNumber(agent.requests)}
                        </td>
                        <td className="px-5 py-3.5 font-semibold text-white">
                          {formatCurrency(agent.totalCost)}
                        </td>
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-1.5 text-[#a1a1aa]">
                            <Clock className="h-3.5 w-3.5" />
                            {agent.avgLatency.toLocaleString()}ms
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* ── Recent requests feed ─────────────────────────────────── */}
            <div className="rounded-xl border border-[#27272a] bg-[#0a0a0f]">
              <div className="border-b border-[#27272a] px-5 py-4">
                <SectionHeader
                  title="Recent Requests"
                  subtitle="Latest API calls across all agents"
                />
              </div>
              <div className="divide-y divide-[#27272a]/50">
                {recentRequests.map((req) => (
                  <div
                    key={req.id}
                    className="flex flex-wrap items-center gap-x-4 gap-y-2 px-5 py-3.5 transition-colors hover:bg-[#27272a]/20"
                  >
                    {/* Agent + model */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="truncate text-sm font-medium text-white">
                          {req.agent}
                        </span>
                        <span className="rounded border border-[#27272a] bg-[#09090b] px-1.5 py-0.5 text-[10px] text-[#52525b]">
                          {req.model}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-[#52525b]">
                        {req.id} ·{" "}
                        {new Date(req.timestamp).toLocaleTimeString("en-US", {
                          hour: "2-digit",
                          minute: "2-digit",
                          second: "2-digit",
                        })}
                      </p>
                    </div>

                    {/* Token info */}
                    <div className="hidden text-right sm:block">
                      <p className="text-xs text-[#a1a1aa]">
                        {formatNumber(req.inputTokens)} in /{" "}
                        {formatNumber(req.outputTokens)} out
                      </p>
                      <p className="text-[11px] text-[#52525b]">tokens</p>
                    </div>

                    {/* Cost */}
                    <div className="text-right">
                      <p className="text-sm font-semibold text-white">
                        {formatCurrency(req.cost)}
                      </p>
                      <div className="flex items-center justify-end gap-1 text-[11px] text-[#52525b]">
                        <Clock className="h-3 w-3" />
                        {req.latency}ms
                      </div>
                    </div>

                    {/* Status */}
                    <div className="w-28 text-right">
                      <StatusBadge status={req.status} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
