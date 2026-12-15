import type { ToolMeta } from './types';

export interface ToolGuideContent {
  steps: string[];
  example: string;
  settings: string[];
  limitations: string[];
  troubleshooting: string[];
  faqs: { q: string; a: string }[];
}

const CONTENT: Record<string, ToolGuideContent> = {
  compress: {
    steps: [
      'Upload one or more JPG, PNG, WebP, AVIF, or BMP images.',
      'Choose the output format, quality level, and optional maximum width.',
      'Preview the compressed result and compare the new size with the original.',
      'Download a single optimized image or a ZIP when processing a batch.',
    ],
    example: 'A 2.4 MB blog cover JPG can often be reduced to 500-800 KB by exporting as WebP at medium-high quality while keeping the visible detail suitable for web publishing.',
    settings: [
      'Quality controls the balance between file size and visible detail. Lower values make smaller files but can add compression artifacts.',
      'Max width is useful for large camera photos that only need to appear in a website, email, or social post.',
      'Output format matters: WebP is usually smaller for web use, while PNG is better when sharp transparency is required.',
    ],
    limitations: [
      'Very large images depend on available browser memory, especially on mobile devices.',
      'Animated formats may be flattened or processed as a still image depending on browser support.',
      'Lossy compression cannot recover detail that has already been removed by a previous export.',
    ],
    troubleshooting: [
      'If the output is blurry, increase quality or disable resizing.',
      'If the file is still too large, try WebP and set a practical maximum width.',
      'If a PNG becomes much larger, keep PNG only when transparency or pixel-sharp graphics are required.',
    ],
    faqs: [
      { q: 'Does compression upload my image?', a: 'No. Compression runs in your browser for supported formats, so selected images stay on your device.' },
      { q: 'Which format should I choose?', a: 'Use WebP for most web images, JPG for broad compatibility, and PNG for transparency or screenshots with sharp edges.' },
    ],
  },
  resize: {
    steps: [
      'Upload the image you want to resize.',
      'Enter exact width and height values or use a common preset.',
      'Keep aspect ratio locked unless you intentionally need to stretch the image.',
      'Export the resized image in the format that matches your target platform.',
    ],
    example: 'A 4000 px wide camera photo can be resized to 1600 px for a blog article, reducing page weight while keeping enough resolution for high-density screens.',
    settings: [
      'Width and height define the exported pixel dimensions.',
      'Aspect ratio lock prevents faces, logos, and product photos from being distorted.',
      'Format and quality settings control the final download size after resizing.',
    ],
    limitations: [
      'Upscaling a small image cannot add real detail.',
      'Tiny text or thin lines may become less readable after aggressive downsizing.',
      'Browser memory can limit extremely large source images.',
    ],
    troubleshooting: [
      'If the image looks stretched, turn aspect ratio lock back on.',
      'If the image is soft, resize from the original file instead of a previously compressed version.',
      'If the export is too large, combine resizing with WebP or JPG compression.',
    ],
    faqs: [
      { q: 'Can I resize for social media?', a: 'Yes. Resize to exact pixel dimensions for thumbnails, posts, banners, and profile images.' },
      { q: 'Does resizing reduce quality?', a: 'Downsizing usually keeps visual quality well. Upscaling may look soft because it cannot create new detail.' },
    ],
  },
  crop: {
    steps: [
      'Upload an image and select the crop area.',
      'Choose a preset ratio such as square, 16:9, or 4:3 when you need consistent framing.',
      'Move or resize the selection until the subject is centered.',
      'Download the cropped result in your preferred format.',
    ],
    example: 'A horizontal product photo can be cropped to a square for a marketplace listing while keeping the item centered and removing empty background.',
    settings: [
      'Aspect ratio presets keep crops consistent across a campaign or gallery.',
      'Free crop gives full control when the final size is not fixed.',
      'Output format controls whether the cropped image keeps transparency or uses lossy compression.',
    ],
    limitations: [
      'Cropping removes pixels outside the selected area and cannot restore them later.',
      'Small crops from low-resolution originals may look blurry when enlarged.',
      'Some formats may lose metadata during browser export.',
    ],
    troubleshooting: [
      'If the subject is cut off, enlarge the crop box or switch to a wider ratio.',
      'If the result looks pixelated, crop less aggressively or start from a higher-resolution file.',
      'If transparency is needed, export as PNG or WebP rather than JPG.',
    ],
    faqs: [
      { q: 'Can I crop to a square?', a: 'Yes. Use the square preset for avatars, product images, and social posts.' },
      { q: 'Does crop change file size?', a: 'Usually yes. Removing pixels often reduces file size, especially when combined with compression.' },
    ],
  },
  watermark: {
    steps: [
      'Upload one image or a batch of images.',
      'Enter watermark text or add a logo layer.',
      'Adjust opacity, size, rotation, tiling, and position.',
      'Preview the result and download the watermarked image or ZIP.',
    ],
    example: 'A photographer can add a low-opacity name in the bottom-right corner of preview images before sending them to a client gallery.',
    settings: [
      'Opacity controls how strongly the watermark appears over the image.',
      'Position places a single mark in a corner, edge, or center.',
      'Tiling repeats the watermark and is useful when screenshots or previews may be cropped.',
    ],
    limitations: [
      'Watermarks discourage casual reuse but do not provide legal protection by themselves.',
      'Heavy compression after watermarking can make small text harder to read.',
      'Batch processing depends on browser memory and image dimensions.',
    ],
    troubleshooting: [
      'If the watermark is hard to see, increase opacity or choose a contrasting color.',
      'If it distracts from the image, lower opacity or move it to an edge.',
      'If batch export is slow, process fewer very large images at once.',
    ],
    faqs: [
      { q: 'Can I batch watermark images?', a: 'Yes. The watermark tool supports multiple images and can export the results together.' },
      { q: 'Should I use text or a logo?', a: 'Use text for quick attribution and a transparent PNG logo when you need brand consistency.' },
    ],
  },
  'remove-exif': {
    steps: [
      'Upload the photo you plan to share.',
      'Review the metadata removal action.',
      'Export a clean copy without location, camera, or timestamp EXIF fields.',
      'Share the cleaned image instead of the original file.',
    ],
    example: 'Before posting a phone photo online, remove GPS coordinates so the shared file does not reveal where the image was taken.',
    settings: [
      'Format selection controls the downloaded image type after metadata is stripped.',
      'Batch mode is useful for cleaning multiple photos from the same event.',
      'Quality settings affect the exported copy when the browser re-encodes the image.',
    ],
    limitations: [
      'Metadata removal does not hide visible information inside the image itself.',
      'Some formats store metadata differently and browser support may vary.',
      'Re-exporting may change compression or color profile details.',
    ],
    troubleshooting: [
      'If a site still shows location, confirm you uploaded the cleaned copy rather than the original.',
      'If color changes slightly, export in a format that better suits the original image.',
      'If a HEIC file fails, convert it to JPG or PNG first and then remove metadata.',
    ],
    faqs: [
      { q: 'What metadata is removed?', a: 'The tool is designed to remove common EXIF fields such as GPS, camera model, lens, and timestamp information.' },
      { q: 'Does this make a photo anonymous?', a: 'It removes file metadata, but visible faces, signs, reflections, or backgrounds can still identify a place or person.' },
    ],
  },
  'favicon-generator': {
    steps: [
      'Upload a square or near-square source image.',
      'Generate the standard favicon sizes and ICO file.',
      'Review the preview at small sizes.',
      'Download the ZIP and copy the provided HTML tags into your site head.',
    ],
    example: 'A 512 x 512 PNG logo can be exported into 16, 32, 180, 192, and 512 px favicon assets for browser tabs and home screen icons.',
    settings: [
      'Source image shape affects how readable the favicon is at 16 px.',
      'ICO output is useful for older browser compatibility.',
      'PNG sizes are useful for modern browsers, PWA manifests, and mobile icons.',
    ],
    limitations: [
      'Detailed logos may be unreadable at very small sizes.',
      'Transparent padding around a logo can make the favicon appear too small.',
      'Browser caching can delay favicon changes after deployment.',
    ],
    troubleshooting: [
      'If the icon looks tiny, crop extra transparent padding before generating.',
      'If the tab still shows the old icon, clear cache or change the icon file URL.',
      'If text is unreadable, use a simpler mark for small favicon sizes.',
    ],
    faqs: [
      { q: 'What source size works best?', a: 'A clean 512 x 512 PNG or SVG with simple shapes usually produces the best favicon package.' },
      { q: 'Do I need an ICO file?', a: 'Modern sites often use PNG icons, but an ICO file is still useful for broad compatibility.' },
    ],
  },
};

