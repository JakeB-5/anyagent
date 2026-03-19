import { NextRequest, NextResponse } from "next/server";
import { calculateCost, estimateMaxCost } from "@/lib/pricing";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, x-anyagent-id, x-provider-key",
};

// Basic keyword guardrail list for MVP
const BLOCKED_KEYWORDS = ["ssn", "social security", "credit card number", "password"];

function extractBearerToken(authHeader: string | null): string | null {
  if (!authHeader) return null;
  const match = authHeader.match(/^Bearer\s+(.{8,})$/);
  return match ? match[1] : null;
}

function estimateInputTokens(messages: Array<{ role: string; content: string }>): number {
  // Rough estimate: ~4 chars per token
  const totalChars = messages.reduce((sum, msg) => sum + (msg.content?.length ?? 0), 0);
  return Math.ceil(totalChars / 4);
}

function checkGuardrails(messages: Array<{ role: string; content: string }>): string | null {
  const combined = messages.map((m) => m.content ?? "").join(" ").toLowerCase();
  for (const keyword of BLOCKED_KEYWORDS) {
    if (combined.includes(keyword)) {
      return `Blocked: message contains sensitive content matching "${keyword}"`;
    }
  }
  return null;
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export async function POST(req: NextRequest) {
  try {
    // 1. Extract API key from Authorization header
    const authHeader = req.headers.get("authorization");
    const apiKey = extractBearerToken(authHeader);
    if (!apiKey) {
      return NextResponse.json(
        { error: { message: "Missing or invalid Authorization header. Expected: Bearer <api-key>", type: "invalid_request_error" } },
        { status: 401, headers: CORS_HEADERS }
      );
    }

    // 2. Parse request body
    const body = await req.json();
    const { model, messages, max_tokens = 1024, temperature, stream } = body;

    if (!model || !messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: { message: "Invalid request body. Required fields: model, messages", type: "invalid_request_error" } },
        { status: 400, headers: CORS_HEADERS }
      );
    }

    // Streaming not supported in MVP
    if (stream) {
      return NextResponse.json(
        { error: { message: "Streaming is not supported in this version. Set stream: false.", type: "invalid_request_error" } },
        { status: 400, headers: CORS_HEADERS }
      );
    }

    // 3. Extract agent attribution header
    const agentId = req.headers.get("x-anyagent-id") ?? "unknown";

    // 4. Get provider API key from header (MVP: skip DB key lookup)
    const providerKey = req.headers.get("x-provider-key");
    if (!providerKey) {
      return NextResponse.json(
        { error: { message: "Missing x-provider-key header. Provide your OpenAI API key.", type: "invalid_request_error" } },
        { status: 400, headers: CORS_HEADERS }
      );
    }

    // 5. Pre-flight budget check: estimate max cost
    const inputTokens = estimateInputTokens(messages);
    const maxCost = estimateMaxCost(model, inputTokens, max_tokens);
    console.log(`[AnyAgent] Pre-flight budget check | agent=${agentId} model=${model} estimatedMaxCost=$${maxCost.toFixed(6)}`);

    // 6. Pre-request guardrails: check for blocked topics/PII
    const guardrailBlock = checkGuardrails(messages);
    if (guardrailBlock) {
      console.log(`[AnyAgent] Request blocked by guardrails | agent=${agentId} reason="${guardrailBlock}"`);
      return NextResponse.json(
        { error: { message: guardrailBlock, type: "policy_violation" } },
        { status: 403, headers: CORS_HEADERS }
      );
    }

    // 7. Proxy request to OpenAI
    const openaiPayload: Record<string, unknown> = { model, messages, max_tokens };
    if (temperature !== undefined) openaiPayload.temperature = temperature;

    const startTime = Date.now();
    const upstream = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${providerKey}`,
      },
      body: JSON.stringify(openaiPayload),
    });

    const latency = Date.now() - startTime;

    if (!upstream.ok) {
      const errorBody = await upstream.json().catch(() => null);
      const safeMessage = errorBody?.error?.type ?? "upstream_error";
      console.error(`[AnyAgent] Upstream error | agent=${agentId} status=${upstream.status}`);
      return NextResponse.json(
        { error: { message: `LLM provider returned ${upstream.status}: ${safeMessage}`, type: "upstream_error" } },
        { status: upstream.status, headers: CORS_HEADERS }
      );
    }

    const upstreamData = await upstream.json();

    // 8. Post-flight: calculate actual cost and log
    const usage = upstreamData.usage ?? {};
    const actualInputTokens: number = usage.prompt_tokens ?? inputTokens;
    const actualOutputTokens: number = usage.completion_tokens ?? 0;
    const actualCost = calculateCost(model, actualInputTokens, actualOutputTokens);

    console.log(
      `[AnyAgent] Request completed | agent=${agentId} model=${model} ` +
      `inputTokens=${actualInputTokens} outputTokens=${actualOutputTokens} ` +
      `cost=$${actualCost.toFixed(6)} latency=${latency}ms`
    );

    return NextResponse.json(upstreamData, { status: 200, headers: CORS_HEADERS });
  } catch (err) {
    console.error("[AnyAgent] Unexpected error:", err);
    return NextResponse.json(
      { error: { message: "Internal server error", type: "server_error" } },
      { status: 500, headers: CORS_HEADERS }
    );
  }
}
