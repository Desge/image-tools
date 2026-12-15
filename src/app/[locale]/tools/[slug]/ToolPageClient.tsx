'use client';

import { useMemo } from 'react';
import dynamic from 'next/dynamic';
import { AppLink } from '@/components/AppLink';
import type { ToolMeta } from '@/lib/types';
import type { Translations } from '@/i18n';
import { CATEGORIES, TOOLS } from '@/lib/tools';
import { AdBanner } from '@/components/ads/AdBanner';
import { getToolGuideContent } from '@/lib/tool-content';

// 模块顶层静态声明 13 个工具懒加载组件，满足 React Compiler 静态组件规则
const ImageCompressor = dynamic(() => import('@/components/tools/ImageCompressor').then((m) => ({ default: m.ImageCompressor })), { ssr: false });
const ImageResizer = dynamic(() => import('@/components/tools/ImageResizer').then((m) => ({ default: m.ImageResizer })), { ssr: false });
const ImageCropper = dynamic(() => import('@/components/tools/ImageCropper').then((m) => ({ default: m.ImageCropper })), { ssr: false });
const ImageRotator = dynamic(() => import('@/components/tools/ImageRotator').then((m) => ({ default: m.ImageRotator })), { ssr: false });
const WatermarkTool = dynamic(() => import('@/components/tools/WatermarkTool').then((m) => ({ default: m.WatermarkTool })), { ssr: false });
const ColorPaletteExtractor = dynamic(() => import('@/components/tools/ColorPaletteExtractor').then((m) => ({ default: m.ColorPaletteExtractor })), { ssr: false });
const FaviconGenerator = dynamic(() => import('@/components/tools/FaviconGenerator').then((m) => ({ default: m.FaviconGenerator })), { ssr: false });
const ScreenshotBeautifier = dynamic(() => import('@/components/tools/ScreenshotBeautifier').then((m) => ({ default: m.ScreenshotBeautifier })), { ssr: false });
const Base64Encoder = dynamic(() => import('@/components/tools/Base64Encoder').then((m) => ({ default: m.Base64Encoder })), { ssr: false });
const InstagramGridMaker = dynamic(() => import('@/components/tools/InstagramGridMaker').then((m) => ({ default: m.InstagramGridMaker })), { ssr: false });
const ExifRemover = dynamic(() => import('@/components/tools/ExifRemover').then((m) => ({ default: m.ExifRemover })), { ssr: false });
const ImageCollage = dynamic(() => import('@/components/tools/ImageCollage').then((m) => ({ default: m.ImageCollage })), { ssr: false });
const SvgEditor = dynamic(() => import('@/components/tools/SvgEditor').then((m) => ({ default: m.SvgEditor })), { ssr: false });

function renderToolComponent(slug: string, t: Translations) {
  switch (slug) {
    case 'compress': return <ImageCompressor t={t} />;
    case 'resize': return <ImageResizer t={t} />;
    case 'crop': return <ImageCropper t={t} />;
    case 'rotate': return <ImageRotator t={t} />;
    case 'watermark': return <WatermarkTool t={t} />;
    case 'color-palette': return <ColorPaletteExtractor t={t} />;
    case 'favicon-generator': return <FaviconGenerator t={t} />;
    case 'screenshot-beautify': return <ScreenshotBeautifier t={t} />;
    case 'base64': return <Base64Encoder t={t} />;
    case 'instagram-grid': return <InstagramGridMaker t={t} />;
    case 'remove-exif': return <ExifRemover t={t} />;
    case 'collage': return <ImageCollage t={t} />;
    case 'svg-editor': return <SvgEditor t={t} />;
    default: return null;
  }
}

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
    'collage': t.tools.collage,
    'svg-editor': t.tools.svgEditor,
  };
  return map[slug] || { title: '', description: '', longDescription: '' };
}

function getCategoryLabel(t: Translations, key: string): string {
  const map: Record<string, string> = {
    edit: t.home.categoryEdit,
    convert: t.home.categoryConvert,
    compress: t.home.categoryCompress,
    generate: t.home.categoryGenerate,
    utility: t.home.categoryUtility,
  };
  return map[key] || key;
}

