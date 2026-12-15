# image-tools 开发与验证规范

本项目为基于 Next.js 16（`output: "export"`、`trailingSlash: true`、`images: { unoptimized: true }`）的纯静态多语言在线图像工具站，部署目标为 Cloudflare Pages（`image.toolconv.com`）。

## 环境要求

- 推荐使用 **Node.js 22**（Cloudflare Pages 建议设置 `NODE_VERSION=22`，同时兼容 Node.js 24）
- 静态构建产物输出目录：`out/`

## 本地验证门禁

提交或回传代码前必须依次通过以下全部本地检查：

1. 安装依赖：`npm ci`
2. 类型检查：`npx tsc --noEmit`
3. 代码检查：`npm run lint`
4. 静态导出构建：`npm run build`
5. 单元与构建产物集成测试：`npm test`（基于 Node 内置 `node --test`，不引入额外测试框架）
6. 空白与格式检查：`git diff --check`

## 关键架构与维护约定

- **站内链接统一收口**：除 `src/components/AppLink.tsx` 外，禁止在业务代码中直接导入 `next/link`；统一使用 `AppLink`（默认 `prefetch={false}`）以关闭视口自动 RSC 预取，同时保留标准可抓取 `<a href="...">`。
- **Cloudflare Pages 边缘与静态配置**：
  - `public/_worker.js` 仅处理根路径 `/` 的 12 语言 302 重定向（优先 `toolconv_lang` 等语言 Cookie → `Accept-Language` q 权重 → `en`），并与 `src/i18n/locales.ts` 保持语言列表一致。
  - `public/_routes.json` 固定仅包含 `include: ["/"]`，确保静态页面、图片与 SEO 文件直出且零 Worker 调用计费。
  - `public/_headers` 维护全站安全头与静态/SEO 文件缓存策略。
  - `public/ads.txt` 必须与线上 AdSense 发布商记录保持逐字一致。
- **SEO 归并与爬虫治理**：
  - 13 个 `/[locale]/tools/[slug]/` 详情页在 `src/app/[locale]/tools/[slug]/page.tsx` 中权威归并至 `https://toolconv.com`，且不列入子站 `src/app/sitemap.ts`（当前基线 1,108 个静态 HTML 页、948 个 sitemap 规范 URL）。
  - 变更 `src/app/robots.ts`、`src/app/sitemap.ts` 或工具页 SEO 元数据后，必须重新执行 `npm run build && npm test` 校验产物。
