"use client";

import { useState } from "react";
import { Braces, Calculator, Image as ImageIcon, QrCode, ShieldCheck } from "lucide-react";
import { ImageResizer } from "./tools/ImageResizer";
import { QrCodeGenerator } from "./tools/QrCodeGenerator";
import { CostEstimator } from "./tools/CostEstimator";
import { JsonFormatter } from "./tools/JsonFormatter";

type ToolId = "resizer" | "qr" | "estimator" | "json";

const TOOLS: {
  id: ToolId;
  label: string;
  description: string;
  icon: typeof ImageIcon;
}[] = [
  {
    id: "resizer",
    label: "Image Resizer",
    description: "Resize, convert to WebP/PNG/JPEG, and compress locally.",
    icon: ImageIcon,
  },
  {
    id: "qr",
    label: "QR Generator",
    description: "Generate crisp PNG & SVG QR codes for URLs, email, or Wi-Fi.",
    icon: QrCode,
  },
  {
    id: "estimator",
    label: "Cost Estimator",
    description: "Calculate monthly API spend using 1:1 official model rates.",
    icon: Calculator,
  },
  {
    id: "json",
    label: "JSON Formatter",
    description: "Validate, beautify, minify, and sort API request payloads.",
    icon: Braces,
  },
];

export function ToolsWorkbench() {
  const [activeTool, setActiveTool] = useState<ToolId>("resizer");

  const currentMeta = TOOLS.find((t) => t.id === activeTool) ?? TOOLS[0];

  return (
    <section id="tools" className="border-b border-zinc-800/80 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
              Client-Side Utilities
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
              Instant developer tools, zero uploads.
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              Every tool below runs directly in your browser. Files, payloads, and QR
              codes never leave your device.
            </p>
          </div>

          <div className="inline-flex items-center gap-1.5 self-start rounded-md border border-zinc-800 bg-obsidian-900 px-3 py-1.5 text-xs text-zinc-400 md:self-auto">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" strokeWidth={1.75} />
            <span>100% Local Execution</span>
          </div>
        </div>

        {/* Tool Tabs */}
        <div className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {TOOLS.map((tool) => {
            const Icon = tool.icon;
            const isActive = activeTool === tool.id;
            return (
              <button
                key={tool.id}
                type="button"
                onClick={() => setActiveTool(tool.id)}
                className={`flex items-center gap-2.5 rounded-lg border px-4 py-3 text-left transition-colors ${
                  isActive
                    ? "border-zinc-500 bg-zinc-900 text-zinc-50"
                    : "border-zinc-800/80 bg-obsidian-900/50 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                <span className="truncate text-sm font-medium">{tool.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Tool Surface */}
        <div className="mt-4 rounded-xl border border-zinc-800/80 bg-obsidian-900/60 p-5 sm:p-6">
          <div className="mb-5 flex items-center justify-between border-b border-zinc-800/80 pb-4">
            <div>
              <h3 className="text-base font-medium text-zinc-100">
                {currentMeta.label}
              </h3>
              <p className="mt-0.5 text-xs text-zinc-400">{currentMeta.description}</p>
            </div>
            <span className="hidden font-mono text-[11px] text-zinc-500 sm:inline">
              Ready
            </span>
          </div>

          {activeTool === "resizer" && <ImageResizer />}
          {activeTool === "qr" && <QrCodeGenerator />}
          {activeTool === "estimator" && <CostEstimator />}
          {activeTool === "json" && <JsonFormatter />}
        </div>
      </div>
    </section>
  );
}
