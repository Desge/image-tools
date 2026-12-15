'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Known placeholder/test slot IDs.
 * These are not real AdSense slots and should never render or trigger ad calls.
 */
const PLACEHOLDER_SLOTS = new Set([
  '1111111111',
  '2222222222',
  '3333333333',
]);

interface AdBannerProps {
  slot: string;
  format?: 'auto' | 'rectangle' | 'horizontal' | 'vertical';
  className?: string;
}

export function AdBanner({ slot, format = 'auto', className = '' }: AdBannerProps) {
  const insRef = useRef<HTMLModElement>(null);
  const pushed = useRef(false);
  const [isEmpty, setIsEmpty] = useState(false);

  useEffect(() => {
    // Skip placeholder slots entirely — no AdSense interaction
    if (PLACEHOLDER_SLOTS.has(slot)) return;

    if (pushed.current) return;
    try {
      const win = window as Window & { adsbygoogle?: unknown[] };
      (win.adsbygoogle = win.adsbygoogle || []).push({});
      pushed.current = true;
    } catch {
      // Silently ignore AdSense errors
    }

    // After a grace period, check if the ad actually loaded.
    // AdSense replaces the <ins> element with an iframe when successful.
    // If nothing filled, mark the container as empty to avoid blank space.
    const timer = setTimeout(() => {
      if (insRef.current) {
        const hasAd =
          insRef.current.querySelector('iframe') !== null ||
          insRef.current.getAttribute('data-ad-status') === 'filled' ||
          insRef.current.children.length > 0;

        if (!hasAd) {
          setIsEmpty(true);
        }
      }
    }, 5000);

    return () => clearTimeout(timer);
  }, [slot]);

  // Bail out entirely for placeholder slot IDs
  if (PLACEHOLDER_SLOTS.has(slot)) {
    return null;
  }

  return (
    <div
      className={`ad-container ${className}${isEmpty ? ' ad-empty' : ''}`}
      style={{
        minHeight: 0,
        ...(isEmpty ? { display: 'none' } : {}),
      }}
    >
      <ins
        ref={insRef}
        className="adsbygoogle"
        style={{ display: 'block', textAlign: 'center' }}
        data-ad-client="ca-pub-3840385382533387"
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}
