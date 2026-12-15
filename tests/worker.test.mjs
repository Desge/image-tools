import assert from 'node:assert/strict';
import test from 'node:test';
import worker, {
  DEFAULT_LOCALE,
  SUPPORTED_LOCALES,
  detectLocaleFromAcceptLanguage,
  detectLocaleFromCookie,
  normalizeLocale,
  resolveLocale,
} from '../public/_worker.js';

const EXPECTED_LOCALES = [
  'en',
  'zh',
  'es',
  'ja',
  'fr',
  'de',
  'pt',
  'ko',
  'ru',
  'ar',
  'hi',
  'it',
];

function createRequest(url, headers = {}, method = 'GET') {
  return new Request(url, { method, headers });
}

test('支持完整的 12 种语言列表且默认语言为 en', () => {
  assert.deepEqual(SUPPORTED_LOCALES, EXPECTED_LOCALES);
  assert.equal(SUPPORTED_LOCALES.length, 12);
  assert.equal(DEFAULT_LOCALE, 'en');
});

test('normalizeLocale 正确规范化区域子标签与异常输入', () => {
  assert.equal(normalizeLocale('zh-CN'), 'zh');
  assert.equal(normalizeLocale('zh_TW'), 'zh');
  assert.equal(normalizeLocale('PT-br'), 'pt');
  assert.equal(normalizeLocale('es-419'), 'es');
  assert.equal(normalizeLocale('ar-SA'), 'ar');
  assert.equal(normalizeLocale('*'), null);
  assert.equal(normalizeLocale('sv-SE'), null);
  assert.equal(normalizeLocale(''), null);
  assert.equal(normalizeLocale(null), null);
});

test('detectLocaleFromCookie 优先读取 toolconv_lang 并容错解码', () => {
  assert.equal(detectLocaleFromCookie('NEXT_LOCALE=ja; toolconv_lang=zh; locale=de'), 'zh');
  assert.equal(detectLocaleFromCookie('foo=1; NEXT_LOCALE=ja; locale=de'), 'ja');
  assert.equal(detectLocaleFromCookie('lang=fr; locale=es-MX'), 'es');
  assert.equal(detectLocaleFromCookie('lang=ko-KR'), 'ko');
  assert.equal(detectLocaleFromCookie('toolconv_lang=zh%2DCN'), 'zh');
  assert.equal(detectLocaleFromCookie('toolconv_lang=%E0%A4%A; lang=it'), 'it');
  assert.equal(detectLocaleFromCookie('toolconv_lang=xx; locale=yy'), null);
});

test('detectLocaleFromAcceptLanguage 按 q 权重排序并忽略 q=0 与非法权重', () => {
  assert.equal(
    detectLocaleFromAcceptLanguage('en-US;q=0.5, ja-JP;q=0.9, de;q=0.8'),
    'ja',
  );
  assert.equal(
    detectLocaleFromAcceptLanguage('zh-CN;q=0, fr-FR;q=0.7, en;q=0.6'),
    'fr',
  );
  assert.equal(
    detectLocaleFromAcceptLanguage('sv-SE, sv;q=0.9, pt-BR;q=0.8, es;q=0.8'),
    'pt',
  );
  assert.equal(
    detectLocaleFromAcceptLanguage('ru;q=invalid, hi-IN;q=0.4'),
    'hi',
  );
  assert.equal(detectLocaleFromAcceptLanguage('*;q=0.5'), null);
});

test('根路径 / 对全部 12 种语言返回 302 及正确响应头', async () => {
  const sampleHeaders = {
    en: 'en-US,en;q=0.9',
    zh: 'zh-CN,zh;q=0.9',
    es: 'es-ES,es;q=0.9',
    ja: 'ja-JP,ja;q=0.9',
    fr: 'fr-FR,fr;q=0.9',
    de: 'de-DE,de;q=0.9',
    pt: 'pt-BR,pt;q=0.9',
    ko: 'ko-KR,ko;q=0.9',
    ru: 'ru-RU,ru;q=0.9',
    ar: 'ar-SA,ar;q=0.9',
    hi: 'hi-IN,hi;q=0.9',
    it: 'it-IT,it;q=0.9',
  };

  for (const locale of EXPECTED_LOCALES) {
    const req = createRequest('https://image.toolconv.com/', {
      'Accept-Language': sampleHeaders[locale],
    });
    const res = await worker.fetch(req, {
      ASSETS: {
        fetch() {
          throw new Error('根路径不应调用 ASSETS.fetch');
        },
      },
    });
    assert.equal(res.status, 302);
    assert.equal(res.headers.get('location'), `/${locale}/`);
    assert.equal(res.headers.get('cache-control'), 'no-store');
    assert.equal(res.headers.get('vary'), 'Accept-Language, Cookie');
  }
});

test('Cookie 优先于 Accept-Language，缺省回退 /en/，并保留查询参数与支持 HEAD', async () => {
  const cookieReq = createRequest('https://image.toolconv.com/?utm_source=cf', {
    Cookie: 'toolconv_lang=de',
    'Accept-Language': 'ja-JP,ja;q=0.9',
  });
  assert.equal(resolveLocale(cookieReq), 'de');
  const cookieRes = await worker.fetch(cookieReq, {
    ASSETS: { fetch: async () => new Response('nope') },
  });
  assert.equal(cookieRes.status, 302);
  assert.equal(cookieRes.headers.get('location'), '/de/?utm_source=cf');

  const fallbackReq = createRequest(
    'https://image.toolconv.com/',
    { 'Accept-Language': 'sv-SE,fi;q=0.8' },
    'HEAD',
  );
  const fallbackRes = await worker.fetch(fallbackReq, {
    ASSETS: { fetch: async () => new Response('nope') },
  });
  assert.equal(fallbackRes.status, 302);
  assert.equal(fallbackRes.headers.get('location'), '/en/');
  assert.equal(await fallbackRes.text(), '');
});

test('非根路径请求直接透传给 env.ASSETS.fetch', async () => {
  let calledWith = null;
  const req = createRequest('https://image.toolconv.com/en/tools/compress/');
  const res = await worker.fetch(req, {
    ASSETS: {
      async fetch(incoming) {
        calledWith = incoming.url;
        return new Response('asset-ok', { status: 200 });
      },
    },
  });
  assert.equal(calledWith, 'https://image.toolconv.com/en/tools/compress/');
  assert.equal(res.status, 200);
  assert.equal(await res.text(), 'asset-ok');
});
