'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { FileDropzone } from '@/components/ui/FileDropzone';
import { ImageCompare } from '@/components/ui/image-compare';
import { DownloadButton } from '@/components/ui/DownloadButton';
import { ProgressBar } from '@/components/ui/progress-bar';
import { FormatQualitySelector } from '@/components/ui/format-quality-selector';
import { compressImage, formatFileSize, type ImageFormat } from '@/lib/canvas-utils';
import { downloadAsZip } from '@/lib/zip';
import type { Translations } from '@/i18n';

const FORMAT_OPTIONS: { value: ImageFormat; label: string; ext: string }[] = [
  { value: 'image/jpeg', label: 'JPG', ext: '.jpg' },
  { value: 'image/png', label: 'PNG', ext: '.png' },
  { value: 'image/webp', label: 'WebP', ext: '.webp' },
];

export function ImageCompressor({ t }: { t?: Translations } = {}) {
  const [files, setFiles] = useState<File[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [quality, setQuality] = useState(80);
  const [outputFormat, setOutputFormat] = useState<ImageFormat>('image/jpeg');
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [resultCanvas, setResultCanvas] = useState<HTMLCanvasElement | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [maxWidth, setMaxWidth] = useState(0);
  const [progress, setProgress] = useState(0);
  const [batchResults, setBatchResults] = useState<{ blob: Blob; canvas: HTMLCanvasElement; name: string }[]>([]);

  const currentFile = files[currentIdx] ?? null;

  const handleFiles = useCallback((newFiles: File[]) => {
    setFiles((prev) => [...prev, ...newFiles]);
    setCurrentIdx(0);
    setResultBlob(null);
    setResultCanvas(null);
    setBatchResults([]);
    setProgress(0);
  }, []);

  const processingRef = useRef(false);

  /** Core compression logic, shared between manual and auto-preview */
  const compressCurrentFile = useCallback(async () => {
    if (!currentFile || processingRef.current) return;
    processingRef.current = true;
    setIsProcessing(true);
    setProgress(10);
    try {
      const { blob, canvas } = await compressImage(
        currentFile,
        quality / 100,
        outputFormat,
        maxWidth || undefined
      );
      setProgress(100);
      setResultBlob(blob);
      setResultCanvas(canvas);
    } catch (err) {
      console.error('Compression failed:', err);
    } finally {
      processingRef.current = false;
      setIsProcessing(false);
    }
  }, [currentFile, quality, outputFormat, maxWidth]);

  const handleCompress = useCallback(() => {
    compressCurrentFile();
  }, [compressCurrentFile]);

  /** Debounce timer for auto-preview */
  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  /** Auto-preview: debounced re-compression when params change (single-file only) */
  useEffect(() => {
    if (files.length !== 1 || !currentFile) return;
    if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    debounceTimerRef.current = setTimeout(() => {
      compressCurrentFile();
    }, 500);
    return () => {
      if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    };
  }, [currentFile, quality, outputFormat, maxWidth, files.length, compressCurrentFile]);

  /** Batch compress: process all files sequentially */
  const handleCompressAll = useCallback(async () => {
    if (files.length === 0) return;
    setIsProcessing(true);
    setProgress(0);
    setBatchResults([]);
    const results: typeof batchResults = [];

    for (let i = 0; i < files.length; i++) {
      try {
        const { blob, canvas } = await compressImage(
          files[i],
          quality / 100,
          outputFormat,
          maxWidth || undefined
        );
        results.push({ blob, canvas, name: `compressed-${files[i].name.replace(/\.[^.]+$/, '')}${FORMAT_OPTIONS.find((o) => o.value === outputFormat)?.ext ?? '.jpg'}` });
      } catch (err) {
        console.error(`Compression failed for ${files[i].name}:`, err);
      }
      setProgress(Math.round(((i + 1) / files.length) * 100));
    }

    setBatchResults(results);
    if (results.length > 0) {
      setCurrentIdx(0);
      setResultBlob(results[0].blob);
      setResultCanvas(results[0].canvas);
    }
    setIsProcessing(false);
  }, [files, quality, outputFormat, maxWidth]);

  const downloadAll = useCallback(async () => {
    if (batchResults.length === 0) return;
    await downloadAsZip(
      batchResults.map((r) => ({ name: r.name, blob: r.blob })),
      'compressed-images.zip'
    );
  }, [batchResults]);

  const savings = resultBlob && currentFile
    ? Math.round((1 - resultBlob.size / currentFile.size) * 100)
    : 0;

  return (
    <div className="space-y-6">
      {/* Upload zone */}
      {files.length === 0 && <FileDropzone onFilesSelected={handleFiles} t={t} />}

      {/* File list + control panel */}
      {files.length > 0 && (
        <div className="space-y-4">
          {/* File thumbnail navigation */}
          {files.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-2">
              {files.map((f, i) => (
                <button
                  key={i}
                  onClick={() => { setCurrentIdx(i); setResultBlob(null); setResultCanvas(null); }}
                  className={`flex-shrink-0 w-16 h-16 rounded-lg border-2 overflow-hidden transition-all
                    ${i === currentIdx ? 'border-blue-500 ring-2 ring-blue-200' : 'opacity-60 hover:opacity-100'}`}
                  style={{ borderColor: i === currentIdx ? undefined : 'var(--border-primary)' }}
                >
                  <img
                    src={URL.createObjectURL(f)}
                    alt={f.name}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
              <label className="flex-shrink-0 w-16 h-16 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600 flex items-center justify-center cursor-pointer hover:border-blue-400 transition-colors">
                <span className="text-2xl text-gray-400">+</span>
                <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => {
                  const fs = Array.from(e.target.files || []).filter((f) => f.type.startsWith('image/'));
                  if (fs.length) handleFiles(fs);
                }} />
              </label>
            </div>
          )}

          {/* Current file info */}
          {currentFile && (
            <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>
              <span className="font-medium">{currentFile.name}</span>
              <span className="mx-2">·</span>
              <span>{formatFileSize(currentFile.size)}</span>
            </div>
          )}

          {/* Upload different (single file mode) */}
          {files.length === 1 && (
            <button
              onClick={() => { setFiles([]); setResultBlob(null); setResultCanvas(null); }}
              className="text-sm hover:underline"
              style={{ color: 'var(--text-link)' }}
            >
              {t?.tools.compress.uploadDifferent ?? '← Upload a different image'}
            </button>
          )}

          {/* Progress bar */}
          {isProcessing && (
            <ProgressBar
              value={progress}
              label={t?.tools.compress.compressing ?? 'Compressing...'}
            />
          )}

          {/* Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4 rounded-xl" style={{ backgroundColor: 'var(--bg-secondary)' }}>
            {/* Format + Quality selector */}
            <FormatQualitySelector
              format={outputFormat}
              quality={quality}
              onFormatChange={(f) => setOutputFormat(f)}
              onQualityChange={(q) => setQuality(q)}
              formatLabel={t?.tools.compress.formatLabel ?? 'Format'}
              qualityLabel={t?.tools.compress.qualityLabel ?? 'Quality'}
            />

            {/* Max width */}
            <div className="space-y-1.5">
              <label className="text-xs font-medium uppercase tracking-wide" style={{ color: 'var(--text-secondary)' }}>{t?.tools.compress.maxWidthLabel ?? 'Max Width (px)'}</label>
              <input
                type="number"
                placeholder={t?.tools.compress.maxWidthPlaceholder ?? 'Original'}
                value={maxWidth || ''}
                onChange={(e) => setMaxWidth(Number(e.target.value) || 0)}
                className="w-full rounded-lg px-3 py-2 text-sm"
                style={{ border: '1px solid var(--border-primary)', backgroundColor: 'var(--bg-input)' }}
              />
            </div>

            {/* Compress buttons */}
            <div className="flex items-end gap-2">
              <button
                onClick={handleCompress}
                disabled={isProcessing}
                className="flex-1 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 disabled:opacity-50 transition-all"
              >
                {isProcessing ? (t?.tools.compress.compressing ?? 'Compressing...') : (t?.tools.compress.compressBtn ?? 'Compress')}
              </button>
              {files.length > 1 && (
                <button
                  onClick={handleCompressAll}
                  disabled={isProcessing}
                  className="flex-1 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700 disabled:opacity-50 transition-all"
                >
                  {isProcessing ? (t?.tools.compress.compressing ?? 'Compressing...') : (t?.common.processing ?? 'Compress All')}
                </button>
              )}
            </div>
          </div>

          {/* Compression result stats */}
          {resultBlob && currentFile && (
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <span className="px-3 py-1.5 rounded-full font-medium" style={{ backgroundColor: 'var(--bg-badge-green)', color: 'var(--text-badge-green)' }}>
                {savings}% {t?.tools.compress.smallerLabel ?? 'smaller'}
              </span>
              <span className="text-gray-500">
                {formatFileSize(currentFile.size)} → {formatFileSize(resultBlob.size)}
              </span>
              <DownloadButton blob={resultBlob} filename={`compressed-${currentFile.name.replace(/\.[^.]+$/, '')}${FORMAT_OPTIONS.find((o) => o.value === outputFormat)?.ext ?? '.jpg'}`} />
            </div>
          )}
          {batchResults.length > 1 && (
            <button onClick={downloadAll} className="px-4 py-2 rounded-xl bg-green-600 text-white text-sm font-medium hover:bg-green-700">
              {t?.tools.compress.downloadAll ?? 'Download All (ZIP)'}
            </button>
          )}
        </div>
      )}

      {/* Before/after comparison */}
      {currentFile && resultCanvas && (
        <div className="mt-6">
          <ImageCompare
            before={URL.createObjectURL(currentFile)}
            after={resultCanvas.toDataURL()}
            beforeLabel={t?.tools.compress.originalLabel ?? 'Original'}
            afterLabel={t?.tools.compress.resultLabel ?? 'Result'}
            className="border border-[var(--border-primary)]"
          />
        </div>
      )}
    </div>
  );
}
