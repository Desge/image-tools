'use client';

import { useState, useCallback, useMemo, useEffect } from 'react';
import { FileDropzone } from '@/components/ui/FileDropzone';
import { DownloadButton } from '@/components/ui/DownloadButton';
import { ImageCompare } from '@/components/ui/image-compare';
import { rotateImage, flipImage, formatFileSize, getExtension, type ImageFormat } from '@/lib/canvas-utils';
import type { Translations } from '@/i18n';

export function ImageRotator({ t }: { t?: Translations } = {}) {
  const [file, setFile] = useState<File | null>(null);
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [resultCanvas, setResultCanvas] = useState<HTMLCanvasElement | null>(null);
  const [format, setFormat] = useState<ImageFormat>('image/png');
  const [lastAction, setLastAction] = useState<string | null>(null);
  const [originalUrl, setOriginalUrl] = useState<string | null>(null);

  // Create and manage the original image object URL with proper cleanup
  useEffect(() => {
    if (!file) {
      setOriginalUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return null;
      });
      return;
    }
    const url = URL.createObjectURL(file);
    setOriginalUrl(url);
    return () => {
      URL.revokeObjectURL(url);
    };
  }, [file]);

  const formatOptions = useMemo<{ value: ImageFormat; label: string }[]>(() => [
    { value: 'image/png', label: 'PNG' },
    { value: 'image/jpeg', label: 'JPG' },
    { value: 'image/webp', label: 'WebP' },
  ], []);

  const handleRotate = useCallback(async (angle: 90 | 180 | 270) => {
    if (!file) return;
    const { blob, canvas } = await rotateImage(file, angle, format);
    setResultBlob(blob);
    setResultCanvas(canvas);
    setLastAction(`rotate-${angle}`);
  }, [file, format]);

  const handleFlip = useCallback(async (dir: 'horizontal' | 'vertical') => {
    if (!file) return;
    const { blob, canvas } = await flipImage(file, dir, format);
    setResultBlob(blob);
    setResultCanvas(canvas);
    setLastAction(`flip-${dir}`);
  }, [file, format]);

  const handleReset = useCallback(() => {
    setResultBlob(null);
    setResultCanvas(null);
    setLastAction(null);
  }, []);

  const handleChangeFile = useCallback(() => {
    setFile(null);
    setResultBlob(null);
    setResultCanvas(null);
    setLastAction(null);
  }, []);

  const handleFilesSelected = useCallback((fs: File[]) => {
    setFile(fs[0]);
    setResultBlob(null);
    setResultCanvas(null);
    setLastAction(null);
  }, []);

  const isActive = (action: string) => lastAction === action;
  const activeBtnClass = 'bg-blue-600 text-white border-blue-600 shadow-sm';
  const inactiveBtnClass = 'hover:bg-gray-50 dark:hover:bg-gray-800';

  const btnClass = (action: string) =>
    `px-4 py-2 rounded-lg border text-sm transition-all ${isActive(action) ? activeBtnClass : inactiveBtnClass}`;

  return (
    <div className="space-y-6">
      {!file && (
        <FileDropzone onFilesSelected={handleFilesSelected} multiple={false} t={t} />
      )}
      {file && (
        <div className="space-y-4">
          {/* File info header */}
          <div className="flex items-center justify-between">
            <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
              {file.name} · {formatFileSize(file.size)}
            </span>
            <button
              onClick={handleChangeFile}
              className="text-sm text-blue-600 hover:underline"
            >
              {t?.tools.rotate.changeImage ?? '← Change'}
            </button>
          </div>

          {/* Operation buttons */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => handleRotate(90)}
              className={btnClass('rotate-90')}
              title={t?.tools.rotate.rotate90 ?? '↻ 90°'}
            >
              {t?.tools.rotate.rotate90 ?? '↻ 90°'}
            </button>
            <button
              onClick={() => handleRotate(180)}
              className={btnClass('rotate-180')}
            >
              {t?.tools.rotate.rotate180 ?? '↻ 180°'}
            </button>
            <button
              onClick={() => handleRotate(270)}
              className={btnClass('rotate-270')}
            >
              {t?.tools.rotate.rotate270 ?? '↻ 270°'}
            </button>
            <span className="mx-2 border-l" style={{ borderColor: 'var(--border-primary)' }} />
            <button
              onClick={() => handleFlip('horizontal')}
              className={btnClass('flip-horizontal')}
            >
              {t?.tools.rotate.flipH ?? '↔ Flip H'}
            </button>
            <button
              onClick={() => handleFlip('vertical')}
              className={btnClass('flip-vertical')}
            >
              {t?.tools.rotate.flipV ?? '↕ Flip V'}
            </button>
          </div>

          {/* Format selector + download + reset */}
          <div className="flex items-center gap-3">
            <select
              value={format}
              onChange={(e) => setFormat(e.target.value as ImageFormat)}
              className="rounded-lg border px-3 py-2 text-sm"
            >
              {formatOptions.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
            {resultBlob && (
              <>
                <DownloadButton
                  blob={resultBlob}
                  filename={`rotated-${file.name.replace(/\.[^.]+$/, '')}${getExtension(format)}`}
                />
                <button
                  onClick={handleReset}
                  className="px-4 py-2 rounded-lg border text-sm hover:bg-gray-50 dark:hover:bg-gray-800 transition-all"
                >
                  {t?.tools.rotate.reset ?? '↺ Reset'}
                </button>
              </>
            )}
          </div>

          {/* Original image preview (before any operation) */}
          {!resultCanvas && originalUrl && (
            <div className="rounded-xl overflow-hidden p-4 flex justify-center" style={{ border: '1px solid var(--border-primary)', backgroundColor: 'var(--bg-tertiary)' }}>
              <img
                src={originalUrl}
                alt={t?.tools.rotate.originalLabel ?? 'Original'}
                className="max-h-96 max-w-full rounded"
              />
            </div>
          )}

          {/* Before/after comparison (after an operation) */}
          {originalUrl && resultCanvas && (
            <div className="rounded-xl overflow-hidden" style={{ border: '1px solid var(--border-primary)' }}>
              <ImageCompare
                before={originalUrl}
                after={resultCanvas.toDataURL()}
                beforeLabel={t?.tools.rotate.originalLabel ?? 'Original'}
                afterLabel={t?.tools.rotate.resultLabel ?? 'Result'}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
