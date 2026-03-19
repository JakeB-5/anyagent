# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

---

## Commands

```bash
# Development
npm run dev          # Start Next.js dev server on http://localhost:3000
npm run build        # Production build
npm run lint         # Run ESLint

# Prisma
npx prisma generate  # Regenerate Prisma client after schema changes
npx prisma db push   # Apply schema changes to SQLite database
```

---

## Architecture

This project uses **Next.js 15 App Router** with three distinct layers:

1. **UI Pages** (`src/app/`): React Server Components and client components for the dashboard, agent management, and log viewer. Dark theme with purple accent (`#6d28d9`).

2. **API Routes** (`src/app/api/`): Next.js Route Handlers acting as the proxy gateway. All routes include CORS headers. The proxy endpoint at `/api/v1/chat/completions` reads two custom headers:
   - `x-provider-key`: the upstream LLM provider API key (e.g., OpenAI key)
   - `x-anyagent-id`: identifies which agent is making the request for budget tracking

3. **Prisma Data Layer** (`prisma/schema.prisma`): SQLite via Prisma ORM. Models include `Agent`, `UsageLog`, and `BudgetReservation`.

---

## Key Design Decisions

### OpenAI-Compatible Proxy
The proxy endpoint mirrors the OpenAI API surface so existing clients only need to change `baseURL`. Requests are forwarded to the upstream provider using the `x-provider-key` header value.

### Two-Phase Budget Enforcement
Budget enforcement happens in two steps:
1. **Reserve**: Before forwarding the request, estimate token usage and reserve budget.
2. **Reconcile**: After the upstream response arrives, reconcile with actual token counts and release or deduct accordingly.

This prevents race conditions when agents make concurrent requests.

### Externalized Pricing Config
Model pricing (cost per input/output token) lives in `src/lib/pricing.ts`. Update this file when adding new models or adjusting rates. This keeps pricing changes isolated from business logic.

### Mock Data for Dashboard Demo
`src/lib/mock-data.ts` supplies static data for the dashboard when no real usage data exists. This allows the UI to be developed and demonstrated without a live database. Remove or gate this behind an environment variable before production use.

---

## Important Patterns

- All API route handlers must include CORS headers (`Access-Control-Allow-Origin`, etc.) to support browser-based agent clients.
- Use Prisma transactions when performing reserve + write operations together.
- The dark theme uses Tailwind with a custom purple palette — keep UI additions consistent with `#6d28d9` as the primary accent.
