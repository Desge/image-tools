'use client';

import { useState, useCallback, useRef, useEffect, useMemo } from 'react';
import { FileDropzone } from '@/components/ui/FileDropzone';
import { DownloadButton } from '@/components/ui/DownloadButton';
import { formatFileSize, canvasToBlob, type ImageFormat } from '@/lib/canvas-utils';
import type { Translations } from '@/i18n';

type TemplateId = '2-equal' | '3-equal' | '4-grid' | '6-grid' | '9-grid' | 'custom';

interface CollageLayout {
  id: TemplateId;
  label: string;
  cols: number;
  rows: number;
}

const COLLAGE_TEMPLATES: CollageLayout[] = [
  { id: '2-equal', label: '2 Photos', cols: 2, rows: 1 },
  { id: '3-equal', label: '3 Photos', cols: 3, rows: 1 },
  { id: '4-grid', label: '4 Grid', cols: 2, rows: 2 },
  { id: '6-grid', label: '6 Grid', cols: 3, rows: 2 },
  { id: '9-grid', label: '9 Grid', cols: 3, rows: 3 },
  { id: 'custom', label: 'Custom', cols: 3, rows: 3 },
];

const COLOR_PRESETS = [
  '#ffffff', '#f0f0f0', '#e0e0e0', '#cccccc',
  '#000000', '#333333', '#666666',
  '#fce4ec', '#e3f2fd', '#e8f5e9', '#fff3e0',
  '#4caf50', '#2196f3', '#ff5722', '#9c27b0',
];

const CUSTOM_SIZE_OPTIONS = [1, 2, 3, 4, 5];

function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error(`Failed to load ${file.name}`));
    };
    img.src = url;
  });
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  width: number,
  height: number
) {
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const cellRatio = width / height;
  let sx = 0;
  let sy = 0;
  let sw = img.naturalWidth;
  let sh = img.naturalHeight;

  if (imgRatio > cellRatio) {
    sw = img.naturalHeight * cellRatio;
    sx = (img.naturalWidth - sw) / 2;
  } else {
    sh = img.naturalWidth / cellRatio;
    sy = (img.naturalHeight - sh) / 2;
  }

  const radius = Math.min(8, width / 4, height / 4);
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, radius);
  ctx.clip();
  ctx.drawImage(img, sx, sy, sw, sh, x, y, width, height);
  ctx.restore();
}

