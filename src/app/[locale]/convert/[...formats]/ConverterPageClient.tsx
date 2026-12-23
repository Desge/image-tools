'use client';

import dynamic from 'next/dynamic';
import { AppLink } from '@/components/AppLink';
import type { FormatInfo } from '@/data/formats';
import { FORMATS } from '@/data/formats';
import type { Translations } from '@/i18n';
import { getConverterPageContent, getCuratedRelatedPairs } from '@/lib/convert-content';

const ImageConverter = dynamic(() => import('@/components/tools/ImageConverter').then((m) => ({ default: m.ImageConverter })), { ssr: false });

interface Props {
  t: Translations;
  locale: string;
  from: FormatInfo;
  to: FormatInfo;
  allPairs: { from: FormatInfo; to: FormatInfo; slug: string }[];
}

export function ConverterPageClient({ t, locale, from, to, allPairs }: Props) {
  const relatedPairs = getCuratedRelatedPairs(from, to, allPairs, 5);
  const content = getConverterPageContent(from, to, locale);

  return (
    <div className="min-h-screen">
      <nav className="mb-6 text-sm" style={{ color: 'var(--text-tertiary)' }}>
        <AppLink href={`/${locale}`} className="hover:underline" style={{ color: 'var(--text-link)' }}>{t.nav.home}</AppLink>
        <span className="mx-2">/</span>
        <AppLink href={`/${locale}/convert`} className="hover:underline" style={{ color: 'var(--text-link)' }}>{t.nav.convert}</AppLink>
        <span className="mx-2">/</span>
        <span style={{ color: 'var(--text-primary)' }}>{from.name} → {to.name}</span>
      </nav>

      <header className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
          {t.converter.pageTitleFormat.replace('{from}', from.name).replace('{to}', to.name)}
        </h1>
        <p className="mt-3 text-lg max-w-2xl" style={{ color: 'var(--text-secondary)' }}>
          {t.converter.description}
        </p>
        <div className="flex flex-wrap gap-2 mt-4">
          <span className="px-2.5 py-1 rounded-full text-xs font-medium"
            style={{ backgroundColor: 'var(--bg-badge-green)', color: 'var(--text-badge-green)' }}>{t.common.privacyBadge}</span>
          <span className="px-2.5 py-1 rounded-full text-xs font-medium"
            style={{ backgroundColor: 'var(--bg-badge-blue)', color: 'var(--text-badge-blue)' }}>{t.common.noUploadBadge}</span>
        </div>
      </header>

      <div className="mb-12"><ImageConverter fromFormat={from.id} toFormat={to.id} t={t} /></div>

      {/* 格式概述与对比 */}
      <section className="mb-10 max-w-4xl space-y-6">
        <div>
          <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>
            {content.overviewHeading}
          </h2>
          <div className="space-y-3 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {content.overviewBody.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl" style={{ backgroundColor: 'var(--bg-secondary)' }}>
            <h3 className="font-medium" style={{ color: 'var(--text-primary)' }}>{from.name}</h3>
            <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>{(t.converter.format as Record<string, string>)[from.id] || from.description}</p>
          </div>
          <div className="p-4 rounded-xl" style={{ backgroundColor: 'var(--bg-secondary)' }}>
            <h3 className="font-medium" style={{ color: 'var(--text-primary)' }}>{to.name}</h3>
            <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>{(t.converter.format as Record<string, string>)[to.id] || to.description}</p>
          </div>
        </div>

        <div className="rounded-xl border overflow-x-auto" style={{ borderColor: 'var(--border-primary)', backgroundColor: 'var(--bg-card)' }}>
          <h3 className="px-4 py-3 text-sm font-semibold border-b" style={{ borderColor: 'var(--border-primary)', color: 'var(--text-primary)' }}>
            {content.specsHeading}
          </h3>
          <table className="w-full text-sm text-left">
            <thead>
              <tr style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>
                <th className="px-4 py-2 font-medium">{content.labels.inputFormat}</th>
                <th className="px-4 py-2 font-medium">{content.specsInputLabel}</th>
                <th className="px-4 py-2 font-medium">{content.specsOutputLabel}</th>
              </tr>
            </thead>
            <tbody>
              {content.specs.map((row) => (
                <tr key={row.label} className="border-t" style={{ borderColor: 'var(--border-primary)' }}>
                  <th className="px-4 py-2 font-medium whitespace-nowrap" style={{ color: 'var(--text-primary)' }}>{row.label}</th>
                  <td className="px-4 py-2" style={{ color: 'var(--text-secondary)' }}>{row.fromValue}</td>
                  <td className="px-4 py-2" style={{ color: 'var(--text-secondary)' }}>{row.toValue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 分步使用说明、用途、隐私与限制 */}
      <section className="mb-10 max-w-4xl grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border p-5" style={{ borderColor: 'var(--border-primary)', backgroundColor: 'var(--bg-card)' }}>
          <h2 className="text-lg font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>
            {content.stepsHeading}
          </h2>
          <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {content.steps.map((step, idx) => (
              <li key={idx}>{step}</li>
            ))}
          </ol>
        </div>

        <div className="rounded-xl border p-5" style={{ borderColor: 'var(--border-primary)', backgroundColor: 'var(--bg-card)' }}>
          <h2 className="text-lg font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>
            {content.useCasesHeading}
          </h2>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {content.useCases.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border p-5" style={{ borderColor: 'var(--border-primary)', backgroundColor: 'var(--bg-card)' }}>
          <h2 className="text-lg font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>
            {content.privacyHeading}
          </h2>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {content.privacyBody}
          </p>
        </div>

        <div className="rounded-xl border p-5" style={{ borderColor: 'var(--border-primary)', backgroundColor: 'var(--bg-card)' }}>
          <h2 className="text-lg font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>
            {content.limitationsHeading}
          </h2>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {content.limitations.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 相关工具直链 */}
      {content.relatedTools.length > 0 && (
        <section className="mb-10 max-w-4xl">
          <h2 className="text-xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
            {content.relatedToolsHeading}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {content.relatedTools.map((tool) => (
              <AppLink
                key={tool.slug}
                href={`/${locale}/tools/${tool.slug}/`}
                className="p-4 rounded-xl border transition-colors hover:underline"
                style={{ borderColor: 'var(--border-primary)', backgroundColor: 'var(--bg-secondary)' }}
              >
                <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{tool.label}</p>
                <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{tool.reason}</p>
              </AppLink>
            ))}
          </div>
        </section>
      )}

      {/* 常见问题 */}
      <section className="mb-10 max-w-4xl">
        <h2 className="text-xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
          {content.faqHeading}
        </h2>
        <dl className="space-y-3">
          {content.faqs.map((faq, idx) => (
            <div key={idx} className="p-4 rounded-xl" style={{ backgroundColor: 'var(--bg-secondary)' }}>
              <dt className="font-medium text-sm" style={{ color: 'var(--text-primary)' }}>{faq.q}</dt>
              <dd className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{faq.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      {relatedPairs.length > 0 && (
        <section className="mb-12">
          <h2 className="text-xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>{t.converter.relatedConversions}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {relatedPairs.map((p) => (
              <AppLink key={p.slug} href={`/${locale}/convert/${p.slug}/`}
                className="px-3 py-2 rounded-lg text-sm border transition-colors hover:underline text-center"
                style={{ borderColor: 'var(--border-primary)', color: 'var(--text-secondary)' }}>
                {p.from.name} → {p.to.name}
              </AppLink>
            ))}
          </div>
        </section>
      )}

      <section>
        <h2 className="text-xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>{t.converter.allFormats}</h2>
        <div className="flex flex-wrap gap-2">
          {FORMATS.map((f) => (
            <AppLink
              key={f.id}
              href={f.id === from.id ? '#' : `/${locale}/convert/${from.id}-to-${f.id}/`}
              className="px-3 py-1.5 rounded-full text-sm border transition-colors"
              style={{
                borderColor: f.id === from.id ? 'var(--accent)' : 'var(--border-primary)',
                backgroundColor: f.id === from.id ? 'var(--accent-light)' : 'transparent',
                color: f.id === from.id ? 'var(--text-link)' : 'var(--text-secondary)',
              }}>
              {f.name}
            </AppLink>
          ))}
        </div>
      </section>
    </div>
  );
}
