// ═══════════════════════════════════════════
// 工具注册表 — 项目的唯一配置中心
// 添加新工具：在此文件 TOOLS 数组中新增一个对象
// 然后在 src/components/tools/ 下创建对应组件
// ═══════════════════════════════════════════

import type { ToolMeta } from './types';

export const TOOLS: ToolMeta[] = [
  {
    slug: 'compress',
    title: 'Image Compressor',
    description: 'Compress JPG, PNG, WebP images online. Reduce file size while keeping quality. 100% browser-side, zero upload.',
    longDescription:
      'Compress your images without losing quality. Adjust the compression level in real-time and see the result before downloading. All processing happens in your browser — your images never leave your device.',
    keywords: ['compress image online', 'image compressor', 'compress jpg', 'compress png', 'reduce image size', 'optimize images for web'],
    category: 'compress',
    icon: '🗜️',
    inputFormats: ['JPG', 'PNG', 'WebP', 'AVIF', 'BMP'],
    outputFormats: ['JPG', 'PNG', 'WebP'],
    batchSupport: true,
  },
  {
    slug: 'resize',
    title: 'Image Resizer',
    description: 'Resize images online to exact dimensions. Social media presets for Instagram, YouTube, Twitter. No upload needed.',
    longDescription:
      'Resize your images to exact pixel dimensions. Choose from social media presets or enter custom width and height. Lock aspect ratio to prevent distortion.',
    keywords: ['resize image online', 'image resizer', 'resize photo', 'instagram image size', 'youtube thumbnail size'],
    category: 'edit',
    icon: '📐',
    inputFormats: ['JPG', 'PNG', 'WebP', 'AVIF', 'BMP'],
    outputFormats: ['JPG', 'PNG', 'WebP'],
    batchSupport: false,
  },
  {
    slug: 'crop',
    title: 'Image Cropper',
    description: 'Crop images online with aspect ratio presets. Square crop, 16:9, 4:3 and more. Free & private.',
    longDescription:
      'Crop your images with precision. Drag the selection handles or choose from preset aspect ratios. Preview in real-time before downloading.',
    keywords: ['crop image online', 'image cropper', 'crop photo', 'square crop', 'image crop tool'],
    category: 'edit',
    icon: '✂️',
    inputFormats: ['JPG', 'PNG', 'WebP', 'AVIF', 'BMP'],
    outputFormats: ['JPG', 'PNG', 'WebP'],
    batchSupport: false,
  },
  {
    slug: 'rotate',
    title: 'Rotate & Flip Image',
    description: 'Rotate images 90°, 180°, 270° or flip horizontally/vertically. Free online tool, no upload required.',
    longDescription:
      'Rotate your images by 90°, 180°, or 270°, or flip them horizontally/vertically. All processing is lossless where possible — your image quality stays intact.',
    keywords: ['rotate image online', 'flip image', 'rotate photo', 'mirror image', 'image rotation tool'],
    category: 'edit',
    icon: '🔄',
    inputFormats: ['JPG', 'PNG', 'WebP', 'AVIF', 'BMP'],
    outputFormats: ['JPG', 'PNG', 'WebP'],
    batchSupport: false,
  },
  {
    slug: 'watermark',
    title: 'Add Watermark to Image',
    description: 'Add text or logo watermark to images online. Adjustable opacity, position, and tiling. Batch support. 100% private.',
    longDescription:
      'Protect your images with custom watermarks. Add text or upload a logo. Control opacity, position, rotation, and tiling. Process multiple images at once.',
    keywords: ['add watermark to image', 'watermark image online', 'copyright watermark', 'batch watermark', 'photo watermark'],
    category: 'edit',
    icon: '©️',
    inputFormats: ['JPG', 'PNG', 'WebP', 'AVIF', 'BMP'],
    outputFormats: ['JPG', 'PNG', 'WebP'],
    batchSupport: true,
  },
  {
    slug: 'color-palette',
    title: 'Color Palette Extractor',
    description: 'Extract dominant colors from any image. Get HEX, RGB codes. Download palette as PNG or JSON. Free online tool.',
    longDescription:
      'Upload an image and instantly extract its dominant color palette. Get exact HEX and RGB values. Perfect for designers and developers who need color inspiration.',
    keywords: ['color palette from image', 'extract colors from image', 'image color picker', 'color palette generator', 'dominant colors'],
    category: 'generate',
    icon: '🎨',
    inputFormats: ['JPG', 'PNG', 'WebP', 'AVIF', 'BMP'],
    outputFormats: ['PNG', 'JSON'],
    batchSupport: false,
  },
  {
    slug: 'favicon-generator',
    title: 'Favicon Generator',
    description: 'Generate favicons from any image. Get all sizes (16x16 to 512x512), ICO file, and HTML code. Free & browser-side.',
    longDescription:
      'Convert any image into a complete favicon package. Generates all standard sizes, a multi-resolution ICO file, and ready-to-use HTML link tags. Perfect for web developers.',
    keywords: ['favicon generator', 'favicon maker', 'ico converter', 'website icon generator', 'png to ico'],
    category: 'generate',
    icon: '⭐',
    inputFormats: ['JPG', 'PNG', 'WebP', 'SVG'],
    outputFormats: ['ICO', 'PNG', 'ZIP'],
    batchSupport: false,
  },
  {
    slug: 'screenshot-beautify',
    title: 'Screenshot Beautifier',
    description: 'Make screenshots look professional. Add background gradients, shadows, rounded corners, and device frames. Free online.',
    longDescription:
      'Transform plain screenshots into polished marketing images. Add gradient backgrounds, subtle shadows, rounded corners, and padding. Perfect for SaaS landing pages, app store screenshots, and social media posts.',
    keywords: ['screenshot beautifier', 'screenshot mockup', 'beautify screenshot', 'screenshot editor', 'app screenshot design'],
    category: 'edit',
    icon: '✨',
    inputFormats: ['JPG', 'PNG', 'WebP'],
    outputFormats: ['PNG', 'JPG', 'WebP'],
    batchSupport: false,
  },
  {
    slug: 'base64',
    title: 'Image to Base64',
    description: 'Convert images to Base64 data URIs for embedding in HTML/CSS. See size overhead. Free online, no upload.',
    longDescription:
      'Convert any image to a Base64 data URI for inline embedding in HTML, CSS, or JavaScript. Get the data URI, file size comparison, and ready-to-use code snippets.',
    keywords: ['image to base64', 'base64 encoder', 'data uri generator', 'encode image to base64', 'base64 image converter'],
    category: 'convert',
    icon: '🔤',
    inputFormats: ['JPG', 'PNG', 'WebP', 'AVIF', 'GIF', 'SVG', 'BMP'],
    outputFormats: ['TEXT'],
    batchSupport: true,
  },
  {
    slug: 'instagram-grid',
    title: 'Instagram Grid Maker',
    description: 'Split photos into Instagram puzzle grids. 3×3, 3×2, 3×1 layouts. Create stunning Instagram feeds. Free & private.',
    longDescription:
      'Split a single image into an Instagram puzzle grid. Choose 3×3 (9 posts), 3×2 (6 posts), or 3×1 (3 posts) layouts. Each tile downloads individually, ready to post in sequence for a seamless profile feed.',
    keywords: ['instagram grid maker', 'instagram puzzle', 'split image for instagram', 'instagram grid splitter', 'instagram carousel maker'],
    category: 'edit',
    icon: '🔲',
    inputFormats: ['JPG', 'PNG', 'WebP'],
    outputFormats: ['JPG', 'PNG'],
    batchSupport: false,
  },
  {
    slug: 'collage',
    title: 'Image Collage Maker',
    description: 'Combine multiple photos into a beautiful collage grid. Choose 2, 3, 4, 6, 9-grid, or custom templates. Free online, no upload.',
    longDescription:
      'Create stunning photo collages right in your browser. Upload multiple images, arrange them by drag and drop, and choose from common grid templates including 6-grid, 9-grid, and custom rows and columns. Adjust spacing, background color, and export as PNG, JPG, or WebP. All processing happens locally — your images never leave your device.',
    keywords: ['photo collage maker', 'image collage online', 'collage maker', 'picture collage', 'photo grid maker', 'combine images online', 'collage template', '9 grid collage', 'custom collage maker'],
    category: 'edit',
    icon: '🖼️',
    inputFormats: ['JPG', 'PNG', 'WebP', 'AVIF', 'BMP'],
    outputFormats: ['PNG', 'JPG', 'WebP'],
    batchSupport: false,
  },
  {
    slug: 'remove-exif',
    title: 'Remove EXIF Data',
    description: 'Strip location, camera, and timestamp metadata from images. Protect your privacy. Free online, no upload.',
    longDescription:
      'Remove all EXIF metadata from your images — GPS location, camera model, timestamp, and more. Protect your privacy before sharing photos online. One click, instant results.',
    keywords: ['remove exif data', 'remove metadata from image', 'strip exif', 'photo privacy', 'remove location from photo'],
    category: 'utility',
    icon: '🔒',
    inputFormats: ['JPG', 'PNG', 'WebP', 'HEIC'],
    outputFormats: ['JPG', 'PNG', 'WebP'],
    batchSupport: true,
  },
  {
    slug: 'svg-editor',
    title: 'SVG Editor',
    description: 'Edit SVG files online with code editor and preview. Add shapes, customize colors, export as SVG or PNG. Free browser-side tool.',
    longDescription:
      'Create and edit SVG graphics directly in your browser. Use the code editor to fine-tune your SVG, add basic shapes with one click, customize colors and stroke widths, and preview changes in real-time. Export your work as SVG or PNG.',
    keywords: ['svg editor', 'svg code editor', 'edit svg online', 'svg viewer', 'svg to png', 'vector graphics editor'],
    category: 'edit',
    icon: '✏️',
    inputFormats: ['SVG'],
    outputFormats: ['SVG', 'PNG'],
    batchSupport: false,
  },
];

