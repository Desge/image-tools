'use client';

import { useCallback } from 'react';
import type { ImageFormat } from '@/lib/canvas-utils';

export type { ImageFormat };

/** Supported output format options */
export const FORMAT_OPTIONS: { value: ImageFormat; label: string }[] = [
  { value: 'image/jpeg', label: 'JPG' },
  { value: 'image/png', label: 'PNG' },
  { value: 'image/webp', label: 'WebP' },
];

/** Default quality per format */
export const DEFAULT_QUALITY: Partial<Record<ImageFormat, number>> = {
  'image/jpeg': 80,
  'image/png': 100,
  'image/webp': 80,
};

interface FormatQualitySelectorProps {
  /** Current output format */
  format: ImageFormat;
  /** Current quality 0–100 */
  quality: number;
  /** Called when format changes */
  onFormatChange: (format: ImageFormat) => void;
  /** Called when quality changes */
  onQualityChange: (quality: number) => void;
  /** Whether to show the quality slider (default: true) */
  showQuality?: boolean;
  /** Label for the format dropdown */
  formatLabel?: string;
  /** Label for the quality slider */
  qualityLabel?: string;
}

/**
 * Reusable format dropdown + quality slider component.
 * Uses CSS variables for theming – works with light/dark themes.
 * Automatically adjusts quality to defaults when format changes
 * (JPG=80, PNG=100, WebP=80).
 */
export function FormatQualitySelector({
  format,
  quality,
  onFormatChange,
  onQualityChange,
  showQuality = true,
  formatLabel = 'Format',
  qualityLabel = 'Quality',
}: FormatQualitySelectorProps) {
  const handleFormatChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      const newFormat = e.target.value as ImageFormat;
      onFormatChange(newFormat);
      // Auto-adjust quality to default for new format
      onQualityChange(DEFAULT_QUALITY[newFormat] ?? 80);
    },
    [onFormatChange, onQualityChange]
  );

  return (
    <div className="space-y-3">
      {/* Format dropdown */}
      <div className="space-y-1.5">
        <label
          className="text-xs font-medium uppercase tracking-wide"
          style={{ color: 'var(--text-secondary)' }}
        >
          {formatLabel}
        </label>
        <select
          value={format}
          onChange={handleFormatChange}
          className="w-full rounded-lg border px-3 py-2 text-sm"
          style={{
            backgroundColor: 'var(--bg-input)',
            color: 'var(--text-primary)',
            borderColor: 'var(--border-primary)',
          }}
        >
          {FORMAT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* Quality slider – uses CSS variable styling */}
      {showQuality && (
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label
              className="text-xs font-medium uppercase tracking-wide"
              style={{ color: 'var(--text-secondary)' }}
            >
              {qualityLabel}
            </label>
            <span
              className="text-sm font-mono font-medium"
              style={{ color: 'var(--text-primary)' }}
            >
              {quality}%
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={quality}
            onChange={(e) => onQualityChange(Number(e.target.value))}
            className="w-full"
            style={{
              background: `linear-gradient(to right, var(--accent) 0%, var(--accent) ${quality}%, var(--border-primary) ${quality}%, var(--border-primary) 100%)`,
            }}
          />
        </div>
      )}
    </div>
  );
}
