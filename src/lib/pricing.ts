// Externalized LLM pricing config — update without code changes
// Prices in USD per 1M tokens as of March 2026

export interface ModelPricing {
  inputPer1M: number;
  outputPer1M: number;
  provider: string;
}

export const MODEL_PRICING: Record<string, ModelPricing> = {
  // OpenAI
  "gpt-4o": { inputPer1M: 2.5, outputPer1M: 10.0, provider: "openai" },
  "gpt-4o-mini": { inputPer1M: 0.15, outputPer1M: 0.6, provider: "openai" },
  "gpt-4-turbo": { inputPer1M: 10.0, outputPer1M: 30.0, provider: "openai" },
  "gpt-3.5-turbo": { inputPer1M: 0.5, outputPer1M: 1.5, provider: "openai" },
  "o1": { inputPer1M: 15.0, outputPer1M: 60.0, provider: "openai" },
  "o1-mini": { inputPer1M: 1.1, outputPer1M: 4.4, provider: "openai" },
  "o3-mini": { inputPer1M: 1.1, outputPer1M: 4.4, provider: "openai" },

  // Anthropic
  "claude-opus-4-6": { inputPer1M: 5.0, outputPer1M: 25.0, provider: "anthropic" },
  "claude-sonnet-4-6": { inputPer1M: 1.5, outputPer1M: 7.5, provider: "anthropic" },
  "claude-haiku-4-5": { inputPer1M: 0.25, outputPer1M: 1.25, provider: "anthropic" },

  // Google
  "gemini-2.0-flash": { inputPer1M: 0.1, outputPer1M: 0.4, provider: "google" },
  "gemini-2.0-pro": { inputPer1M: 1.25, outputPer1M: 10.0, provider: "google" },
};

export function calculateCost(
  model: string,
  inputTokens: number,
  outputTokens: number
): number {
  const pricing = MODEL_PRICING[model];
  if (!pricing) return 0;
  return (
    (inputTokens / 1_000_000) * pricing.inputPer1M +
    (outputTokens / 1_000_000) * pricing.outputPer1M
  );
}

export function estimateMaxCost(
  model: string,
  inputTokens: number,
  maxOutputTokens: number
): number {
  return calculateCost(model, inputTokens, maxOutputTokens);
}
