"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Download, Minimize2, Sparkles, Trash2 } from "lucide-react";

const SAMPLE_PAYLOAD = JSON.stringify(
  {
    model: "claude-fable-5-2",
    temperature: 0.2,
    max_tokens: 2048,
    messages: [
      { role: "system", content: "You are a concise technical assistant." },
      { role: "user", content: "Summarize the latency profile of edge routing." },
    ],
  },
  null,
  2
);

function sortObjectKeys(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(sortObjectKeys);
  }
  if (value !== null && typeof value === "object") {
    return Object.keys(value as Record<string, unknown>)
      .sort()
      .reduce<Record<string, unknown>>((acc, key) => {
        acc[key] = sortObjectKeys((value as Record<string, unknown>)[key]);
        return acc;
      }, {});
  }
  return value;
}

export function JsonFormatter() {
  const [raw, setRaw] = useState<string>(SAMPLE_PAYLOAD);
  const [indent, setIndent] = useState<number>(2);
  const [copied, setCopied] = useState<boolean>(false);

  const validation = useMemo(() => {
    if (!raw.trim()) {
      return { valid: false, error: "Paste JSON payload to validate.", parsed: null };
    }
    try {
      const parsed = JSON.parse(raw);
      return { valid: true, error: null, parsed };
    } catch (err) {
      return {
        valid: false,
        error: err instanceof Error ? err.message : "Invalid JSON syntax",
        parsed: null,
      };
    }
  }, [raw]);

  const handleBeautify = () => {
    if (!validation.valid) return;
    setRaw(JSON.stringify(validation.parsed, null, indent));
  };

  const handleMinify = () => {
    if (!validation.valid) return;
    setRaw(JSON.stringify(validation.parsed));
  };

  const handleSortKeys = () => {
    if (!validation.valid) return;
    setRaw(JSON.stringify(sortObjectKeys(validation.parsed), null, indent));
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(raw);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard blocked
    }
  };

  const handleDownload = () => {
    const blob = new Blob([raw], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "payload.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const byteCount = new TextEncoder().encode(raw).length;

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-zinc-800/80 bg-obsidian-950/60 px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={!validation.valid}
            onClick={handleBeautify}
            className="inline-flex items-center gap-1.5 rounded-md bg-zinc-100 px-3 py-1.5 text-xs font-medium text-zinc-950 transition-colors hover:bg-white disabled:opacity-40"
          >
            <Sparkles className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>Format</span>
          </button>
          <button
            type="button"
            disabled={!validation.valid}
            onClick={handleMinify}
            className="inline-flex items-center gap-1.5 rounded-md border border-zinc-800 bg-obsidian-900 px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-zinc-600 disabled:opacity-40"
          >
            <Minimize2 className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Minify</span>
          </button>
          <button
            type="button"
            disabled={!validation.valid}
            onClick={handleSortKeys}
            className="rounded-md border border-zinc-800 bg-obsidian-900 px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-zinc-600 disabled:opacity-40"
          >
            Sort Keys
          </button>
          <select
            value={indent}
            onChange={(e) => setIndent(Number(e.target.value))}
            className="rounded-md border border-zinc-800 bg-obsidian-900 px-2.5 py-1.5 font-mono text-xs text-zinc-300 focus:border-zinc-600 focus:outline-none"
          >
            <option value={2}>2 spaces</option>
            <option value={4}>4 spaces</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            disabled={!raw}
            className="inline-flex items-center gap-1.5 rounded-md border border-zinc-800 bg-obsidian-900 px-2.5 py-1.5 text-xs text-zinc-300 hover:border-zinc-600 disabled:opacity-40"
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
          <button
            type="button"
            onClick={handleDownload}
            disabled={!validation.valid}
            className="inline-flex items-center gap-1.5 rounded-md border border-zinc-800 bg-obsidian-900 px-2.5 py-1.5 text-xs text-zinc-300 hover:border-zinc-600 disabled:opacity-40"
          >
            <Download className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Export</span>
          </button>
          <button
            type="button"
            onClick={() => setRaw("")}
            className="inline-flex items-center rounded-md border border-zinc-800 bg-obsidian-900 p-1.5 text-zinc-400 hover:border-zinc-600 hover:text-zinc-200"
            title="Clear editor"
            aria-label="Clear JSON editor"
          >
            <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Editor */}
      <textarea
        rows={11}
        spellCheck={false}
        value={raw}
        onChange={(e) => setRaw(e.target.value)}
        placeholder='{"model": "claude-fable-5-2", "messages": []}'
        className="w-full rounded-lg border border-zinc-800/80 bg-obsidian-950 p-4 font-mono text-xs leading-relaxed text-zinc-200 placeholder-zinc-600 focus:border-zinc-600 focus:outline-none"
      />

      {/* Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2">
          <span
            className={`h-2 w-2 rounded-full ${
              validation.valid ? "bg-emerald-500" : "bg-amber-500"
            }`}
          />
          <span
            className={`font-mono ${
              validation.valid ? "text-emerald-400" : "text-amber-400"
            }`}
          >
            {validation.valid ? "Valid JSON" : validation.error}
          </span>
        </div>
        <span className="font-mono text-zinc-500">
          {raw.split("\n").length} lines · {byteCount.toLocaleString()} bytes
        </span>
      </div>
    </div>
  );
}
