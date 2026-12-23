// ═══════════════════════════════════════════
// 指南注册表
// ═══════════════════════════════════════════

export interface GuideMeta {
  slug: string;
  title: string;
  /** 可选 SEO 标题（不包含品牌后缀），用于保证 <title> 不超过 60 字符 */
  seoTitle?: string;
  description: string;
  label: string;
  keywords: string[];
  content: string;
}

export const GUIDES: GuideMeta[] = [
  {
    slug: 'how-to-compress-images',
    title: 'How to Compress Images',
    description:
      'Learn how to reduce image file size without losing quality. Step-by-step guide with free online tools.',
    label: 'CMP',
    keywords: ['compress images', 'image compression', 'reduce image file size', 'web image optimization'],
    content: `## Introduction

Image compression reduces file size while keeping the visual result acceptable for its final use. A product photo, a blog hero image, and a profile avatar all need different compression settings, so the best result is rarely the smallest possible file.

## Recommended workflow

1. Start with the original image instead of a copy that has already been compressed.
2. Choose WebP for most website images, JPG for wide compatibility, and PNG only when transparency or crisp interface graphics matter.
3. Set quality around 75-85 for photos, then compare the preview at the actual display size.
4. Resize oversized images before downloading. A 4000 px photo used in a 1200 px layout wastes bandwidth.
5. Keep the original file separately if you may need to edit it again later.

## Practical example

A 3200 x 2133 JPG from a camera may be 3-5 MB. For a blog cover shown at 1200 px wide, resizing to 1600 px and exporting as WebP quality 80 often creates a file under 400 KB with little visible change on the page.

## Privacy note

Use browser-side compression when working with client photos, internal screenshots, or unpublished campaign assets. ToolConv processes the image locally in the browser, so the file does not need to be uploaded to a conversion server.

## Troubleshooting

If the compressed image looks blurry, increase quality first and resize less aggressively. If colors look different, export to JPG or WebP from an sRGB original. If transparency disappears, use PNG or WebP instead of JPG.`,
  },
  {
    slug: 'how-to-convert-png-to-jpg',
    title: 'How to Convert PNG to JPG',
    description:
      'Step-by-step guide to convert PNG images to JPG format online. Free, fast, and private.',
    label: 'FMT',
    keywords: ['convert PNG to JPG', 'PNG vs JPG', 'image format conversion', 'JPG converter'],
    content: `## Introduction

PNG and JPG solve different image problems. PNG is ideal for transparent graphics, UI screenshots, and hard edges. JPG is usually better for photos because it keeps file sizes smaller.

## Before you convert

Check whether the PNG uses transparency. JPG does not support transparent pixels, so transparent areas must be filled with a background color. If the image is a logo, icon, or screenshot with text, PNG or WebP may preserve edges better than JPG.

## Conversion steps

1. Open the PNG to JPG converter.
2. Add one or more PNG files.
3. Choose a quality value between 80 and 90 for general sharing.
4. Preview the output against the original.
5. Download the JPG files or a ZIP for batch work.

## When JPG is the right output

Use JPG for product photos, blog images, social sharing, email attachments, and CMS uploads where transparency is not required. It is widely supported and usually much smaller than PNG for photographic content.

## Common mistakes

Do not convert screenshots with small text to low-quality JPG, because compression artifacts can make text hard to read. Do not use JPG for favicons or logos that need transparent backgrounds.`,
  },
  {
    slug: 'how-to-remove-exif',
    title: 'How to Remove EXIF Data from Images',
    description:
      'Protect your privacy by removing EXIF metadata from photos. Free online tool — no upload needed.',
    label: 'EXIF',
    keywords: ['remove EXIF data', 'photo metadata privacy', 'strip image metadata', 'remove GPS from photo'],
    content: `## Introduction

EXIF metadata can store camera settings, capture time, device model, software names, thumbnails, and sometimes GPS coordinates. That information is useful in a photo library but risky when publishing images publicly.

## What to remove

For public sharing, remove GPS location, camera serial details, editing software metadata, and embedded thumbnails. Keeping basic color information is usually fine because it helps the image display correctly.

## Safe sharing workflow

1. Open the Remove EXIF tool.
2. Add the photo you plan to publish.
3. Review whether metadata is present.
4. Strip metadata and download a clean copy.
5. Share the cleaned copy instead of the original.

## Practical example

A phone photo taken at home may contain latitude and longitude coordinates. Removing EXIF before posting it to a forum prevents the image file itself from revealing where the photo was captured.

## Limitations

Metadata removal does not hide visible information inside the picture. Street signs, reflections, badges, screens, and document text must be cropped or blurred separately before sharing.`,
  },
  {
    slug: 'jpg-png-webp-avif-guide',
    title: 'JPG vs PNG vs WebP vs AVIF: Which Image Format Should You Use?',
    seoTitle: 'JPG vs PNG vs WebP vs AVIF Format Guide',
    description:
      'A practical guide to choosing image formats for websites, social posts, screenshots, icons, and photo-heavy pages.',
    label: 'FMT',
    keywords: ['JPG vs PNG vs WebP vs AVIF', 'best image format', 'web image formats', 'image format guide'],
    content: `## The short answer

Use JPG for compatibility, PNG for transparency and crisp graphics, WebP for modern websites, and AVIF when maximum compression matters and your audience uses newer browsers.

## Format comparison

JPG is best for photos and legacy systems. It is lossy, widely supported, and usually small enough for email and CMS uploads.

PNG is best for transparent backgrounds, UI screenshots, charts, and images with sharp text. It is often much larger than JPG for photos.

WebP supports both lossy and lossless compression, plus transparency. It is a strong default for web pages because it usually beats JPG and PNG on file size.

AVIF can produce excellent compression, especially for large photographs, but encoding may be slower and older tools may not support it.

## Practical choices

For a blog hero image, export WebP and keep a JPG fallback if your publishing system needs it. For a transparent logo, use PNG or WebP. For screenshots with small labels, test PNG and WebP before using JPG. For high-volume image galleries, compare WebP and AVIF at the same visual size.

## Quality settings

Quality numbers are not identical across formats. JPG quality 80 and WebP quality 80 do not mean the same internal compression. Always compare output visually and by file size instead of trusting the number alone.

## Privacy and workflow

When converting client or unpublished images, prefer a local browser converter. It lets you test formats quickly without sending original files to a server.`,
  },
  {
    slug: 'best-image-sizes-for-social-and-web',
    title: 'Best Image Sizes for Websites, Social Posts, and Thumbnails',
    seoTitle: 'Best Image Sizes for Web & Social Media',
    description:
      'Common image dimensions for blog covers, product cards, YouTube thumbnails, Instagram posts, and Open Graph previews.',
    label: 'SIZE',
    keywords: ['best image sizes', 'website image dimensions', 'social media image sizes', 'thumbnail dimensions'],
    content: `## Why dimensions matter

Image dimensions affect sharpness, cropping, layout stability, and load time. Uploading a 5000 px image for a 320 px card makes the page heavier without improving what users see.

## Useful target sizes

Blog cover images often work well at 1600 x 900 or 1200 x 630. Open Graph previews commonly use 1200 x 630. YouTube thumbnails use 1280 x 720. Square social posts commonly use 1080 x 1080. Product grid images often use 1000-1600 px on the longest side so zoom views remain clear.

## Workflow

1. Decide where the image will appear.
2. Resize to 1.5-2x the displayed CSS size for high-density screens.
3. Crop to the correct aspect ratio before compression.
4. Export WebP or JPG depending on platform support.
5. Check the final page on mobile, not only desktop.

## Avoiding layout shifts

Set width, height, or aspect ratio in your page templates. This reserves space before images load and prevents text from jumping around.

## Common mistake

Do not use one exported size for every placement. A full-width hero, a small card thumbnail, and a social preview need different crops and compression settings.`,
  },
  {
    slug: 'how-image-compression-affects-quality',
    title: 'How Image Compression Affects Quality and File Size',
    seoTitle: 'How Image Compression Affects Quality',
    description:
      'Learn how quality sliders, resizing, chroma detail, and output formats change the final look and weight of an image.',
    label: 'QLTY',
    keywords: ['image compression quality', 'quality slider explained', 'lossy compression', 'image optimization'],
    content: `## What compression changes

Lossy compression removes visual information that the encoder predicts people will notice less. The result can be dramatically smaller, but pushing compression too far creates blockiness, ringing around edges, banding in gradients, and muddy texture.

## Quality sliders are relative

A quality value is a hint to the encoder, not a universal scale. JPG quality 75, WebP quality 75, and AVIF quality 75 can produce very different file sizes and visual results.

## Resize before compressing

Dimensions often matter more than quality. Reducing a 4000 px image to 1600 px can save more bytes than lowering quality alone, and it usually looks better than keeping huge dimensions with harsh compression.

## What to inspect

Look at faces, text edges, gradients, product details, and flat backgrounds. These areas reveal compression problems quickly. Preview the image at the size users will actually see.

## Good defaults

For web photos, try WebP quality 80 and resize to the needed display size. For JPG, start around quality 82. For screenshots or graphics with text, compare PNG and WebP lossless before using lossy output.`,
  },
  {
    slug: 'how-to-create-a-favicon-package',
    title: 'How to Create a Favicon Package from One Image',
    description:
      'Prepare favicon.ico, PNG icons, and app icons from a single source image without sending brand assets to a server.',
    label: 'ICO',
    keywords: ['favicon package', 'create favicon', 'favicon sizes', 'website icon guide'],
    content: `## Start with the right source

Use a square source image at least 512 x 512 px. Simple shapes work better than detailed artwork because favicons are displayed at very small sizes.

## Required sizes

A practical favicon package includes favicon.ico for older browsers, 16 x 16 and 32 x 32 PNG icons for browser tabs, 180 x 180 for Apple touch icons, and 192 x 192 or 512 x 512 for web app manifests.

## Design checks

Remove tiny text, increase contrast, and test the icon on light and dark browser chrome. If the logo depends on a thin outline, add a solid background or simplified mark for small sizes.

## Workflow

1. Upload the square source image.
2. Generate the favicon package.
3. Download the ZIP.
4. Add the files to your public assets folder.
5. Copy the generated HTML link tags into the site head.

## Privacy note

Brand marks, unreleased logos, and client assets can be sensitive. Browser-side generation lets you create favicon files without uploading the source artwork.`,
  },
  {
    slug: 'how-to-beautify-screenshots-for-guides',
    title: 'How to Beautify Screenshots for Guides and Product Pages',
    seoTitle: 'How to Beautify Screenshots for Guides',
    description:
      'Turn plain screenshots into polished guide images with padding, background, rounded corners, and export settings.',
    label: 'SHOT',
    keywords: ['beautify screenshots', 'screenshot guide images', 'product screenshot background', 'screenshot presentation'],
    content: `## Why polish screenshots

Raw screenshots often look cramped when placed inside documentation, landing pages, and tutorials. Adding padding, a calm background, and a consistent corner radius makes the image easier to scan.

## Recommended setup

Use a neutral background, 48-96 px of padding, a modest corner radius, and a soft shadow only when it improves separation. Keep the screenshot itself readable; decoration should never hide interface text.

## Workflow

1. Capture the screenshot at a clean viewport size.
2. Remove browser clutter unless it is relevant to the explanation.
3. Add padding and background in the screenshot beautifier.
4. Export WebP for web pages or PNG when you need lossless UI text.
5. Add descriptive alt text when publishing the image.

## Accessibility checks

Make sure text inside the screenshot remains readable on mobile. Do not rely on the screenshot as the only place where important instructions appear; repeat key steps in page text.

## Common mistake

Avoid heavy blur, dramatic shadows, and oversized backgrounds for instructional images. Users need to inspect the actual interface, not fight the presentation.`,
  },
];

export function getGuideBySlug(slug: string): GuideMeta | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
