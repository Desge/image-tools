'use client';

import { useState, useCallback, useEffect, useRef, useMemo } from 'react';
import { FileDropzone } from '@/components/ui/FileDropzone';
import { DownloadButton } from '@/components/ui/DownloadButton';
import { FormatQualitySelector } from '@/components/ui/format-quality-selector';
import { ImageCompare } from '@/components/ui/image-compare';
import { SIZE_PRESETS } from '@/data/formats';
import {
  resizeImage,
  formatFileSize,
  getExtension,
  type ImageFormat,
} from '@/lib/canvas-utils';
import type { Translations } from '@/i18n';

interface SizePresetItem {
  label: string;
  width: number;
  height: number;
}

const ZH_PRESETS: SizePresetItem[] = [
  { label: '微信朋友圈', width: 1080, height: 1920 },
  { label: '微信头像', width: 140, height: 140 },
  { label: '公众号封面', width: 900, height: 383 },
  { label: '微博图片', width: 1080, height: 1080 },
  { label: '微博封面', width: 980, height: 300 },
  { label: '抖音封面', width: 1080, height: 1920 },
  { label: '小红书帖子', width: 1080, height: 1440 },
  { label: 'B站封面', width: 1146, height: 717 },
  { label: '知乎封面', width: 1920, height: 1080 },
];

