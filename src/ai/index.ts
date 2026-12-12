import type { AIVideoProvider } from "./types";
import { EvolinkProvider } from "./providers/evolink";
import { KieProvider } from "./providers/kie";

export type ProviderType = "evolink" | "kie";

const providers: Map<ProviderType, AIVideoProvider> = new Map();

export function getProvider(type: ProviderType): AIVideoProvider {
  if (providers.has(type)) return providers.get(type)!;

  console.log('[AI] Initializing provider:', type);

  let provider: AIVideoProvider;
  switch (type) {
    case "evolink":
      const evolinkKey = process.env.EVOLINK_API_KEY;
      console.log('[AI] Evolink API Key check:', {
        exists: !!evolinkKey,
        length: evolinkKey?.length || 0,
        prefix: evolinkKey?.substring(0, 10) + '...',
      });
      if (!evolinkKey) {
        throw new Error('EVOLINK_API_KEY environment variable is not set');
      }
      provider = new EvolinkProvider(evolinkKey);
      break;
    case "kie":
      const kieKey = process.env.KIE_API_KEY;
      console.log('[AI] Kie API Key check:', {
        exists: !!kieKey,
        length: kieKey?.length || 0,
      });
      if (!kieKey) {
        throw new Error('KIE_API_KEY environment variable is not set');
      }
      provider = new KieProvider(kieKey);
      break;
    default:
      throw new Error(`Unknown provider: ${type}`);
  }

  providers.set(type, provider);
  return provider;
}

export function getDefaultProvider(): AIVideoProvider {
  const type = (process.env.DEFAULT_AI_PROVIDER as ProviderType) || "evolink";
  return getProvider(type);
}

export * from "./types";
