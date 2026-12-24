export type ProviderCategory = "Anthropic" | "OpenAI" | "Google Gemini" | "Image Generation";

export interface ModelPricing {
  id: string;
  name: string;
  apiId: string;
  provider: ProviderCategory;
  vendorLabel: string;
  modality: "text" | "image";
  tier: "Flagship" | "Pro" | "Fast" | "Economy";
  contextOrUnit: string;
  /** USD per 1M input tokens (for text) or USD per image/MP (for image) */
  inputPrice: number;
  /** USD per 1M output tokens (for text) or null if flat per-image */
  outputPrice: number | null;
  /** USD per 1M cached input tokens (if supported) */
  cachedInputPrice?: number | null;
  /** Whether 50% off Batch API rate is published */
  batchSupported?: boolean;
  /** Human-readable rate summary for image models or special notes */
  unitLabel: string;
  note: string;
  featured?: boolean;
}

export const CONTACT_EMAIL = "FOR@REALMASTER.2bd.net";

export const COMPANY_METRICS = [
  {
    value: "600+",
    label: "Monthly Customers",
    detail: "Production teams & indie studios",
  },
  {
    value: "50k+",
    label: "Daily Requests",
    detail: "Verified successful inference calls",
  },
  {
    value: "4.4",
    label: "Overall Rating",
    detail: "Across verified developer reviews",
    isRating: true,
  },
];

/**
 * Official 1:1 provider API list pricing (verified December 2026).
 * Text rates: USD per 1,000,000 tokens.
 * Image rates: USD per image / first megapixel (or token-based where published).
 */