export function ImageResizer({ t, locale }: { t?: Translations; locale?: string } = {}) {
  const [file, setFile] = useState<File | null>(null);
  const [width, setWidth] = useState(800);
  const [height, setHeight] = useState(600);
  const [lockAspect, setLockAspect] = useState(true);
  const [format, setFormat] = useState<ImageFormat>('image/png');
  const [quality, setQuality] = useState(100);
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [resultCanvas, setResultCanvas] = useState<HTMLCanvasElement | null>(null);
  const [originalUrl, setOriginalUrl] = useState<string | null>(null);
  const [originalSize, setOriginalSize] = useState<{ w: number; h: number } | null>(null);
  const [showCompare, setShowCompare] = useState(true);
  const autoGenerateRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const presets = useMemo(() => {
    if (locale === 'zh') return [...ZH_PRESETS, ...SIZE_PRESETS.map(p => ({ label: p.label.split('(')[0].trim(), width: p.width, height: p.height }))];
    return SIZE_PRESETS.slice(0, 8).map(p => ({ label: p.label.split('(')[0].trim(), width: p.width, height: p.height }));
  }, [locale]);

  // Auto-preview with debounce
  useEffect(() => {
    if (!file) return;
    if (autoGenerateRef.current) {
      clearTimeout(autoGenerateRef.current);
    }
    autoGenerateRef.current = setTimeout(async () => {
      try {
        const { blob, canvas } = await resizeImage(
          file, width, height, lockAspect, format, quality / 100
        );
        setResultBlob(blob);
        setResultCanvas(canvas);
      } catch {
        // silently fail — user can still trigger manually if needed
      }
    }, 300);

    return () => {
      if (autoGenerateRef.current) {
        clearTimeout(autoGenerateRef.current);
      }
    };
  }, [file, width, height, lockAspect, format, quality]);

  const resultUrl = useMemo(() => {
    if (resultCanvas) return resultCanvas.toDataURL();
    return null;
  }, [resultCanvas]);

  const applyPreset = (w: number, h: number) => {
    if (lockAspect && originalSize) {
      const aspect = originalSize.w / originalSize.h;
      const newHeight = Math.round(w / aspect);
      setWidth(w);
      setHeight(newHeight);
    } else {
      setWidth(w);
      setHeight(h);
    }
  };

  const handleClear = useCallback(() => {
    setFile(null);
    setResultBlob(null);
    setResultCanvas(null);
    if (originalUrl) URL.revokeObjectURL(originalUrl);
    setOriginalUrl(null);
    setOriginalSize(null);
  }, [originalUrl]);

  return (
    <div className="space-y-6">
      {!file && (
        <FileDropzone
          onFilesSelected={(fs) => {
            setFile(fs[0]);
            if (fs[0]) {
              const url = URL.createObjectURL(fs[0]);
              setOriginalUrl(url);
              const img = new Image();
              img.onload = () => {
                setOriginalSize({ w: img.naturalWidth, h: img.naturalHeight });
                setWidth(img.naturalWidth);
                setHeight(img.naturalHeight);
              };
              img.src = url;
            }
          }}
          multiple={false}
          t={t}
        />
      )}
      {file && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
              {file.name} · {formatFileSize(file.size)}
            </span>
            <button
              onClick={handleClear}
              className="text-sm hover:underline"
              style={{ color: 'var(--accent-blue)' }}
            >
              {t?.tools.resize.changeImage ?? '← Change'}
            </button>
          </div>

          {/* Preset size buttons */}
          <div className="flex flex-wrap gap-1.5">
            {presets.map((p) => (
              <button
                key={`${p.width}x${p.height}`}
                onClick={() => applyPreset(p.width, p.height)}
                className="px-2.5 py-1 text-xs rounded-full border transition-colors hover:border-blue-400 hover:text-blue-600"
                style={{ borderColor: 'var(--border-primary)', color: 'var(--text-secondary)' }}
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* Dimension inputs */}
          <div className="flex items-center gap-3">
            <input
              type="number"
              value={width}
              onChange={(e) => {
                const newWidth = Number(e.target.value);
                setWidth(newWidth);
                if (lockAspect && originalSize) {
                  const newHeight = Math.round(newWidth * originalSize.h / originalSize.w);
                  setHeight(newHeight);
                }
              }}
              className="w-28 rounded-lg border px-3 py-2 text-sm"
              style={{ backgroundColor: 'var(--bg-input)', color: 'var(--text-primary)', borderColor: 'var(--border-primary)' }}
              placeholder={t?.tools.resize.widthLabel ?? 'Width'}
            />
            <button
              onClick={() => setLockAspect(!lockAspect)}
              className={`p-2 rounded-lg border transition-colors ${
                lockAspect
                  ? 'bg-blue-50 border-blue-200 text-blue-600'
                  : 'border-gray-200 text-gray-400'
              }`}
              title={
                lockAspect
                  ? t?.tools.resize.lockAspect ?? 'Aspect ratio locked'
                  : t?.tools.resize.lockAspectTitle ?? 'Aspect ratio unlocked'
              }
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                />
              </svg>
            </button>
            <input
              type="number"
              value={height}
              onChange={(e) => {
                const newHeight = Number(e.target.value);
                setHeight(newHeight);
                if (lockAspect && originalSize) {
                  const newWidth = Math.round(newHeight * originalSize.w / originalSize.h);
                  setWidth(newWidth);
                }
              }}
              className="w-28 rounded-lg border px-3 py-2 text-sm"
              style={{ backgroundColor: 'var(--bg-input)', color: 'var(--text-primary)', borderColor: 'var(--border-primary)' }}
              placeholder={t?.tools.resize.heightLabel ?? 'Height'}
            />
            <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>px</span>
          </div>

          {/* Format + Quality selector */}
          <div className="p-4 rounded-xl" style={{ backgroundColor: 'var(--bg-secondary)' }}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormatQualitySelector
                format={format}
                quality={quality}
                onFormatChange={(f) => setFormat(f)}
                onQualityChange={(q) => setQuality(q)}
                formatLabel={t?.tools.resize.formatLabel ?? 'Format'}
                qualityLabel={t?.tools.resize.qualityLabel ?? 'Quality'}
              />
            </div>

            {/* Result info + download */}
            {resultBlob && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <span className="text-sm font-medium" style={{ color: 'var(--text-badge-green)' }}>
                  {t?.tools.resize.resizedLabel ?? 'Resized'}: {formatFileSize(resultBlob.size)} ({width}×{height}px)
                </span>
                <DownloadButton
                  blob={resultBlob}
                  filename={`resized-${file.name.replace(/\.[^.]+$/, '')}${getExtension(format)}`}
                  t={t}
                />
              </div>
            )}
          </div>

          {/* Compare toggle */}
          {resultUrl && originalUrl && (
            <label className="inline-flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={showCompare}
                onChange={() => setShowCompare((v) => !v)}
                className="w-4 h-4 rounded"
                style={{ accentColor: 'var(--accent, #3b82f6)' }}
              />
              <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                {t?.tools.resize.compareLabel ?? 'Compare with original'}
              </span>
            </label>
          )}

          {/* Result display */}
          {resultUrl && (
            <div className="rounded-xl overflow-hidden p-4 flex justify-center" style={{ border: '1px solid var(--border-primary)', backgroundColor: 'var(--bg-tertiary)' }}>
              {showCompare && originalUrl ? (
                <ImageCompare
                  before={originalUrl}
                  after={resultUrl}
                  beforeLabel={t?.tools.resize.originalLabel ?? 'Original'}
                  afterLabel={t?.tools.resize.resizedLabel ?? 'Resized'}
                />
              ) : (
                <img src={resultUrl} alt="Resized result" className="max-h-96 max-w-full rounded" />
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
