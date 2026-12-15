'use client';

import { useState, useCallback, useMemo } from 'react';
import { FileDropzone } from '@/components/ui/FileDropzone';
import { extractPalette, dedupePalette, formatFileSize } from '@/lib/canvas-utils';
import type { Translations } from '@/i18n';

export function ColorPaletteExtractor({ t }: { t?: Translations } = {}) {
  const [file, setFile] = useState<File | null>(null);
  const [colors, setColors] = useState<{ hex: string; rgb: [number, number, number] }[]>([]);
  const [imgUrl, setImgUrl] = useState<string | null>(null);
  const [dedupe, setDedupe] = useState(true);
  const [threshold, setThreshold] = useState(36);

  const dedupedColors = useMemo(
    () => dedupe ? dedupePalette(colors, threshold) : colors,
    [colors, dedupe, threshold]
  );

  const handleFile = useCallback((files: File[]) => {
    if (!files[0]) return;
    setFile(files[0]);
    setColors([]);
    const url = URL.createObjectURL(files[0]);
    setImgUrl(url);
    const i = new Image();
    i.onload = () => {
      // depth=5 → 2^5 = 32 raw sample colors, dedupe collapses to ~4-10 clean colors
      const palette = extractPalette(i, 5);
      setColors(palette);
    };
    i.src = url;
  }, []);

  const copyHex = (hex: string) => navigator.clipboard?.writeText(hex);

  const downloadPNG = useCallback(() => {
    if (dedupedColors.length === 0) return;
    const w = dedupedColors.length * 80;
    const canvas = document.createElement('canvas');
    canvas.width = w; canvas.height = 80;
    const ctx = canvas.getContext('2d')!;
    dedupedColors.forEach((c, i) => { ctx.fillStyle = c.hex; ctx.fillRect(i * 80, 0, 80, 80); });
    canvas.toBlob((b) => {
      if (!b) return;
      const url = URL.createObjectURL(b);
      const a = document.createElement('a'); a.href = url; a.download = 'palette.png';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
  }, [dedupedColors]);

  return (
    <div className="space-y-6">
      {!file && <FileDropzone onFilesSelected={handleFile} multiple={false} t={t} />}
      {file && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600 dark:text-gray-400">{file.name} · {formatFileSize(file.size)}</span>
            <button onClick={() => { setFile(null); setColors([]); }} className="text-sm text-blue-600 hover:underline">{t?.tools.colorPalette.changeImage ?? '← Change'}</button>
          </div>
          {imgUrl && (
            <div className="rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 max-w-sm">
              <img src={imgUrl} alt="Source" className="w-full" />
            </div>
          )}
          {colors.length > 0 && (
            <div className="space-y-3">
              {/* Palette bar */}
              <div className="flex gap-1 rounded-xl overflow-hidden">
                {dedupedColors.map((c) => (
                  <div key={c.hex} className="flex-1 h-20" style={{ backgroundColor: c.hex }} title={c.hex} />
                ))}
              </div>

              {/* Dedupe controls */}
              <div className="flex flex-wrap items-center gap-4 p-3 rounded-xl" style={{ backgroundColor: 'var(--bg-secondary)' }}>
                <label className="flex items-center gap-2 text-sm cursor-pointer select-none">
                  <input type="checkbox" checked={dedupe} onChange={(e) => setDedupe(e.target.checked)} className="rounded" />
                  <span style={{ color: 'var(--text-primary)' }}>{t?.tools.colorPalette.deduplicate ?? 'Deduplicate'}</span>
                  <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
                    {dedupedColors.length} / {colors.length} {t?.tools.colorPalette.colorsCount ?? 'colors'}
                  </span>
                </label>
                {dedupe && (
                  <div className="flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
                    <span className="text-xs">{t?.tools.colorPalette.tolerance ?? 'Tolerance'}</span>
                    <input type="range" min={5} max={80} value={threshold} onChange={(e) => setThreshold(Number(e.target.value))} className="w-20" />
                    <span className="text-xs font-mono w-5" style={{ color: 'var(--text-tertiary)' }}>{threshold}</span>
                  </div>
                )}
              </div>

              {/* Color grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {dedupedColors.map((c) => (
                  <button key={c.hex} onClick={() => copyHex(c.hex)}
                    className="flex items-center gap-2 p-2 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 text-sm transition-colors">
                    <div className="w-5 h-5 rounded shadow-sm flex-shrink-0" style={{ backgroundColor: c.hex }} />
                    <span className="font-mono text-xs">{c.hex}</span>
                    <span className="text-xs text-gray-400 ml-auto">📋</span>
                  </button>
                ))}
              </div>
              <button onClick={downloadPNG} className="px-4 py-2 rounded-xl border text-sm hover:bg-gray-50 dark:hover:bg-gray-800">{t?.tools.colorPalette.downloadPalette ?? 'Download Palette (PNG)'}</button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
