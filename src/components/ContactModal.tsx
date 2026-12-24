"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, X } from "lucide-react";
import { CONTACT_EMAIL, buildMailtoUrl } from "@/data/models";

interface ContactModalProps {
  open: boolean;
  initialModel?: string;
  onClose: () => void;
}

export function ContactModal({ open, initialModel, onClose }: ContactModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const subject = initialModel
    ? `2BD Inference Request: ${initialModel}`
    : "2BD API Inference Access Inquiry";

  const body = initialModel
    ? `Hello 2BD Team,\n\nI would like to request API inference access for ${initialModel}.\n\nEstimated daily volume:\nOrganization / Use case:\n\nThank you.`
    : `Hello 2BD Team,\n\nI would like to request API inference access on 2BD.\n\nModels of interest:\nEstimated daily volume:\n\nThank you.`;

  const mailtoUrl = buildMailtoUrl(subject, body);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-xl border border-zinc-800 bg-obsidian-900 p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
              2BD Inference Desk
            </p>
            <h3
              id="contact-modal-title"
              className="mt-1 text-lg font-semibold text-zinc-50"
            >
              Request API Access
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-zinc-500 transition-colors hover:bg-zinc-800 hover:text-zinc-200"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          {initialModel ? (
            <>
              Provisioning request for{" "}
              <span className="font-mono text-zinc-200">{initialModel}</span>. Email
              our desk directly for API keys and throughput onboarding.
            </>
          ) : (
            <>
              For any text or image model inference on 2BD, email our direct
              provisioning desk for API keys and 1:1 official billing setup.
            </>
          )}
        </p>

        <div className="mt-5 flex items-center justify-between gap-2 rounded-lg border border-zinc-800 bg-obsidian-950 px-3.5 py-3">
          <div className="flex min-w-0 items-center gap-2">
            <Mail className="h-4 w-4 shrink-0 text-zinc-400" strokeWidth={1.5} />
            <span className="truncate font-mono text-sm text-zinc-100">
              {CONTACT_EMAIL}
            </span>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex shrink-0 items-center gap-1 rounded border border-zinc-800 bg-obsidian-900 px-2.5 py-1 text-xs text-zinc-300 hover:border-zinc-600"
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

        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <a
            href={mailtoUrl}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md bg-zinc-100 px-4 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-white"
          >
            <span>Compose Email</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
          </a>
          <a
            href="#contact"
            onClick={onClose}
            className="inline-flex items-center justify-center rounded-md border border-zinc-800 bg-obsidian-950 px-4 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:border-zinc-600 hover:text-zinc-100"
          >
            Use Brief Form
          </a>
        </div>
      </div>
    </div>
  );
}