export function getToolGuideContent(tool: ToolMeta): ToolGuideContent {
  return CONTENT[tool.slug] ?? {
    steps: [
      `Upload a supported ${tool.inputFormats.join(', ')} file.`,
      'Adjust the available browser-side settings for your target output.',
      `Preview the result and export as ${tool.outputFormats.join(', ')}.`,
    ],
    example: `${tool.title} is useful when you need a quick browser-based image workflow without installing desktop software or creating an account.`,
    settings: [
      `Supported input formats: ${tool.inputFormats.join(', ')}.`,
      `Supported output formats: ${tool.outputFormats.join(', ')}.`,
      tool.batchSupport ? 'Batch support is available for processing multiple files.' : 'This tool is optimized for one image at a time.',
    ],
    limitations: [
      'Very large images depend on available browser memory.',
      'Browser support can vary for newer formats.',
      'Always review the exported file before publishing important work.',
    ],
    troubleshooting: [
      'If processing is slow, try a smaller image or close other heavy tabs.',
      'If a format is not accepted, convert it to JPG or PNG first.',
      'If the result is too large, combine this workflow with compression.',
    ],
    faqs: [
      { q: `Is ${tool.title} free?`, a: 'Yes. The core tool is free to use in your browser.' },
      { q: 'Are files uploaded?', a: 'Supported image workflows run locally in your browser whenever possible.' },
    ],
  };
}
