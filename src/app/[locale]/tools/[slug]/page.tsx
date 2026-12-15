import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { TOOLS, getRelatedTools } from '@/lib/tools';
import { localeCodes, loadTranslations } from '@/i18n';
import type { Translations } from '@/i18n';
import { generateWebApplicationSchema, generateFAQSchema, generateBreadcrumbSchema, generateHowToSchema } from '@/lib/jsonld';
import { ToolPageClient } from './ToolPageClient';
import { getToolGuideContent } from '@/lib/tool-content';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://image.toolconv.com';
const ROOT_SITE_URL = 'https://toolconv.com';
const OG_IMAGE = `${SITE_URL}/og-image.png`;
const OG_IMAGE_DARK = `${SITE_URL}/og-image-dark.png`;
const OG_MEDIA = [
  { url: OG_IMAGE, width: 1200, height: 630 },
  { url: `${OG_IMAGE_DARK}?theme=dark`, width: 1200, height: 630 },
];

// 13 个工具详情页权威归并到根站 toolconv.com 的 slug 映射
const ROOT_TOOL_SLUG_MAP: Record<string, string> = {
  base64: 'image-base64',
  collage: 'image-collage',
  'color-palette': 'image-color-palette',
  compress: 'image-compress',
  crop: 'image-crop',
  'favicon-generator': 'favicon-generator',
  'instagram-grid': 'instagram-grid',
  'remove-exif': 'remove-exif',
  resize: 'image-resize',
  rotate: 'image-rotate',
  'screenshot-beautify': 'screenshot-beautify',
  'svg-editor': 'svg-editor',
  watermark: 'image-watermark',
};

function resolveCanonicalToolMeta(locale: string, slug: string) {
  const rootSlug = ROOT_TOOL_SLUG_MAP[slug];
  if (rootSlug) {
    const enUrl = `${ROOT_SITE_URL}/tools/${rootSlug}/`;
    const zhUrl = `${ROOT_SITE_URL}/zh/tools/${rootSlug}/`;
    const canonical = locale === 'zh' ? zhUrl : enUrl;
    const homeUrl = locale === 'zh' ? `${ROOT_SITE_URL}/zh/` : `${ROOT_SITE_URL}/`;
    return {
      canonical,
      languages: {
        'x-default': enUrl,
        en: enUrl,
        zh: zhUrl,
      } as Record<string, string>,
      homeUrl,
      toolsIndexUrl: homeUrl,
    };
  }

  return {
    canonical: `${SITE_URL}/${locale}/tools/${slug}/`,
    languages: {
      'x-default': `${SITE_URL}/en/tools/${slug}/`,
      ...Object.fromEntries(localeCodes().map((l) => [l, `${SITE_URL}/${l}/tools/${slug}/`])),
    } as Record<string, string>,
    homeUrl: `/${locale}`,
    toolsIndexUrl: `/${locale}/tools`,
  };
}

// ═══════════════════════════════════════════
// 为每种语言 × 每个工具生成独立页面
// ═══════════════════════════════════════════

export function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];
  for (const locale of localeCodes()) {
    for (const tool of TOOLS) {
      params.push({ locale, slug: tool.slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const tool = TOOLS.find((t) => t.slug === slug);
  if (!tool) return {};

  const t = await loadTranslations(locale);
  const tt = getToolT(t, slug);
  const title = tt?.title || tool.title;
  const desc = tt?.description || tool.description;
  const canonicalMeta = resolveCanonicalToolMeta(locale, tool.slug);

  return {
    title: `${title} — ${t.common.seoTitleSuffix}`,
    description: t.common.seoDescription,
    alternates: {
      canonical: canonicalMeta.canonical,
      languages: canonicalMeta.languages,
    },
    openGraph: {
      title: `${title} — ${t.common.seoTitleSuffix}`,
      description: desc,
      siteName: 'ImageTools',
      url: canonicalMeta.canonical,
      type: 'website',
      images: OG_MEDIA,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} — ${t.common.seoTitleSuffix}`,
      description: desc,
      images: [OG_IMAGE, `${OG_IMAGE_DARK}?theme=dark`],
    },
  };
}

function getToolT(t: Translations, slug: string) {
  const map: Record<string, { title?: string; description?: string; longDescription?: string }> = {
    compress:              t.tools.compress,
    resize:                t.tools.resize,
    crop:                  t.tools.crop,
    rotate:                t.tools.rotate,
    watermark:             t.tools.watermark,
    'color-palette':       t.tools.colorPalette,
    'favicon-generator':   t.tools.faviconGenerator,
    'screenshot-beautify': t.tools.screenshotBeautify,
    base64:                t.tools.base64,
    'instagram-grid':      t.tools.instagramGrid,
    'remove-exif':         t.tools.removeExif,
    'collage':             t.tools.collage,
    'svg-editor':          t.tools.svgEditor,
  };
  return map[slug] || null;
}

export default async function LocaleToolPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const tool = TOOLS.find((t) => t.slug === slug);
  if (!tool) notFound();

  // 服务端预加载翻译
  const t = await loadTranslations(locale);
  const tt = getToolT(t, slug);
  const relatedTools = getRelatedTools(tool);
  const guide = getToolGuideContent(tool);

  // JSON-LD schemas（与根站权威归并 URL 保持一致）
  const canonicalMeta = resolveCanonicalToolMeta(locale, tool.slug);
  const webAppSchema = generateWebApplicationSchema(
    tt?.title || tool.title,
    tt?.description || tool.description,
    canonicalMeta.canonical,
    'MultimediaApplication'
  );
  const faqSchema = generateFAQSchema([
    ...guide.faqs.map((faq) => ({ question: faq.q, answer: faq.a })),
    { question: t.faq.free.q, answer: t.faq.free.a },
    { question: t.faq.upload.q, answer: t.faq.upload.a },
    { question: t.faq.formats.q, answer: t.faq.formats.a },
    { question: t.faq.batch.q, answer: t.faq.batch.a },
  ]);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: t.common.siteName, url: canonicalMeta.homeUrl },
    { name: t.common.breadcrumbTools, url: canonicalMeta.toolsIndexUrl },
    { name: tt?.title || tool.title, url: canonicalMeta.canonical },
  ]);
  const howToSchema = generateHowToSchema(
    `How to use ${tt?.title || tool.title}`,
    guide.steps,
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <ToolPageClient t={t} locale={locale} tool={tool} relatedTools={relatedTools} />
    </>
  );
}
