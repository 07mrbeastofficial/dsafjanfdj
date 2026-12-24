"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Check, Copy, Search } from "lucide-react";
import {
  CONTACT_EMAIL,
  MODEL_CATALOG,
  ModelPricing,
  ProviderCategory,
  formatUsd,
} from "@/data/models";

interface PricingTableProps {
  onRequestModel: (modelName: string) => void;
}

type FilterTab = "All" | ProviderCategory;

const FILTER_TABS: FilterTab[] = [
  "All",
  "Anthropic",
  "OpenAI",
  "Google Gemini",
  "Image Generation",
];

export function PricingTable({ onRequestModel }: PricingTableProps) {
  const [activeTab, setActiveTab] = useState<FilterTab>("All");
  const [query, setQuery] = useState("");
  const [billingMode, setBillingMode] = useState<"standard" | "batch">("standard");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredModels = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MODEL_CATALOG.filter((m) => {
      const matchesTab = activeTab === "All" || m.provider === activeTab;
      const matchesQuery =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.apiId.toLowerCase().includes(q) ||
        m.vendorLabel.toLowerCase().includes(q) ||
        m.note.toLowerCase().includes(q);
      return matchesTab && matchesQuery;
    });
  }, [activeTab, query]);

  const handleCopyApiId = async (apiId: string) => {
    try {
      await navigator.clipboard.writeText(apiId);
      setCopiedId(apiId);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // Clipboard blocked
    }
  };

  const getAdjustedPrice = (model: ModelPricing, price: number): number => {
    if (billingMode === "batch" && model.batchSupported) {
      return price * 0.5;
    }
    return price;
  };

  return (
    <section id="pricing" className="border-b border-zinc-800/80 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
              1:1 Official Pricing
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
              Direct model catalog, zero pass-through markup.
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              Every rate matches the official published provider API schedule (verified
              December 2026). Select any model to request provisioning via{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-mono text-zinc-200 underline decoration-zinc-700 underline-offset-4 hover:text-white"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </div>

          {/* Standard vs Batch Toggle */}
          <div className="inline-flex self-start rounded-md border border-zinc-800 bg-obsidian-900 p-1 md:self-auto">
            <button
              type="button"
              onClick={() => setBillingMode("standard")}
              className={`rounded px-3 py-1.5 text-xs font-medium transition-colors ${
                billingMode === "standard"
                  ? "bg-zinc-100 text-zinc-950"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              Standard API
            </button>
            <button
              type="button"
              onClick={() => setBillingMode("batch")}
              className={`rounded px-3 py-1.5 text-xs font-medium transition-colors ${
                billingMode === "batch"
                  ? "bg-zinc-100 text-zinc-950"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              Batch (-50%)
            </button>
          </div>
        </div>

        {/* Filters + Search */}
        <div className="mt-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-1.5">
            {FILTER_TABS.map((tab) => {
              const count =
                tab === "All"
                  ? MODEL_CATALOG.length
                  : MODEL_CATALOG.filter((m) => m.provider === tab).length;
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? "border-zinc-600 bg-zinc-800 text-zinc-50"
                      : "border-zinc-800/80 bg-obsidian-900/60 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
                  }`}
                >
                  <span>{tab}</span>
                  <span className="font-mono text-[11px] text-zinc-500">{count}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500"
              strokeWidth={1.5}
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter models or API IDs..."
              className="w-full rounded-md border border-zinc-800 bg-obsidian-900 py-2 pl-9 pr-3 text-sm text-zinc-100 placeholder-zinc-500 focus:border-zinc-600 focus:outline-none"
            />
          </div>
        </div>

        {/* Responsive Table */}
        <div className="mt-6 overflow-x-auto rounded-lg border border-zinc-800/80 bg-obsidian-900/60">
          <table className="w-full min-w-[780px] border-collapse text-left">
            <thead>
              <tr className="border-b border-zinc-800/80 bg-obsidian-900 text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                <th className="px-4 py-3.5">Model / API ID</th>
                <th className="px-4 py-3.5">Provider</th>
                <th className="px-4 py-3.5">Context / Unit</th>
                <th className="px-4 py-3.5 text-right">
                  {billingMode === "batch" ? "Batch Input" : "Input"}
                </th>
                <th className="px-4 py-3.5 text-right">Cached In</th>
                <th className="px-4 py-3.5 text-right">
                  {billingMode === "batch" ? "Batch Output" : "Output"}
                </th>
                <th className="px-4 py-3.5 text-right">Inference</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60 text-sm">
              {filteredModels.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-4 py-10 text-center text-sm text-zinc-500"
                  >
                    No models match &ldquo;{query}&rdquo;.
                  </td>
                </tr>
              ) : (
                filteredModels.map((model) => {
                  const isText = model.modality === "text";
                  const inputRate = getAdjustedPrice(model, model.inputPrice);
                  const outputRate =
                    model.outputPrice !== null
                      ? getAdjustedPrice(model, model.outputPrice)
                      : null;

                  return (
                    <tr
                      key={model.id}
                      className="transition-colors hover:bg-zinc-900/70"
                    >
                      <td className="px-4 py-4 align-top">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-zinc-100">
                            {model.name}
                          </span>
                          <span className="rounded border border-zinc-800 bg-obsidian-950 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
                            {model.tier}
                          </span>
                        </div>
                        <div className="mt-1 flex items-center gap-1.5">
                          <code className="font-mono text-xs text-zinc-500">
                            {model.apiId}
                          </code>
                          <button
                            type="button"
                            onClick={() => handleCopyApiId(model.apiId)}
                            className="text-zinc-600 transition-colors hover:text-zinc-300"
                            title="Copy API model ID"
                            aria-label={`Copy ${model.apiId}`}
                          >
                            {copiedId === model.apiId ? (
                              <Check className="h-3 w-3 text-emerald-500" strokeWidth={2} />
                            ) : (
                              <Copy className="h-3 w-3" strokeWidth={1.5} />
                            )}
                          </button>
                        </div>
                        <p className="mt-1 text-xs text-zinc-500">{model.note}</p>
                      </td>

                      <td className="px-4 py-4 align-top">
                        <span className="text-xs font-medium text-zinc-300">
                          {model.vendorLabel}
                        </span>
                        <div className="mt-0.5 text-[11px] text-zinc-500">
                          {isText ? "Text / Multimodal" : "Image Gen"}
                        </div>
                      </td>

                      <td className="px-4 py-4 align-top font-mono text-xs text-zinc-400">
                        <div>{model.contextOrUnit}</div>
                        <div className="mt-0.5 text-[11px] text-zinc-600">
                          {model.unitLabel}
                        </div>
                      </td>

                      <td className="px-4 py-4 text-right align-top font-mono text-sm font-medium text-zinc-100 tabular-nums">
                        {isText
                          ? formatUsd(inputRate, inputRate < 1 ? 2 : 2)
                          : formatUsd(inputRate, 3)}
                        {billingMode === "batch" && !model.batchSupported && (
                          <div className="mt-0.5 text-[10px] font-normal text-zinc-600">
                            Std only
                          </div>
                        )}
                      </td>

                      <td className="px-4 py-4 text-right align-top font-mono text-xs text-zinc-400 tabular-nums">
                        {model.cachedInputPrice != null
                          ? formatUsd(model.cachedInputPrice, 2)
                          : "—"}
                      </td>

                      <td className="px-4 py-4 text-right align-top font-mono text-sm font-medium text-zinc-100 tabular-nums">
                        {outputRate !== null ? formatUsd(outputRate, 2) : "—"}
                      </td>

                      <td className="px-4 py-4 text-right align-top">
                        <button
                          type="button"
                          onClick={() => onRequestModel(`${model.name} (${model.apiId})`)}
                          className="inline-flex items-center gap-1 rounded-md border border-zinc-700/80 bg-obsidian-950 px-2.5 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-zinc-500 hover:bg-zinc-100 hover:text-zinc-950"
                        >
                          <span>Contact</span>
                          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Bottom Footnote */}
        <div className="mt-4 flex flex-col justify-between gap-2 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>
            Text rates shown in USD per 1M tokens. Image rates reflect official per-image
            or first-megapixel API schedules.
          </p>
          <p className="font-mono text-zinc-400">
            Need another model? Email{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Custom Model Inference Request")}`}
              className="text-zinc-200 underline decoration-zinc-700 underline-offset-4 hover:text-white"
            >
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
