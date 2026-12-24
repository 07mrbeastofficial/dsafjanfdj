"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { CONTACT_EMAIL, buildMailtoUrl } from "@/data/models";

const QUICK_MODELS = [
  "Claude Fable 5.2",
  "GPT-6.3 Astra",
  "Gemini 4 Carbon",
  "Claude Opus 5.6",
  "Image Gen APIs",
];

export function ContactSection() {
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [volume, setVolume] = useState("10k - 50k requests / day");
  const [selectedModels, setSelectedModels] = useState<string[]>([
    "Claude Fable 5.2",
    "GPT-6.3 Astra",
  ]);
  const [notes, setNotes] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  const toggleModel = (label: string) => {
    setSelectedModels((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const formattedSubject = `2BD Inference API Access — ${name.trim() || "New Inquiry"}`;
  const formattedBody = [
    "Hello 2BD Team,",
    "",
    `Name / Team: ${name.trim() || "Not specified"}`,
    `Reply Email: ${senderEmail.trim() || "Not specified"}`,
    `Target Models: ${selectedModels.length > 0 ? selectedModels.join(", ") : "General catalog"}`,
    `Estimated Volume: ${volume}`,
    "",
    "Workload Notes:",
    notes.trim() || "Requesting API key provisioning and onboarding details.",
  ].join("\n");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = buildMailtoUrl(formattedSubject, formattedBody);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(
        `To: ${CONTACT_EMAIL}\nSubject: ${formattedSubject}\n\n${formattedBody}`
      );
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Direct Desk Info */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
              API Provisioning
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
              Contact us for any inference workload.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Whether you need Claude Fable 5.2, GPT-6.3 Astra, Gemini 4 Carbon, or
              high-throughput image generation endpoints, our team provisions keys
              directly with 1:1 official rates.
            </p>

            <div className="mt-6 rounded-lg border border-zinc-800/80 bg-obsidian-900 p-5">
              <div className="flex items-center gap-2 text-xs text-zinc-500">
                <Mail className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>Direct Inference Email</span>
              </div>
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("2BD API Inference Access")}`}
                className="mt-2 block break-all font-mono text-base font-medium text-zinc-100 underline decoration-zinc-700 underline-offset-4 hover:text-white"
              >
                {CONTACT_EMAIL}
              </a>
              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("2BD API Inference Access")}`}
                  className="inline-flex items-center gap-1.5 rounded-md bg-zinc-100 px-3.5 py-2 text-xs font-medium text-zinc-950 transition-colors hover:bg-white"
                >
                  <span>Open Mail Client</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-md border border-zinc-800 bg-obsidian-950 px-3.5 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-600"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" strokeWidth={2} />
                      <span className="text-emerald-400">Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Structured Brief Form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-xl border border-zinc-800/80 bg-obsidian-900/60 p-6 lg:col-span-7"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs text-zinc-400">
                  Name / Organization
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera — Acme Labs"
                  className="w-full rounded-md border border-zinc-800 bg-obsidian-950 px-3 py-2 text-sm text-zinc-100 placeholder-zinc-600 focus:border-zinc-600 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs text-zinc-400">
                  Work Email
                </label>
                <input
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-md border border-zinc-800 bg-obsidian-950 px-3 py-2 text-sm text-zinc-100 placeholder-zinc-600 focus:border-zinc-600 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs text-zinc-400">
                Models Needed
              </label>
              <div className="flex flex-wrap gap-2">
                {QUICK_MODELS.map((m) => {
                  const active = selectedModels.includes(m);
                  return (
                    <button
                      key={m}
                      type="button"
                      onClick={() => toggleModel(m)}
                      className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? "border-zinc-500 bg-zinc-100 text-zinc-950"
                          : "border-zinc-800 bg-obsidian-950 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
                      }`}
                    >
                      {m}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs text-zinc-400">
                Estimated Daily Request Volume
              </label>
              <select
                value={volume}
                onChange={(e) => setVolume(e.target.value)}
                className="w-full rounded-md border border-zinc-800 bg-obsidian-950 px-3 py-2 text-sm text-zinc-100 focus:border-zinc-600 focus:outline-none"
              >
                <option value="Under 10k requests / day">Under 10k requests / day</option>
                <option value="10k - 50k requests / day">10k - 50k requests / day</option>
                <option value="50k - 250k requests / day">50k - 250k requests / day</option>
                <option value="250k+ requests / day (Dedicated)">
                  250k+ requests / day (Dedicated)
                </option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs text-zinc-400">
                Additional Requirements
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Concurrency targets, batch API needs, or preferred billing currency..."
                className="w-full rounded-md border border-zinc-800 bg-obsidian-950 px-3 py-2 text-sm text-zinc-100 placeholder-zinc-600 focus:border-zinc-600 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-md bg-zinc-100 px-5 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-white"
              >
                <Mail className="h-4 w-4" strokeWidth={1.75} />
                <span>Send to {CONTACT_EMAIL}</span>
              </button>

              <button
                type="button"
                onClick={handleCopyBrief}
                className="inline-flex items-center gap-1.5 rounded-md border border-zinc-800 bg-obsidian-950 px-4 py-2.5 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-600"
              >
                {copiedBrief ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" strokeWidth={2} />
                    <span className="text-emerald-400">Brief Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>Copy Formatted Brief</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
