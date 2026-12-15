import type { Metadata } from 'next';
import { AppLink } from '@/components/AppLink';
import { localeCodes, loadTranslations } from '@/i18n';
import { TOOLS } from '@/lib/tools';
import type { Translations } from '@/i18n';
import { generateOrganizationSchema, generateBreadcrumbSchema } from '@/lib/jsonld';

export function generateStaticParams() {
  return localeCodes().map((locale) => ({ locale }));
}

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://image.toolconv.com';

function getToolTranslations(t: Translations, slug: string) {
  const map: Record<string, { title: string; description: string; longDescription: string }> = {
    compress: t.tools.compress,
    resize: t.tools.resize,
    crop: t.tools.crop,
    rotate: t.tools.rotate,
    watermark: t.tools.watermark,
    'color-palette': t.tools.colorPalette,
    'favicon-generator': t.tools.faviconGenerator,
    'screenshot-beautify': t.tools.screenshotBeautify,
    base64: t.tools.base64,
    'instagram-grid': t.tools.instagramGrid,
    'remove-exif': t.tools.removeExif,
    collage: t.tools.collage,
    'svg-editor': t.tools.svgEditor,
  };
  return map[slug] || { title: '', description: '', longDescription: '' };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await loadTranslations(locale);
  return {
    title: `${t.toolPage.allImageTools} — ${t.common.seoTitleSuffix}`,
    description: t.common.seoDescription,
    alternates: {
      canonical: `${SITE_URL}/${locale}/tools/`,
      languages: {
        'x-default': `${SITE_URL}/en/tools/`,
        ...Object.fromEntries(localeCodes().map((l) => [l, `${SITE_URL}/${l}/tools/`])),
      },
    },
    openGraph: {
      title: `${t.toolPage.allImageTools} — ${t.common.seoTitleSuffix}`,
      description: t.common.seoDescription,
      siteName: 'ImageTools',
      url: `${SITE_URL}/${locale}/tools/`,
      type: 'website',
      images: [
        { url: `${SITE_URL}/og-image.png`, width: 1200, height: 630 },
        { url: `${SITE_URL}/og-image-dark.png?theme=dark`, width: 1200, height: 630 },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${t.toolPage.allImageTools} — ${t.common.seoTitleSuffix}`,
      description: t.common.seoDescription,
      images: [`${SITE_URL}/og-image.png`, `${SITE_URL}/og-image-dark.png?theme=dark`],
    },
  };
}

export default async function ToolsListPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await loadTranslations(locale);

  const orgSchema = generateOrganizationSchema();
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: t.common.siteName, url: `/${locale}` },
    { name: t.common.breadcrumbTools, url: `/${locale}/tools` },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <div className="max-w-4xl mx-auto py-12 px-4">
        <h1 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
          {t.toolPage.allImageTools}
        </h1>
        <p className="text-lg mb-10" style={{ color: 'var(--text-secondary)' }}>
          {t.common.tagline}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {TOOLS.map((tool) => {
            const tt = getToolTranslations(t, tool.slug);
            return (
              <AppLink
                key={tool.slug}
                href={`/${locale}/tools/${tool.slug}`}
                className="group p-5 rounded-xl border transition-all duration-200 hover:shadow-md hover:-translate-y-0.5"
                style={{ borderColor: 'var(--border-primary)', backgroundColor: 'var(--bg-card)' }}
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-3xl">{tool.icon}</span>
                  <h2 className="text-base font-semibold group-hover:underline" style={{ color: 'var(--text-primary)' }}>
                    {tt.title || tool.title}
                  </h2>
                </div>
                <p className="text-sm line-clamp-2" style={{ color: 'var(--text-secondary)' }}>
                  {tt.description || tool.description}
                </p>
                <div className="flex flex-wrap gap-1 mt-3">
                  {tool.inputFormats.slice(0, 3).map((f) => (
                    <span
                      key={f}
                      className="px-2 py-0.5 text-xs rounded-md"
                      style={{ backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-secondary)' }}
                    >
                      {f}
                    </span>
                  ))}
                  {tool.batchSupport && (
                    <span
                      className="px-2 py-0.5 text-xs rounded-md"
                      style={{ backgroundColor: 'var(--bg-badge-orange)', color: 'var(--text-badge-orange)' }}
                    >
                      {t.common.batchBadge}
                    </span>
                  )}
                </div>
              </AppLink>
            );
          })}
        </div>
      </div>
    </>
  );
}
