// ═══════════════════════════════════════════
// HEIC/HEIF 输入支持 — 使用 heic2any 库将 HEIC 转为 PNG/JPG Blob
// ═══════════════════════════════════════════

import heic2any from 'heic2any';

/**
 * 判断文件名是否为 HEIC/HEIF 格式
 */
export function isHeicFile(file: File): boolean {
  const name = file.name.toLowerCase();
  return name.endsWith('.heic') || name.endsWith('.heif');
}

/**
 * 判断 MIME 类型是否为 HEIC/HEIF
 * 浏览器中 HEIC 文件通常没有标准 MIME 类型（可能是 image/heic 或空字符串），
 * 因此优先使用文件名检测。
 */
export function isHeicMime(mime: string): boolean {
  return mime === 'image/heic' || mime === 'image/heif' || mime === 'image/heic-sequence' || mime === 'image/heif-sequence';
}

/**
 * 将 HEIC/HEIF 文件转换为 PNG Blob
 * @param file  HEIC/HEIF 文件
 * @returns     转换后的 PNG Blob
 */
export async function heicToPng(file: File): Promise<Blob> {
  const result = await heic2any({
    blob: file,
    toType: 'image/png',
    quality: 1,
  });
  return Array.isArray(result) ? result[0] : result;
}

/**
 * 将 HEIC/HEIF 文件转换为 JPEG Blob
 * @param file     HEIC/HEIF 文件
 * @param quality  压缩质量 (0–1)，默认 0.92
 * @returns        转换后的 JPEG Blob
 */
export async function heicToJpeg(file: File, quality = 0.92): Promise<Blob> {
  const result = await heic2any({
    blob: file,
    toType: 'image/jpeg',
    quality,
  });
  return Array.isArray(result) ? result[0] : result;
}

/**
 * 自动检测文件是否为 HEIC/HEIF，若是则转换为 PNG Blob 并返回新 File 对象
 * 若不是则原样返回
 *
 * @param file   输入文件
 * @returns     转换后的 File（非 HEIC 则原样返回）
 */
export async function ensureSupportedFormat(file: File): Promise<File> {
  if (isHeicFile(file)) {
    const blob = await heicToPng(file);
    // 替换扩展名为 .png
    const baseName = file.name.replace(/\.(heic|heif)$/i, '');
    return new File([blob], `${baseName}.png`, { type: 'image/png' });
  }
  return file;
}
