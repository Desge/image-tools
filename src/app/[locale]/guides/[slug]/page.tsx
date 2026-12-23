import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { AppLink } from '@/components/AppLink';
import { GUIDES, getGuideBySlug } from '@/lib/guides';
import { localeCodes, loadTranslations } from '@/i18n';
import type { Translations, GuideContent } from '@/i18n/types';
import { generateBreadcrumbSchema } from '@/lib/jsonld';

export function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];
  for (const locale of localeCodes()) {
    for (const guide of GUIDES) {
      params.push({ locale, slug: guide.slug });
    }
  }
  return params;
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
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};

  const t = await loadTranslations(locale);
  const gt = getGuideTranslation(t, slug);
  const content = gt || guide;
  const seoTitle = gt ? gt.title : (guide.seoTitle || guide.title);
  const desc = content.description;
  const fullTitle = `${seoTitle} | ${t.common.siteName}`;

  return {
    title: fullTitle,
    description: desc,
    keywords: content.keywords,
    alternates: {
      canonical: `${SITE_URL}/${locale}/guides/${slug}/`,
      languages: {
        'x-default': `${SITE_URL}/en/guides/${slug}/`,
        ...Object.fromEntries(localeCodes().map((l) => [l, `${SITE_URL}/${l}/guides/${slug}/`])),
      },
    },
    openGraph: {
      title: fullTitle,
      description: desc,
      siteName: 'ImageTools',
      url: `${SITE_URL}/${locale}/guides/${slug}/`,
      type: 'article',
      images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630 }],
    },
  };
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const t = await loadTranslations(locale);
  const gt = getGuideTranslation(t, slug);
  const guideContent = gt || guide;

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: t.common.siteName, url: `/${locale}` },
    { name: t.guides.meta.title, url: `/${locale}/guides` },
    { name: guideContent.title, url: `/${locale}/guides/${slug}` },
  ]);

  const content = guideContent.content;

  // Render markdown-like content to HTML
  function renderContent(md: string): string {
    let html = '';
    const lines = md.split('\n');
    let inList = false;

    for (let i = 0; i < lines.length; i++) {
      let line = lines[i];

      // Empty line
      if (line.trim() === '') {
        if (inList) { html += '</ul>\n'; inList = false; }
        continue;
      }

      // Headings
      if (line.startsWith('## ')) {
        if (inList) { html += '</ul>\n'; inList = false; }
        html += `<h2 class="text-2xl font-bold mt-8 mb-3" style="color:var(--text-primary)">${line.substring(3)}</h2>\n`;
        continue;
      }
      if (line.startsWith('### ')) {
        if (inList) { html += '</ul>\n'; inList = false; }
        html += `<h3 class="text-xl font-semibold mt-6 mb-2" style="color:var(--text-primary)">${line.substring(4)}</h3>\n`;
        continue;
      }

      // Bold text within lines
      line = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

      // Links
      line = line.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, text, url) => {
        // Make links locale-aware
        if (url.startsWith('/en/')) {
          url = url.replace('/en/', `/${locale}/`);
        }
        return `<a href="${url}" class="underline hover:no-underline" style="color:var(--accent-blue)">${text}</a>`;
      });

      // List items
      if (line.startsWith('- ') || line.startsWith('* ')) {
        if (!inList) { html += '<ul class="list-disc pl-6 space-y-1.5 my-3" style="color:var(--text-secondary)">\n'; inList = true; }
        html += `<li>${line.substring(2)}</li>\n`;
        continue;
      }

      // Numbered list items
      if (/^\d+\.\s/.test(line)) {
        if (inList) { html += '</ul>\n'; inList = false; }
        const content2 = line.replace(/^\d+\.\s/, '');
        html += `<p class="my-2" style="color:var(--text-secondary)"><strong class="font-semibold" style="color:var(--text-primary)">${content2}</strong></p>\n`;
        continue;
      }

      // Regular paragraphs
      if (inList) { html += '</ul>\n'; inList = false; }
      html += `<p class="my-2 leading-relaxed" style="color:var(--text-secondary)">${line}</p>\n`;
    }
    if (inList) html += '</ul>\n';

    return html;
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <article className="max-w-3xl mx-auto py-12 px-4">
        <div className="mb-6">
          <AppLink
            href={`/${locale}/guides`}
            className="text-sm hover:underline inline-flex items-center gap-1"
            style={{ color: 'var(--accent-blue)' }}
          >
            ← {t.guides.meta.title}
          </AppLink>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
          {guideContent.title}
        </h1>

        {guideContent.description && (
          <p className="text-lg mb-8" style={{ color: 'var(--text-secondary)' }}>
            {guideContent.description}
          </p>
        )}

        <div
          className="prose-like"
          dangerouslySetInnerHTML={{ __html: renderContent(content) }}
        />
      </article>
    </>
  );
}
