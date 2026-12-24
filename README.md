# 2BD — AI Inference Platform

Production Next.js website for **2BD**, featuring 1:1 official model API pricing (verified December 2026), direct enterprise API provisioning (`FOR@REALMASTER.2bd.net`), and instant client-side developer utilities.

## Included Features
- **1:1 Official Model Pricing Catalog**: Filterable, searchable pricing for Claude Fable 5.2, GPT-6.3 Astra, Gemini 4 Carbon / Neon / Hydrogen, Claude Opus 5.6 / Sonnet 5.6 / Haiku 5.5, and leading image generation models (GPT-Image-2.5, FLUX.2, Seedream 5.0 Lite, Qwen-Image-3.0-Pro, Stable Image Ultra) with Standard and Batch toggles.
- **Client-Side Developer Tools** (100% browser-executed, zero uploads):
  - Image Resizer & Format Converter (PNG / JPEG / WebP, aspect lock, quality control)
  - QR Code Generator (Text/URL/Email/Wi-Fi, custom colors, error correction, PNG & SVG export)
  - API Cost & Token Estimator (synced with live model catalog)
  - JSON Formatter & Validator (Beautify, Minify, Sort Keys)
- **Direct Provisioning Flow**: One-click `mailto:FOR@REALMASTER.2bd.net` inquiry builder with clipboard fallback.

## Local Development
```bash
npm install
npm run dev
```

## Deploy to Vercel
Upload this directory (or connect a Git repository) directly in the Vercel Dashboard. Next.js is auto-detected via `vercel.json` with zero environment variables required.
