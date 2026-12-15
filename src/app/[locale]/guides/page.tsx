import type { Metadata } from 'next';
import { AppLink } from '@/components/AppLink';
import { localeCodes, loadTranslations } from '@/i18n';
import { GUIDES } from '@/lib/guides';
import type { Translations, GuideContent } from '@/i18n/types';
import { generateOrganizationSchema, generateBreadcrumbSchema } from '@/lib/jsonld';

export function generateStaticParams() {
  return localeCodes().map((locale) => ({ locale }));
}

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://image.toolconv.com';

function getGuideTranslation(t: Translations, slug: string): GuideContent | null {
  const map: Record<string, GuideContent> = {
    'how-to-compress-images': t.guides['how-to-compress-images'],
    'how-to-convert-png-to-jpg': t.guides['how-to-convert-png-to-jpg'],
    'how-to-remove-exif': t.guides['how-to-remove-exif'],
  };
  return map[slug] || null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await loadTranslations(locale);
  return {
    title: `${t.guides.meta.title} — ${t.common.seoTitleSuffix}`,
    description: t.guides.meta.description,
    alternates: {
      canonical: `${SITE_URL}/${locale}/guides/`,
      languages: {
        'x-default': `${SITE_URL}/en/guides/`,
        ...Object.fromEntries(localeCodes().map((l) => [l, `${SITE_URL}/${l}/guides/`])),
      },
    },
    openGraph: {
      title: `${t.guides.meta.title} — ${t.common.seoTitleSuffix}`,
      description: t.guides.meta.description,
      siteName: 'ImageTools',
      url: `${SITE_URL}/${locale}/guides/`,
      type: 'website',
      images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630 }],
    },
  };
}

export default async function GuidesListPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await loadTranslations(locale);

  const orgSchema = generateOrganizationSchema();
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: t.common.siteName, url: `/${locale}` },
    { name: t.guides.meta.title, url: `/${locale}/guides` },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <div className="max-w-4xl mx-auto py-12 px-4">
        <h1 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
          {t.guides.meta.title}
        </h1>
        <p className="text-lg mb-10" style={{ color: 'var(--text-secondary)' }}>
          {t.guides.meta.description}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GUIDES.map((guide) => {
            const gt = getGuideTranslation(t, guide.slug);
            const content = gt || guide;
            return (
              <AppLink
                key={guide.slug}
                href={`/${locale}/guides/${guide.slug}`}
                className="group p-6 rounded-lg border transition-all hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{ borderColor: 'var(--border-primary)', backgroundColor: 'var(--bg-card)' }}
              >
                <div className="mb-3 text-xs font-semibold tracking-wide uppercase" style={{ color: 'var(--accent-blue)' }}>
                  {guide.label}
                </div>
                <h2 className="text-lg font-semibold group-hover:underline" style={{ color: 'var(--text-primary)' }}>
                  {content.title}
                </h2>
                <p className="mt-2 text-sm line-clamp-3" style={{ color: 'var(--text-secondary)' }}>
                  {content.description}
                </p>
              </AppLink>
            );
          })}
        </div>
      </div>
    </>
  );
}
