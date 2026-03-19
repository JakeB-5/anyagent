"use client";

import {
  Shield,
  DollarSign,
  BarChart3,
  Zap,
  Globe,
  Code2,
  CheckCircle,
  ArrowRight,
  Github,
  Twitter,
  BookOpen,
  AlertTriangle,
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen" style={{ background: "#09090b", color: "#fafafa" }}>
      {/* Background grid pattern */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(109,40,217,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(109,40,217,0.03) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
        }}
      />

      {/* Radial glow top */}
      <div
        className="fixed top-0 left-1/2 -translate-x-1/2 pointer-events-none"
        style={{
          width: "800px",
          height: "600px",
          background:
            "radial-gradient(ellipse at top, rgba(109,40,217,0.15) 0%, transparent 70%)",
        }}
      />

      {/* Nav */}
      <header className="relative z-10 border-b" style={{ borderColor: "rgba(39,39,42,0.8)", backdropFilter: "blur(12px)", background: "rgba(9,9,11,0.8)" }}>
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg, #6d28d9, #4c1d95)" }}>
              <Shield className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-lg tracking-tight">AnyAgent</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm" style={{ color: "#a1a1aa" }}>
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            <a href="#docs" className="hover:text-white transition-colors">Docs</a>
          </nav>
          <div className="flex items-center gap-3">
            <a
              href="#"
              className="text-sm px-4 py-1.5 rounded-md transition-colors text-zinc-400 hover:text-white"
            >
              Sign in
            </a>
            <a
              href="#"
              className="text-sm px-4 py-1.5 rounded-md font-medium transition-all"
              style={{ background: "#6d28d9", color: "#fafafa" }}
            >
              Get Started
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative z-10 pt-32 pb-24 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium mb-8 border"
            style={{ background: "rgba(109,40,217,0.1)", borderColor: "rgba(109,40,217,0.3)", color: "#a78bfa" }}>
            <Zap className="w-3 h-3" />
            OpenAI Compatible — Just Swap the URL
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
            Stop AI Agent{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #a78bfa 0%, #6d28d9 50%, #4c1d95 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Cost Overruns
            </span>
          </h1>

          <p className="text-xl md:text-2xl mb-10 max-w-2xl mx-auto leading-relaxed" style={{ color: "#a1a1aa" }}>
            A lightweight LLM proxy gateway that gives you per-agent cost tracking,
            budget guardrails, and real-time protection — without changing your code.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#"
              className="flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-base transition-all hover:opacity-90 hover:scale-105"
              style={{ background: "linear-gradient(135deg, #7c3aed, #6d28d9)", color: "#fafafa", boxShadow: "0 0 32px rgba(109,40,217,0.4)" }}
            >
              Get Started Free
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-base transition-all hover:border-purple-500"
              style={{ border: "1px solid #27272a", color: "#fafafa" }}
            >
              <BookOpen className="w-4 h-4" />
              View Docs
            </a>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-3 gap-8 max-w-lg mx-auto">
            {[
              { value: "<1ms", label: "Added Latency" },
              { value: "99.9%", label: "Uptime SLA" },
              { value: "10+", label: "LLM Providers" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-bold" style={{ color: "#a78bfa" }}>{stat.value}</div>
                <div className="text-xs mt-1" style={{ color: "#71717a" }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Code Snippet */}
      <section className="relative z-10 py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold mb-2">Integrate in 30 seconds</h2>
            <p style={{ color: "#71717a" }}>One line change. That&apos;s literally it.</p>
          </div>

          <div
            className="rounded-xl overflow-hidden border"
            style={{ background: "#0a0a0f", borderColor: "#27272a", boxShadow: "0 0 64px rgba(109,40,217,0.1)" }}
          >
            {/* Window chrome */}
            <div className="flex items-center gap-2 px-4 py-3 border-b" style={{ borderColor: "#27272a", background: "#111114" }}>
              <div className="w-3 h-3 rounded-full" style={{ background: "#ef4444" }} />
              <div className="w-3 h-3 rounded-full" style={{ background: "#f59e0b" }} />
              <div className="w-3 h-3 rounded-full" style={{ background: "#22c55e" }} />
              <span className="ml-3 text-xs" style={{ color: "#52525b" }}>agent.ts</span>
            </div>

            <div className="p-6 font-mono text-sm leading-loose">
              {/* Before */}
              <div className="mb-4">
                <span style={{ color: "#52525b" }}>{"// Before"}</span>
                <br />
                <span style={{ color: "#a78bfa" }}>const</span>{" "}
                <span style={{ color: "#fafafa" }}>openai</span>{" "}
                <span style={{ color: "#71717a" }}>=</span>{" "}
                <span style={{ color: "#a78bfa" }}>new</span>{" "}
                <span style={{ color: "#34d399" }}>OpenAI</span>
                <span style={{ color: "#71717a" }}>({"{"}</span>{" "}
                <span style={{ color: "#fbbf24" }}>baseURL</span>
                <span style={{ color: "#71717a" }}>: </span>
                <span style={{ color: "#f87171" }}>&quot;https://api.openai.com/v1&quot;</span>{" "}
                <span style={{ color: "#71717a" }}>{"}"})</span>
                <span style={{ color: "#71717a" }}>;</span>
              </div>

              {/* Divider */}
              <div className="my-4 border-t" style={{ borderColor: "#1c1c1f" }} />

              {/* After */}
              <div>
                <span style={{ color: "#52525b" }}>{"// After — that's it!"}</span>
                <br />
                <span style={{ color: "#a78bfa" }}>const</span>{" "}
                <span style={{ color: "#fafafa" }}>openai</span>{" "}
                <span style={{ color: "#71717a" }}>=</span>{" "}
                <span style={{ color: "#a78bfa" }}>new</span>{" "}
                <span style={{ color: "#34d399" }}>OpenAI</span>
                <span style={{ color: "#71717a" }}>({"{"}</span>{" "}
                <span style={{ color: "#fbbf24" }}>baseURL</span>
                <span style={{ color: "#71717a" }}>: </span>
                <span
                  className="px-1 rounded"
                  style={{ color: "#86efac", background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.2)" }}
                >
                  &quot;https://api.anyagent.dev/v1&quot;
                </span>{" "}
                <span style={{ color: "#71717a" }}>{"}"})</span>
                <span style={{ color: "#71717a" }}>;</span>
              </div>
            </div>

            {/* Footer badge */}
            <div className="px-6 py-3 border-t flex items-center gap-2" style={{ borderColor: "#27272a", background: "#0d0d10" }}>
              <CheckCircle className="w-4 h-4" style={{ color: "#22c55e" }} />
              <span className="text-xs" style={{ color: "#71717a" }}>
                All your existing OpenAI SDK calls work instantly — no refactoring needed
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="relative z-10 py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Everything you need to{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #a78bfa, #6d28d9)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                control AI costs
              </span>
            </h2>
            <p className="text-lg max-w-xl mx-auto" style={{ color: "#71717a" }}>
              Built for teams running production AI agents at scale.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: DollarSign,
                title: "Per-Agent Cost Attribution",
                desc: "Track every token and dollar spent per agent, user, workflow, or custom dimension. Know exactly where your budget goes.",
                iconColor: "text-emerald-400",
                iconBg: "bg-emerald-400/10",
              },
              {
                icon: Shield,
                title: "Budget Guardrails",
                desc: "Set spending limits at any level. Automatic cutoffs and alerts fire before costs spiral — not after the damage is done.",
                iconColor: "text-violet-400",
                iconBg: "bg-violet-400/10",
              },
              {
                icon: BarChart3,
                title: "Real-time Dashboard",
                desc: "Live cost analytics, token usage trends, latency breakdowns, and anomaly detection — all in one place.",
                iconColor: "text-sky-400",
                iconBg: "bg-sky-400/10",
              },
              {
                icon: Globe,
                title: "Multi-Provider Support",
                desc: "OpenAI, Anthropic, Google Gemini, Mistral, and more — unified under a single proxy with normalized cost metrics.",
                iconColor: "text-orange-400",
                iconBg: "bg-orange-400/10",
              },
              {
                icon: AlertTriangle,
                title: "Pre-Request Guardrails",
                desc: "PII detection, content filtering, topic restriction, and custom policy rules — block risky requests before they hit the LLM.",
                iconColor: "text-amber-400",
                iconBg: "bg-amber-400/10",
              },
              {
                icon: Code2,
                title: "OpenAI Compatible",
                desc: "Drop-in replacement for the OpenAI API. Swap the base URL and everything works — SDK, streaming, function calling, all of it.",
                iconColor: "text-violet-300",
                iconBg: "bg-violet-300/10",
              },
            ].map((feat) => (
              <div
                key={feat.title}
                className="rounded-xl p-6 border transition-all duration-300 hover:-translate-y-1 hover:border-violet-700/50 hover:shadow-[0_0_32px_rgba(109,40,217,0.15)]"
                style={{ background: "#0a0a0f", borderColor: "#27272a" }}
              >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 ${feat.iconBg}`}>
                  <feat.icon className={`w-5 h-5 ${feat.iconColor}`} />
                </div>
                <h3 className="font-semibold text-base mb-2">{feat.title}</h3>
                <p className="text-sm leading-relaxed text-zinc-500">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="relative z-10 py-24 px-6">
        <div
          className="absolute inset-x-0 top-1/2 -translate-y-1/2 pointer-events-none"
          style={{
            height: "600px",
            background: "radial-gradient(ellipse at center, rgba(109,40,217,0.07) 0%, transparent 70%)",
          }}
        />

        <div className="relative max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple, transparent pricing</h2>
            <p style={{ color: "#71717a" }}>Start free. Scale as you grow.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 items-start">
            {/* Free */}
            <div
              className="rounded-xl p-6 border"
              style={{ background: "#0a0a0f", borderColor: "#27272a" }}
            >
              <div className="mb-6">
                <div className="text-sm font-medium mb-1" style={{ color: "#71717a" }}>Free</div>
                <div className="text-4xl font-bold">$0</div>
                <div className="text-sm mt-1" style={{ color: "#52525b" }}>forever</div>
              </div>
              <ul className="space-y-3 mb-8 text-sm">
                {[
                  "10,000 requests / month",
                  "1 project",
                  "Basic cost dashboard",
                  "Community support",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 flex-shrink-0" style={{ color: "#52525b" }} />
                    <span style={{ color: "#a1a1aa" }}>{item}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className="block w-full text-center py-2.5 rounded-lg text-sm font-medium border transition-all hover:border-purple-700"
                style={{ borderColor: "#27272a", color: "#fafafa" }}
              >
                Get started
              </a>
            </div>

            {/* Pro — highlighted */}
            <div
              className="rounded-xl p-6 border relative"
              style={{
                background: "linear-gradient(145deg, #0f0a1e, #0a0a0f)",
                borderColor: "#6d28d9",
                boxShadow: "0 0 48px rgba(109,40,217,0.2)",
              }}
            >
              <div
                className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-semibold"
                style={{ background: "linear-gradient(135deg, #7c3aed, #6d28d9)", color: "#fafafa" }}
              >
                Most Popular
              </div>
              <div className="mb-6">
                <div className="text-sm font-medium mb-1" style={{ color: "#a78bfa" }}>Pro</div>
                <div className="text-4xl font-bold">$49</div>
                <div className="text-sm mt-1" style={{ color: "#52525b" }}>per month</div>
              </div>
              <ul className="space-y-3 mb-8 text-sm">
                {[
                  "500,000 requests / month",
                  "10 projects",
                  "Advanced guardrails & alerts",
                  "PII detection & filtering",
                  "Budget auto-cutoff",
                  "Email & Slack alerts",
                  "Priority support",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 flex-shrink-0" style={{ color: "#a78bfa" }} />
                    <span style={{ color: "#a1a1aa" }}>{item}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className="block w-full text-center py-2.5 rounded-lg text-sm font-semibold transition-all hover:opacity-90"
                style={{ background: "linear-gradient(135deg, #7c3aed, #6d28d9)", color: "#fafafa" }}
              >
                Start Pro trial
              </a>
            </div>

            {/* Enterprise */}
            <div
              className="rounded-xl p-6 border"
              style={{ background: "#0a0a0f", borderColor: "#27272a" }}
            >
              <div className="mb-6">
                <div className="text-sm font-medium mb-1" style={{ color: "#71717a" }}>Enterprise</div>
                <div className="text-4xl font-bold">Custom</div>
                <div className="text-sm mt-1" style={{ color: "#52525b" }}>volume pricing</div>
              </div>
              <ul className="space-y-3 mb-8 text-sm">
                {[
                  "Unlimited requests",
                  "Unlimited projects",
                  "SSO & SAML",
                  "SOC 2 compliance",
                  "Custom guardrail policies",
                  "On-prem deployment",
                  "Dedicated support & SLA",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 flex-shrink-0" style={{ color: "#52525b" }} />
                    <span style={{ color: "#a1a1aa" }}>{item}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className="block w-full text-center py-2.5 rounded-lg text-sm font-medium border transition-all hover:border-purple-700"
                style={{ borderColor: "#27272a", color: "#fafafa" }}
              >
                Contact sales
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA banner */}
      <section className="relative z-10 py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div
            className="rounded-2xl p-12 border"
            style={{
              background: "linear-gradient(135deg, rgba(109,40,217,0.15), rgba(76,29,149,0.1))",
              borderColor: "rgba(109,40,217,0.3)",
              boxShadow: "0 0 80px rgba(109,40,217,0.1)",
            }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to take control?
            </h2>
            <p className="mb-8 text-lg" style={{ color: "#a1a1aa" }}>
              Join hundreds of teams protecting their AI budgets with AnyAgent.
              Free to start — no credit card required.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg font-semibold text-base transition-all hover:opacity-90 hover:scale-105"
              style={{
                background: "linear-gradient(135deg, #7c3aed, #6d28d9)",
                color: "#fafafa",
                boxShadow: "0 0 32px rgba(109,40,217,0.4)",
              }}
            >
              Get Started Free
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t py-12 px-6" style={{ borderColor: "#18181b" }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-10">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg, #6d28d9, #4c1d95)" }}>
                  <Shield className="w-3.5 h-3.5 text-white" />
                </div>
                <span className="font-semibold">AnyAgent</span>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: "#52525b" }}>
                AI Agent Cost Control &amp; Guardrails Gateway. Built for production.
              </p>
              <div className="flex items-center gap-3 mt-4">
                <a href="#" className="transition-colors hover:text-white" style={{ color: "#52525b" }}>
                  <Github className="w-4 h-4" />
                </a>
                <a href="#" className="transition-colors hover:text-white" style={{ color: "#52525b" }}>
                  <Twitter className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Product */}
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: "#52525b" }}>Product</div>
              <ul className="space-y-2.5 text-sm">
                {["Features", "Pricing", "Changelog", "Roadmap"].map((link) => (
                  <li key={link}>
                    <a href="#" className="transition-colors hover:text-white" style={{ color: "#71717a" }}>{link}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Docs */}
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: "#52525b" }}>Developers</div>
              <ul className="space-y-2.5 text-sm">
                {["Documentation", "API Reference", "SDKs", "Status Page"].map((link) => (
                  <li key={link}>
                    <a href="#" className="transition-colors hover:text-white" style={{ color: "#71717a" }}>{link}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: "#52525b" }}>Company</div>
              <ul className="space-y-2.5 text-sm">
                {["About", "Blog", "Privacy Policy", "Terms of Service"].map((link) => (
                  <li key={link}>
                    <a href="#" className="transition-colors hover:text-white" style={{ color: "#71717a" }}>{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t pt-6 flex flex-col md:flex-row items-center justify-between gap-4" style={{ borderColor: "#18181b" }}>
            <p className="text-xs" style={{ color: "#3f3f46" }}>
              &copy; 2025 AnyAgent. All rights reserved.
            </p>
            <p className="text-xs" style={{ color: "#3f3f46" }}>
              Built with care for teams running AI agents at scale.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
