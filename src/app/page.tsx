// 根路径 → 重定向到默认语言
// 生产环境由 Cloudflare Pages _worker.js 直接在边缘返回 302；
// 此静态页保留作为本地预览与无边缘层环境的多层降级入口。

import { AppLink } from '@/components/AppLink';
import { LOCALES } from '@/i18n';

export const metadata = {
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://image.toolconv.com'}/en/`,
  },
};

export default function RootPage() {
  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: `
            (function() {
              var supported = ['en','zh','es','ja','fr','de','pt','ko','ru','ar','hi','it'];
              var target = 'en';
              // L0: 共享 cookie（跨子域语言偏好）— 最高优先级
              var m = document.cookie.match('(^|;)\\\\s*toolconv_lang\\\\s*=\\\\s*([^;]+)');
              if (m && supported.indexOf(m[2]) !== -1) target = m[2];
              // L1: localStorage
              if (target === 'en') {
                try { var s = localStorage.getItem('toolconv_lang'); if (s && supported.indexOf(s) !== -1) target = s; } catch(e) {}
              }
              // L2: navigator.language
              if (target === 'en') {
                var lang = navigator.language || navigator.userLanguage || '';
                var locale = lang.split('-')[0];
                if (supported.indexOf(locale) !== -1) target = locale;
              }
              window.location.replace('/' + target + '/');
            })();
          `,
        }}
      />
      <noscript>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '50vh',
            textAlign: 'center',
            padding: '2rem',
          }}
        >
          <h1>ImageTools — Free Online Image Tools</h1>
          <p>Please visit our site in your preferred language:</p>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {LOCALES.map((locale) => (
              <li key={locale.code}>
                <AppLink href={`/${locale.code}/`}>{locale.name}</AppLink>
              </li>
            ))}
          </ul>
        </div>
      </noscript>
    </>
  );
}
