import type { Translations } from '../types';

const en: Translations = {
  common: {
    siteName: 'ImageTools',
    tagline: 'Free online image tools — 100% browser-side, zero upload, no signup.',
    privacyBadge: '🔒 100% Private',
    noUploadBadge: '⚡ No Upload',
    freeBadge: '🆓 Free Forever',
    batchBadge: '📦 Batch Support',
    upload: 'Upload',
    download: 'Download',
    processing: 'Processing...',
    loading: 'Loading...',
    original: 'Original',
    result: 'Result',
    change: '← Change',
    clear: '← Clear',
    apply: 'Apply',
    copy: 'Copy',
    copied: 'Copied!',
    close: 'Close',
    downloadBtn: 'Download',
    originalLabel: 'Original',
    resultLabel: 'Result',
    changeImage: '← Change',
    clearAll: '← Clear',
    applyBtn: 'Apply',
    copyBtn: '📋 Copy',
    seoTitleSuffix: 'Free Online, No Upload | ImageTools',
    seoDescription: 'Free online image tools — compress, convert, resize, crop. 100% browser-side, zero upload, no signup.',
    breadcrumbTools: 'Tools',
  },
  nav: {
    home: 'Home',
    compress: 'Compress',
    resize: 'Resize',
    convert: 'Convert',
    allTools: 'All Tools',
    themeLight: 'Light',
    themeDark: 'Dark',
    themeSystem: 'System',
  },
  home: {
    title: 'Free Online Image Tools',
    tagline: '',
    subtitle: '100% browser-side. Zero upload. No signup.\nCompress, convert, resize, crop — all in your browser, instantly.',
    privacyLine1: '🔒 100% Private — files never leave your device',
    privacyLine2: '⚡ Instant — no upload, no wait',
    privacyLine3: '🆓 Free forever — no signup required',
    popularConversions: '🔄 Popular Format Conversions',
    footerText: 'All tools run entirely in your browser using the HTML5 Canvas API. No images are ever uploaded to any server. No tracking, no cookies, no BS.',
    categoryEdit: '✂️ Edit Tools',
    categoryConvert: '🔄 Convert Tools',
    categoryCompress: '📦 Compress Tools',
    categoryGenerate: '✨ Generate Tools',
    categoryUtility: '🔧 Utility Tools',
  },
  footer: {
    alsoTry: 'Also try:',
  },
  toolPage: {
    relatedTools: 'Related Tools',
    allImageTools: 'All Image Tools',
    faqTitle: 'Frequently Asked Questions',
    dropHere: 'Drop images here or click to browse',
    dropHint: 'JPG, PNG, WebP, AVIF, HEIC — up to 50MB each',
    uploadDifferent: '← Upload a different image',
    comingSoon: 'Tool unavailable',
    comingSoonDesc: 'This tool is not available in this version. Choose an available image tool from the list.',
    formatInput: 'Input',
    formatOutput: 'Output',
    quality: 'Quality',
    maxWidth: 'Max Width (px)',
    compressBtn: 'Compress',
    smaller: 'smaller',
  },
  tools: {
    compress: {
      title: 'Image Compressor',
      description: 'Compress JPG, PNG, WebP images online. Reduce file size while keeping quality. 100% browser-side, zero upload.',
      longDescription: 'Compress your images without losing quality. Adjust the compression level in real-time and see the result before downloading. All processing happens in your browser — your images never leave your device.',
      keywords: ['compress image online', 'image compressor', 'compress jpg', 'compress png', 'reduce image size', 'optimize images for web'],
      formatLabel: 'Format',
      qualityLabel: 'Quality',
      maxWidthLabel: 'Max Width (px)',
      maxWidthPlaceholder: 'e.g. 1920',
      compressBtn: 'Compress',
      compressing: 'Compressing...',
      smallerLabel: 'smaller',
      originalLabel: 'Original',
      resultLabel: 'Result',
      uploadDifferent: '← Upload a different image',
      downloadBtn: 'Download',
      batchThumbnail: 'Batch Thumbnail',
      downloadAll: 'Download All (ZIP)',
    },
    resize: {
      title: 'Image Resizer',
      description: 'Resize images online to exact dimensions. Social media presets for Instagram, YouTube, Twitter. No upload needed.',
      longDescription: 'Resize your images to exact pixel dimensions. Choose from social media presets or enter custom width and height. Lock aspect ratio to prevent distortion.',
      keywords: ['resize image online', 'image resizer', 'resize photo', 'instagram image size', 'youtube thumbnail size', 'image dimension changer'],
      width: 'Width',
      height: 'Height',
      lockAspect: 'Aspect ratio locked',
      resizeBtn: 'Resize',
      resized: 'Resized',
      widthLabel: 'Width',
      heightLabel: 'Height',
      lockAspectTitle: 'Lock aspect ratio',
      resizedLabel: 'Resized',
      formatLabel: 'Format',
      qualityLabel: 'Quality',
      changeImage: '← Change',
      compareLabel: 'Compare with original',
      originalLabel: 'Original',
    },
    crop: {
      title: 'Image Cropper',
      description: 'Crop images online with aspect ratio presets. Circle crop, square crop, 16:9, 4:3 and more. Free & private.',
      longDescription: 'Crop your images with precision. Drag the selection handles or choose from preset aspect ratios. Preview in real-time before downloading.',
      keywords: ['crop image online', 'image cropper', 'crop photo', 'circle crop', 'square crop', 'image crop tool'],
      cropBtn: 'Crop',
      free: 'Free',
      formatLabel: 'Format',
      changeImage: '← Change',
    },
    rotate: {
      title: 'Rotate & Flip Image',
      description: 'Rotate images 90°, 180°, 270° or flip horizontally/vertically. Free online tool, no upload required.',
      longDescription: 'Rotate your images by any angle or flip them horizontally/vertically. All processing is lossless where possible — your image quality stays intact.',
      keywords: ['rotate image online', 'flip image', 'rotate photo', 'mirror image', 'image rotation tool'],
      rotate90: '↻ 90°',
      rotate180: '↻ 180°',
      rotate270: '↻ 270°',
      flipH: '↔ Flip H',
      flipV: '↕ Flip V',
      formatLabel: 'Format',
      changeImage: '← Change',
      reset: '↺ Reset',
      originalLabel: 'Original',
      resultLabel: 'Result',
    },
    watermark: {
      title: 'Add Watermark to Image',
      description: 'Add text or logo watermark to images online. Adjustable opacity, position, and tiling. Batch support. 100% private.',
      longDescription: 'Protect your images with custom watermarks. Add text or upload a logo. Control opacity, position, rotation, and tiling. Process multiple images at once.',
      keywords: ['add watermark to image', 'watermark image online', 'copyright watermark', 'batch watermark', 'photo watermark'],
      watermarkText: 'Watermark Text',
      watermarkPlaceholder: 'Enter your watermark text',
      fontSize: 'Font Size',
      fontSizeLabel: 'Font Size',
      opacity: 'Opacity',
      opacityLabel: 'Opacity',
      position: 'Position',
      positionLabel: 'Position',
      tile: 'Tile',
      tileLabel: 'Tile',
      applyBtn: 'Apply',
      processing: 'Processing...',
      downloadAll: 'Download All (ZIP)',
      downloadBtn: 'Download',
      imagesLoaded: 'image(s) loaded',
      clearAll: '← Clear',
      changeImage: '← Change',
      addLayer: 'Add',
      colorLabel: 'Color',
      rotationLabel: 'Rotation',
      positions: {
        topLeft: 'Top Left',
        topCenter: 'Top Center',
        topRight: 'Top Right',
        centerLeft: 'Center Left',
        center: 'Center',
        centerRight: 'Center Right',
        bottomLeft: 'Bottom Left',
        bottomCenter: 'Bottom Center',
        bottomRight: 'Bottom Right',
      },
    },
    colorPalette: {
      title: 'Color Palette Extractor',
      description: 'Extract dominant colors from any image. Get HEX, RGB codes. Download palette as PNG or JSON. Free online tool.',
      longDescription: 'Upload an image and instantly extract its dominant color palette. Get exact HEX and RGB values. Perfect for designers and developers who need color inspiration.',
      keywords: ['color palette from image', 'extract colors from image', 'image color picker', 'color palette generator', 'dominant colors'],
      downloadPalette: 'Download Palette (PNG)',
      copyHex: 'Copy HEX',
      changeImage: '← Change',
      deduplicate: 'Deduplicate',
      tolerance: 'Tolerance',
      colorsCount: 'colors',
    },
    faviconGenerator: {
      title: 'Favicon Generator',
      description: 'Generate favicons from any image. Get all sizes (16x16 to 512x512), ICO file, and HTML code. Free & browser-side.',
      longDescription: 'Convert any image into a complete favicon package. Generates all standard sizes, a multi-resolution ICO file, and ready-to-use HTML link tags. Perfect for web developers.',
      keywords: ['favicon generator', 'favicon maker', 'ico converter', 'website icon generator', 'png to ico'],
      generateAll: 'Generate All Sizes',
      htmlCode: 'HTML Code (copy-paste into <head>)',
      htmlCodeLabel: 'HTML Code',
      downloadAll: 'Download All (ZIP)',
      changeImage: '← Change',
      dropHint: 'JPG, PNG, WebP, AVIF — up to 50MB',
    },
    screenshotBeautify: {
      title: 'Screenshot Beautifier',
      description: 'Make screenshots look professional. Add background gradients, shadows, rounded corners, and device frames. Free online.',
      longDescription: 'Transform plain screenshots into polished marketing images. Add gradient backgrounds, subtle shadows, rounded corners, and padding. Perfect for SaaS landing pages, app store screenshots, and social media posts.',
      keywords: ['screenshot beautifier', 'screenshot mockup', 'beautify screenshot', 'screenshot editor', 'app screenshot design'],
      padding: 'Padding',
      cornerRadius: 'Corner Radius',
      shadow: 'Shadow',
      background: 'Background',
      beautifyBtn: 'Beautify',
      changeImage: '← Change',
    },
    base64: {
      title: 'Image to Base64',
      description: 'Convert images to Base64 data URIs for embedding in HTML/CSS. See size overhead. Free online, no upload.',
      longDescription: 'Convert any image to a Base64 data URI for inline embedding in HTML, CSS, or JavaScript. Get the data URI, file size comparison, and ready-to-use code snippets.',
      keywords: ['image to base64', 'base64 encoder', 'data uri generator', 'encode image to base64', 'base64 image converter'],
      copyDataUri: '📋 Copy Data URI',
      viewSnippets: 'View code snippets',
      overhead: 'overhead',
      overheadLabel: 'Overhead',
      htmlLabel: 'HTML',
      cssLabel: 'CSS',
      changeImage: '← Change',
    },
    instagramGrid: {
      title: 'Instagram Grid Maker',
      description: 'Split photos into Instagram puzzle grids. 3×3, 3×2, 3×1 layouts. Create stunning Instagram feeds. Free & private.',
      longDescription: 'Split a single image into an Instagram puzzle grid. Choose 3×3 (9 posts), 3×2 (6 posts), or 3×1 (3 posts) layouts. Each tile downloads individually, ready to post in sequence for a seamless profile feed.',
      keywords: ['instagram grid maker', 'instagram puzzle', 'split image for instagram', 'instagram grid splitter', 'instagram carousel maker'],
      splitBtn: 'Split',
      postOrder: 'Post in order for a seamless feed',
      downloadAll: 'Download All (ZIP)',
      downloadTile: 'Download Tile',
      changeImage: '← Change',
      dropHint: 'JPG, PNG, WebP — up to 50MB each',
      layout3x3: '3×3 Grid (9 posts)',
      layout3x2: '3×2 Grid (6 posts)',
      layout3x1: '3×1 Row (3 posts)',
      layout2x2: '2×2 Grid (4 posts)',
      layout2x1: '2×1 Row (2 posts)',
    },
    removeExif: {
      title: 'Remove EXIF Data',
      description: 'Strip location, camera, and timestamp metadata from images. Protect your privacy. Free online, no upload.',
      longDescription: 'Remove all EXIF metadata from your images — GPS location, camera model, timestamp, and more. Protect your privacy before sharing photos online. One click, instant results.',
      keywords: ['remove exif data', 'remove metadata from image', 'strip exif', 'photo privacy', 'remove location from photo'],
      removeBtn: 'Remove EXIF',
      removeBtnMultiple: 'Remove EXIF from All',
      processing: 'Processing...',
      howItWorks: '🔒 How it works',
      howItWorksTitle: 'How it works',
      howItWorksDesc: 'When you click "Remove EXIF", each image is redrawn on a Canvas. The browser\'s Canvas export (toBlob) automatically strips all metadata — GPS location, camera model, timestamp, and more. The pixel data stays identical.',
      stripped: 'stripped',
      strippedLabel: 'Stripped',
      noExifData: 'No EXIF data detected',
      noExifLabel: 'No EXIF data',
      downloadBtn: 'Download',
      downloadAll: 'Download All (ZIP)',
      clearAll: '← Clear',
      changeImage: '← Change',
      imagesCount: '{count} image(s)',
    },
    collage: {
      title: 'Image Collage Maker',
      description: 'Combine multiple photos into a beautiful collage grid. Choose 2, 3, 4, 6, 9-grid, or custom templates. Free online, no upload.',
      longDescription: 'Create stunning photo collages right in your browser. Upload multiple images, arrange them by drag and drop, and choose from common grid templates including 6-grid, 9-grid, and custom rows and columns. Adjust spacing, background color, and export as PNG, JPG, or WebP. All processing happens locally — your images never leave your device.',
      keywords: ['photo collage maker', 'image collage online', 'collage maker', 'picture collage', 'photo grid maker', 'combine images online', '9 grid collage', 'custom collage maker'],
      templateLabel: 'Template',
      spacingLabel: 'Spacing',
      bgColorLabel: 'Background',
      noImagesLabel: 'Add images to see preview',
      addImages: '+ Add Images',
      exportBtn: 'Export',
    },
    svgEditor: {
      title: 'SVG Editor',
      description: 'Edit SVG files online with code editor and preview. Add shapes, customize colors, export as SVG or PNG. Free browser-side tool.',
      longDescription: 'Create and edit SVG graphics directly in your browser. Use the code editor to fine-tune your SVG, add basic shapes with one click, customize colors and stroke widths, and preview changes in real-time. Export your work as SVG or PNG.',
      keywords: ['svg editor', 'svg code editor', 'edit svg online', 'svg viewer', 'svg to png', 'vector graphics editor'],
      uploadLabel: 'Open SVG',
      codeEditor: 'Code Editor',
      preview: 'Preview',
      formatBtn: 'Format',
      fillColor: 'Fill',
      strokeColor: 'Stroke',
      strokeWidth: 'Width',
      exportSvg: 'Export SVG',
      exportPng: 'Export PNG',
      width: 'Width',
      chars: 'chars',
      shapes: {
        rect: 'Rectangle',
        circle: 'Circle',
        line: 'Line',
        ellipse: 'Ellipse',
        path: 'Path',
        text: 'Text',
        image: 'Image',
      },
      dragHint: 'Click & drag elements',
      addText: 'Add Text',
      addImage: 'Add Image',
      imageLoaded: 'Image loaded',
      deleteSelected: 'Delete selected',
      updateSelected: 'Update',
      minify: 'Minify',
    },
  },
  converter: {
    title: 'to',
    description: 'Convert images online for free. 100% browser-based — your files never leave your device. No signup, no upload, instant download.',
    convertBtn: 'Convert to',
    aboutTitle: 'About',
    aboutFormat: 'About {from} and {to}',
    pageTitleFormat: '{from} to {to} Converter',
    relatedConversions: 'Related Conversions',
    allFormats: 'All Supported Formats',
    format: {
      png: 'Portable Network Graphics — lossless compression, supports transparency',
      jpg: 'JPEG — lossy compression, best for photos',
      webp: 'Google WebP — modern format, lossy + lossless, 30% smaller than JPEG',
      avif: 'AV1 Image Format — next-gen, 50% smaller than JPEG at same quality',
      bmp: 'Bitmap — uncompressed raster format',
      gif: 'Graphics Interchange Format — supports animation',
      svg: 'Scalable Vector Graphics — XML-based, infinitely scalable',
      ico: 'Icon format — used for favicons, supports multiple sizes',
      heic: 'HEIC/HEIF',
    },
  },
  faq: {
    free: {
      q: 'Is this tool really free?',
      a: 'Yes! Our tool is completely free to use. No signup, no credit card, no hidden fees. All image processing happens in your browser.',
    },
    upload: {
      q: 'Are my images uploaded to a server?',
      a: 'No. Every tool on this site processes your images entirely in your browser using the Canvas API. Your images never leave your device. This means no upload, no server, and complete privacy.',
    },
    formats: {
      q: 'What image formats are supported?',
      a: 'We support JPG, PNG, WebP, AVIF, BMP, GIF, SVG, and more. Specific input and output formats vary by tool.',
    },
    batch: {
      q: 'Can I process multiple images at once?',
      a: 'Some tools support batch processing. Look for the "📦 Batch Support" badge on the tool page.',
    },
  },

  guides: {
    meta: {
      title: 'Guides & Tutorials',
      description: 'Step-by-step guides and tutorials for image editing, conversion, and optimization.',
    },
    'how-to-compress-images': {
      title: 'How to Compress Images Online for Free',
      description: 'Learn how to reduce image file size without losing quality using our free online image compressor. Step-by-step guide with tips for web optimization.',
      keywords: ['compress images online free', 'how to compress images', 'reduce image file size', 'image compression guide', 'optimize images for web'],
      content: `## Introduction

Image compression is the process of reducing the file size of an image without significantly affecting its visual quality. Whether you're a web developer, blogger, or just someone who shares photos online, compressing your images can dramatically improve page load times and save storage space.

## Why Compress Images?

Large image files can slow down your website, consume bandwidth, and frustrate visitors. Studies show that a one-second delay in page load time can reduce conversions by 7%. By compressing your images, you can:

- **Improve page speed** — Smaller files load faster
- **Save bandwidth** — Reduce data transfer costs
- **Enhance user experience** — Visitors stay engaged
- **Boost SEO** — Google favors fast-loading pages

## Step 1: Upload Your Image

Go to our [Image Compressor](/en/tools/compress) tool. Click the upload area or drag and drop an image file. We support JPG, PNG, WebP, AVIF, and BMP formats — up to 50MB each.

All processing happens in your browser. Your images never leave your device, ensuring complete privacy.

## Step 2: Adjust Compression Settings

Once uploaded, you'll see the original image alongside compression controls:

- **Format** — Choose your output format (JPG, PNG, or WebP)
- **Quality** — Slide between 0 (smallest file) and 100 (best quality). The preview updates in real-time
- **Max Width** — Set a maximum width in pixels to resize the image during compression

The tool shows a live comparison between the original and compressed file sizes, so you can see exactly how much space you'll save.

## Step 3: Download Your Compressed Image

When you're happy with the result, click the **Download** button. The compressed image is saved to your device instantly.

For batch compression, simply upload multiple images at once. You can compress them individually or download all as a ZIP file.

## Pro Tips for Best Results

1. **Use WebP format** for the best compression ratio. WebP images are typically 25-35% smaller than JPEG at the same quality
2. **Lower quality to 70-80%** for web use — the visual difference is often imperceptible, but the file size saving is significant
3. **Set a max width** of 1920px for web images. Most displays don't need larger dimensions
4. **Always preview** — use the live comparison to ensure quality meets your standards

## Frequently Asked Questions

**Does compression reduce image quality?**
Lossy compression (JPG, WebP) reduces quality slightly, but the Image Compressor lets you control the balance between file size and quality. Lossless formats like PNG can be compressed without any quality loss.

**What's the difference between lossy and lossless compression?**
Lossy compression permanently removes some image data to reduce file size. Lossless compression reduces file size without removing any data, but typically achieves smaller savings.

**Can I compress images in batch?**
Yes! The Image Compressor supports batch processing. Upload multiple images and process them all at once.`,
    },
    'how-to-convert-png-to-jpg': {
      title: 'How to Convert PNG to JPG Online',
      description: 'Step-by-step guide to convert PNG images to JPG format online. Learn when to use JPG vs PNG, and how our free converter works in your browser.',
      keywords: ['convert png to jpg', 'png to jpg converter', 'how to convert png to jpg', 'png to jpg online free', 'change png to jpg'],
      content: `## Introduction

Converting PNG images to JPG format is a common task for web designers, photographers, and content creators. JPG files are typically much smaller than PNGs, making them ideal for websites, email attachments, and social media.

## PNG vs JPG: Which Format Should You Use?

**PNG (Portable Network Graphics)** is best for:
- Images that need transparency
- Screenshots and screen captures
- Graphics with text or sharp edges
- Images requiring lossless compression

**JPG (JPEG)** is best for:
- Photographs and complex images
- Web images where file size matters
- Images that don't need transparency
- Social media and sharing

## Step 1: Go to the Converter

Navigate to our [PNG to JPG Converter](/en/convert/png-to-jpg). The interface is clean and straightforward — no signup required.

## Step 2: Upload Your PNG

Click the upload area or drag and drop your PNG file. You can also upload multiple files for batch conversion. Supported input formats include PNG, JPG, WebP, AVIF, and BMP.

## Step 3: Adjust Conversion Settings

Advanced options let you fine-tune the output:

- **Quality** — Set JPG quality from 1 to 100. Higher values mean better quality but larger file sizes
- **Resize** — Optionally resize the image during conversion

## Step 4: Download Your JPG

Click **Convert to JPG** and the tool processes your image instantly in your browser. Download the result or continue editing.

For batch conversion, upload multiple PNGs and convert them all at once. Each image downloads individually, or you can download all as a ZIP file.

## When to Convert PNG to JPG

- **Web performance** — JPG files are 5-10x smaller than PNGs for photos
- **Email attachments** — Smaller files send faster
- **Social media** — Most platforms compress images anyway, so starting with JPG saves size
- **E-commerce** — Product photos in JPG load faster on store pages

## Important Note: Transparency

JPG does not support transparency. If your PNG has a transparent background, the converter will fill the transparent areas with white (or another background color you choose). For images requiring transparency, stick with PNG or use WebP instead.`,
    },
    'how-to-remove-exif': {
      title: 'How to Remove EXIF Data from Images',
      description: 'Protect your privacy by removing EXIF metadata from photos. Learn what EXIF data is, why it matters, and how to strip it online for free.',
      keywords: ['remove exif data', 'remove metadata from image', 'strip exif', 'photo privacy', 'remove location from photo'],
      content: `## Introduction

Every photo you take with a digital camera or smartphone contains hidden metadata called EXIF data. This information can include your location (GPS coordinates), camera model, date and time, and even the software used to edit the photo. Before sharing images online, it's important to remove this data to protect your privacy.

## What is EXIF Data?

EXIF (Exchangeable Image File Format) data is metadata embedded in image files by cameras and smartphones. It typically contains:

- **Camera information** — Make, model, lens, focal length
- **Shooting settings** — Aperture, shutter speed, ISO, flash
- **Date and time** — When the photo was taken
- **GPS location** — Latitude and longitude coordinates
- **Software** — Editing software used
- **Thumbnail** — A small preview image

## Why Remove EXIF Data?

- **Privacy protection** — GPS coordinates reveal exactly where a photo was taken, potentially exposing your home address, workplace, or vacation spots
- **Security** — Metadata can be used for social engineering or stalking
- **Professional reasons** — Photographers may want to hide camera settings
- **Legal compliance** — Some industries require metadata removal before sharing images

## Step 1: Upload Your Image

Go to our [Remove EXIF Data](/en/tools/remove-exif) tool. Drag and drop your image or click to browse. We support JPG, PNG, WebP, and HEIC formats.

## Step 2: Remove EXIF Data

Click the **Remove EXIF** button. The tool processes your image instantly in your browser. A confirmation shows how much metadata was stripped.

## Step 3: Download the Clean Image

Download your metadata-free image. All EXIF data has been removed — no GPS location, no camera info, no timestamps.

## How It Works

When you click "Remove EXIF", the image is redrawn on an HTML5 Canvas element. The browser's Canvas export automatically strips all metadata. The pixel data stays identical — only the hidden metadata is removed. All processing happens locally in your browser.

## Check Your Results

After processing, the tool shows:
- **Stripped** — Confirms metadata was removed with file size comparison
- **No EXIF Data** — If the image had no EXIF data to begin with

## Best Practices for Photo Privacy

1. **Always check before sharing** — Even photos from messaging apps may contain EXIF data
2. **Use our tool for bulk cleanup** — Process multiple images at once
3. **Disable location tagging** on your smartphone camera settings
4. **Remove EXIF before uploading** to social media or cloud storage`,
    },
  },
}

export default en;
