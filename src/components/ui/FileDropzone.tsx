'use client';

import { useCallback, useState, type DragEvent } from 'react';
import type { Translations } from '@/i18n';
import { isHeicFile, ensureSupportedFormat } from '@/lib/heic';

interface FileDropzoneProps {
  onFilesSelected: (files: File[]) => void;
  accept?: string;
  multiple?: boolean;
  label?: string;
  hint?: string;
  t?: Translations;
}

export function FileDropzone({
  onFilesSelected,
  accept = 'image/*,.heic,.heif',
  multiple = true,
  label,
  hint,
  t,
}: FileDropzoneProps) {
  const resolvedLabel = label ?? t?.toolPage.dropHere ?? 'Drop images here or click to browse';
  const resolvedHint = hint ?? t?.toolPage.dropHint ?? 'JPG, PNG, WebP, AVIF, HEIC — up to 50MB each';
  const [isDragging, setIsDragging] = useState(false);
  const [isConverting, setIsConverting] = useState(false);

  const processFiles = useCallback(
    async (rawFiles: File[]) => {
      const hasHeic = rawFiles.some((f) => isHeicFile(f));
      if (!hasHeic) {
        onFilesSelected(rawFiles);
        return;
      }

      setIsConverting(true);
      try {
        const converted = await Promise.all(rawFiles.map(ensureSupportedFormat));
        onFilesSelected(converted);
      } catch (err) {
        console.error('HEIC conversion failed:', err);
        // Fallback: pass through unconverted files
        onFilesSelected(rawFiles);
      } finally {
        setIsConverting(false);
      }
    },
    [onFilesSelected]
  );

  const handleDrop = useCallback(
    (e: DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const files = Array.from(e.dataTransfer.files).filter(
        (f) => f.type.startsWith('image/') || isHeicFile(f)
      );
      if (files.length) processFiles(files);
    },
    [processFiles]
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = Array.from(e.target.files || []);
      if (files.length) processFiles(files);
    },
    [processFiles]
  );

  return (
    <div
      className={`relative border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all duration-200
        ${isDragging
          ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/30 scale-[1.01]'
          : 'border-gray-300 hover:border-gray-400 bg-gray-50'
        }`}
      style={{ backgroundColor: 'var(--bg-secondary)' }}
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      onClick={() => document.getElementById('file-input')?.click()}
    >
      <input
        id="file-input"
        type="file"
        className="hidden"
        accept={accept}
        multiple={multiple}
        onChange={handleChange}
      />
      <div className="flex flex-col items-center gap-3">
        {isConverting ? (
          <>
            <div className="w-14 h-14 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--warning-bg)' }}>
              <svg className="w-7 h-7 animate-spin" style={{ color: 'var(--warning-text)' }} fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
            </div>
            <p className="text-base font-medium" style={{ color: 'var(--warning-text)' }}>Converting HEIC/HEIF...</p>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Please wait while we convert your images</p>
          </>
        ) : (
          <>
            <div className="w-14 h-14 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--accent-bg-light)' }}>
              <svg className="w-7 h-7" style={{ color: 'var(--text-link)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <p className="text-base font-medium" style={{ color: 'var(--text-primary)' }}>{resolvedLabel}</p>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{resolvedHint}</p>
          </>
        )}
      </div>
    </div>
  );
}