// 按分类获取工具
export function getToolsByCategory(category: ToolMeta['category']): ToolMeta[] {
  return TOOLS.filter((t) => t.category === category);
}

// 所有分类
export const CATEGORIES = [
  { key: 'edit' as const, label: 'Edit', emoji: '✂️' },
  { key: 'convert' as const, label: 'Convert', emoji: '🔄' },
  { key: 'compress' as const, label: 'Compress', emoji: '📦' },
  { key: 'generate' as const, label: 'Generate', emoji: '✨' },
  { key: 'utility' as const, label: 'Utility', emoji: '🔧' },
];

// 分类间相关度映射 — 用于跨分类推荐
// 值越大，相关性越强
const CATEGORY_SIMILARITY: Record<string, string[]> = {
  compress: ['edit', 'convert'],
  edit: ['compress', 'generate'],
  convert: ['utility', 'edit'],
  generate: ['edit', 'utility'],
  utility: ['convert', 'edit'],
};

/**
 * 获取相关工具推荐
 * 策略：
 * 1. 优先同分类工具
 * 2. 若不足 maxCount，从相关分类补充
 * 3. 仍不足则从其他分类补充
 */
export function getRelatedTools(tool: ToolMeta, maxCount = 4): ToolMeta[] {
  const sameCategory = TOOLS.filter(
    (rt) => rt.category === tool.category && rt.slug !== tool.slug
  );

  if (sameCategory.length >= maxCount) {
    return sameCategory.slice(0, maxCount);
  }

  const related: ToolMeta[] = [...sameCategory];
  const usedSlugs = new Set(related.map((t) => t.slug));

  // 从相关分类补充
  const similarCategories = CATEGORY_SIMILARITY[tool.category] || [];
  for (const cat of similarCategories) {
    if (related.length >= maxCount) break;
    const fromCat = TOOLS.filter(
      (rt) => rt.category === cat && !usedSlugs.has(rt.slug)
    );
    for (const t of fromCat) {
      if (related.length >= maxCount) break;
      related.push(t);
      usedSlugs.add(t.slug);
    }
  }

  // 如果还不够，从其他所有工具补充
  if (related.length < maxCount) {
    const remaining = TOOLS.filter(
      (rt) => !usedSlugs.has(rt.slug) && rt.slug !== tool.slug
    );
    for (const t of remaining) {
      if (related.length >= maxCount) break;
      related.push(t);
    }
  }

  return related;
}
