import type { AIProvider } from "@/lib/ai/types";
import { MockAIProvider } from "@/lib/ai/providers/mock";
import { defaultAIProviderName } from "@/lib/env";

let cached: AIProvider | null = null;

/**
 * The single entry point the rest of the app should use to get an AI
 * provider. Real SDKs (openai / @anthropic-ai/sdk) are imported dynamically
 * so a demo-mode deployment never even loads them.
 */
export async function getAIProvider(): Promise<AIProvider> {
  if (cached) return cached;

  const providerName = defaultAIProviderName();

  if (providerName === "openai") {
    const { OpenAIProvider } = await import("@/lib/ai/providers/openai");
    cached = new OpenAIProvider(process.env.OPENAI_API_KEY!);
  } else if (providerName === "anthropic") {
    const { AnthropicProvider } = await import("@/lib/ai/providers/anthropic");
    cached = new AnthropicProvider(process.env.ANTHROPIC_API_KEY!);
  } else {
    cached = new MockAIProvider();
  }

  return cached;
}

export type { AIProvider } from "@/lib/ai/types";
