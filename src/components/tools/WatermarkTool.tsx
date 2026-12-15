
  'use client';

  import { useState, useCallback, useEffect, useRef } from 'react';
  import { FileDropzone } from '@/components/ui/FileDropzone';
  import { DownloadButton } from '@/components/ui/DownloadButton';
  import { ProgressBar } from '@/components/ui/progress-bar';
  import { formatFileSize, type ImageFormat } from '@/lib/canvas-utils';
  import { downloadAsZip } from '@/lib/zip';
  import type { Translations } from '@/i18n';

  const POSITIONS = [
    { key: 'topLeft' as const, x: 0, y: 0 },
    { key: 'topCenter' as const, x: 0.5, y: 0 },
    { key: 'topRight' as const, x: 1, y: 0 },
    { key: 'centerLeft' as const, x: 0, y: 0.5 },
    { key: 'center' as const, x: 0.5, y: 0.5 },
    { key: 'centerRight' as const, x: 1, y: 0.5 },
    { key: 'bottomLeft' as const, x: 0, y: 1 },
    { key: 'bottomCenter' as const, x: 0.5, y: 1 },
    { key: 'bottomRight' as const, x: 1, y: 1 },
  ];

  interface WatermarkLayer {
    id: string;
    text: string;
    fontSize: number;
    opacity: number;
    color: string;
    rotation: number;
    tile: boolean;
    posX: number;
    posY: number;
  }

  function drawWatermark(ctx: CanvasRenderingContext2D, cw: number, ch: number, layer: WatermarkLayer) {
    ctx.save();
    ctx.globalAlpha = layer.opacity / 100;
    const font = `${layer.fontSize}px sans-serif`;
    ctx.font = font;
    ctx.fillStyle = layer.color;
    const needsOutline = layer.color === '#ffffff' || layer.color === '#fff' || layer.color === 'white';
    if (needsOutline) {
      ctx.strokeStyle = 'rgba(0,0,0,0.5)';
      ctx.lineWidth = 2;
    }
    const metrics = ctx.measureText(layer.text);
    const textWidth = metrics.width;
    const textHeight = layer.fontSize * 1.2;
    const halfW = textWidth / 2;
    const halfH = textHeight / 2;
    const pad = 10;
    const minX = halfW + pad;
    const maxX = cw - halfW - pad;
    const minY = halfH + pad;
    const maxY = ch - halfH - pad;
    const px = Math.max(minX, Math.min(maxX, layer.posX * cw));
    const py = Math.max(minY, Math.min(maxY, layer.posY * ch));
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    if (layer.tile) {
      const stepX = Math.max(textWidth, layer.fontSize * 5);
      const stepY = Math.max(textHeight * 2, layer.fontSize * 2);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.translate(px, py);
      ctx.rotate((layer.rotation * Math.PI) / 180);
      for (let y = -ch * 1.5; y < ch * 1.5; y += stepY) {
        for (let x = -cw * 1.5; x < cw * 1.5; x += stepX) {
          if (needsOutline) ctx.strokeText(layer.text, x, y);
          ctx.fillText(layer.text, x, y);
        }
      }
    } else {
      ctx.translate(px, py);
      ctx.rotate((layer.rotation * Math.PI) / 180);
      if (needsOutline) ctx.strokeText(layer.text, 0, 0);
      ctx.fillText(layer.text, 0, 0);
    }
    ctx.restore();
  }

  function getPositionLabel(t: Translations | undefined, key: string): string {
    if (!t?.tools.watermark.positions) return key;
    const map = t.tools.watermark.positions as Record<string, string>;
    return map[key] || key;
  }

  let layerCounter = 0;
  function createLayer(): WatermarkLayer {
    layerCounter++;
    return { id: String(layerCounter), text: '© Watermark', fontSize: 24, opacity: 40, color: '#ffffff', rotation: 0, tile: false, posX: 0.95, posY: 0.95 };
  }

  export function WatermarkTool({ t }: { t?: Translations } = {}) {
    const [files, setFiles] = useState<File[]>([]);
    const [results, setResults] = useState<{ blob: Blob; name: string }[]>([]);
    const [processing, setProcessing] = useState(false);
    const [progress, setProgress] = useState(0);
    const [selectedIdx, setSelectedIdx] = useState(0);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [layers, setLayers] = useState<WatermarkLayer[]>([createLayer()]);
    const [activeLayerId, setActiveLayerId] = useState<string>('1');
    const [format, setFormat] = useState<ImageFormat>('image/png');
    const [isDragging, setIsDragging] = useState(false);

    const previewTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const processTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const fileImagesRef = useRef<Map<number, HTMLImageElement>>(new Map());
    const abortRef = useRef(false);
    const previewContainerRef = useRef<HTMLDivElement>(null);

    const selectedFile = files[selectedIdx] || null;
    const activeLayer = layers.find((l) => l.id === activeLayerId) || layers[0];

    const handleFilesSelected = useCallback((nextFiles: File[]) => {
      fileImagesRef.current = new Map();
      setFiles(nextFiles);
      setSelectedIdx(0);
      setResults([]);
      setProgress(0);
      setPreviewUrl(null);
    }, []);

    const updateLayer = useCallback((id: string, patch: Partial<WatermarkLayer>) => {
      setLayers((prev) => prev.map((l) => (l.id === id ? { ...l, ...patch } : l)));
    }, []);

    const addLayer = useCallback(() => {
      const newLayer = createLayer();
      newLayer.posX = Math.min(0.95, newLayer.posX - layers.length * 0.05);
      setLayers((prev) => [...prev, newLayer]);
      setActiveLayerId(newLayer.id);
    }, [layers.length]);

    const removeLayer = useCallback((id: string) => {
      setLayers((prev) => { const next = prev.filter((l) => l.id !== id); if (next.length === 0) return [createLayer()]; return next; });
      setActiveLayerId((prev) => { if (prev === id) return layers.find((l) => l.id !== id)?.id || '1'; return prev; });
    }, [layers]);

    // Real-time canvas preview with debounce
    useEffect(() => {
      if (!selectedFile) return;
      if (previewTimeoutRef.current) clearTimeout(previewTimeoutRef.current);
      previewTimeoutRef.current = setTimeout(async () => {
        try {
          let img = fileImagesRef.current.get(selectedIdx);
          if (!img) {
            img = await new Promise<HTMLImageElement>((resolve, reject) => {
              const i = new Image(); i.onload = () => resolve(i); i.onerror = reject; i.src = URL.createObjectURL(selectedFile);
            });
            fileImagesRef.current.set(selectedIdx, img);
          }
          const MAX_PREVIEW = 600;
          let pw = img.naturalWidth, ph = img.naturalHeight;
          if (pw > MAX_PREVIEW || ph > MAX_PREVIEW) {
            const s = Math.min(MAX_PREVIEW / pw, MAX_PREVIEW / ph);
            pw = Math.round(pw * s); ph = Math.round(ph * s);
          }
          const canvas = document.createElement('canvas');
          canvas.width = pw; canvas.height = ph;
          const ctx = canvas.getContext('2d')!;
          ctx.drawImage(img, 0, 0, pw, ph);
          for (const layer of layers) drawWatermark(ctx, pw, ph, layer);
          setPreviewUrl(canvas.toDataURL());
        } catch { /* silent */ }
      }, 200);
      return () => { if (previewTimeoutRef.current) clearTimeout(previewTimeoutRef.current); };
    }, [selectedFile, selectedIdx, layers]);

    // Auto-process full-resolution with debounce
    useEffect(() => {
      if (files.length === 0) return;
      if (processTimeoutRef.current) clearTimeout(processTimeoutRef.current);
      processTimeoutRef.current = setTimeout(async () => {
        abortRef.current = false;
        setProcessing(true);
        setProgress(0);
        setResults([]);
        const res: { blob: Blob; name: string }[] = [];
        for (let i = 0; i < files.length; i++) {
          if (abortRef.current) break;
          const file = files[i];
          const img = await new Promise<HTMLImageElement>((resolve, reject) => {
            const i2 = new Image(); i2.onload = () => resolve(i2); i2.onerror = reject; i2.src = URL.createObjectURL(file);
          });
          const canvas = document.createElement('canvas');
          canvas.width = img.naturalWidth; canvas.height = img.naturalHeight;
          const ctx = canvas.getContext('2d')!;
          ctx.drawImage(img, 0, 0);
          for (const layer of layers) drawWatermark(ctx, canvas.width, canvas.height, layer);
          const blob = await new Promise<Blob>((resolve) => { canvas.toBlob((b) => resolve(b!), format, 0.92); });
          res.push({ blob, name: `wm-${file.name}` });
          setProgress(Math.round(((i + 1) / files.length) * 100));
        }
        setResults(res);
        setProcessing(false);
      }, 500);
      return () => { if (processTimeoutRef.current) clearTimeout(processTimeoutRef.current); abortRef.current = true; };
    }, [files, layers, format]);

    // Drag handlers for interactive watermark positioning
    const applyPointerPosition = useCallback((e: React.MouseEvent) => {
      const container = previewContainerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      updateLayer(activeLayerId, { posX: Math.max(0, Math.min(1, x)), posY: Math.max(0, Math.min(1, y)) });
    }, [activeLayerId, updateLayer]);

    const handlePreviewMouseDown = useCallback((e: React.MouseEvent) => {
      setIsDragging(true);
      applyPointerPosition(e);
    }, [applyPointerPosition]);

    const handlePreviewMouseMove = useCallback((e: React.MouseEvent) => {
      if (!isDragging) return;
      applyPointerPosition(e);
    }, [isDragging, applyPointerPosition]);

    const handlePreviewMouseUp = useCallback(() => { setIsDragging(false); }, []);

    const snapPosition = useCallback((x: number, y: number) => { updateLayer(activeLayerId, { posX: x, posY: y }); }, [activeLayerId, updateLayer]);

    const handleClear = useCallback(() => { abortRef.current = true; setFiles([]); setResults([]); setPreviewUrl(null); fileImagesRef.current = new Map(); }, []);

    const downloadAll = useCallback(async () => { await downloadAsZip(results.map((r) => ({ name: r.name, blob: r.blob })), 'watermarked-images.zip'); }, [results]);

    return (
      <div className="space-y-6">
        {files.length === 0 && (
          <FileDropzone onFilesSelected={handleFilesSelected} t={t} accept="image/*" multiple />
        )}
        {files.length > 0 && (
          <div className="space-y-4">
            {/* Top bar */}
            <div className="flex items-center justify-between">
              <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                {String(files.length)} {t?.tools.watermark.imagesLoaded ?? 'image(s) loaded'}
              </span>
              <button onClick={handleClear} className="text-sm hover:underline" style={{ color: 'var(--accent-blue)' }}>
                {t?.tools.watermark.clearAll ?? '← Clear'}
              </button>
            </div>

            {/* File thumbnails */}
            {files.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-2">
                {files.map((f, idx) => (
                  <button key={idx} onClick={() => setSelectedIdx(idx)}
                    className="relative flex-shrink-0 w-16 h-16 rounded-lg border-2 overflow-hidden transition-all"
                    style={{ borderColor: idx === selectedIdx ? 'var(--accent, #3b82f6)' : 'var(--border-primary)', opacity: idx === selectedIdx ? 1 : 0.6 }}>
                    <img src={URL.createObjectURL(f)} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Main grid: Controls + Preview */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left: Controls */}
              <div className="lg:col-span-1 space-y-4">
                {/* Layer tabs */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium uppercase tracking-wide" style={{ color: 'var(--text-secondary)' }}>
                      {t?.tools.watermark.fontSizeLabel ?? 'Layers'}
                    </span>
                    <button onClick={addLayer} className="text-xs font-medium hover:underline" style={{ color: 'var(--accent-blue)' }}>
                      + {t?.tools.watermark.addLayer ?? 'Add'}
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {layers.map((l) => (
                      <button key={l.id} onClick={() => setActiveLayerId(l.id)}
                        className="px-2.5 py-1 text-xs rounded-lg border transition-all"
                        style={{
                          borderColor: l.id === activeLayerId ? 'var(--accent, #3b82f6)' : 'var(--border-primary)',
                          backgroundColor: l.id === activeLayerId ? 'var(--accent, #3b82f6)' : 'transparent',
                          color: l.id === activeLayerId ? '#fff' : 'var(--text-primary)',
                        }}>
                        {l.text || `#${l.id}`}
                        {layers.length > 1 && l.id === activeLayerId && (
                          <span onClick={(e) => { e.stopPropagation(); removeLayer(l.id); }} className="ml-1.5 opacity-70 hover:opacity-100">×</span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Text input */}
                <div className="space-y-1.5">
                  <label className="text-xs font-medium uppercase tracking-wide" style={{ color: 'var(--text-secondary)' }}>
                    {t?.tools.watermark.watermarkText ?? 'Watermark Text'}
                  </label>
                  <input value={activeLayer.text} onChange={(e) => updateLayer(activeLayerId, { text: e.target.value })}
                    className="w-full rounded-lg border px-3 py-2 text-sm"
                    style={{ backgroundColor: 'var(--bg-input)', color: 'var(--text-primary)', borderColor: 'var(--border-primary)' }} />
                </div>

                {/* Font size + Opacity */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium uppercase tracking-wide" style={{ color: 'var(--text-secondary)' }}>
                      {t?.tools.watermark.fontSizeLabel ?? 'Font Size'}
                    </label>
                    <input type="number" value={activeLayer.fontSize} onChange={(e) => updateLayer(activeLayerId, { fontSize: Number(e.target.value) })}
                      className="w-full rounded-lg border px-3 py-2 text-sm"
                      style={{ backgroundColor: 'var(--bg-input)', color: 'var(--text-primary)', borderColor: 'var(--border-primary)' }}
                      min={8} max={200} />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium uppercase tracking-wide" style={{ color: 'var(--text-secondary)' }}>
                      {t?.tools.watermark.opacityLabel ?? 'Opacity'}
                    </label>
                    <div className="flex items-center gap-2">
                      <input type="range" min={5} max={100} value={activeLayer.opacity}
                        onChange={(e) => updateLayer(activeLayerId, { opacity: Number(e.target.value) })}
                        className="flex-1" />
                      <span className="text-xs w-8 font-mono" style={{ color: 'var(--text-secondary)' }}>{activeLayer.opacity}%</span>
                    </div>
                  </div>
                </div>

                {/* Color + Rotation */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium uppercase tracking-wide" style={{ color: 'var(--text-secondary)' }}>
                      {t?.tools.watermark.colorLabel ?? 'Color'}
                    </label>
                    <input type="color" value={activeLayer.color} onChange={(e) => updateLayer(activeLayerId, { color: e.target.value })}
                      className="w-full h-9 rounded-lg border cursor-pointer"
                      style={{ backgroundColor: 'var(--bg-input)', borderColor: 'var(--border-primary)' }} />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium uppercase tracking-wide" style={{ color: 'var(--text-secondary)' }}>
                      {t?.tools.watermark.rotationLabel ?? 'Rotation'}
                    </label>
                    <input type="number" value={activeLayer.rotation} onChange={(e) => updateLayer(activeLayerId, { rotation: Number(e.target.value) })}
                      className="w-full rounded-lg border px-3 py-2 text-sm"
                      style={{ backgroundColor: 'var(--bg-input)', color: 'var(--text-primary)', borderColor: 'var(--border-primary)' }}
                      min={-180} max={180} />
                  </div>
                </div>

                {/* Tile toggle */}
                <label className="flex items-center gap-2 text-sm cursor-pointer" style={{ color: 'var(--text-primary)' }}>
                  <input type="checkbox" checked={activeLayer.tile}
                    onChange={(e) => updateLayer(activeLayerId, { tile: e.target.checked })}
                    className="rounded" />
                  {t?.tools.watermark.tileLabel ?? 'Tile'}
                </label>

                {/* Format selector */}
                <div className="space-y-1.5">
                  <label className="text-xs font-medium uppercase tracking-wide" style={{ color: 'var(--text-secondary)' }}>
                    {t?.tools.watermark.positionLabel ?? 'Format'}
                  </label>
                  <select value={format} onChange={(e) => setFormat(e.target.value as ImageFormat)}
                    className="w-full rounded-lg border px-3 py-2 text-sm"
                    style={{ backgroundColor: 'var(--bg-input)', color: 'var(--text-primary)', borderColor: 'var(--border-primary)' }}>
                    <option value="image/png">PNG</option>
                    <option value="image/jpeg">JPG</option>
                    <option value="image/webp">WebP</option>
                  </select>
                </div>
              </div>

              {/* Right: Preview with drag position */}
              <div className="lg:col-span-2 space-y-4">
                <div ref={previewContainerRef}
                  onMouseDown={handlePreviewMouseDown} onMouseMove={handlePreviewMouseMove}
                  onMouseUp={handlePreviewMouseUp} onMouseLeave={handlePreviewMouseUp}
                  className="relative w-full rounded-xl overflow-hidden border cursor-crosshair"
                  style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-primary)', minHeight: 300 }}>
                  {previewUrl ? (
                    <img src={previewUrl} alt="Preview" className="w-full h-auto" draggable={false} />
                  ) : (
                    <div className="flex items-center justify-center h-64 text-sm" style={{ color: 'var(--text-tertiary)' }}>
                      {t?.common.loading ?? 'Loading preview...'}
                    </div>
                  )}
                </div>

                {/* Position presets */}
                <div>
                  <div className="text-xs font-medium uppercase tracking-wide mb-2" style={{ color: 'var(--text-secondary)' }}>
                    {t?.tools.watermark.positionLabel ?? 'Position'}
                  </div>
                  <div className="grid grid-cols-3 gap-1">
                    {POSITIONS.map((p) => (
                      <button key={p.key} onClick={() => snapPosition(p.x, p.y)}
                        className="text-xs py-1.5 rounded-md border transition-all"
                        style={{
                          borderColor: activeLayer.posX === p.x && activeLayer.posY === p.y ? 'var(--accent, #3b82f6)' : 'var(--border-primary)',
                          backgroundColor: activeLayer.posX === p.x && activeLayer.posY === p.y ? 'rgba(59,130,246,0.1)' : 'transparent',
                          color: 'var(--text-primary)',
                        }}>
                        {getPositionLabel(t, p.key)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Progress bar */}
            {processing && (
              <ProgressBar value={progress} label={t?.tools.watermark.processing ?? 'Processing...'} />
            )}

            {/* Results */}
            {results.length > 0 && (
              <div className="space-y-3">
                <div className="flex flex-wrap gap-3">
                  {results.map((r, i) => (
                    <DownloadButton key={i} blob={r.blob} filename={r.name}
                      label={`${t?.tools.watermark.downloadBtn ?? 'Download'} #${i + 1}`} />
                  ))}
                  {results.length > 1 && (
                    <button onClick={downloadAll}
                      className="px-4 py-2 rounded-xl bg-green-600 text-white text-sm font-medium hover:bg-green-700">
                      {t?.tools.watermark.downloadAll ?? 'Download All (ZIP)'}
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }