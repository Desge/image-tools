import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { pathToFileURL } from 'node:url';

const ROOT_DIR = process.cwd();
const OUT_DIR = path.join(ROOT_DIR, 'out');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const SRC_DIR = path.join(ROOT_DIR, 'src');

const MAX_CF_PAGES_FILES = 20_000;
const MAX_CF_PAGES_FILE_BYTES = 25 * 1024 * 1024; // 25 MiB
const EXPECTED_ADS_TXT = 'google.com, pub-3840385382533387, DIRECT, f08c47fec0942fa0\n';
const EXPECTED_SITEMAP_URLS = 948;
const EXPECTED_HTML_PAGES = 1108;

const ROOT_TOOL_SLUG_MAP = {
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

const EXPECTED_ALLOWED_BOTS = [
  '*',
  'Googlebot',
  'Google-InspectionTool',
  'Mediapartners-Google',
  'AdsBot-Google',
  'Bingbot',
  'Applebot',
  'DuckDuckBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'PerplexityBot',
];

const EXPECTED_DISALLOWED_BOTS = [
  'meta-webindexer',
  'meta-externalagent',
  'meta-externalfetcher',
  'Bytespider',
  'CCBot',
  'ClaudeBot',
  'anthropic-ai',
  'GPTBot',
  'Google-Extended',
  'Amazonbot',
  'PetalBot',
  'AhrefsBot',
  'SemrushBot',
  'KeenableBot',
  'RiverBot',
  'BacklinksExtendedBot',
  'MJ12bot',
  'DotBot',
  'BLEXBot',
  'DataForSeoBot',
  'Barkrowler',
  'SeznamBot',
  'Sogou',
  'YisouSpider',
  'Scrapy',
];

function walkFiles(dir) {
  const results = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(fullPath));
    } else if (entry.isFile()) {
      results.push(fullPath);
    }
  }
  return results;
}

function parseRobotsGroups(content) {
  const groups = [];
  let current = null;
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) {
      if (current && current.agents.length > 0) {
        groups.push(current);
        current = null;
      }
      continue;
    }
    const colon = line.indexOf(':');
    if (colon === -1) continue;
    const key = line.slice(0, colon).trim().toLowerCase();
    const value = line.slice(colon + 1).trim();

    if (key === 'user-agent') {
      if (!current || current.allow.length > 0 || current.disallow.length > 0) {
        if (current) groups.push(current);
        current = { agents: [], allow: [], disallow: [] };
      }
      current.agents.push(value);
    } else if (key === 'allow' && current) {
      current.allow.push(value);
    } else if (key === 'disallow' && current) {
      current.disallow.push(value);
    }
  }
  if (current && current.agents.length > 0) {
    groups.push(current);
  }
  return groups;
}

function parseHeadersBlocks(content) {
  const blocks = new Map();
  let currentPath = null;
  for (const rawLine of content.split(/\r?\n/)) {
    const trimmed = rawLine.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    if (!/^\s/.test(rawLine)) {
      currentPath = trimmed;
      if (!blocks.has(currentPath)) {
        blocks.set(currentPath, new Map());
      }
    } else if (currentPath) {
      const colon = trimmed.indexOf(':');
      assert.notEqual(colon, -1, `无效 _headers 行: ${rawLine}`);
      const name = trimmed.slice(0, colon).trim();
      const value = trimmed.slice(colon + 1).trim();
      blocks.get(currentPath).set(name, value);
    }
  }
  return blocks;
}

test('out/ 构建产物满足 Cloudflare Pages 文件总数、单文件大小与 1,108 个 HTML 页基线', () => {
  const files = walkFiles(OUT_DIR);
  assert.ok(files.length > 0, 'out/ 目录不能为空');
  assert.ok(
    files.length < MAX_CF_PAGES_FILES,
    `out/ 文件总数 ${files.length} 超出 Cloudflare Pages 20,000 上限`,
  );

  const htmlFiles = files.filter((file) => file.endsWith('.html'));
  assert.equal(htmlFiles.length, EXPECTED_HTML_PAGES);

  let maxSize = 0;
  let maxFile = '';
  for (const file of files) {
    const size = statSync(file).size;
    if (size > maxSize) {
      maxSize = size;
      maxFile = file;
    }
  }
  assert.ok(
    maxSize < MAX_CF_PAGES_FILE_BYTES,
    `最大单文件 ${path.relative(ROOT_DIR, maxFile)} (${maxSize} bytes) 超出 25 MiB 限制`,
  );
});

test('out/ads.txt 与线上生产内容逐字一致', () => {
  const content = readFileSync(path.join(OUT_DIR, 'ads.txt'), 'utf8');
  assert.equal(content, EXPECTED_ADS_TXT);
});

test('out/robots.txt 精确包含放行、拦截规则与 Sitemap', () => {
  const content = readFileSync(path.join(OUT_DIR, 'robots.txt'), 'utf8');
  assert.match(
    content,
    /^Sitemap:\s*https:\/\/image\.toolconv\.com\/sitemap\.xml$/m,
  );

  const groups = parseRobotsGroups(content);
  const allowedAgents = new Set();
  const disallowedAgents = new Set();

  for (const group of groups) {
    if (group.allow.includes('/')) {
      for (const agent of group.agents) allowedAgents.add(agent);
    }
    if (group.disallow.includes('/')) {
      for (const agent of group.agents) disallowedAgents.add(agent);
    }
  }

  for (const bot of EXPECTED_ALLOWED_BOTS) {
    assert.ok(allowedAgents.has(bot), `robots.txt 缺少放行爬虫: ${bot}`);
    assert.ok(!disallowedAgents.has(bot), `robots.txt 不应拦截放行爬虫: ${bot}`);
  }
  for (const bot of EXPECTED_DISALLOWED_BOTS) {
    assert.ok(disallowedAgents.has(bot), `robots.txt 缺少拦截爬虫: ${bot}`);
    assert.ok(!allowedAgents.has(bot), `robots.txt 不应放行拦截爬虫: ${bot}`);
  }
});

test('out/sitemap.xml 合法且包含精确 948 个规范 URL 与 hreflang（排除已归并的 13 个工具详情页）', () => {
  const xml = readFileSync(path.join(OUT_DIR, 'sitemap.xml'), 'utf8');
  assert.ok(xml.startsWith('<?xml'), 'sitemap.xml 必须以 XML 声明开头');
  assert.ok(xml.includes('<urlset') && xml.trimEnd().endsWith('</urlset>'));

  const urlBlocks = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)];
  assert.equal(urlBlocks.length, EXPECTED_SITEMAP_URLS);

  const locs = new Set();
  for (const [, block] of urlBlocks) {
    const locMatch = block.match(/<loc>([^<]+)<\/loc>/);
    assert.ok(locMatch, '每个 <url> 必须包含 <loc>');
    const loc = locMatch[1];
    assert.match(loc, /^https:\/\/image\.toolconv\.com\/[a-z]{2}\/(?:.*\/)?$/);
    assert.ok(!/\/tools\/[^/]+\/$/.test(loc), `已归并工具详情页不应出现在 sitemap: ${loc}`);
    assert.ok(!locs.has(loc), `sitemap.xml 存在重复 URL: ${loc}`);
    locs.add(loc);

    assert.ok(
      block.includes('hreflang="x-default"'),
      `${loc} 缺少 x-default hreflang`,
    );
  }
  assert.equal(locs.size, EXPECTED_SITEMAP_URLS);
});

test('13 个工具详情页（en/zh/其他语种）权威归并到 https://toolconv.com', () => {
  for (const [slug, rootSlug] of Object.entries(ROOT_TOOL_SLUG_MAP)) {
    const enUrl = `https://toolconv.com/tools/${rootSlug}/`;
    const zhUrl = `https://toolconv.com/zh/tools/${rootSlug}/`;

    for (const [locale, expectedUrl, expectedHome] of [
      ['en', enUrl, 'https://toolconv.com/'],
      ['zh', zhUrl, 'https://toolconv.com/zh/'],
      ['ja', enUrl, 'https://toolconv.com/'],
    ]) {
      const html = readFileSync(
        path.join(OUT_DIR, locale, 'tools', slug, 'index.html'),
        'utf8',
      );
      assert.equal(
        html.match(/<link rel="canonical" href="([^"]+)"/)?.[1],
        expectedUrl,
        `${locale}/tools/${slug} canonical 不匹配`,
      );
      assert.equal(
        html.match(/<meta property="og:url" content="([^"]+)"/)?.[1],
        expectedUrl,
        `${locale}/tools/${slug} og:url 不匹配`,
      );

      const hreflangs = Object.fromEntries(
        [...html.matchAll(/<link rel="alternate" hrefLang="([^"]+)" href="([^"]+)"/g)].map(
          (m) => [m[1], m[2]],
        ),
      );
      assert.deepEqual(hreflangs, {
        'x-default': enUrl,
        en: enUrl,
        zh: zhUrl,
      });

      const jsonlds = [
        ...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g),
      ].map((m) => JSON.parse(m[1]));

      const webApp = jsonlds.find((item) => item['@type'] === 'WebApplication');
      assert.equal(webApp?.url, expectedUrl);

      const breadcrumb = jsonlds.find((item) => item['@type'] === 'BreadcrumbList');
      assert.deepEqual(
        breadcrumb?.itemListElement?.map((item) => item.item),
        [expectedHome, expectedHome, expectedUrl],
      );
    }
  }
});

test('out/_worker.js、out/_routes.json、out/_headers 均已正确导出并符合规范', async () => {
  const publicWorker = readFileSync(path.join(PUBLIC_DIR, '_worker.js'), 'utf8');
  const outWorker = readFileSync(path.join(OUT_DIR, '_worker.js'), 'utf8');
  assert.equal(outWorker, publicWorker);

  const exportedWorker = (
    await import(pathToFileURL(path.join(OUT_DIR, '_worker.js')).href)
  ).default;
  const res = await exportedWorker.fetch(
    new Request('https://image.toolconv.com/', {
      headers: { 'Accept-Language': 'zh-CN,zh;q=0.9' },
    }),
    { ASSETS: { fetch: async () => new Response('should-not-hit') } },
  );
  assert.equal(res.status, 302);
  assert.equal(res.headers.get('location'), '/zh/');

  const routes = JSON.parse(readFileSync(path.join(OUT_DIR, '_routes.json'), 'utf8'));
  assert.deepEqual(routes, {
    version: 1,
    include: ['/'],
    exclude: [],
  });

  const headersContent = readFileSync(path.join(OUT_DIR, '_headers'), 'utf8');
  const blocks = parseHeadersBlocks(headersContent);

  const globalHeaders = blocks.get('/*');
  assert.ok(globalHeaders, '_headers 缺少全局 /* 规则');
  assert.equal(globalHeaders.get('X-Content-Type-Options'), 'nosniff');
  assert.equal(globalHeaders.get('Referrer-Policy'), 'strict-origin-when-cross-origin');
  assert.equal(globalHeaders.get('X-Frame-Options'), 'DENY');

  const expectedSeoCache = 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800';
  for (const seoPath of [
    '/robots.txt',
    '/sitemap.xml',
    '/ads.txt',
    '/llms.txt',
    '/llms-full.txt',
    '/manifest.json',
    '/favicon.ico',
    '/og-image.png',
    '/og-image.svg',
    '/og-image-dark.png',
    '/og-image-dark.svg',
  ]) {
    const pathHeaders = blocks.get(seoPath);
    assert.ok(pathHeaders, `_headers 缺少 ${seoPath} 缓存规则`);
    assert.equal(pathHeaders.get('Cache-Control'), expectedSeoCache);
  }
});

test('源码所有 next/link 导入均收口至 AppLink，且静态 HTML 保留标准可抓取 <a>', () => {
  const srcFiles = walkFiles(SRC_DIR).filter((file) => /\.(ts|tsx|js|jsx|mts|mjs)$/.test(file));
  const allowedLinkFile = path.join(SRC_DIR, 'components', 'AppLink.tsx');
  const offenders = [];

  for (const file of srcFiles) {
    const content = readFileSync(file, 'utf8');
    if (/from\s+['"]next\/link['"]|require\(\s*['"]next\/link['"]\s*\)/.test(content)) {
      if (file !== allowedLinkFile) {
        offenders.push(path.relative(ROOT_DIR, file));
      }
    }
  }
  assert.deepEqual(offenders, [], `发现未通过 AppLink 收口的 next/link 导入: ${offenders.join(', ')}`);

  const appLinkSource = readFileSync(allowedLinkFile, 'utf8');
  assert.match(appLinkSource, /prefetch\s*=\s*false/);

  const enHtml = readFileSync(path.join(OUT_DIR, 'en', 'index.html'), 'utf8');
  assert.match(enHtml, /<a\b[^>]*href="\/en\/tools\/compress\/"/);

  const rootHtml = readFileSync(path.join(OUT_DIR, 'index.html'), 'utf8');
  assert.match(rootHtml, /<a\b[^>]*href="\/en\/"/);
});

test('所有页面最多仅包含一个 og:image，且首页与指南页 title ≤ 60、description ≤ 160', () => {
  const htmlFiles = walkFiles(OUT_DIR).filter((file) => file.endsWith('.html'));
  const locales = ['en', 'zh', 'es', 'ja', 'fr', 'de', 'pt', 'ko', 'ru', 'ar', 'hi', 'it'];

  for (const file of htmlFiles) {
    const html = readFileSync(file, 'utf8');
    const rel = path.relative(OUT_DIR, file);
    const ogImages = [...html.matchAll(/<meta\s+property="og:image"\s+content="([^"]+)"/g)];
    assert.ok(ogImages.length <= 1, `${rel} 存在重复 og:image (${ogImages.length})`);

    if (ogImages.length === 1) {
      const ogWidths = [...html.matchAll(/<meta\s+property="og:image:width"\s+content="([^"]+)"/g)];
      const ogHeights = [...html.matchAll(/<meta\s+property="og:image:height"\s+content="([^"]+)"/g)];
      assert.equal(ogWidths.length, 1, `${rel} og:image:width 数量不为 1`);
      assert.equal(ogHeights.length, 1, `${rel} og:image:height 数量不为 1`);
    }

    const twitterImages = [...html.matchAll(/<meta\s+name="twitter:image"\s+content="([^"]+)"/g)];
    assert.ok(twitterImages.length <= 1, `${rel} 存在重复 twitter:image (${twitterImages.length})`);
  }

  for (const locale of locales) {
    const checkPages = [
      path.join(OUT_DIR, locale, 'index.html'),
      path.join(OUT_DIR, locale, 'guides', 'index.html'),
    ];
    const guideDir = path.join(OUT_DIR, locale, 'guides');
    for (const entry of readdirSync(guideDir, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        checkPages.push(path.join(guideDir, entry.name, 'index.html'));
      }
    }

    for (const pagePath of checkPages) {
      const html = readFileSync(pagePath, 'utf8');
      const rel = path.relative(OUT_DIR, pagePath);
      const rawTitle = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '';
      const title = rawTitle
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#x27;/g, "'");
      assert.ok(title.length > 0 && title.length <= 60, `${rel} title 超长 (${title.length}): ${title}`);
      assert.ok(title.includes('ImageTools'), `${rel} title 缺少品牌 ImageTools: ${title}`);

      const rawDesc = html.match(/<meta\s+name="description"\s+content="([^"]*)"/)?.[1] ?? '';
      const desc = rawDesc
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#x27;/g, "'");
      assert.ok(desc.length > 0 && desc.length <= 160, `${rel} description 超长 (${desc.length}): ${desc}`);

      const ogImages = [...html.matchAll(/<meta\s+property="og:image"\s+content="([^"]+)"/g)];
      assert.equal(ogImages.length, 1, `${rel} 应恰好包含 1 个 og:image`);
    }
  }
});

test('out/llms.txt 与 out/llms-full.txt 均已正确导出且包含完整真实目录', () => {
  const llms = readFileSync(path.join(OUT_DIR, 'llms.txt'), 'utf8');
  const llmsFull = readFileSync(path.join(OUT_DIR, 'llms-full.txt'), 'utf8');

  assert.equal(llms, readFileSync(path.join(PUBLIC_DIR, 'llms.txt'), 'utf8'));
  assert.equal(llmsFull, readFileSync(path.join(PUBLIC_DIR, 'llms-full.txt'), 'utf8'));

  assert.match(llms, /https:\/\/image\.toolconv\.com\/llms-full\.txt/);
  assert.match(llms, /https:\/\/image\.toolconv\.com\/sitemap\.xml/);
  assert.match(llms, /support@toolconv\.com/);

  const convertLinks = [...llmsFull.matchAll(/https:\/\/image\.toolconv\.com\/en\/convert\/([a-z]+-to-[a-z]+)\//g)];
  assert.equal(convertLinks.length, 64, 'llms-full.txt 应包含全部 64 个格式转换对链接');

  for (const rootSlug of Object.values(ROOT_TOOL_SLUG_MAP)) {
    assert.ok(
      llmsFull.includes(`https://toolconv.com/tools/${rootSlug}/`),
      `llms-full.txt 缺少工具归并链接: ${rootSlug}`,
    );
  }
  assert.match(llmsFull, /falls back to `image\/png` bytes/i);
});

test('全部 64 个英文转换页正文充实（≥200 词），中英文与回退语种保留 canonical/hreflang/lang 与差异化内容', () => {
  const stripHtmlToText = (html) => {
    const bodyMatch = html.match(/<body[\s\S]*?<\/body>/i);
    const body = (bodyMatch ? bodyMatch[0] : html)
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#x27;/g, "'")
      .replace(/\s+/g, ' ')
      .trim();
    return body;
  };

  const enConvertDir = path.join(OUT_DIR, 'en', 'convert');
  const slugs = readdirSync(enConvertDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
  assert.equal(slugs.length, 64, '应存在 64 个英文转换页');

  for (const slug of slugs) {
    const html = readFileSync(path.join(enConvertDir, slug, 'index.html'), 'utf8');
    const text = stripHtmlToText(html);
    const words = text.split(/\s+/).filter(Boolean).length;
    assert.ok(words >= 250, `en/convert/${slug}/ 可见词数偏低: ${words}`);

    const expectedUrl = `https://image.toolconv.com/en/convert/${slug}/`;
    assert.equal(html.match(/<link rel="canonical" href="([^"]+)"/)?.[1], expectedUrl);
    const hreflangs = [...html.matchAll(/<link rel="alternate" hrefLang="([^"]+)" href="([^"]+)"/g)];
    assert.equal(hreflangs.length, 13, `en/convert/${slug}/ hreflang 数量不为 13`);
  }

  // 针对性差异校验
  const pngToJpgEn = readFileSync(path.join(enConvertDir, 'png-to-jpg', 'index.html'), 'utf8');
  const heicToWebpEn = readFileSync(path.join(enConvertDir, 'heic-to-webp', 'index.html'), 'utf8');
  const svgToIcoEn = readFileSync(path.join(enConvertDir, 'svg-to-ico', 'index.html'), 'utf8');
  assert.match(pngToJpgEn, /transparency is not preserved/i);
  assert.match(heicToWebpEn, /heic2any/);
  assert.match(svgToIcoEn, /falls back to image\/png/i);
  assert.match(svgToIcoEn, /Favicon Generator/);

  // 中文转换页完整内容校验
  const pngToJpgZh = readFileSync(path.join(OUT_DIR, 'zh', 'convert', 'png-to-jpg', 'index.html'), 'utf8');
  assert.match(pngToJpgZh, /<html[^>]*\blang="zh"/);
  assert.match(pngToJpgZh, /何时将 PNG 转换为 JPG/);
  assert.match(pngToJpgZh, /浏览器本地处理与隐私说明/);
  assert.match(pngToJpgZh, /限制与注意事项/);
  assert.match(pngToJpgZh, /透明背景丢失/);
  assert.equal(
    pngToJpgZh.match(/<link rel="canonical" href="([^"]+)"/)?.[1],
    'https://image.toolconv.com/zh/convert/png-to-jpg/',
  );

  // 回退语种（fr）保持 lang/canonical/hreflang 正确且具备完整说明
  const pngToJpgFr = readFileSync(path.join(OUT_DIR, 'fr', 'convert', 'png-to-jpg', 'index.html'), 'utf8');
  assert.match(pngToJpgFr, /<html[^>]*\blang="fr"/);
  assert.equal(
    pngToJpgFr.match(/<link rel="canonical" href="([^"]+)"/)?.[1],
    'https://image.toolconv.com/fr/convert/png-to-jpg/',
  );
  assert.ok(stripHtmlToText(pngToJpgFr).split(/\s+/).filter(Boolean).length >= 250);

  // 验证 5 个相关转换链接
  const relatedBlock = pngToJpgEn.match(/Related Conversions[\s\S]*?<\/section>/);
  assert.ok(relatedBlock, '缺少 Related Conversions 区块');
  const relatedLinks = [...relatedBlock[0].matchAll(/href="\/en\/convert\/[^"]+\/"/g)];
  assert.equal(relatedLinks.length, 5, `相关转换互链应为 5 个，实际 ${relatedLinks.length}`);
});
