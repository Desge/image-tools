'use client';

import { useState, useCallback, useRef, useEffect, useMemo } from 'react';
import type { Translations } from '@/i18n';

// ─── Default SVG template ───────────────────────────────────────────────────
const DEFAULT_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
  <rect x="50" y="50" width="100" height="80" fill="#3b82f6" rx="8" />
  <circle cx="250" cy="120" r="50" fill="#ef4444" />
  <line x1="50" y1="200" x2="350" y2="200" stroke="#22c55e" stroke-width="4" />
</svg>`;

// ─── Shape presets ──────────────────────────────────────────────────────────
type ShapeType = 'rect' | 'circle' | 'line' | 'ellipse' | 'path' | 'text' | 'image';

interface ShapePreset {
  label: string;
  svg: string;
}

const SHAPES: Record<ShapeType, ShapePreset> = {
  rect: {
    label: 'Rectangle',
    svg: `<rect x="50" y="50" width="120" height="80" fill="#3b82f6" rx="8" stroke="#1e40af" stroke-width="2" />`,
  },
  circle: {
    label: 'Circle',
    svg: `<circle cx="200" cy="150" r="60" fill="#ef4444" stroke="#991b1b" stroke-width="2" />`,
  },
  line: {
    label: 'Line',
    svg: `<line x1="50" y1="200" x2="350" y2="100" stroke="#22c55e" stroke-width="4" stroke-linecap="round" />`,
  },
  ellipse: {
    label: 'Ellipse',
    svg: `<ellipse cx="200" cy="150" rx="100" ry="60" fill="#a855f7" stroke="#6b21a8" stroke-width="2" />`,
  },
  path: {
    label: 'Path',
    svg: `<path d="M200 50 L300 200 L100 200 Z" fill="#f59e0b" stroke="#b45309" stroke-width="2" stroke-linejoin="round" />`,
  },
  text: {
    label: 'Text',
    svg: `<text x="200" y="160" font-family="Arial, sans-serif" font-size="32" fill="#1f2937" text-anchor="middle" font-weight="bold">Hello SVG</text>`,
  },
  image: {
    label: 'Image',
    svg: `<image x="50" y="50" width="120" height="90" href="" />`,
  },
};

// ─── Color palette ──────────────────────────────────────────────────────────
const COLORS = [
  '#3b82f6', '#ef4444', '#22c55e', '#f59e0b', '#a855f7',
  '#06b6d4', '#ec4899', '#84cc16', '#f97316', '#6366f1',
  '#1e293b', '#64748b', '#000000', '#ffffff', '#d1d5db',
];

// ─── Draggable SVG element metadata ─────────────────────────────────────────
interface DragState {
  elIndex: number;       // child index within <svg>
  startX: number;
  startY: number;
  origAttrs: Record<string, number>;
}

interface SelectedEl {
  index: number;
  tag: string;
}

// ─── Helper: indent SVG nicely ──────────────────────────────────────────────
const INLINE_TAGS = new Set(['text', 'tspan', 'title', 'desc', 'metadata']);

function formatSvg(xml: string): string {
  let indent = 0;
  const lines: string[] = [];
  const raw = xml.replace(/>\s*</g, '>\n<').split('\n');
  for (const line of raw) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    if (trimmed.startsWith('<!--') || trimmed.startsWith('<?') || trimmed.startsWith('<![CDATA[')) {
      lines.push('  '.repeat(indent) + trimmed);
      continue;
    }
    if (trimmed.startsWith('</')) {
      indent = Math.max(0, indent - 1);
      lines.push('  '.repeat(indent) + trimmed);
      continue;
    }
    const tagMatch = trimmed.match(/^<([a-zA-Z][a-zA-Z0-9]*)/);
    const tagName = tagMatch ? tagMatch[1] : '';
    const hasInlineClose = tagName && INLINE_TAGS.has(tagName) && trimmed.includes(`</${tagName}>`);
    lines.push('  '.repeat(indent) + trimmed);
    if (!trimmed.endsWith('/>') && !hasInlineClose && !trimmed.startsWith('<!')) {
      indent++;
    }
  }
  return lines.join('\n');
}

function compactSvg(xml: string): string {
  return xml
    .replace(/>\s+</g, '><')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

// ─── Helper: svg string → data URL ──────────────────────────────────────────
function svgToDataUrl(svg: string): string {
  const encoded = encodeURIComponent(svg)
    .replace(/'/g, '%27')
    .replace(/"/g, '%22');
  return `data:image/svg+xml;charset=utf-8,${encoded}`;
}

// ─── Helper: svg string → blob URL ──────────────────────────────────────────
function svgToBlobUrl(svg: string): string {
  const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
  return URL.createObjectURL(blob);
}

// ─── Helper: svg → PNG blob ─────────────────────────────────────────────────
async function svgToPngBlob(svg: string, width = 800): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = svgToBlobUrl(svg);
    img.onload = () => {
      const scale = width / img.naturalWidth || 1;
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = Math.round(img.naturalHeight * scale);
      const ctx = canvas.getContext('2d')!;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      canvas.toBlob((blob) => {
        if (blob) resolve(blob);
        else reject(new Error('PNG export failed'));
      }, 'image/png');
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Failed to render SVG for PNG export'));
    };
    img.src = url;
  });
}

// ─── Helper: download file ──────────────────────────────────────────────────
function downloadFile(content: string | Blob, filename: string, mime?: string) {
  let url: string;
  if (typeof content === 'string') {
    const blob = new Blob([content], { type: mime || 'text/plain' });
    url = URL.createObjectURL(blob);
  } else {
    url = URL.createObjectURL(content);
  }
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// ─── Helper: file → base64 data URL ─────────────────────────────────────────
function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// ─── Helper: parse position attrs for drag ──────────────────────────────────
function getPosAttrs(tag: string): { x: string[]; y: string[] } {
  switch (tag) {
    case 'circle':
      return { x: ['cx'], y: ['cy'] };
    case 'ellipse':
      return { x: ['cx'], y: ['cy'] };
    case 'line':
      return { x: ['x1', 'x2'], y: ['y1', 'y2'] };
    default:
      return { x: ['x'], y: ['y'] };
  }
}

function escapeXmlText(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function sanitizeSvgDoc(doc: Document) {
  doc.querySelectorAll('script, foreignObject').forEach((node) => node.remove());
  doc.querySelectorAll('*').forEach((node) => {
    for (const attr of Array.from(node.attributes)) {
      if (attr.name.toLowerCase().startsWith('on')) node.removeAttribute(attr.name);
      if ((attr.name === 'href' || attr.name.endsWith(':href')) && /^\s*javascript:/i.test(attr.value)) {
        node.removeAttribute(attr.name);
      }
    }
  });
}

// ─── SVG Editor Component ───────────────────────────────────────────────────
export function SvgEditor({ t }: { t?: Translations } = {}) {
  const [svgCode, setSvgCode] = useState(DEFAULT_SVG);
  const [error, setError] = useState('');
  const [fillColor, setFillColor] = useState('#3b82f6');
  const [strokeColor, setStrokeColor] = useState('#1e293b');
  const [strokeWidth, setStrokeWidth] = useState(2);
  const [showColors, setShowColors] = useState(false);
  const [colorTarget, setColorTarget] = useState<'fill' | 'stroke'>('fill');
  const [exporting, setExporting] = useState(false);
  const [pngWidth, setPngWidth] = useState(800);
  const [selectedShape, setSelectedShape] = useState<ShapeType | null>(null);

  // ─── Interactive state ──────────────────────────────────────────────────
  const [selectedEl, setSelectedEl] = useState<SelectedEl | null>(null);
  const [customText, setCustomText] = useState('Hello SVG');
  const [customFontSize, setCustomFontSize] = useState(32);
  const [customFontFamily, setCustomFontFamily] = useState('Arial, sans-serif');
  const [customTextAnchor, setCustomTextAnchor] = useState<'start' | 'middle' | 'end'>('middle');
  const [customFontWeight, setCustomFontWeight] = useState<'normal' | 'bold'>('bold');
  const [customFontStyle, setCustomFontStyle] = useState<'normal' | 'italic'>('normal');
  const [insertedImageUrl, setInsertedImageUrl] = useState('');
  const dragRef = useRef<DragState | null>(null);
  const inlineSvgRef = useRef<SVGSVGElement | null>(null);
  const codeUpdatedByDrag = useRef(false);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  const validationError = useMemo(() => {
    if (!svgCode.includes('<svg') || !svgCode.includes('</svg>')) return 'Invalid SVG: missing <svg> tags';
    return error;
  }, [svgCode, error]);

  const previewUrl = useMemo(() => {
    if (validationError) return '';
    try {
      return svgToDataUrl(svgCode);
    } catch {
      return '';
    }
  }, [svgCode, validationError]);

  // Clear selection when code changes externally
  useEffect(() => {
    if (codeUpdatedByDrag.current) {
      codeUpdatedByDrag.current = false;
      return;
    }
    setSelectedEl(null);
  }, [svgCode]);

  // ─── Handle file upload ────────────────────────────────────────────────
  const handleUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.name.endsWith('.svg') && file.type !== 'image/svg+xml') {
      setError('Please select a valid SVG file');
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      const text = ev.target?.result as string;
      setSvgCode(text);
      setError('');
    };
    reader.onerror = () => setError('Failed to read file');
    reader.readAsText(file);
    e.target.value = '';
  }, []);

  // ─── Insert shape into SVG ──────────────────────────────────────────────
  const insertShape = useCallback((type: ShapeType, imageUrl?: string) => {
    const shapeData = SHAPES[type];
    if (!shapeData) return;

    const insertIdx = svgCode.lastIndexOf('</svg>');
    if (insertIdx === -1) return;

    let shapeSvg = shapeData.svg;
    const imageHref = imageUrl || insertedImageUrl;

    // Apply current colors
    if (type === 'rect' || type === 'circle' || type === 'ellipse') {
      shapeSvg = shapeSvg.replace(/fill="[^"]*"/, `fill="${fillColor}"`);
      shapeSvg = shapeSvg.replace(/stroke="[^"]*"/, `stroke="${strokeColor}"`);
      shapeSvg = shapeSvg.replace(/stroke-width="[^"]*"/, `stroke-width="${strokeWidth}"`);
    }
    if (type === 'line') {
      shapeSvg = shapeSvg.replace(/stroke="[^"]*"/, `stroke="${strokeColor}"`);
      shapeSvg = shapeSvg.replace(/stroke-width="[^"]*"/, `stroke-width="${strokeWidth}"`);
    }
    if (type === 'path') {
      shapeSvg = shapeSvg.replace(/fill="[^"]*"/, `fill="${fillColor}"`);
      shapeSvg = shapeSvg.replace(/stroke="[^"]*"/, `stroke="${strokeColor}"`);
      shapeSvg = shapeSvg.replace(/stroke-width="[^"]*"/, `stroke-width="${strokeWidth}"`);
    }
    if (type === 'text') {
      shapeSvg = `<text x="200" y="160" font-family="${customFontFamily}" font-size="${customFontSize}" fill="${fillColor}" text-anchor="${customTextAnchor}" font-weight="${customFontWeight}" font-style="${customFontStyle}">${escapeXmlText(customText || 'Text')}</text>`;
    }
    if (type === 'image' && imageHref) {
      shapeSvg = shapeSvg.replace(/href="[^"]*"/, `href="${imageHref}"`);
    }

    const newCode = svgCode.slice(0, insertIdx) + '  ' + shapeSvg + '\n' + svgCode.slice(insertIdx);
    setSvgCode(newCode);
    setSelectedShape(null);

    setTimeout(() => {
      if (textareaRef.current) {
        textareaRef.current.scrollTop = textareaRef.current.scrollHeight;
      }
    }, 50);
  }, [svgCode, fillColor, strokeColor, strokeWidth, customText, customFontSize, customFontFamily, customTextAnchor, customFontWeight, customFontStyle, insertedImageUrl]);

  // ─── Format / Compact buttons ──────────────────────────────────────────
  const handleFormat = useCallback(() => {
    try { setSvgCode(formatSvg(svgCode)); } catch { }
  }, [svgCode]);

  const handleCompact = useCallback(() => {
    try { setSvgCode(compactSvg(svgCode)); } catch { }
  }, [svgCode]);

  // ─── Export handlers ────────────────────────────────────────────────────
  const handleExportSvg = useCallback(() => {
    downloadFile(svgCode, 'image.svg', 'image/svg+xml');
  }, [svgCode]);

  const handleExportPng = useCallback(async () => {
    setExporting(true);
    try {
      const blob = await svgToPngBlob(svgCode, pngWidth);
      downloadFile(blob, 'image.png');
    } catch (e) {
      setError(`PNG export failed: ${e instanceof Error ? e.message : 'Unknown error'}`);
    } finally {
      setExporting(false);
    }
  }, [svgCode, pngWidth]);

  // ─── Handle image file for embedding ──────────────────────────────────────
  const handleImageFile = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return null;
    try {
      const dataUrl = await fileToDataUrl(file);
      setInsertedImageUrl(dataUrl);
      return dataUrl;
    } catch {
      setError('Failed to read image file');
      return null;
    } finally {
      e.target.value = '';
    }
  }, []);

  // ─── Update selected element's attributes ─────────────────────────────────
  const handleUpdateSelected = useCallback(() => {
    if (!selectedEl) return;
    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(svgCode, 'image/svg+xml');
      const svgEl = doc.querySelector('svg');
      if (!svgEl) return;
      const child = svgEl.children[selectedEl.index] as SVGTextElement | undefined;
      if (!child) return;
      const tag = child.tagName.toLowerCase();
      if (tag === 'text') {
        child.setAttribute('font-family', customFontFamily);
        child.setAttribute('font-size', String(customFontSize));
        child.setAttribute('fill', fillColor);
        child.setAttribute('text-anchor', customTextAnchor);
        child.setAttribute('font-weight', customFontWeight);
        child.setAttribute('font-style', customFontStyle);
        child.textContent = customText;
      } else {
        // Non-text elements: update fill/stroke
        if (child.hasAttribute('fill')) child.setAttribute('fill', fillColor);
        if (child.hasAttribute('stroke')) child.setAttribute('stroke', strokeColor);
        if (child.hasAttribute('stroke-width')) child.setAttribute('stroke-width', String(strokeWidth));
      }
      codeUpdatedByDrag.current = true;
      setSvgCode(svgEl.outerHTML);
    } catch { /* ignore parse errors */ }
  }, [selectedEl, svgCode, fillColor, strokeColor, strokeWidth, customFontFamily, customFontSize, customFontWeight, customFontStyle, customTextAnchor, customText]);

  // ─── Inline SVG: pointer events for select + drag ──────────────────────
  const handlePreviewPointerDown = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const svgEl = inlineSvgRef.current;
    if (!svgEl) return;

    const target = e.target as Element;
    const child = target.closest('svg > *') as SVGElement | null;
    if (!child || child.parentNode !== svgEl) {
      setSelectedEl(null);
      return;
    }

    const idx = Array.from(svgEl.children).indexOf(child);
    const tag = child.tagName.toLowerCase();
    setSelectedEl({ index: idx, tag });
    // Load text attrs into controls immediately (not in effect, per React 19 lint)
    if (tag === 'text') {
      const ff = child.getAttribute('font-family') || '';
      if (ff) setCustomFontFamily(ff);
      const fs = child.getAttribute('font-size');
      if (fs) setCustomFontSize(parseFloat(fs));
      const ta = child.getAttribute('text-anchor') as 'start' | 'middle' | 'end' | null;
      if (ta) setCustomTextAnchor(ta);
      const fw = child.getAttribute('font-weight') as 'normal' | 'bold' | null;
      if (fw) setCustomFontWeight(fw);
      const fst = child.getAttribute('font-style') as 'normal' | 'italic' | null;
      if (fst) setCustomFontStyle(fst);
      const fill = child.getAttribute('fill');
      if (fill) setFillColor(fill);
      const content = child.textContent || '';
      if (content) setCustomText(content);
    }

    const pt = svgEl.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const ctm = svgEl.getScreenCTM();
    if (!ctm) return;
    const svgPt = pt.matrixTransform(ctm.inverse());

    const posAttrs = getPosAttrs(tag);
    const origAttrs: Record<string, number> = {};
    for (const attr of [...posAttrs.x, ...posAttrs.y]) {
      const val = child.getAttribute(attr);
      if (val != null) origAttrs[attr] = parseFloat(val);
    }

    if (Object.keys(origAttrs).length === 0) return;

    dragRef.current = { elIndex: idx, startX: svgPt.x, startY: svgPt.y, origAttrs };
    e.currentTarget.setPointerCapture(e.pointerId);
  }, []);

  const handlePreviewPointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const svgEl = inlineSvgRef.current;
    if (!drag || !svgEl) return;

    const pt = svgEl.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const ctm = svgEl.getScreenCTM();
    if (!ctm) return;
    const svgPt = pt.matrixTransform(ctm.inverse());

    const dx = svgPt.x - drag.startX;
    const dy = svgPt.y - drag.startY;

    const child = svgEl.children[drag.elIndex];
    if (!child) return;

    const tag = child.tagName.toLowerCase();
    const posAttrs = getPosAttrs(tag);

    for (const attr of posAttrs.x) {
      const orig = drag.origAttrs[attr];
      if (orig != null) child.setAttribute(attr, String(orig + dx));
    }
    for (const attr of posAttrs.y) {
      const orig = drag.origAttrs[attr];
      if (orig != null) child.setAttribute(attr, String(orig + dy));
    }
  }, []);

  const handlePreviewPointerUp = useCallback(() => {
    const drag = dragRef.current;
    if (!drag) return;
    dragRef.current = null;

    const svgEl = inlineSvgRef.current;
    if (!svgEl) return;

    codeUpdatedByDrag.current = true;
    setSvgCode(svgEl.outerHTML);
  }, []);

  // ─── Delete selected element ────────────────────────────────────────────
  const handleDeleteSelected = useCallback(() => {
    if (!selectedEl) return;
    const parser = new DOMParser();
    const doc = parser.parseFromString(svgCode, 'image/svg+xml');
    sanitizeSvgDoc(doc);
    const svgEl = doc.querySelector('svg');
    if (!svgEl) return;
    const child = svgEl.children[selectedEl.index];
    if (child) {
      child.remove();
      codeUpdatedByDrag.current = true;
      setSvgCode(svgEl.outerHTML);
    }
    setSelectedEl(null);
  }, [selectedEl, svgCode]);

  // ─── Shape buttons ──────────────────────────────────────────────────────
  const shapeEntries = useMemo(() => Object.entries(SHAPES) as [ShapeType, ShapePreset][], []);

  // ─── Parse inline SVG from code for interactive preview ─────────────────
  const parsedInlineSvg = useMemo(() => {
    if (typeof window === 'undefined' || !svgCode.includes('<svg')) return null;
    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(svgCode, 'image/svg+xml');
      const parseError = doc.querySelector('parsererror');
      if (parseError) return null;
      sanitizeSvgDoc(doc);
      const svg = doc.querySelector('svg');
      return svg ? svg.outerHTML : null;
    } catch {
      return null;
    }
  }, [svgCode]);

  return (
    <div className="space-y-4">
      {/* Toolbar: Upload + Shapes + Export */}
      <div className="flex flex-wrap items-center gap-2 p-3 rounded-xl" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        {/* Upload SVG */}
        <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium cursor-pointer transition-colors hover:opacity-80"
          style={{ backgroundColor: 'var(--accent)', color: '#fff' }}>
          <span>📂</span>
          <span>{t?.tools?.svgEditor?.uploadLabel || 'Open SVG'}</span>
          <input type="file" accept=".svg" onChange={handleUpload} className="hidden" />
        </label>

        <div className="w-px h-6" style={{ backgroundColor: 'var(--border-primary)' }} />

        {/* Shape tools */}
        {shapeEntries.map(([type, preset]) => (
          <button
            key={type}
            onClick={() => {
              if (type === 'image' && !insertedImageUrl) {
                // Trigger image file picker
                document.getElementById('svg-editor-image-input')?.click();
                return;
              }
              insertShape(type);
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors hover:opacity-80"
            style={{
              backgroundColor: selectedShape === type ? 'var(--accent-light)' : 'var(--bg-primary)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-primary)',
            }}
            title={preset.label}
          >
            {type === 'rect' && '▬'}
            {type === 'circle' && '●'}
            {type === 'line' && '╱'}
            {type === 'ellipse' && '⬮'}
            {type === 'path' && '△'}
            {type === 'text' && 'T'}
            {type === 'image' && '🖼'}
            <span className="hidden sm:inline">{t?.tools?.svgEditor?.shapes?.[type] ?? preset.label}</span>
          </button>
        ))}

        {/* Hidden image file input */}
        <input
          id="svg-editor-image-input"
          type="file"
          accept="image/*"
          onChange={async (e) => {
            const dataUrl = await handleImageFile(e);
            if (dataUrl) insertShape('image', dataUrl);
          }}
          className="hidden"
        />

        {/* Format buttons */}
        <button
          onClick={handleFormat}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors hover:opacity-80"
          style={{
            backgroundColor: 'var(--bg-primary)',
            color: 'var(--text-primary)',
            border: '1px solid var(--border-primary)',
          }}
          title={t?.tools?.svgEditor?.formatBtn || 'Format'}
        >
          ✨ {t?.tools?.svgEditor?.formatBtn || 'Format'}
        </button>
        <button
          onClick={handleCompact}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors hover:opacity-80"
          style={{
            backgroundColor: 'var(--bg-primary)',
            color: 'var(--text-primary)',
            border: '1px solid var(--border-primary)',
          }}
          title={t?.tools?.svgEditor?.minify || 'Minify'}
        >
          📦 {t?.tools?.svgEditor?.minify || 'Minify'}
        </button>
      </div>

      {/* Color & Stroke toolbar */}
      <div className="flex flex-wrap items-center gap-3 p-3 rounded-xl" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        {/* Fill color */}
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
            {t?.tools?.svgEditor?.fillColor || 'Fill'}:
          </span>
          <button
            className="w-7 h-7 rounded-md border-2 transition-transform hover:scale-110"
            style={{
              backgroundColor: fillColor,
              borderColor: fillColor === '#ffffff' ? 'var(--border-primary)' : fillColor,
            }}
            onClick={() => { setColorTarget('fill'); setShowColors(true); }}
            aria-label="Select fill color"
          />
          <input
            type="color"
            value={fillColor}
            onChange={(e) => setFillColor(e.target.value)}
            className="w-7 h-7 p-0 border-0 cursor-pointer rounded"
          />
        </div>

        {/* Stroke color */}
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
            {t?.tools?.svgEditor?.strokeColor || 'Stroke'}:
          </span>
          <button
            className="w-7 h-7 rounded-md border-2 transition-transform hover:scale-110"
            style={{
              backgroundColor: strokeColor,
              borderColor: strokeColor === '#ffffff' ? 'var(--border-primary)' : strokeColor,
            }}
            onClick={() => { setColorTarget('stroke'); setShowColors(true); }}
            aria-label="Select stroke color"
          />
          <input
            type="color"
            value={strokeColor}
            onChange={(e) => setStrokeColor(e.target.value)}
            className="w-7 h-7 p-0 border-0 cursor-pointer rounded"
          />
        </div>

        {/* Stroke width */}
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
            {t?.tools?.svgEditor?.strokeWidth || 'Width'}:
          </span>
          <input
            type="number"
            min={0}
            max={20}
            value={strokeWidth}
            onChange={(e) => setStrokeWidth(Math.max(0, Math.min(20, Number(e.target.value) || 0)))}
            className="w-14 px-1.5 py-1 rounded text-xs text-center"
            style={{
              backgroundColor: 'var(--bg-primary)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-primary)',
            }}
          />
        </div>

        {/* Quick color palette */}
        {showColors && (
          <div className="flex items-center gap-1 flex-wrap">
            {COLORS.map((c) => (
              <button
                key={c}
                className="w-6 h-6 rounded-full border transition-transform hover:scale-125"
                style={{
                  backgroundColor: c,
                  borderColor: c === '#ffffff' ? 'var(--border-primary)' : c,
                  outline: (colorTarget === 'fill' ? fillColor : strokeColor) === c ? '2px solid var(--accent)' : 'none',
                  outlineOffset: '1px',
                }}
                onClick={() => {
                  if (colorTarget === 'fill') setFillColor(c);
                  else setStrokeColor(c);
                }}
                aria-label={`Color ${c}`}
              />
            ))}
            <button
              className="text-xs px-2 py-1 rounded"
              style={{ color: 'var(--text-tertiary)' }}
              onClick={() => setShowColors(false)}
            >
              ✕
            </button>
          </div>
        )}
      </div>

      {/* Text & Image toolbar */}
      <div className="grid gap-3 p-3 rounded-xl" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>{t?.tools?.svgEditor?.shapes?.text || 'Text'}</span>
          <input
            type="text"
            value={customText}
            onChange={(e) => setCustomText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') insertShape('text');
            }}
            placeholder="Enter text..."
            className="min-w-48 flex-1 px-2.5 py-1.5 rounded text-sm"
            style={{
              backgroundColor: 'var(--bg-primary)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-primary)',
            }}
          />
          <button
            onClick={() => insertShape('text')}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors hover:opacity-80"
            style={{ backgroundColor: 'var(--accent)', color: '#fff' }}
          >
            {t?.tools?.svgEditor?.addText || 'Add Text'}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={customFontFamily}
            onChange={(e) => setCustomFontFamily(e.target.value)}
            className="px-2 py-1 rounded text-xs"
            style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', border: '1px solid var(--border-primary)' }}
          >
            <option value="Arial, sans-serif">Arial</option>
            <option value="Inter, sans-serif">Inter</option>
            <option value="Georgia, serif">Georgia</option>
            <option value="Times New Roman, serif">Times</option>
            <option value="Courier New, monospace">Courier</option>
            <option value="Verdana, sans-serif">Verdana</option>
          </select>
          <input
            type="number"
            min={8}
            max={200}
            value={customFontSize}
            onChange={(e) => setCustomFontSize(Math.max(8, Math.min(200, Number(e.target.value) || 32)))}
            className="w-16 px-1.5 py-1 rounded text-xs text-center"
            style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', border: '1px solid var(--border-primary)' }}
            title="Font size"
          />
          <div className="inline-flex rounded-lg overflow-hidden" style={{ border: '1px solid var(--border-primary)' }}>
            {(['start', 'middle', 'end'] as const).map((anchor) => (
              <button
                key={anchor}
                onClick={() => setCustomTextAnchor(anchor)}
                className="px-2 py-1 text-xs font-medium"
                style={{
                  backgroundColor: customTextAnchor === anchor ? 'var(--accent)' : 'var(--bg-primary)',
                  color: customTextAnchor === anchor ? '#fff' : 'var(--text-primary)',
                }}
                title={anchor === 'start' ? 'Left align' : anchor === 'middle' ? 'Center align' : 'Right align'}
              >
                {anchor === 'start' ? 'L' : anchor === 'middle' ? 'C' : 'R'}
              </button>
            ))}
          </div>
          <button
            onClick={() => setCustomFontWeight((v) => v === 'bold' ? 'normal' : 'bold')}
            className="px-2 py-1 rounded text-xs font-bold"
            style={{
              backgroundColor: customFontWeight === 'bold' ? 'var(--accent)' : 'var(--bg-primary)',
              color: customFontWeight === 'bold' ? '#fff' : 'var(--text-primary)',
              border: '1px solid var(--border-primary)',
            }}
            title="Bold"
          >
            B
          </button>
          <button
            onClick={() => setCustomFontStyle((v) => v === 'italic' ? 'normal' : 'italic')}
            className="px-2 py-1 rounded text-xs italic"
            style={{
              backgroundColor: customFontStyle === 'italic' ? 'var(--accent)' : 'var(--bg-primary)',
              color: customFontStyle === 'italic' ? '#fff' : 'var(--text-primary)',
              border: '1px solid var(--border-primary)',
            }}
            title="Italic"
          >
            I
          </button>

          <div className="w-px h-6" style={{ backgroundColor: 'var(--border-primary)' }} />

          <label className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors hover:opacity-80"
            style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', border: '1px solid var(--border-primary)' }}>
            <span>🖼</span>
            <span>{t?.tools?.svgEditor?.addImage || 'Add Image'}</span>
            <input type="file" accept="image/*" onChange={async (e) => {
              const dataUrl = await handleImageFile(e);
              if (dataUrl) insertShape('image', dataUrl);
            }} className="hidden" />
          </label>
          {insertedImageUrl && (
            <span className="text-[10px] px-2 py-0.5 rounded" style={{ backgroundColor: 'var(--accent-light)', color: 'var(--text-primary)' }}>
              {t?.tools?.svgEditor?.imageLoaded || 'Image loaded'}
            </span>
          )}

          <div className="w-px h-6" style={{ backgroundColor: 'var(--border-primary)' }} />

          <button
            onClick={handleDeleteSelected}
            disabled={!selectedEl}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors hover:opacity-80 disabled:opacity-30"
            style={{
              backgroundColor: 'var(--bg-primary)',
              color: '#ef4444',
              border: '1px solid var(--border-primary)',
            }}
            title={t?.tools?.svgEditor?.deleteSelected || 'Delete selected'}
          >
            🗑 {t?.tools?.svgEditor?.deleteSelected || 'Delete'}
          </button>
          {selectedEl && (
            <>
              <button
                onClick={handleUpdateSelected}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors hover:opacity-80"
                style={{ backgroundColor: 'var(--accent)', color: '#fff' }}
                title="Apply current style to selected element"
              >
                {t?.tools?.svgEditor?.updateSelected || 'Update'}
              </button>
              <span className="text-[10px] px-2 py-0.5 rounded" style={{ backgroundColor: 'var(--accent-light)', color: 'var(--text-primary)' }}>
                &lt;{selectedEl.tag}&gt; #{selectedEl.index + 1}
              </span>
            </>
          )}
        </div>
      </div>

      {/* Main editor area: code left, preview right */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Code editor */}
        <div className="flex flex-col rounded-xl overflow-hidden" style={{ border: '1px solid var(--border-primary)', backgroundColor: 'var(--bg-secondary)' }}>
          <div className="flex items-center justify-between px-3 py-2 text-xs font-medium" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-secondary)', borderBottom: '1px solid var(--border-primary)' }}>
            <span>{t?.tools?.svgEditor?.codeEditor || 'Code Editor'}</span>
            <span className="font-mono text-[10px]" style={{ color: 'var(--text-tertiary)' }}>
              {svgCode.length} {t?.tools?.svgEditor?.chars || 'chars'}
            </span>
          </div>
          <textarea
            ref={textareaRef}
            value={svgCode}
            onChange={(e) => setSvgCode(e.target.value)}
            className="w-full flex-1 p-4 font-mono text-sm leading-relaxed resize-none outline-none"
            style={{
              minHeight: '400px',
              backgroundColor: 'var(--bg-primary)',
              color: 'var(--text-primary)',
              caretColor: 'var(--accent)',
              tabSize: 2,
            }}
            spellCheck={false}
            placeholder="<svg>...</svg>"
          />
        </div>

        {/* Preview — interactive inline SVG */}
        <div className="flex flex-col rounded-xl overflow-hidden" style={{ border: '1px solid var(--border-primary)', backgroundColor: 'var(--bg-secondary)' }}>
          <div className="flex items-center justify-between px-3 py-2 text-xs font-medium" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-secondary)', borderBottom: '1px solid var(--border-primary)' }}>
            <span>{t?.tools?.svgEditor?.preview || 'Preview'}</span>
            <span className="text-[10px]" style={{ color: 'var(--text-tertiary)' }}>
              {t?.tools?.svgEditor?.dragHint || 'Click & drag elements'}
            </span>
            {validationError && (
              <span className="text-red-500 text-[10px] truncate max-w-[200px]" title={validationError}>
                ⚠️ {validationError}
              </span>
            )}
          </div>
          <div
            ref={previewRef}
            className="flex-1 flex items-center justify-center p-4 overflow-auto"
            style={{ minHeight: '400px', backgroundColor: '#f8f9fa' }}
          >
            {parsedInlineSvg ? (
              <div
                className="max-w-full max-h-full"
                style={{ maxHeight: '500px' }}
                dangerouslySetInnerHTML={{
                  __html: parsedInlineSvg
                    .replace(/<svg /, '<svg style="max-width:100%;max-height:500px;cursor:default" ')
                }}
                ref={(node) => {
                  if (!node) return;
                  const svgEl = node.querySelector('svg');
                  if (svgEl) {
                    inlineSvgRef.current = svgEl;
                  }
                }}
                onPointerDown={handlePreviewPointerDown}
                onPointerMove={handlePreviewPointerMove}
                onPointerUp={handlePreviewPointerUp}
                onPointerCancel={handlePreviewPointerUp}
              />
            ) : (
              <div className="text-center p-8" style={{ color: 'var(--text-tertiary)' }}>
                <p className="text-sm">{error || 'No preview available'}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Export section */}
      <div className="flex flex-wrap items-center gap-3 p-3 rounded-xl" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        {/* SVG export */}
        <button
          onClick={handleExportSvg}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-colors hover:opacity-80"
          style={{ backgroundColor: 'var(--accent)', color: '#fff' }}
        >
          ⬇ {t?.tools?.svgEditor?.exportSvg || 'Export SVG'}
        </button>

        {/* PNG export */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleExportPng}
            disabled={exporting || !previewUrl}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-colors hover:opacity-80 disabled:opacity-40"
            style={{ backgroundColor: 'var(--accent)', color: '#fff' }}
          >
            {exporting ? '⏳' : '⬇'} {t?.tools?.svgEditor?.exportPng || 'Export PNG'}
          </button>

          {/* PNG width selector */}
          <div className="flex items-center gap-1">
            <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              {t?.tools?.svgEditor?.width || 'Width'}:
            </span>
            <input
              type="number"
              min={100}
              max={4096}
              value={pngWidth}
              onChange={(e) => setPngWidth(Math.max(100, Math.min(4096, Number(e.target.value) || 800)))}
              className="w-16 px-1.5 py-1 rounded text-xs text-center"
              style={{
                backgroundColor: 'var(--bg-primary)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-primary)',
              }}
            />
            <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>px</span>
          </div>
        </div>

        {/* Copy SVG button */}
        <button
          onClick={() => {
            navigator.clipboard.writeText(svgCode).catch(() => {});
          }}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors hover:opacity-80"
          style={{
            backgroundColor: 'var(--bg-primary)',
            color: 'var(--text-primary)',
            border: '1px solid var(--border-primary)',
          }}
        >
          📋 {t?.common?.copy || 'Copy'}
        </button>
      </div>
    </div>
  );
}

export default SvgEditor;