export function ToolPageClient({ locale, t, tool, relatedTools }: { locale: string; t: Translations; tool: ToolMeta; relatedTools: ToolMeta[] }) {
  const tt = useMemo(() => getToolTranslations(t, tool.slug), [t, tool.slug]);
  const guide = useMemo(() => getToolGuideContent(tool), [tool]);
  const toolContent = renderToolComponent(tool.slug, t);

  return (
    <div className="min-h-screen">
      {/* 广告位 - 页面顶部横幅 */}
      <AdBanner slot="1111111111" format="horizontal" className="mb-6" />

      {/* 面包屑 */}
      <nav className="mb-6 text-sm" style={{ color: 'var(--text-tertiary)' }}>
        <AppLink href={`/${locale}`} className="hover:underline" style={{ color: 'var(--text-link)' }}>{t.nav.home}</AppLink>
        <span className="mx-2">/</span>
        <AppLink href={`/${locale}/tools`} className="hover:underline" style={{ color: 'var(--text-link)' }}>
          {t.common.breadcrumbTools}
        </AppLink>
        <span className="mx-2">/</span>
        <span style={{ color: 'var(--text-primary)' }}>{tt.title || tool.title}</span>
      </nav>

      {/* 标题区 */}
      <header className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
          {tt.title || tool.title}
        </h1>
        <p className="mt-3 text-lg max-w-2xl" style={{ color: 'var(--text-secondary)' }}>
          {tt.longDescription || tool.longDescription}
        </p>
        <div className="flex flex-wrap gap-2 mt-4">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium"
            style={{ backgroundColor: 'var(--bg-badge-green)', color: 'var(--text-badge-green)' }}>{t.common.privacyBadge}</span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium"
            style={{ backgroundColor: 'var(--bg-badge-blue)', color: 'var(--text-badge-blue)' }}>{t.common.noUploadBadge}</span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium"
            style={{ backgroundColor: 'var(--bg-badge-purple)', color: 'var(--text-badge-purple)' }}>{t.common.freeBadge}</span>
          {tool.batchSupport && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium"
              style={{ backgroundColor: 'var(--bg-badge-orange)', color: 'var(--text-badge-orange)' }}>{t.common.batchBadge}</span>
          )}
        </div>
      </header>

      {/* 工具组件 */}
      <div className="mb-12">
        {toolContent ?? (
          <div className="p-12 text-center rounded-xl" style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-tertiary)' }}>
            <p className="text-lg font-medium">{t.toolPage.comingSoon}</p>
          </div>
        )}
      </div>

      {/* 广告位 - 结果下方矩形 */}
      <AdBanner slot="2222222222" format="rectangle" className="my-8" />

      {/* Practical guide */}
      <section className="mb-12 max-w-4xl">
        <h2 className="text-xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
          How to use {tt.title || tool.title}
        </h2>
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-lg border p-5" style={{ borderColor: 'var(--border-primary)', backgroundColor: 'var(--bg-card)' }}>
            <h3 className="font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>Steps</h3>
            <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {guide.steps.map((step) => <li key={step}>{step}</li>)}
            </ol>
          </div>
          <div className="rounded-lg border p-5" style={{ borderColor: 'var(--border-primary)', backgroundColor: 'var(--bg-card)' }}>
            <h3 className="font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>Example use case</h3>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{guide.example}</p>
          </div>
          <div className="rounded-lg border p-5" style={{ borderColor: 'var(--border-primary)', backgroundColor: 'var(--bg-card)' }}>
            <h3 className="font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>Settings explained</h3>
            <ul className="space-y-2 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {guide.settings.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <div className="rounded-lg border p-5" style={{ borderColor: 'var(--border-primary)', backgroundColor: 'var(--bg-card)' }}>
            <h3 className="font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>Limitations</h3>
            <ul className="space-y-2 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {guide.limitations.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </div>
        <div className="mt-4 rounded-lg border p-5" style={{ borderColor: 'var(--border-primary)', backgroundColor: 'var(--bg-card)' }}>
          <h3 className="font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>Troubleshooting</h3>
          <ul className="grid gap-2 text-sm leading-relaxed sm:grid-cols-3" style={{ color: 'var(--text-secondary)' }}>
            {guide.troubleshooting.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-12 max-w-2xl">
        <h2 className="text-xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>{t.toolPage.faqTitle}</h2>
        <dl className="space-y-4">
          {guide.faqs.map((faq, i) => (
            <div key={`tool-${i}`} className="p-4 rounded-xl" style={{ backgroundColor: 'var(--bg-secondary)' }}>
              <dt className="font-medium" style={{ color: 'var(--text-primary)' }}>{faq.q}</dt>
              <dd className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>{faq.a}</dd>
            </div>
          ))}
          {[t.faq.free, t.faq.upload, t.faq.formats, t.faq.batch].map((faq, i) => (
            <div key={i} className="p-4 rounded-xl" style={{ backgroundColor: 'var(--bg-secondary)' }}>
              <dt className="font-medium" style={{ color: 'var(--text-primary)' }}>{faq.q}</dt>
              <dd className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>{faq.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 相关工具 */}
      {relatedTools.length > 0 && (
        <section className="mb-12">
          <h2 className="text-xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>{t.toolPage.relatedTools}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedTools.map((rt) => {
              const rtt = getToolTranslations(t, rt.slug);
              const cat = CATEGORIES.find((c) => c.key === rt.category);
              return (
              <AppLink key={rt.slug} href={`/${locale}/tools/${rt.slug}`}
                className="group flex flex-col p-5 rounded-xl border transition-all duration-200 hover:shadow-md hover:-translate-y-0.5"
                style={{
                  borderColor: 'var(--border-primary)',
                  backgroundColor: 'var(--bg-card)',
                }}>
                {/* 图标 + 分类标签 */}
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl" role="img" aria-label={rt.slug}>
                    {rt.icon || cat?.emoji || '🔧'}
                  </span>
                  {cat && (
                    <span className="text-[11px] font-medium px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: 'var(--bg-badge-blue)', color: 'var(--text-badge-blue)' }}>
                      {cat.emoji} {getCategoryLabel(t, cat.key)}
                    </span>
                  )}
                </div>
                {/* 标题 */}
                <p className="text-sm font-semibold group-hover:underline mb-1.5" style={{ color: 'var(--text-primary)' }}>
                  {rtt.title || rt.title}
                </p>
                {/* 描述 */}
                <p className="text-xs leading-relaxed line-clamp-2" style={{ color: 'var(--text-secondary)' }}>
                  {rtt.description || rt.description}
                </p>
                {/* 格式标签 */}
                {(rt.inputFormats?.length > 0 || rt.outputFormats?.length > 0) && (
                  <div className="flex flex-wrap gap-1 mt-auto pt-3">
                    {rt.inputFormats.slice(0, 3).map((fmt) => (
                      <span key={fmt}
                        className="text-[10px] px-1.5 py-0.5 rounded font-mono"
                        style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-tertiary)' }}>
                        {fmt}
                      </span>
                    ))}
                    {rt.outputFormats.length > 0 && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded font-mono"
                        style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-tertiary)' }}>
                        →{rt.outputFormats[0]}
                      </span>
                    )}
                  </div>
                )}
              </AppLink>
            )})}
          </div>
        </section>
      )}

      {/* 全站工具导航 */}
      <section>
        <h2 className="text-xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>{t.toolPage.allImageTools}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {TOOLS.map((t2) => {
            const t2t = getToolTranslations(t, t2.slug);
            return (
            <AppLink key={t2.slug} href={`/${locale}/tools/${t2.slug}`}
              className="px-3 py-2 rounded-lg text-sm transition-colors"
              style={{
                backgroundColor: t2.slug === tool.slug ? 'var(--accent-light)' : 'transparent',
                color: t2.slug === tool.slug ? 'var(--text-link)' : 'var(--text-secondary)',
              }}>
              {t2t.title || t2.title}
            </AppLink>
          )})}
        </div>
      </section>
    </div>
  );
}
