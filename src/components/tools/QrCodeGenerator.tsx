"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Check, Copy, Download } from "lucide-react";
import { CONTACT_EMAIL } from "@/data/models";

type QrMode = "url" | "email" | "wifi";
type ErrorCorrectionLevel = "L" | "M" | "Q" | "H";

export function QrCodeGenerator() {
  const [mode, setMode] = useState<QrMode>("url");
  const [textValue, setTextValue] = useState<string>("https://2bd.net");
  const [emailTo, setEmailTo] = useState<string>(CONTACT_EMAIL);
  const [emailSubject, setEmailSubject] = useState<string>("2BD API Inference Access");
  const [wifiSsid, setWifiSsid] = useState<string>("2BD-Lab");
  const [wifiPass, setWifiPass] = useState<string>("");
  const [wifiAuth, setWifiAuth] = useState<"WPA" | "WEP" | "nopass">("WPA");

  const [size, setSize] = useState<number>(320);
  const [ecLevel, setEcLevel] = useState<ErrorCorrectionLevel>("M");
  const [fgColor, setFgColor] = useState<string>("#09090B");
  const [bgColor, setBgColor] = useState<string>("#FFFFFF");

  const [pngDataUrl, setPngDataUrl] = useState<string>("");
  const [svgMarkup, setSvgMarkup] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);

  const payload =
    mode === "url"
      ? textValue.trim() || "https://2bd.net"
      : mode === "email"
      ? `mailto:${emailTo.trim()}?subject=${encodeURIComponent(emailSubject.trim())}`
      : `WIFI:T:${wifiAuth};S:${wifiSsid};P:${wifiPass};;`;

  useEffect(() => {
    let active = true;
    const opts = {
      width: size,
      margin: 2,
      errorCorrectionLevel: ecLevel,
      color: {
        dark: fgColor,
        light: bgColor,
      },
    };

    Promise.all([
      QRCode.toDataURL(payload, opts),
      QRCode.toString(payload, { ...opts, type: "svg" }),
    ])
      .then(([dataUrl, svg]) => {
        if (!active) return;
        setPngDataUrl(dataUrl);
        setSvgMarkup(svg);
      })
      .catch(() => {
        // Invalid input ignored
      });

    return () => {
      active = false;
    };
  }, [payload, size, ecLevel, fgColor, bgColor]);

  const downloadPng = () => {
    if (!pngDataUrl) return;
    const a = document.createElement("a");
    a.href = pngDataUrl;
    a.download = `2bd-qr-${size}px.png`;
    a.click();
  };

  const downloadSvg = () => {
    if (!svgMarkup) return;
    const blob = new Blob([svgMarkup], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "2bd-qr.svg";
    a.click();
    URL.revokeObjectURL(url);
  };

  const copyPayload = async () => {
    try {
      await navigator.clipboard.writeText(payload);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left Configuration */}
      <div className="space-y-4 rounded-lg border border-zinc-800/80 bg-obsidian-950/60 p-5 lg:col-span-7">
        {/* Payload Type Switcher */}
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: "url", label: "URL / Text" },
              { id: "email", label: "Email" },
              { id: "wifi", label: "Wi-Fi" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setMode(item.id)}
              className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                mode === item.id
                  ? "border-zinc-500 bg-zinc-100 text-zinc-950"
                  : "border-zinc-800 bg-obsidian-900 text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Dynamic Inputs */}
        {mode === "url" && (
          <div>
            <label className="mb-1.5 block text-xs text-zinc-400">
              URL or Plain Text
            </label>
            <textarea
              rows={3}
              value={textValue}
              onChange={(e) => setTextValue(e.target.value)}
              placeholder="Enter URL, API key hint, or any text..."
              className="w-full rounded-md border border-zinc-800 bg-obsidian-900 px-3 py-2 font-mono text-sm text-zinc-100 placeholder-zinc-600 focus:border-zinc-600 focus:outline-none"
            />
          </div>
        )}

        {mode === "email" && (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs text-zinc-400">Recipient</label>
              <input
                type="email"
                value={emailTo}
                onChange={(e) => setEmailTo(e.target.value)}
                className="w-full rounded-md border border-zinc-800 bg-obsidian-900 px-3 py-2 font-mono text-sm text-zinc-100 focus:border-zinc-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs text-zinc-400">Subject</label>
              <input
                type="text"
                value={emailSubject}
                onChange={(e) => setEmailSubject(e.target.value)}
                className="w-full rounded-md border border-zinc-800 bg-obsidian-900 px-3 py-2 text-sm text-zinc-100 focus:border-zinc-600 focus:outline-none"
              />
            </div>
          </div>
        )}

        {mode === "wifi" && (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-xs text-zinc-400">Network SSID</label>
              <input
                type="text"
                value={wifiSsid}
                onChange={(e) => setWifiSsid(e.target.value)}
                className="w-full rounded-md border border-zinc-800 bg-obsidian-900 px-3 py-2 text-sm text-zinc-100 focus:border-zinc-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs text-zinc-400">Password</label>
              <input
                type="text"
                value={wifiPass}
                onChange={(e) => setWifiPass(e.target.value)}
                placeholder="Optional"
                className="w-full rounded-md border border-zinc-800 bg-obsidian-900 px-3 py-2 text-sm text-zinc-100 focus:border-zinc-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs text-zinc-400">Security</label>
              <select
                value={wifiAuth}
                onChange={(e) => setWifiAuth(e.target.value as "WPA" | "WEP" | "nopass")}
                className="w-full rounded-md border border-zinc-800 bg-obsidian-900 px-3 py-2 text-sm text-zinc-100 focus:border-zinc-600 focus:outline-none"
              >
                <option value="WPA">WPA/WPA2</option>
                <option value="WEP">WEP</option>
                <option value="nopass">Open</option>
              </select>
            </div>
          </div>
        )}

        {/* Style & Technical Options */}
        <div className="grid grid-cols-2 gap-4 border-t border-zinc-800/80 pt-4 sm:grid-cols-4">
          <div>
            <label className="mb-1.5 block text-xs text-zinc-500">Size (px)</label>
            <select
              value={size}
              onChange={(e) => setSize(parseInt(e.target.value, 10))}
              className="w-full rounded-md border border-zinc-800 bg-obsidian-900 px-2.5 py-2 font-mono text-xs text-zinc-100 focus:border-zinc-600 focus:outline-none"
            >
              <option value={256}>256 px</option>
              <option value={320}>320 px</option>
              <option value={512}>512 px</option>
              <option value={1024}>1024 px</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs text-zinc-500">Error Corr.</label>
            <select
              value={ecLevel}
              onChange={(e) => setEcLevel(e.target.value as ErrorCorrectionLevel)}
              className="w-full rounded-md border border-zinc-800 bg-obsidian-900 px-2.5 py-2 font-mono text-xs text-zinc-100 focus:border-zinc-600 focus:outline-none"
            >
              <option value="L">L (7%)</option>
              <option value="M">M (15%)</option>
              <option value="Q">Q (25%)</option>
              <option value="H">H (30%)</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs text-zinc-500">Foreground</label>
            <div className="flex items-center gap-2 rounded-md border border-zinc-800 bg-obsidian-900 px-2 py-1.5">
              <input
                type="color"
                value={fgColor}
                onChange={(e) => setFgColor(e.target.value)}
                className="h-5 w-5 cursor-pointer rounded border-0 bg-transparent"
              />
              <span className="font-mono text-xs text-zinc-300">{fgColor}</span>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs text-zinc-500">Background</label>
            <div className="flex items-center gap-2 rounded-md border border-zinc-800 bg-obsidian-900 px-2 py-1.5">
              <input
                type="color"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="h-5 w-5 cursor-pointer rounded border-0 bg-transparent"
              />
              <span className="font-mono text-xs text-zinc-300">{bgColor}</span>
            </div>
          </div>
        </div>

        {/* Encoded Payload Readout */}
        <div className="flex items-center justify-between gap-2 rounded-md border border-zinc-800/80 bg-obsidian-900/70 px-3 py-2">
          <code className="truncate font-mono text-xs text-zinc-400">{payload}</code>
          <button
            type="button"
            onClick={copyPayload}
            className="inline-flex shrink-0 items-center gap-1 text-xs text-zinc-400 hover:text-zinc-100"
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
      </div>

      {/* Right QR Output */}
      <div className="flex flex-col items-center justify-between rounded-lg border border-zinc-800/80 bg-obsidian-950/70 p-6 lg:col-span-5">
        <div className="flex flex-1 items-center justify-center py-4">
          {pngDataUrl ? (
            <div className="rounded-lg border border-zinc-800 bg-white p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={pngDataUrl}
                alt="Generated QR code"
                className="h-52 w-52 object-contain"
              />
            </div>
          ) : (
            <div className="flex h-52 w-52 items-center justify-center rounded-lg border border-zinc-800 text-xs text-zinc-500">
              Generating...
            </div>
          )}
        </div>

        <div className="mt-4 flex w-full gap-2">
          <button
            type="button"
            onClick={downloadPng}
            disabled={!pngDataUrl}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md bg-zinc-100 px-3.5 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-white disabled:opacity-40"
          >
            <Download className="h-4 w-4" strokeWidth={1.75} />
            <span>PNG</span>
          </button>
          <button
            type="button"
            onClick={downloadSvg}
            disabled={!svgMarkup}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md border border-zinc-700 bg-obsidian-900 px-3.5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-500 hover:bg-obsidian-800 disabled:opacity-40"
          >
            <Download className="h-4 w-4" strokeWidth={1.75} />
            <span>SVG</span>
          </button>
        </div>
      </div>
    </div>
  );
}
