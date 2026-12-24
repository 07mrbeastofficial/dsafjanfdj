"use client";

import { useState } from "react";
import { ArrowRight, Check, Copy, Mail, Star } from "lucide-react";
import { COMPANY_METRICS, CONTACT_EMAIL } from "@/data/models";

interface HeroProps {
  onOpenContact: (modelName?: string) => void;
}

export function Hero({ onOpenContact }: HeroProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <section className="relative border-b border-zinc-800/80 bg-hairline-grid">
      {/* Subtle top-to-bottom fade so grid dissolves cleanly */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-obsidian-950/30 via-obsidian-950/70 to-obsidian-950"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-20 sm:px-6 sm:pb-24 sm:pt-28 lg:px-8">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-obsidian-900/90 px-3 py-1 text-xs font-medium text-zinc-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span>1:1 Official API Rates</span>
            <span className="text-zinc-600">/</span>
            <span className="font-mono text-zinc-400">Dec 2026 Catalog</span>
          </div>

          <h1 className="text-4xl font-semibold tracking-tight text-zinc-50 sm:text-5xl lg:text-6xl lg:leading-[1.08]">
            Production AI inference, billed at direct provider rates.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            2BD provisions dedicated API access to Claude Fable 5.2, GPT-6.3 Astra,
            Gemini 4 Carbon, and leading image generation models through a single
            OpenAI-compatible endpoint. Zero hidden markups—contact our team directly
            for inference keys.
          </p>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenContact()}
              className="inline-flex items-center gap-2 rounded-md bg-zinc-100 px-5 py-3 text-sm font-medium text-zinc-950 transition-colors hover:bg-white"
            >
              <Mail className="h-4 w-4" strokeWidth={1.75} />
              <span>Contact Us for Inference</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </button>

            <a
              href="#pricing"
              className="inline-flex items-center gap-2 rounded-md border border-zinc-800 bg-obsidian-900 px-5 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-700 hover:bg-obsidian-800"
            >
              <span>View 1:1 Pricing</span>
            </a>

            <a
              href="#tools"
              className="inline-flex items-center gap-2 rounded-md border border-zinc-800/80 px-4 py-3 text-sm font-medium text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-100"
            >
              <span>Open Client Tools</span>
            </a>
          </div>

          {/* Direct Email Chip */}
          <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-zinc-500">
            <span>Direct provisioning desk:</span>
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("2BD API Inference Access Inquiry")}`}
              className="font-mono text-zinc-300 underline decoration-zinc-700 underline-offset-4 transition-colors hover:text-white hover:decoration-zinc-400"
            >
              {CONTACT_EMAIL}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1 rounded border border-zinc-800 bg-obsidian-900 px-2 py-0.5 font-mono text-[11px] text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-200"
              aria-label="Copy contact email"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-emerald-500" strokeWidth={2} />
                  <span className="text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" strokeWidth={1.75} />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Verified Metrics Strip */}
        <div className="mt-16 grid grid-cols-1 divide-y divide-zinc-800/80 rounded-lg border border-zinc-800/80 bg-obsidian-900/80 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {COMPANY_METRICS.map((metric) => (
            <div key={metric.label} className="p-6">
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-3xl font-semibold tracking-tight text-zinc-50 tabular-nums">
                  {metric.value}
                </span>
                {metric.isRating && (
                  <div className="flex items-center gap-0.5" aria-label="4.4 out of 5 stars">
                    {[1, 2, 3, 4, 5].map((starIndex) => {
                      const fillPercent =
                        starIndex <= 4 ? 100 : starIndex === 5 ? 40 : 0;
                      return (
                        <span key={starIndex} className="relative inline-block h-4 w-4">
                          <Star
                            className="h-4 w-4 text-zinc-700"
                            strokeWidth={1.5}
                          />
                          <span
                            className="absolute inset-0 overflow-hidden"
                            style={{ width: `${fillPercent}%` }}
                          >
                            <Star
                              className="h-4 w-4 fill-zinc-200 text-zinc-200"
                              strokeWidth={1.5}
                            />
                          </span>
                        </span>
                      );
                    })}
                    <span className="ml-1 font-mono text-xs text-zinc-500">/ 5.0</span>
                  </div>
                )}
              </div>
              <p className="mt-1.5 text-sm font-medium text-zinc-200">{metric.label}</p>
              <p className="mt-0.5 text-xs text-zinc-500">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
