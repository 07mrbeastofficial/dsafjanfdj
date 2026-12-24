"use client";

import { useState } from "react";
import { Check, Copy, Cpu, Globe, Layers } from "lucide-react";

type Lang = "curl" | "typescript" | "python";

const SNIPPETS: Record<Lang, string> = {
  curl: `curl https://api.2bd.net/v1/chat/completions \\
  -H "Authorization: Bearer $TWOBD_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "claude-fable-5-2",
    "messages": [
      {"role": "user", "content": "Audit this deployment config."}
    ]
  }'`,
  typescript: `import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "https://api.2bd.net/v1",
  apiKey: process.env.TWOBD_API_KEY,
});

const response = await client.chat.completions.create({
  model: "gpt-6.3-astra",
  messages: [{ role: "user", content: "Summarize latency budgets." }],
});`,
  python: `from openai import OpenAI

client = OpenAI(
    base_url="https://api.2bd.net/v1",
    api_key="TWOBD_API_KEY",
)

completion = client.chat.completions.create(
    model="gemini-4-carbon",
    messages=[{"role": "user", "content": "Generate a release checklist."}],
)`,
};

export function IntegrationSection() {
  const [lang, setLang] = useState<Lang>("typescript");
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SNIPPETS[lang]);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  const pillars = [
    {
      icon: Layers,
      title: "Drop-In Compatibility",
      body: "Swap a single baseURL to route across Anthropic, OpenAI, Google Gemini, and image generation models using standard SDKs.",
    },
    {
      icon: Globe,
      title: "1:1 Transparent Metering",
      body: "Usage is billed directly against published provider token and per-image schedules with clean monthly invoices.",
    },
    {
      icon: Cpu,
      title: "Dedicated Provisioning",
      body: "Every key is scoped to your target models and rate-limit profile through our direct engineering desk.",
    },
  ];

  return (
    <section id="integration" className="border-b border-zinc-800/80 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Copy & Pillars */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
              Integration
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
              One endpoint for every frontier model.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Keep your existing OpenAI client libraries. Switch between Claude Fable
              5.2, GPT-6.3 Astra, and Gemini 4 Carbon by changing one string.
            </p>

            <div className="mt-8 space-y-5">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.title} className="flex gap-3.5">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-zinc-800 bg-obsidian-900 text-zinc-300">
                      <Icon className="h-4 w-4" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="text-sm font-medium text-zinc-100">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                        {pillar.body}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Code Panel */}
          <div className="overflow-hidden rounded-xl border border-zinc-800/80 bg-obsidian-900/70 lg:col-span-7">
            <div className="flex items-center justify-between border-b border-zinc-800/80 bg-obsidian-900 px-4 py-2.5">
              <div className="flex items-center gap-1">
                {(["typescript", "python", "curl"] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setLang(tab)}
                    className={`rounded px-2.5 py-1 font-mono text-xs transition-colors ${
                      lang === tab
                        ? "bg-zinc-800 text-zinc-100"
                        : "text-zinc-500 hover:text-zinc-300"
                    }`}
                  >
                    {tab === "curl"
                      ? "cURL"
                      : tab === "typescript"
                      ? "TypeScript"
                      : "Python"}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded border border-zinc-800 bg-obsidian-950 px-2.5 py-1 text-xs text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-200"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" strokeWidth={2} />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-zinc-300">
              <code>{SNIPPETS[lang]}</code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
