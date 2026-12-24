"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Download, Image as ImageIcon, Link2, Link2Off, RotateCcw, Upload } from "lucide-react";

type OutputFormat = "image/png" | "image/jpeg" | "image/webp";

function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB"];
  const i = Math.min(Math.floor(Math.log(bytes) / Math.log(k)), sizes.length - 1);
  return `${(bytes / Math.pow(k, i)).toFixed(i === 0 ? 0 : 1)} ${sizes[i]}`;
}

export function ImageResizer() {
  const [sourceUrl, setSourceUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>("resized-image");
  const [originalSize, setOriginalSize] = useState<number>(0);
  const [origWidth, setOrigWidth] = useState<number>(0);
  const [origHeight, setOrigHeight] = useState<number>(0);

  const [width, setWidth] = useState<number>(0);
  const [height, setHeight] = useState<number>(0);
  const [lockAspect, setLockAspect] = useState<boolean>(true);
  const [format, setFormat] = useState<OutputFormat>("image/webp");
  const [quality, setQuality] = useState<number>(85);

  const [outputUrl, setOutputUrl] = useState<string | null>(null);
  const [outputSize, setOutputSize] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const imgRef = useRef<HTMLImageElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const loadFile = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) return;
    const baseName = file.name.replace(/\.[^/.]+$/, "") || "image";
    setFileName(baseName);
    setOriginalSize(file.size);

    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      const img = new window.Image();
      img.onload = () => {
        imgRef.current = img;
        setOrigWidth(img.naturalWidth);
        setOrigHeight(img.naturalHeight);
        setWidth(img.naturalWidth);
        setHeight(img.naturalHeight);
        setSourceUrl(dataUrl);
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  }, []);

  // Re-render resized output whenever parameters change
  useEffect(() => {
    const img = imgRef.current;
    if (!img || !sourceUrl || width <= 0 || height <= 0) return;

    const canvas = document.createElement("canvas");
    canvas.width = Math.min(Math.max(1, Math.round(width)), 8192);
    canvas.height = Math.min(Math.max(1, Math.round(height)), 8192);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    if (format === "image/jpeg") {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    let revokedUrl: string | null = null;
    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        revokedUrl = url;
        setOutputUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return url;
        });
        setOutputSize(blob.size);
      },
      format,
      format === "image/png" ? undefined : quality / 100
    );

    return () => {
      if (revokedUrl) {
        // Handled on next update
      }
    };
  }, [sourceUrl, width, height, format, quality]);

  const handleWidthChange = (nextW: number) => {
    const clamped = Math.max(1, Math.min(8192, nextW || 1));
    setWidth(clamped);
    if (lockAspect && origWidth > 0 && origHeight > 0) {
      setHeight(Math.max(1, Math.round((clamped / origWidth) * origHeight)));
    }
  };

  const handleHeightChange = (nextH: number) => {
    const clamped = Math.max(1, Math.min(8192, nextH || 1));
    setHeight(clamped);
    if (lockAspect && origWidth > 0 && origHeight > 0) {
      setWidth(Math.max(1, Math.round((clamped / origHeight) * origWidth)));
    }
  };

  const applyScale = (factor: number) => {
    if (!origWidth || !origHeight) return;
    setWidth(Math.max(1, Math.round(origWidth * factor)));
    setHeight(Math.max(1, Math.round(origHeight * factor)));
  };

  const handleDownload = () => {
    if (!outputUrl) return;
    const ext = format === "image/png" ? "png" : format === "image/jpeg" ? "jpg" : "webp";
    const a = document.createElement("a");
    a.href = outputUrl;
    a.download = `${fileName}-${width}x${height}.${ext}`;
    a.click();
  };

  const handleReset = () => {
    if (outputUrl) URL.revokeObjectURL(outputUrl);
    imgRef.current = null;
    setSourceUrl(null);
    setOutputUrl(null);
    setOriginalSize(0);
    setOutputSize(0);
    setOrigWidth(0);
    setOrigHeight(0);
    setWidth(0);
    setHeight(0);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const sizeDeltaPct =
    originalSize > 0 && outputSize > 0
      ? Math.round(((outputSize - originalSize) / originalSize) * 100)
      : 0;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left Controls */}
      <div className="space-y-5 lg:col-span-5">
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            const file = e.dataTransfer.files?.[0];
            if (file) loadFile(file);
          }}
          onClick={() => fileInputRef.current?.click()}
          className={`flex cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed p-6 text-center transition-colors ${
            isDragging
              ? "border-zinc-300 bg-zinc-800/60"
              : "border-zinc-700 bg-obsidian-950/70 hover:border-zinc-500"
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) loadFile(file);
            }}
          />
          <Upload className="h-6 w-6 text-zinc-400" strokeWidth={1.5} />
          <p className="mt-2.5 text-sm font-medium text-zinc-200">
            {sourceUrl ? "Replace image" : "Drop an image or click to browse"}
          </p>
          <p className="mt-1 text-xs text-zinc-500">
            PNG, JPEG, WebP, AVIF — processed locally in your browser
          </p>
        </div>

        {/* Dimension Inputs */}
        <div className="space-y-4 rounded-lg border border-zinc-800/80 bg-obsidian-950/60 p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-zinc-400">
              Dimensions (px)
            </span>
            <button
              type="button"
              onClick={() => setLockAspect((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded border px-2 py-1 text-xs transition-colors ${
                lockAspect
                  ? "border-zinc-600 bg-zinc-800 text-zinc-100"
                  : "border-zinc-800 text-zinc-500 hover:text-zinc-300"
              }`}
            >
              {lockAspect ? (
                <Link2 className="h-3.5 w-3.5" strokeWidth={1.5} />
              ) : (
                <Link2Off className="h-3.5 w-3.5" strokeWidth={1.5} />
              )}
              <span>{lockAspect ? "Ratio locked" : "Free ratio"}</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs text-zinc-500">Width</label>
              <input
                type="number"
                min={1}
                max={8192}
                disabled={!sourceUrl}
                value={width || ""}
                onChange={(e) => handleWidthChange(parseInt(e.target.value, 10))}
                className="w-full rounded-md border border-zinc-800 bg-obsidian-900 px-3 py-2 font-mono text-sm text-zinc-100 disabled:opacity-40 focus:border-zinc-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-zinc-500">Height</label>
              <input
                type="number"
                min={1}
                max={8192}
                disabled={!sourceUrl}
                value={height || ""}
                onChange={(e) => handleHeightChange(parseInt(e.target.value, 10))}
                className="w-full rounded-md border border-zinc-800 bg-obsidian-900 px-3 py-2 font-mono text-sm text-zinc-100 disabled:opacity-40 focus:border-zinc-600 focus:outline-none"
              />
            </div>
          </div>

          {/* Quick Scale Presets */}
          <div className="flex flex-wrap gap-1.5">
            {[0.25, 0.5, 0.75, 1].map((factor) => (
              <button
                key={factor}
                type="button"
                disabled={!sourceUrl}
                onClick={() => applyScale(factor)}
                className="rounded border border-zinc-800 bg-obsidian-900 px-2.5 py-1 font-mono text-xs text-zinc-300 transition-colors hover:border-zinc-600 disabled:opacity-40"
              >
                {Math.round(factor * 100)}%
              </button>
            ))}
            <button
              type="button"
              disabled={!sourceUrl}
              onClick={() => {
                setLockAspect(false);
                setWidth(1024);
                setHeight(1024);
              }}
              className="rounded border border-zinc-800 bg-obsidian-900 px-2.5 py-1 font-mono text-xs text-zinc-300 transition-colors hover:border-zinc-600 disabled:opacity-40"
            >
              1024x1024
            </button>
          </div>

          {/* Format + Quality */}
          <div className="grid grid-cols-1 gap-4 border-t border-zinc-800/80 pt-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs text-zinc-500">Output Format</label>
              <select
                value={format}
                onChange={(e) => setFormat(e.target.value as OutputFormat)}
                className="w-full rounded-md border border-zinc-800 bg-obsidian-900 px-3 py-2 text-sm text-zinc-100 focus:border-zinc-600 focus:outline-none"
              >
                <option value="image/webp">WebP (Smaller)</option>
                <option value="image/jpeg">JPEG</option>
                <option value="image/png">PNG (Lossless)</option>
              </select>
            </div>
            <div>
              <div className="mb-1.5 flex items-center justify-between text-xs text-zinc-500">
                <span>Quality</span>
                <span className="font-mono text-zinc-300">
                  {format === "image/png" ? "Lossless" : `${quality}%`}
                </span>
              </div>
              <input
                type="range"
                min={10}
                max={100}
                disabled={format === "image/png"}
                value={quality}
                onChange={(e) => setQuality(parseInt(e.target.value, 10))}
                className="mt-1.5 w-full accent-zinc-200 disabled:opacity-30"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 pt-2">
            <button
              type="button"
              disabled={!outputUrl}
              onClick={handleDownload}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-zinc-100 px-4 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Download className="h-4 w-4" strokeWidth={1.75} />
              <span>Download Image</span>
            </button>
            {sourceUrl && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center justify-center rounded-md border border-zinc-800 bg-obsidian-900 p-2.5 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-100"
                title="Reset"
                aria-label="Reset image resizer"
              >
                <RotateCcw className="h-4 w-4" strokeWidth={1.5} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Right Preview Panel */}
      <div className="flex flex-col rounded-lg border border-zinc-800/80 bg-obsidian-950/70 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800/80 px-4 py-3 text-xs">
          <span className="font-mono text-zinc-400">
            {sourceUrl
              ? `Original: ${origWidth}x${origHeight} (${formatBytes(originalSize)})`
              : "Preview Canvas"}
          </span>
          {outputUrl && (
            <span className="font-mono text-zinc-200">
              Output: {width}x{height} ({formatBytes(outputSize)})
              {sizeDeltaPct !== 0 && (
                <span
                  className={`ml-1.5 ${
                    sizeDeltaPct < 0 ? "text-emerald-400" : "text-zinc-400"
                  }`}
                >
                  {sizeDeltaPct > 0 ? `+${sizeDeltaPct}%` : `${sizeDeltaPct}%`}
                </span>
              )}
            </span>
          )}
        </div>

        <div className="flex min-h-[300px] flex-1 items-center justify-center p-6">
          {outputUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={outputUrl}
              alt="Resized preview"
              className="max-h-[360px] max-w-full rounded border border-zinc-800 object-contain"
            />
          ) : (
            <div className="flex flex-col items-center text-center text-zinc-600">
              <ImageIcon className="h-10 w-10" strokeWidth={1.25} />
              <p className="mt-3 text-sm text-zinc-400">No image loaded</p>
              <p className="mt-1 text-xs text-zinc-600">
                Upload any local image to resize, convert format, and compress on-device.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
