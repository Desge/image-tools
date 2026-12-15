'use client';

import { useRef, useState, useCallback, useEffect } from 'react';

interface ImageCompareProps {
  /** URL of the "before" (original) image */
  before: string;
  /** URL of the "after" (processed/result) image */
  after: string;
  /** Label for the before image */
  beforeLabel?: string;
  /** Label for the after image */
  afterLabel?: string;
  /** Starting slider position as a percentage (0-100). Default: 50 */
  defaultPosition?: number;
  className?: string;
}

/**
 * Image comparison slider — drag the divider to compare before/after images.
 *
 * Features:
 * - Left/right split with draggable divider
 * - Mouse drag and touch drag support
 * - Keyboard accessible (ArrowLeft / ArrowRight)
 * - CSS variable driven styling for theme compatibility
 * - Labels overlay on each side
 */
export function ImageCompare({
  before,
  after,
  beforeLabel = 'Before',
  afterLabel = 'After',
  defaultPosition = 50,
  className = '',
}: ImageCompareProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [sliderPos, setSliderPos] = useState(defaultPosition);
  const [isDragging, setIsDragging] = useState(false);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    let x = ((clientX - rect.left) / rect.width) * 100;
    x = Math.max(0, Math.min(100, x));
    setSliderPos(x);
  }, []);

  // --- Mouse handlers ---
  const handlePointerDown = useCallback(
    (e: React.MouseEvent | React.TouchEvent) => {
      e.preventDefault();
      setIsDragging(true);
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      updatePosition(clientX);
    },
    [updatePosition],
  );

  // Global move/up listeners while dragging
  useEffect(() => {
    if (!isDragging) return;

    const handleMove = (e: MouseEvent | TouchEvent) => {
      e.preventDefault();
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      updatePosition(clientX);
    };
    const handleUp = () => setIsDragging(false);

    document.addEventListener('mousemove', handleMove, { passive: false });
    document.addEventListener('mouseup', handleUp);
    document.addEventListener('touchmove', handleMove, { passive: false });
    document.addEventListener('touchend', handleUp);

    return () => {
      document.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseup', handleUp);
      document.removeEventListener('touchmove', handleMove);
      document.removeEventListener('touchend', handleUp);
    };
  }, [isDragging, updatePosition]);

  // --- Keyboard support ---
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    const STEP = 5;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSliderPos((prev) => Math.max(0, prev - STEP));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSliderPos((prev) => Math.min(100, prev + STEP));
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden rounded-xl select-none outline-none ${className}`}
      style={{ cursor: isDragging ? 'col-resize' : 'ew-resize' }}
      onMouseDown={handlePointerDown}
      onTouchStart={handlePointerDown}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="slider"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(sliderPos)}
      aria-label="Image comparison slider"
    >
      {/* ── After image (base layer) ── */}
      <img
        src={after}
        alt={afterLabel}
        className="block w-full h-auto"
        draggable={false}
      />

      {/* ── Before image (clipped overlay) ── */}
      <img
        src={before}
        alt={beforeLabel}
        className="block absolute top-0 left-0 w-full h-full max-w-none"
        draggable={false}
        style={{
          clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
          objectFit: 'fill',
        }}
      />

      {/* ── Labels ── */}
      {/* Before label — positioned on the left side */}
      <div
        className="absolute top-3 px-2.5 py-1 text-xs font-medium rounded-md pointer-events-none whitespace-nowrap"
        style={{
          left: '0.75rem',
          backgroundColor: 'var(--bg-card, #ffffff)',
          color: 'var(--text-primary, #111827)',
          border: '1px solid var(--border-primary, #e5e7eb)',
          opacity: sliderPos < 15 ? 0 : 1,
          transition: 'opacity 0.15s ease',
        }}
      >
        {beforeLabel}
      </div>

      {/* After label — positioned on the right side */}
      <div
        className="absolute top-3 px-2.5 py-1 text-xs font-medium rounded-md pointer-events-none whitespace-nowrap"
        style={{
          right: '0.75rem',
          backgroundColor: 'var(--bg-card, #ffffff)',
          color: 'var(--text-primary, #111827)',
          border: '1px solid var(--border-primary, #e5e7eb)',
          opacity: sliderPos > 85 ? 0 : 1,
          transition: 'opacity 0.15s ease',
        }}
      >
        {afterLabel}
      </div>

      {/* ── Divider line ── */}
      <div
        className="absolute inset-y-0 pointer-events-none"
        style={{ left: `${sliderPos}%` }}
      >
        {/* Vertical line */}
        <div
          className="absolute inset-y-0"
          style={{
            left: 0,
            width: '2px',
            backgroundColor: 'var(--border-focus, #3b82f6)',
            boxShadow: '0 0 6px rgba(59, 130, 246, 0.4)',
          }}
        />

        {/* Drag handle circle */}
        <div
          className="absolute top-1/2 -translate-y-1/2 flex items-center justify-center rounded-full shadow-lg"
          style={{
            left: 0,
            transform: 'translate(-50%, -50%)',
            width: '2.25rem',
            height: '2.25rem',
            backgroundColor: 'var(--bg-card, #ffffff)',
            border: '2px solid var(--border-focus, #3b82f6)',
            color: 'var(--border-focus, #3b82f6)',
          }}
        >
          {/* Left/right arrows */}
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </div>
      </div>
    </div>
  );
}