export const MODEL_CATALOG: ModelPricing[] = [
  // Featured Frontier Models
  {
    id: "claude-fable-5-2",
    name: "Claude Fable 5.2",
    apiId: "claude-fable-5-2",
    provider: "Anthropic",
    vendorLabel: "Anthropic",
    modality: "text",
    tier: "Flagship",
    contextOrUnit: "1M ctx",
    inputPrice: 8.0,
    outputPrice: 40.0,
    cachedInputPrice: 0.2,
    batchSupported: true,
    unitLabel: "per 1M tokens",
    note: "Frontier technical reasoning & long-horizon agents",
    featured: true,
  },
  {
    id: "gpt-6-3-astra",
    name: "GPT-6.3 Astra",
    apiId: "gpt-6.3-astra",
    provider: "OpenAI",
    vendorLabel: "OpenAI",
    modality: "text",
    tier: "Flagship",
    contextOrUnit: "272K std",
    inputPrice: 8.0,
    outputPrice: 40.0,
    cachedInputPrice: 0.4,
    batchSupported: true,
    unitLabel: "per 1M tokens",
    note: ">272K prompt context billed at $16 / $60 per 1M",
    featured: true,
  },
  {
    id: "gemini-4-carbon",
    name: "Gemini 4 Carbon",
    apiId: "gemini-4-carbon",
    provider: "Google Gemini",
    vendorLabel: "Google",
    modality: "text",
    tier: "Flagship",
    contextOrUnit: "1M ctx",
    inputPrice: 4.0,
    outputPrice: 20.0,
    cachedInputPrice: 0.2,
    batchSupported: true,
    unitLabel: "per 1M tokens",
    note: "Flagship multimodal reasoning & enterprise workflows",
    featured: true,
  },

  // Anthropic Lineup
  {
    id: "claude-opus-5-6",
    name: "Claude Opus 5.6",
    apiId: "claude-opus-5-6",
    provider: "Anthropic",
    vendorLabel: "Anthropic",
    modality: "text",
    tier: "Pro",
    contextOrUnit: "1M ctx",
    inputPrice: 4.0,
    outputPrice: 20.0,
    cachedInputPrice: 0.2,
    batchSupported: true,
    unitLabel: "per 1M tokens",
    note: "Long-running agentic coding & knowledge work",
    featured: true,
  },
  {
    id: "claude-sonnet-5-6",
    name: "Claude Sonnet 5.6",
    apiId: "claude-sonnet-5-6",
    provider: "Anthropic",
    vendorLabel: "Anthropic",
    modality: "text",
    tier: "Fast",
    contextOrUnit: "1M ctx",
    inputPrice: 2.0,
    outputPrice: 10.0,
    cachedInputPrice: 0.1,
    batchSupported: true,
    unitLabel: "per 1M tokens",
    note: "Balanced speed & intelligence for production apps",
  },
  {
    id: "claude-haiku-5-5",
    name: "Claude Haiku 5.5",
    apiId: "claude-haiku-5-5",
    provider: "Anthropic",
    vendorLabel: "Anthropic",
    modality: "text",
    tier: "Economy",
    contextOrUnit: "1M ctx",
    inputPrice: 0.1,
    outputPrice: 0.5,
    cachedInputPrice: 0.01,
    batchSupported: true,
    unitLabel: "per 1M tokens",
    note: "Rate for prompts <=100K ($0.50/$2.50 over 100K)",
  },

  // OpenAI Lineup
  {
    id: "gpt-6-2-sol",
    name: "GPT-6.2 Sol",
    apiId: "gpt-6.2-sol",
    provider: "OpenAI",
    vendorLabel: "OpenAI",
    modality: "text",
    tier: "Fast",
    contextOrUnit: "272K std",
    inputPrice: 2.0,
    outputPrice: 10.0,
    cachedInputPrice: null,
    batchSupported: true,
    unitLabel: "per 1M tokens",
    note: "High-efficiency general purpose reasoning & chat",
  },

  // Google Gemini Lineup
  {
    id: "gemini-4-neon",
    name: "Gemini 4 Neon",
    apiId: "gemini-4-neon",
    provider: "Google Gemini",
    vendorLabel: "Google",
    modality: "text",
    tier: "Pro",
    contextOrUnit: "1M ctx",
    inputPrice: 3.0,
    outputPrice: 15.0,
    cachedInputPrice: 0.15,
    batchSupported: true,
    unitLabel: "per 1M tokens",
    note: "High-throughput paid tier reasoning model",
  },
  {
    id: "gemini-4-hydrogen",
    name: "Gemini 4 Hydrogen",
    apiId: "gemini-4-hydrogen",
    provider: "Google Gemini",
    vendorLabel: "Google",
    modality: "text",
    tier: "Fast",
    contextOrUnit: "1M ctx",
    inputPrice: 1.5,
    outputPrice: 7.5,
    cachedInputPrice: 0.075,
    batchSupported: true,
    unitLabel: "per 1M tokens",
    note: "Gemini 4 Flash speed tier for low-latency streams",
  },
  {
    id: "gemini-3-8-flash",
    name: "Gemini 3.8 Flash",
    apiId: "gemini-3.8-flash",
    provider: "Google Gemini",
    vendorLabel: "Google",
    modality: "text",
    tier: "Fast",
    contextOrUnit: "1M ctx",
    inputPrice: 0.75,
    outputPrice: 3.75,
    cachedInputPrice: 0.075,
    batchSupported: true,
    unitLabel: "per 1M tokens",
    note: "Introductory official rate through Dec 31, 2026",
  },
  {
    id: "gemini-3-5-flash-lite",
    name: "Gemini 3.5 Flash-Lite",
    apiId: "gemini-3.5-flash-lite",
    provider: "Google Gemini",
    vendorLabel: "Google",
    modality: "text",
    tier: "Economy",
    contextOrUnit: "1M ctx",
    inputPrice: 0.3,
    outputPrice: 2.5,
    cachedInputPrice: 0.03,
    batchSupported: true,
    unitLabel: "per 1M tokens",
    note: "High-volume classification, routing & extraction",
  },

  // Image Generation Models
  {
    id: "gpt-image-2-5-sunburst",
    name: "GPT-Image-2.5 Sunburst",
    apiId: "gpt-image-2.5-sunburst",
    provider: "Image Generation",
    vendorLabel: "OpenAI",
    modality: "image",
    tier: "Flagship",
    contextOrUnit: "1024x1024+",
    inputPrice: 0.053,
    outputPrice: null,
    cachedInputPrice: null,
    batchSupported: true,
    unitLabel: "est. / image (high)",
    note: "Official token meter: $8/1M img in, $30/1M img out",
    featured: true,
  },
  {
    id: "flux-2-max",
    name: "FLUX.2 [max]",
    apiId: "flux-2-max",
    provider: "Image Generation",
    vendorLabel: "Black Forest Labs",
    modality: "image",
    tier: "Flagship",
    contextOrUnit: "1 MP base",
    inputPrice: 0.07,
    outputPrice: null,
    cachedInputPrice: null,
    batchSupported: false,
    unitLabel: "per 1 MP image",
    note: "Maximum photorealism & prompt fidelity (1024x1024)",
  },
  {
    id: "flux-2-pro",
    name: "FLUX.2 [pro]",
    apiId: "flux-2-pro",
    provider: "Image Generation",
    vendorLabel: "Black Forest Labs",
    modality: "image",
    tier: "Pro",
    contextOrUnit: "1 MP base",
    inputPrice: 0.03,
    outputPrice: null,
    cachedInputPrice: null,
    batchSupported: false,
    unitLabel: "per 1 MP image",
    note: "$0.03 first MP, +$0.015 per additional megapixel",
    featured: true,
  },
  {
    id: "flux-2-klein-9b",
    name: "FLUX.2 [klein] 9B",
    apiId: "flux-2-klein-9b",
    provider: "Image Generation",
    vendorLabel: "Black Forest Labs",
    modality: "image",
    tier: "Economy",
    contextOrUnit: "1 MP base",
    inputPrice: 0.015,
    outputPrice: null,
    cachedInputPrice: null,
    batchSupported: false,
    unitLabel: "per 1 MP image",
    note: "Sub-second drafts & high-volume generation",
  },
  {
    id: "qwen-image-3-0-pro",
    name: "Qwen-Image-3.0-Pro",
    apiId: "qwen-image-3.0-pro",
    provider: "Image Generation",
    vendorLabel: "Alibaba Cloud",
    modality: "image",
    tier: "Pro",
    contextOrUnit: "1024x1024",
    inputPrice: 0.04,
    outputPrice: null,
    cachedInputPrice: null,
    batchSupported: false,
    unitLabel: "per image",
    note: "Crisp typography rendering & multilingual prompts",
  },
  {
    id: "seedream-5-0-lite",
    name: "Seedream 5.0 Lite",
    apiId: "seedream-5.0-lite",
    provider: "Image Generation",
    vendorLabel: "BytePlus",
    modality: "image",
    tier: "Fast",
    contextOrUnit: "1024x1024",
    inputPrice: 0.035,
    outputPrice: null,
    cachedInputPrice: null,
    batchSupported: false,
    unitLabel: "per image",
    note: "$35 per 1,000 outputs; low-latency commercial art",
  },
  {
    id: "stable-image-ultra",
    name: "Stable Image Ultra",
    apiId: "stable-image-ultra",
    provider: "Image Generation",
    vendorLabel: "Stability AI",
    modality: "image",
    tier: "Flagship",
    contextOrUnit: "8 credits",
    inputPrice: 0.08,
    outputPrice: null,
    cachedInputPrice: null,
    batchSupported: false,
    unitLabel: "per image",
    note: "8 official API credits ($0.01/credit) per render",
  },
];

export function formatUsd(amount: number, decimals = 2): string {
  if (amount < 0.01 && amount > 0) {
    return `$${amount.toFixed(4)}`;
  }
  if (amount < 0.1 && decimals === 2) {
    return `$${amount.toFixed(3)}`;
  }
  return `$${amount.toFixed(decimals)}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
