'use client';

interface ProgressBarProps {
  /** Current progress 0–100 */
  value: number;
  /** Optional label displayed above the bar */
  label?: string;
  /** Show compact variant (thinner bar, percentage right-aligned below) */
  compact?: boolean;
  /** Extra class names */
  className?: string;
}

export function ProgressBar({
  value,
  label,
  compact = false,
  className = '',
}: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, value));

  return (
    <div className={`w-full ${className}`}>
      {!compact && (
        <div className="flex items-center justify-between mb-1.5">
          {label && (
            <span className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
              {label}
            </span>
          )}
          <span className="text-sm font-mono" style={{ color: 'var(--text-secondary)' }}>
            {Math.round(clamped)}%
          </span>
        </div>
      )}

      <div
        className="w-full overflow-hidden rounded-full"
        style={{
          height: compact ? 6 : 10,
          backgroundColor: 'var(--bg-tertiary)',
        }}
      >
        <div
          className="h-full rounded-full transition-all duration-300 ease-out"
          style={{
            width: `${clamped}%`,
            backgroundColor: 'var(--accent)',
            boxShadow: clamped > 0 && clamped < 100
              ? '0 0 6px var(--accent)'
              : 'none',
          }}
        />
      </div>

      {compact && (
        <div className="flex justify-end mt-0.5">
          <span className="text-xs font-mono" style={{ color: 'var(--text-tertiary)' }}>
            {Math.round(clamped)}%
          </span>
        </div>
      )}
    </div>
  );
}
