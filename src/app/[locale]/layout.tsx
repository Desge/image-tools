import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LOCALES, getLocaleInfo, localeCodes, loadTranslations } from '@/i18n';
import { ThemeProvider } from '@/context/ThemeContext';
import { LocaleHeader } from '@/components/ui/LocaleHeader';
import { LocaleInit } from '@/components/ui/LocaleInit';
import { AdSenseScript } from '@/components/ads/AdSenseScript';
import { FooterSection } from '@/components/ui/FriendlyLinks';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://image.toolconv.com';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await loadTranslations(locale);
  return {
    title: t.common.seoTitleSuffix,
    description: t.common.seoDescription,
    alternates: {
      canonical: `${SITE_URL}/${locale}/`,
      languages: {
        'x-default': `${SITE_URL}/en/`,
        ...Object.fromEntries(LOCALES.map((l) => [l.code, `${SITE_URL}/${l.code}/`])),
      },
    },
    openGraph: {
      locale,
      siteName: t.common.siteName,
      title: t.common.siteName,
      description: t.common.seoDescription,
      url: `${SITE_URL}/${locale}/`,
      type: 'website',
      images: [
        { url: `${SITE_URL}/og-image.png`, width: 1200, height: 630 },
        { url: `${SITE_URL}/og-image-dark.png?theme=dark`, width: 1200, height: 630 },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: t.common.siteName,
      description: t.common.seoDescription,
      images: [`${SITE_URL}/og-image.png`, `${SITE_URL}/og-image-dark.png?theme=dark`],
    },
  };
}

export function generateStaticParams() {
  return localeCodes().map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!localeCodes().includes(locale)) notFound();

  const info = getLocaleInfo(locale);
  const t = await loadTranslations(locale);

  return (
    <html lang={locale} className="scroll-smooth">
      <head>
        {/* Language redirect — check shared cookie before paint */}
        <script dangerouslySetInnerHTML={{ __html: `(function(){var m=document.cookie.match('(^|;)\\s*toolconv_lang\\s*=\\s*([^;]+)');if(m){var L=m[2],p=window.location.pathname.split('/'),u=p[1],v=['en','zh','es','ja','fr','de','pt','ko','ru','ar','hi','it'];if(v.includes(L)&&L!==u){p[1]=L;window.location.replace(p.join('/')+window.location.search)}}})()` }} />
        <script defer data-domain="image.toolconv.com" src="https://plausible.io/js/script.js" />
      </head>
      <body className="font-sans antialiased">
        <LocaleInit locale={locale} dir={info.dir} />
        <AdSenseScript />
        <ThemeProvider>
          <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
            <LocaleHeader locale={locale} t={t} />
            <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">{children}</main>
            <footer className="mt-16 pt-8 pb-8 border-t"
              style={{ borderColor: 'var(--border-primary)', color: 'var(--text-tertiary)' }}>
              {/* Friendly links + Legal links + Copyright */}
              <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <FooterSection
                  locale={locale}
                  currentSite="image"
                  siteName="ImageTools"
                  variant="card"
                  themeMode="css-var"
                />
              </div>
            </footer>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
