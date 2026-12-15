#!/usr/bin/env node
/**
 * Build-time OG image generator
 * ===============================
 * Since this project uses output: "export" (static export), API routes
 * are unavailable. This script runs at build time to generate both light
 * and dark OG images as static PNG files in public/.
 *
 * Usage: node scripts/generate-og-images.mjs
 *
 * Output:
 *   public/og-image.png       — Light mode (default)
 *   public/og-image-dark.png  — Dark mode
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.resolve(__dirname, '..', 'public');

// ───────────────────────────────────────────────
// SVG templates for OG images (1200×630)
// ───────────────────────────────────────────────

function lightSvg() {
  return `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f8fafc"/>
      <stop offset="100%" stop-color="#e2e8f0"/>
    </linearGradient>
    <linearGradient id="accent" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#0284c7"/>
      <stop offset="50%" stop-color="#7c3aed"/>
      <stop offset="100%" stop-color="#db2777"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect x="60" y="60" width="1080" height="510" rx="24" fill="none" stroke="rgba(0,0,0,0.08)" stroke-width="1"/>
  <!-- Icon -->
  <g transform="translate(100, 130)">
    <rect x="0" y="0" width="80" height="80" rx="16" fill="url(#accent)"/>
    <text x="40" y="55" font-family="system-ui,sans-serif" font-size="36" font-weight="bold" fill="white" text-anchor="middle">🖼</text>
  </g>
  <!-- Title -->
  <text x="200" y="185" font-family="system-ui,-apple-system,sans-serif" font-size="48" font-weight="800" fill="#1e293b">ImageTools</text>
  <!-- Tagline -->
  <text x="600" y="300" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif" font-size="32" font-weight="600" fill="#334155">Free Online Image Tools</text>
  <text x="600" y="360" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif" font-size="22" font-weight="400" fill="#64748b">Compress · Convert · Resize · Crop · 100% Browser-side</text>
  <!-- Features -->
  <g transform="translate(200, 450)">
    <rect x="0" y="0" width="180" height="40" rx="20" fill="rgba(2,132,199,0.12)" stroke="#0284c7" stroke-width="1"/>
    <text x="90" y="26" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" font-weight="500" fill="#0284c7">🔒 Zero Upload</text>
  </g>
  <g transform="translate(410, 450)">
    <rect x="0" y="0" width="180" height="40" rx="20" fill="rgba(124,58,237,0.12)" stroke="#7c3aed" stroke-width="1"/>
    <text x="90" y="26" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" font-weight="500" fill="#7c3aed">⚡ Instant</text>
  </g>
  <g transform="translate(620, 450)">
    <rect x="0" y="0" width="180" height="40" rx="20" fill="rgba(219,39,119,0.12)" stroke="#db2777" stroke-width="1"/>
    <text x="90" y="26" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" font-weight="500" fill="#db2777">🆓 Free Forever</text>
  </g>
  <!-- URL -->
  <text x="600" y="560" text-anchor="middle" font-family="system-ui,sans-serif" font-size="18" font-weight="400" fill="#94a3b8">image.toolconv.com</text>
</svg>`;
}

function darkSvg() {
  return `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0f172a"/>
      <stop offset="100%" stop-color="#1e1b4b"/>
    </linearGradient>
    <linearGradient id="accent" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#06b6d4"/>
      <stop offset="50%" stop-color="#8b5cf6"/>
      <stop offset="100%" stop-color="#ec4899"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect x="60" y="60" width="1080" height="510" rx="24" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
  <!-- Icon -->
  <g transform="translate(100, 130)">
    <rect x="0" y="0" width="80" height="80" rx="16" fill="url(#accent)"/>
    <text x="40" y="55" font-family="system-ui,sans-serif" font-size="36" font-weight="bold" fill="white" text-anchor="middle">🖼</text>
  </g>
  <!-- Title -->
  <text x="200" y="185" font-family="system-ui,-apple-system,sans-serif" font-size="48" font-weight="800" fill="white">ImageTools</text>
  <!-- Tagline -->
  <text x="600" y="300" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif" font-size="32" font-weight="600" fill="white" fill-opacity="0.9">Free Online Image Tools</text>
  <text x="600" y="360" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif" font-size="22" font-weight="400" fill="white" fill-opacity="0.7">Compress · Convert · Resize · Crop · 100% Browser-side</text>
  <!-- Features -->
  <g transform="translate(200, 450)">
    <rect x="0" y="0" width="180" height="40" rx="20" fill="rgba(6,182,212,0.2)" stroke="#06b6d4" stroke-width="1"/>
    <text x="90" y="26" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" font-weight="500" fill="#06b6d4">🔒 Zero Upload</text>
  </g>
  <g transform="translate(410, 450)">
    <rect x="0" y="0" width="180" height="40" rx="20" fill="rgba(139,92,246,0.2)" stroke="#8b5cf6" stroke-width="1"/>
    <text x="90" y="26" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" font-weight="500" fill="#8b5cf6">⚡ Instant</text>
  </g>
  <g transform="translate(620, 450)">
    <rect x="0" y="0" width="180" height="40" rx="20" fill="rgba(236,72,153,0.2)" stroke="#ec4899" stroke-width="1"/>
    <text x="90" y="26" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" font-weight="500" fill="#ec4899">🆓 Free Forever</text>
  </g>
  <!-- URL -->
  <text x="600" y="560" text-anchor="middle" font-family="system-ui,sans-serif" font-size="18" font-weight="400" fill="white" fill-opacity="0.5">image.toolconv.com</text>
</svg>`;
}

// ───────────────────────────────────────────────
// Main generation function
// ───────────────────────────────────────────────

async function main() {
  console.log('🖼  Generating OG images...');

  // Ensure public directory exists
  if (!fs.existsSync(PUBLIC_DIR)) {
    fs.mkdirSync(PUBLIC_DIR, { recursive: true });
  }

  // Generate Light OG Image
  console.log('   → Light OG image...');
  const lightSvgStr = lightSvg();
  await sharp(Buffer.from(lightSvgStr))
    .resize(1200, 630)
    .png()
    .toFile(path.join(PUBLIC_DIR, 'og-image.png'));
  fs.writeFileSync(path.join(PUBLIC_DIR, 'og-image.svg'), lightSvgStr);
  console.log('   ✅ public/og-image.png (light)');

  // Generate Dark OG Image
  console.log('   → Dark OG image...');
  const darkSvgStr = darkSvg();
  await sharp(Buffer.from(darkSvgStr))
    .resize(1200, 630)
    .png()
    .toFile(path.join(PUBLIC_DIR, 'og-image-dark.png'));
  fs.writeFileSync(path.join(PUBLIC_DIR, 'og-image-dark.svg'), darkSvgStr);
  console.log('   ✅ public/og-image-dark.png (dark)');

  console.log('✅ OG images generated successfully!');
}

main().catch((err) => {
  console.error('❌ Failed to generate OG images:', err);
  process.exit(1);
});
