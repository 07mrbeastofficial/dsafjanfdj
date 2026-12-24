"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { MODEL_CATALOG, buildMailtoUrl, formatUsd } from "@/data/models";

export function CostEstimator() {
  const [selectedId, setSelectedId] = useState<string>(MODEL_CATALOG[0].id);
  const [inputTokens, setInputTokens] = useState<number>(4000);
  const [outputTokens, setOutputTokens] = useState<number>(800);
  const [cacheHitPct, setCacheHitPct] = useState<number>(30);
  const [dailyRequests, setDailyRequests] = useState<number>(1000);
  const [useBatch, setUseBatch] = useState<boolean>(false);

  const model = useMemo(
    () => MODEL_CATALOG.find((m) => m.id === selectedId) ?? MODEL_CATALOG[0],
    [selectedId]
  );

  const calculation = useMemo(() => {
    const batchMult = useBatch && model.batchSupported ? 0.5 : 1;

    if (model.modality === "image") {
      const perReq = model.inputPrice * batchMult;
      const daily = perReq * dailyRequests;
      return {
        perRequest: perReq,
        daily,
        monthly: daily * 30,
      };
    }

    const effectiveCachePct = model.cachedInputPrice != null ? cacheHitPct / 100 : 0;
    const uncachedInputCost =
      ((inputTokens * (1 - effectiveCachePct)) / 1_000_000) *
      model.inputPrice *
      batchMult;
    const cachedInputCost =
      model.cachedInputPrice != null
        ? ((inputTokens * effectiveCachePct) / 1_000_000) *
          model.cachedInputPrice *
          batchMult
        : 0;
    const outputCost =
      (outputTokens / 1_000_000) * (model.outputPrice ?? 0) * batchMult;

    const perReq = uncachedInputCost + cachedInputCost + outputCost;
    const daily = perReq * dailyRequests;
    return {
      perRequest: perReq,
      daily,
      monthly: daily * 30,
    };
  }, [model, inputTokens, outputTokens, cacheHitPct, dailyRequests, useBatch]);

  const mailtoHref = buildMailtoUrl(
    `2BD Inference Quote: ${model.name}`,
    `Hello 2BD Team,\n\nI would like to request API access for ${model.name} (${model.apiId}).\n\nEstimated workload:\n- Daily requests: ${dailyRequests.toLocaleString()}\n${
      model.modality === "text"
        ? `- Avg input tokens/req: ${inputTokens.toLocaleString()}\n- Avg output tokens/req: ${outputTokens.toLocaleString()}\n- Cache hit rate: ${cacheHitPct}%\n`
        : ""
    }- Mode: ${useBatch && model.batchSupported ? "Batch (-50%)" : "Standard"}\n- Estimated monthly spend: ${formatUsd(calculation.monthly, 2)}\n\nPlease share onboarding details.`
  );

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Inputs */}
      <div className="space-y-4 rounded-lg border border-zinc-800/80 bg-obsidian-950/60 p-5 lg:col-span-7">
        <div>
          <label className="mb-1.5 block text-xs text-zinc-400">Select Model</label>
          <select
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="w-full rounded-md border border-zinc-800 bg-obsidian-900 px-3 py-2.5 text-sm text-zinc-100 focus:border-zinc-600 focus:outline-none"
          >
            {MODEL_CATALOG.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name} — {m.vendorLabel} (
                {m.modality === "text"
                  ? `${formatUsd(m.inputPrice)} / ${formatUsd(m.outputPrice ?? 0)} per 1M`
                  : `${formatUsd(m.inputPrice, 3)} ${m.unitLabel}`}
                )
              </option>
            ))}
          </select>
        </div>

        {model.modality === "text" && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs text-zinc-400">
                Input Tokens / Request
              </label>
              <input
                type="number"
                min={0}
                step={500}
                value={inputTokens}
                onChange={(e) => setInputTokens(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-md border border-zinc-800 bg-obsidian-900 px-3 py-2 font-mono text-sm text-zinc-100 focus:border-zinc-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs text-zinc-400">
                Output Tokens / Request
              </label>
              <input
                type="number"
                min={0}
                step={100}
                value={outputTokens}
                onChange={(e) => setOutputTokens(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-md border border-zinc-800 bg-obsidian-900 px-3 py-2 font-mono text-sm text-zinc-100 focus:border-zinc-600 focus:outline-none"
              />
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs text-zinc-400">
              {model.modality === "text" ? "Daily Requests" : "Daily Images"}
            </label>
            <input
              type="number"
              min={1}
              step={100}
              value={dailyRequests}
              onChange={(e) =>
                setDailyRequests(Math.max(1, Number(e.target.value) || 1))
              }
              className="w-full rounded-md border border-zinc-800 bg-obsidian-900 px-3 py-2 font-mono text-sm text-zinc-100 focus:border-zinc-600 focus:outline-none"
            />
          </div>

          {model.modality === "text" && (
            <div>
              <div className="mb-1.5 flex items-center justify-between text-xs text-zinc-400">
                <span>Prompt Cache Hit</span>
                <span className="font-mono text-zinc-200">
                  {model.cachedInputPrice != null ? `${cacheHitPct}%` : "N/A"}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={95}
                step={5}
                disabled={model.cachedInputPrice == null}
                value={cacheHitPct}
                onChange={(e) => setCacheHitPct(Number(e.target.value))}
                className="mt-2 w-full accent-zinc-200 disabled:opacity-30"
              />
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-zinc-800/80 pt-4">
          <label className="inline-flex cursor-pointer items-center gap-2.5 text-xs text-zinc-300">
            <input
              type="checkbox"
              disabled={!model.batchSupported}
              checked={useBatch && Boolean(model.batchSupported)}
              onChange={(e) => setUseBatch(e.target.checked)}
              className="h-4 w-4 rounded border-zinc-700 bg-obsidian-900 accent-zinc-100"
            />
            <span>
              Apply Batch API 50% discount{" "}
              {!model.batchSupported && (
                <span className="text-zinc-500">(Standard only for this model)</span>
              )}
            </span>
          </label>
        </div>
      </div>

      {/* Live Output Card */}
      <div className="flex flex-col justify-between rounded-lg border border-zinc-800/80 bg-obsidian-950/80 p-5 lg:col-span-5">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
            Projected 1:1 Cost
          </p>
          <p className="mt-1 font-mono text-xs text-zinc-400">{model.apiId}</p>

          <div className="mt-5 space-y-4 divide-y divide-zinc-800/70">
            <div className="flex items-baseline justify-between">
              <span className="text-xs text-zinc-400">
                Per {model.modality === "text" ? "request" : "image"}
              </span>
              <span className="font-mono text-base font-medium text-zinc-200 tabular-nums">
                {formatUsd(calculation.perRequest, 4)}
              </span>
            </div>
            <div className="flex items-baseline justify-between pt-3">
              <span className="text-xs text-zinc-400">Daily estimate</span>
              <span className="font-mono text-lg font-medium text-zinc-100 tabular-nums">
                {formatUsd(calculation.daily, 2)}
              </span>
            </div>
            <div className="flex items-baseline justify-between pt-3">
              <span className="text-sm font-medium text-zinc-300">
                30-day monthly
              </span>
              <span className="font-mono text-2xl font-semibold text-emerald-400 tabular-nums">
                {formatUsd(calculation.monthly, 2)}
              </span>
            </div>
          </div>
        </div>

        <a
          href={mailtoHref}
          className="mt-6 inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-zinc-100 px-4 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-white"
        >
          <span>Provision This Workload</span>
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
        </a>
      </div>
    </div>
  );
}