export function ImageCollage({ t }: { t?: Translations } = {}) {
  const [files, setFiles] = useState<File[]>([]);
  const [thumbUrls, setThumbUrls] = useState<string[]>([]);
  const [templateId, setTemplateId] = useState<TemplateId>('4-grid');
  const [customRows, setCustomRows] = useState(3);
  const [customCols, setCustomCols] = useState(3);
  const [spacing, setSpacing] = useState(8);
  const [bgColor, setBgColor] = useState('#ffffff');
  const [exportFormat, setExportFormat] = useState<ImageFormat>('image/png');
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const previewCanvasRef = useRef<HTMLCanvasElement>(null);
  const thumbUrlsRef = useRef<string[]>([]);
  const generationIdRef = useRef(0);

  const activeLayout = useMemo<CollageLayout>(() => {
    if (templateId === 'custom') {
      return { id: 'custom', label: 'Custom', rows: customRows, cols: customCols };
    }

    return COLLAGE_TEMPLATES.find((tmpl) => tmpl.id === templateId) ?? COLLAGE_TEMPLATES[2];
  }, [templateId, customRows, customCols]);

  const capacity = activeLayout.rows * activeLayout.cols;
  const drawFiles = useMemo(() => files.slice(0, capacity), [files, capacity]);

  const capacityHint = useMemo(() => {
    if (files.length === 0) return '';
    if (files.length < capacity) {
      const remaining = capacity - files.length;
      return `Add ${remaining} more image${remaining === 1 ? '' : 's'} to fill this layout.`;
    }
    if (files.length === capacity) return 'Perfect fit for this layout.';
    return `Using first ${capacity} of ${files.length} images. Drag to reorder.`;
  }, [files.length, capacity]);

  useEffect(() => {
    thumbUrlsRef.current = thumbUrls;
  }, [thumbUrls]);

  useEffect(() => {
    return () => {
      thumbUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  const handleFiles = useCallback((newFiles: File[]) => {
    thumbUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    const urls = newFiles.map((file) => URL.createObjectURL(file));
    setFiles(newFiles);
    setThumbUrls(urls);
    setResultBlob(null);
  }, []);

  const addFiles = useCallback((newFiles: File[]) => {
    if (newFiles.length === 0) return;
    const urls = newFiles.map((file) => URL.createObjectURL(file));
    setFiles((currentFiles) => [...currentFiles, ...newFiles]);
    setThumbUrls((currentUrls) => [...currentUrls, ...urls]);
    setResultBlob(null);
  }, []);

  const removeFile = useCallback((idx: number) => {
    const url = thumbUrlsRef.current[idx];
    if (url) URL.revokeObjectURL(url);
    setFiles((currentFiles) => currentFiles.filter((_, i) => i !== idx));
    setThumbUrls((currentUrls) => currentUrls.filter((_, i) => i !== idx));
    setResultBlob(null);
  }, []);

  const clearFiles = useCallback(() => {
    thumbUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    thumbUrlsRef.current = [];
    setFiles([]);
    setThumbUrls([]);
    setResultBlob(null);
    const previewCanvas = previewCanvasRef.current;
    if (previewCanvas) {
      const ctx = previewCanvas.getContext('2d');
      ctx?.clearRect(0, 0, previewCanvas.width, previewCanvas.height);
      previewCanvas.width = 0;
      previewCanvas.height = 0;
    }
  }, []);

  const handleDragStart = useCallback((idx: number) => {
    setDragIdx(idx);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
  }, []);

  const handleDrop = useCallback((targetIdx: number) => {
    if (dragIdx === null || dragIdx === targetIdx) return;

    setFiles((currentFiles) => {
      const nextFiles = [...currentFiles];
      const [movedFile] = nextFiles.splice(dragIdx, 1);
      nextFiles.splice(targetIdx, 0, movedFile);
      return nextFiles;
    });

    setThumbUrls((currentUrls) => {
      const nextUrls = [...currentUrls];
      const [movedUrl] = nextUrls.splice(dragIdx, 1);
      nextUrls.splice(targetIdx, 0, movedUrl);
      return nextUrls;
    });

    setDragIdx(null);
    setResultBlob(null);
  }, [dragIdx]);

  const openAddImagesDialog = useCallback(() => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*,.heic,.heif';
    input.multiple = true;
    input.onchange = (e) => {
      addFiles(Array.from((e.target as HTMLInputElement).files || []));
    };
    input.click();
  }, [addFiles]);

  const generate = useCallback(async () => {
    const generationId = ++generationIdRef.current;

    if (drawFiles.length === 0) {
      setResultBlob(null);
      setIsGenerating(false);
      return;
    }

    setIsGenerating(true);
    setResultBlob(null);

    try {
      const images = await Promise.all(drawFiles.map(loadImage));
      const maxWidth = 1600;
      const gap = spacing;
      const totalGapX = gap * (activeLayout.cols - 1);
      const totalGapY = gap * (activeLayout.rows - 1);
      const cellW = Math.floor((maxWidth - totalGapX) / activeLayout.cols);
      const cellH = cellW;
      const canvasW = maxWidth;
      const canvasH = activeLayout.rows * cellH + totalGapY;
      const canvas = document.createElement('canvas');
      canvas.width = canvasW;
      canvas.height = canvasH;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, canvasW, canvasH);

      images.forEach((img, i) => {
        const row = Math.floor(i / activeLayout.cols);
        const col = i % activeLayout.cols;
        drawCoverImage(ctx, img, col * (cellW + gap), row * (cellH + gap), cellW, cellH);
      });

      const blob = await canvasToBlob(canvas, exportFormat, 0.92);
      if (generationId !== generationIdRef.current) return;

      setResultBlob(blob);

      const previewCanvas = previewCanvasRef.current;
      if (previewCanvas) {
        previewCanvas.width = canvasW;
        previewCanvas.height = canvasH;
        const previewCtx = previewCanvas.getContext('2d');
        previewCtx?.drawImage(canvas, 0, 0);
      }
    } catch (err) {
      if (generationId === generationIdRef.current) {
        console.error('Collage generation failed:', err);
      }
    } finally {
      if (generationId === generationIdRef.current) {
        setIsGenerating(false);
      }
    }
  }, [drawFiles, spacing, activeLayout.cols, activeLayout.rows, bgColor, exportFormat]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => { void generate(); }, 0);
    return () => window.clearTimeout(timeoutId);
  }, [generate]);

  const fileExtension = exportFormat === 'image/jpeg' ? 'jpg' : exportFormat === 'image/webp' ? 'webp' : 'png';

  return (
    <div className="space-y-6">
      {files.length === 0 && (
        <FileDropzone
          onFilesSelected={handleFiles}
          multiple={true}
          t={t}
        />
      )}

      {files.length > 0 && (
        <div className="space-y-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <span className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                {files.length} {files.length === 1 ? 'image' : 'images'} selected
              </span>
              <p className="text-xs mt-1" style={{ color: 'var(--text-tertiary)' }}>
                {capacityHint}
              </p>
            </div>
            <button
              onClick={clearFiles}
              className="text-sm hover:underline shrink-0"
              style={{ color: 'var(--text-link)' }}
            >
              {t?.common.clearAll ?? '← Clear All'}
            </button>
          </div>

          <div className="flex flex-wrap gap-3">
            {thumbUrls.map((url, i) => {
              const isUnused = i >= capacity;

              return (
                <div
                  key={url}
                  draggable
                  onDragStart={() => handleDragStart(i)}
                  onDragOver={handleDragOver}
                  onDrop={() => handleDrop(i)}
                  className={`relative group cursor-grab active:cursor-grabbing rounded-lg border-2 overflow-hidden transition-all ${
                    dragIdx === i ? 'opacity-40 scale-95 border-dashed border-blue-500' : 'border-transparent hover:border-blue-400'
                  }`}
                  style={{ width: 80, height: 80, backgroundColor: 'var(--bg-secondary)' }}
                >
                  <img src={url} alt={`Image ${i + 1}`} className={`w-full h-full object-cover ${isUnused ? 'opacity-45' : ''}`} />
                  {isUnused && (
                    <span className="absolute inset-x-1 top-1 rounded bg-black/60 text-white text-[10px] text-center px-1 py-0.5">
                      Unused
                    </span>
                  )}
                  <button
                    onClick={(e) => { e.stopPropagation(); removeFile(i); }}
                    className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
                    title="Remove"
                  >
                    ×
                  </button>
                  <span className="absolute bottom-0.5 left-0.5 bg-black/50 text-white text-[10px] px-1 rounded">
                    {i + 1}
                  </span>
                </div>
              );
            })}
          </div>

          <button
            onClick={openAddImagesDialog}
            className="px-4 py-2 text-sm rounded-lg border transition-colors"
            style={{
              borderColor: 'var(--border-primary)',
              color: 'var(--text-secondary)',
              backgroundColor: 'var(--bg-secondary)',
            }}
          >
            {t?.tools.collage?.addImages ?? '+ Add Images'}
          </button>

          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
              {t?.tools.collage?.templateLabel ?? 'Template'}
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
              {COLLAGE_TEMPLATES.map((tmpl) => {
                const isActive = templateId === tmpl.id;
                const previewRows = tmpl.id === 'custom' ? customRows : tmpl.rows;
                const previewCols = tmpl.id === 'custom' ? customCols : tmpl.cols;

                return (
                  <button
                    key={tmpl.id}
                    onClick={() => setTemplateId(tmpl.id)}
                    aria-pressed={isActive}
                    className={`rounded-xl border p-3 text-left transition-all ${
                      isActive
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300'
                        : 'hover:border-gray-400'
                    }`}
                    style={{
                      borderColor: isActive ? undefined : 'var(--border-primary)',
                      color: isActive ? undefined : 'var(--text-primary)',
                      backgroundColor: isActive ? undefined : 'var(--bg-card)',
                    }}
                  >
                    <div
                      className="grid gap-0.5 mb-2 w-12 h-9"
                      style={{
                        gridTemplateColumns: `repeat(${previewCols}, minmax(0, 1fr))`,
                        gridTemplateRows: `repeat(${previewRows}, minmax(0, 1fr))`,
                      }}
                    >
                      {Array.from({ length: previewRows * previewCols }).map((_, i) => (
                        <span
                          key={i}
                          className="rounded-sm"
                          style={{ backgroundColor: isActive ? 'currentColor' : 'var(--border-primary)' }}
                        />
                      ))}
                    </div>
                    <span className="block text-sm font-medium">{tmpl.label}</span>
                    <span className="block text-xs mt-0.5" style={{ color: isActive ? undefined : 'var(--text-tertiary)' }}>
                      {previewCols}×{previewRows}
                    </span>
                  </button>
                );
              })}
            </div>

            {templateId === 'custom' && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-3 p-3 rounded-xl" style={{ backgroundColor: 'var(--bg-secondary)' }}>
                <div>
                  <label className="block text-xs font-medium mb-1" style={{ color: 'var(--text-secondary)' }}>
                    Rows
                  </label>
                  <select
                    value={customRows}
                    onChange={(e) => setCustomRows(Number(e.target.value))}
                    className="w-full rounded-lg border px-3 py-2 text-sm"
                    style={{
                      borderColor: 'var(--border-primary)',
                      backgroundColor: 'var(--bg-card)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {CUSTOM_SIZE_OPTIONS.map((value) => <option key={value} value={value}>{value}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1" style={{ color: 'var(--text-secondary)' }}>
                    Columns
                  </label>
                  <select
                    value={customCols}
                    onChange={(e) => setCustomCols(Number(e.target.value))}
                    className="w-full rounded-lg border px-3 py-2 text-sm"
                    style={{
                      borderColor: 'var(--border-primary)',
                      backgroundColor: 'var(--bg-card)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {CUSTOM_SIZE_OPTIONS.map((value) => <option key={value} value={value}>{value}</option>)}
                  </select>
                </div>
                <div className="col-span-2 sm:col-span-1 flex items-end text-xs" style={{ color: 'var(--text-tertiary)' }}>
                  {capacity} images
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl" style={{ backgroundColor: 'var(--bg-secondary)' }}>
            <div>
              <label className="block text-xs font-medium mb-1" style={{ color: 'var(--text-secondary)' }}>
                {t?.tools.collage?.spacingLabel ?? 'Spacing'}: {spacing}px
              </label>
              <input
                type="range"
                min={0}
                max={40}
                value={spacing}
                onChange={(e) => setSpacing(Number(e.target.value))}
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-xs font-medium mb-1" style={{ color: 'var(--text-secondary)' }}>
                {t?.tools.collage?.bgColorLabel ?? 'Background'}
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="w-8 h-8 rounded cursor-pointer border"
                  style={{ borderColor: 'var(--border-primary)' }}
                />
                <div className="flex flex-wrap gap-1">
                  {COLOR_PRESETS.slice(0, 8).map((color) => (
                    <button
                      key={color}
                      onClick={() => setBgColor(color)}
                      className={`w-5 h-5 rounded-full border-2 transition-all ${
                        bgColor === color ? 'border-blue-500 scale-110' : 'border-transparent'
                      }`}
                      style={{ backgroundColor: color }}
                      aria-label={`Set background ${color}`}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium mb-1" style={{ color: 'var(--text-secondary)' }}>
                {t?.toolPage.formatOutput ?? 'Export Format'}
              </label>
              <select
                value={exportFormat}
                onChange={(e) => setExportFormat(e.target.value as ImageFormat)}
                className="w-full rounded-lg border px-3 py-2 text-sm"
                style={{
                  borderColor: 'var(--border-primary)',
                  backgroundColor: 'var(--bg-card)',
                  color: 'var(--text-primary)',
                }}
              >
                <option value="image/png">PNG</option>
                <option value="image/jpeg">JPG</option>
                <option value="image/webp">WebP</option>
              </select>
            </div>
          </div>

          <div
            className="rounded-xl overflow-hidden border flex items-center justify-center min-h-[200px]"
            style={{
              borderColor: 'var(--border-primary)',
              backgroundColor: bgColor,
            }}
          >
            <canvas
              ref={previewCanvasRef}
              className="max-w-full h-auto"
              style={{ maxHeight: 500 }}
            />
            {drawFiles.length === 0 && (
              <p className="text-sm py-12" style={{ color: 'var(--text-tertiary)' }}>
                {t?.tools.collage?.noImagesLabel ?? 'Add images to see preview'}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {isGenerating ? (
              <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                {t?.common.processing ?? 'Generating...'}
              </span>
            ) : (
              resultBlob && (
                <DownloadButton
                  blob={resultBlob}
                  filename={`collage-${activeLayout.id}-${activeLayout.cols}x${activeLayout.rows}.${fileExtension}`}
                  label={t?.common.downloadBtn ?? 'Download'}
                />
              )
            )}
            {resultBlob && (
              <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
                {formatFileSize(resultBlob.size)}
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
