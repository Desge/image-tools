// 格式转换页真实能力与差异化说明内容生成模块
// 仅基于 ImageConverter.tsx（HTML5 Canvas API + heic2any）真实行为编写，
// 至少覆盖 en 与 zh 完整文案；其余语种遵循仓库既有回退机制回退到英文。

import type { FormatInfo } from '@/data/formats';

export interface RelatedToolLink {
  slug: string;
  label: string;
  reason: string;
}

export interface ConverterSpecRow {
  label: string;
  fromValue: string;
  toValue: string;
}

export interface ConverterFaqItem {
  q: string;
  a: string;
}

export interface ConverterPageContent {
  isZh: boolean;
  overviewHeading: string;
  overviewBody: string[];
  specsHeading: string;
  specsInputLabel: string;
  specsOutputLabel: string;
  specs: ConverterSpecRow[];
  stepsHeading: string;
  steps: string[];
  useCasesHeading: string;
  useCases: string[];
  privacyHeading: string;
  privacyBody: string;
  limitationsHeading: string;
  limitations: string[];
  relatedToolsHeading: string;
  relatedTools: RelatedToolLink[];
  faqHeading: string;
  faqs: ConverterFaqItem[];
  labels: {
    inputFormat: string;
    outputFormat: string;
  };
}

type FormatId = 'png' | 'jpg' | 'webp' | 'avif' | 'bmp' | 'gif' | 'svg' | 'ico' | 'heic';
type Lang = 'en' | 'zh';

interface FormatProfile {
  fullName: Record<Lang, string>;
  kind: Record<Lang, string>;
  compression: Record<Lang, string>;
  transparency: boolean;
  animation: boolean;
  vector: boolean;
  /** ImageConverter.tsx MIME_MAP 与主流浏览器 Canvas 导出支持情况 */
  canvasEncode: 'native' | 'limited' | 'fallback-png';
  bestFor: Record<Lang, string>;
  exampleAsset: Record<Lang, string>;
  tradeoff: Record<Lang, string>;
}

const FORMAT_PROFILES: Record<FormatId, FormatProfile> = {
  png: {
    fullName: {
      en: 'Portable Network Graphics (PNG)',
      zh: '便携式网络图形（PNG）',
    },
    kind: { en: 'Raster bitmap', zh: '位图（栅格）' },
    compression: { en: 'Lossless', zh: '无损压缩' },
    transparency: true,
    animation: false,
    vector: false,
    canvasEncode: 'native',
    bestFor: {
      en: 'screenshots, UI graphics, logos, and images that require transparent backgrounds',
      zh: '截图、界面元素、徽标以及需要保留透明背景的图像',
    },
    exampleAsset: {
      en: 'a software screenshot with sharp text or a transparent brand logo',
      zh: '带清晰文字的软件截图或透明背景徽标',
    },
    tradeoff: {
      en: 'preserves pixel-exact edges and transparency, but files are typically larger for photographs',
      zh: '可精确保留边缘与透明通道，但用于照片时文件体积通常较大',
    },
  },
  jpg: {
    fullName: {
      en: 'JPEG / JPG',
      zh: 'JPEG / JPG',
    },
    kind: { en: 'Raster bitmap', zh: '位图（栅格）' },
    compression: { en: 'Lossy', zh: '有损压缩' },
    transparency: false,
    animation: false,
    vector: false,
    canvasEncode: 'native',
    bestFor: {
      en: 'photographs, product listings, email attachments, and broad legacy compatibility',
      zh: '照片、商品主图、邮件附件以及需要广泛兼容旧系统的场景',
    },
    exampleAsset: {
      en: 'a camera photograph or blog cover image',
      zh: '相机拍摄的照片或博客封面图',
    },
    tradeoff: {
      en: 'keeps photographic files compact and widely readable, but drops transparency and softens sharp text',
      zh: '适合压缩照片并具备极广的兼容性，但不支持透明通道且容易使锐利文字出现噪点',
    },
  },
  webp: {
    fullName: {
      en: 'WebP',
      zh: 'WebP',
    },
    kind: { en: 'Raster bitmap', zh: '位图（栅格）' },
    compression: { en: 'Lossy or lossless', zh: '有损 / 无损' },
    transparency: true,
    animation: true,
    vector: false,
    canvasEncode: 'native',
    bestFor: {
      en: 'modern web pages, content images, and galleries balancing quality with download speed',
      zh: '现代网页图片、内容插图和图库，兼顾画质与加载速度',
    },
    exampleAsset: {
      en: 'a web hero banner or e-commerce gallery image',
      zh: '网页头图或电商图库图片',
    },
    tradeoff: {
      en: 'supports transparency and strong web compression in modern browsers, though some older desktop tools still prefer JPG or PNG',
      zh: '在现代浏览器中支持透明通道并兼顾压缩效率，但部分旧版桌面软件仍更偏向 JPG 或 PNG',
    },
  },
  avif: {
    fullName: {
      en: 'AV1 Image File Format (AVIF)',
      zh: 'AV1 图像格式（AVIF）',
    },
    kind: { en: 'Raster bitmap', zh: '位图（栅格）' },
    compression: { en: 'Lossy or lossless', zh: '有损 / 无损' },
    transparency: true,
    animation: true,
    vector: false,
    canvasEncode: 'limited',
    bestFor: {
      en: 'high-efficiency modern web delivery where smaller photographic payloads matter',
      zh: '注重网页加载效率的现代 Web 场景，尤其适合照片类资源',
    },
    exampleAsset: {
      en: 'a high-resolution photograph for a modern website',
      zh: '用于现代网站的高分辨率摄影图',
    },
    tradeoff: {
      en: 'can achieve smaller files than older formats, but encoding speed and Canvas support vary by browser',
      zh: '在受支持的环境中往往能获得更小体积，但编码速度与浏览器 Canvas 支持因平台而异',
    },
  },
  bmp: {
    fullName: {
      en: 'Bitmap (BMP)',
      zh: '位图（BMP）',
    },
    kind: { en: 'Raster bitmap', zh: '位图（栅格）' },
    compression: { en: 'Typically uncompressed', zh: '通常未压缩' },
    transparency: false,
    animation: false,
    vector: false,
    canvasEncode: 'limited',
    bestFor: {
      en: 'legacy Windows workflows and raw raster editing where uncompressed pixel data is expected',
      zh: '旧版 Windows 工作流或需要未压缩像素数据的场景',
    },
    exampleAsset: {
      en: 'an uncompressed desktop screenshot or legacy graphic asset',
      zh: '未压缩的桌面位图或旧版系统图形素材',
    },
    tradeoff: {
      en: 'stores raw pixel data simply, but creates much larger files and lacks native browser Canvas encoding in several browsers',
      zh: '像素存储结构简单，但文件体积通常远大于压缩格式，且部分浏览器不原生支持 Canvas 导出 BMP',
    },
  },
  gif: {
    fullName: {
      en: 'Graphics Interchange Format (GIF)',
      zh: '图形交换格式（GIF）',
    },
    kind: { en: 'Raster bitmap (8-bit palette)', zh: '位图（8 位索引色）' },
    compression: { en: 'Lossless (256 colors max)', zh: '无损压缩（最多 256 色）' },
    transparency: true,
    animation: true,
    vector: false,
    canvasEncode: 'fallback-png',
    bestFor: {
      en: 'simple flat graphics and short looping animations in legacy chats or docs',
      zh: '简单色块图形以及兼容旧平台聊天的短动画',
    },
    exampleAsset: {
      en: 'a short looping reaction clip or simple flat badge',
      zh: '短循环动图或简单扁平色块图标',
    },
    tradeoff: {
      en: 'limits each frame to 256 colors and loses animation frames when flattened onto an HTML5 Canvas',
      zh: '单帧最多仅支持 256 色，且通过浏览器 Canvas 重绘时仅会保留静态画面',
    },
  },
  svg: {
    fullName: {
      en: 'Scalable Vector Graphics (SVG)',
      zh: '可缩放矢量图形（SVG）',
    },
    kind: { en: 'XML vector graphic', zh: 'XML 矢量图形' },
    compression: { en: 'Text/XML markup', zh: '文本 / XML 标记' },
    transparency: true,
    animation: true,
    vector: true,
    canvasEncode: 'fallback-png',
    bestFor: {
      en: 'icons, logos, diagrams, and crisp UI artwork that must scale without blurring',
      zh: '图标、徽标、图表等需要无限缩放而不模糊的界面图形',
    },
    exampleAsset: {
      en: 'a clean vector icon, diagram, or brand wordmark',
      zh: '清晰的矢量图标、示意图或品牌字标',
    },
    tradeoff: {
      en: 'scales infinitely as XML code, but browser Canvas drawing rasterizes it into fixed-size pixels',
      zh: '以 XML 代码形式无限缩放，但经 Canvas 绘制后会栅格化为固定分辨率位图',
    },
  },
  ico: {
    fullName: {
      en: 'Windows Icon Format (ICO)',
      zh: 'Windows 图标格式（ICO）',
    },
    kind: { en: 'Icon container', zh: '图标容器' },
    compression: { en: 'Container (BMP/PNG frames)', zh: '容器（可含 BMP/PNG 帧）' },
    transparency: true,
    animation: false,
    vector: false,
    canvasEncode: 'fallback-png',
    bestFor: {
      en: 'website favicons and Windows desktop application icons',
      zh: '网站 Favicon 图标及 Windows 桌面应用图标',
    },
    exampleAsset: {
      en: 'a compact square favicon or desktop app icon',
      zh: '正方形网站 Favicon 或桌面应用图标',
    },
    tradeoff: {
      en: 'designed to bundle multiple icon resolutions, which requires a dedicated icon packager rather than a single Canvas export',
      zh: '用于打包多种图标尺寸，真实多尺寸 ICO 需要专用图标打包工具而非单次 Canvas 导出',
    },
  },
  heic: {
    fullName: {
      en: 'High Efficiency Image Container (HEIC / HEIF)',
      zh: '高效图像容器（HEIC / HEIF）',
    },
    kind: { en: 'Raster container (HEVC-based)', zh: '位图容器（基于 HEVC）' },
    compression: { en: 'Lossy or lossless', zh: '有损 / 无损' },
    transparency: true,
    animation: false,
    vector: false,
    canvasEncode: 'fallback-png',
    bestFor: {
      en: 'modern iPhone and iPad camera libraries prioritizing compact storage',
      zh: 'iPhone 与 iPad 默认相册照片存储，侧重节省空间',
    },
    exampleAsset: {
      en: 'an iPhone photo saved with the .heic or .heif extension',
      zh: '扩展名为 .heic 或 .heif 的 iPhone 手机照片',
    },
    tradeoff: {
      en: 'saves device storage on Apple platforms, but most non-Apple web browsers and editors cannot read it natively without decoding',
      zh: '在苹果设备上能节省存储空间，但多数浏览器与非苹果软件需先解码才能查看或编辑',
    },
  },
};

function getProfile(format: FormatInfo): FormatProfile {
  return FORMAT_PROFILES[format.id as FormatId] ?? FORMAT_PROFILES.png;
}

/** 质量滑块仅在 ImageConverter.tsx 导出 jpg / webp / avif 时显示 */
function hasQualitySlider(toId: string): boolean {
  return toId === 'jpg' || toId === 'webp' || toId === 'avif';
}

/** 根据转换双方真实能力关系挑选 3–5 个最相关转换对（含反向转换） */
export function getCuratedRelatedPairs(
  from: FormatInfo,
  to: FormatInfo,
  allPairs: { from: FormatInfo; to: FormatInfo; slug: string }[],
  limit = 5,
): { from: FormatInfo; to: FormatInfo; slug: string }[] {
  const currentSlug = `${from.id}-to-${to.id}`;
  const picked: { from: FormatInfo; to: FormatInfo; slug: string }[] = [];
  const used = new Set<string>([currentSlug]);

  const add = (pair: { from: FormatInfo; to: FormatInfo; slug: string } | undefined) => {
    if (!pair || used.has(pair.slug) || picked.length >= limit) return;
    picked.push(pair);
    used.add(pair.slug);
  };

  // 1. 优先加入反向转换（如 JPG → PNG）
  add(allPairs.find((p) => p.from.id === to.id && p.to.id === from.id));

  // 2. 优先同源热门目标格式
  const targetPriority = ['webp', 'jpg', 'png', 'avif', 'bmp', 'gif', 'ico', 'svg'];
  for (const tId of targetPriority) {
    if (picked.length >= 3) break;
    add(allPairs.find((p) => p.from.id === from.id && p.to.id === tId));
  }

  // 3. 补充同目标热门来源格式
  const sourcePriority = ['png', 'jpg', 'heic', 'webp', 'avif', 'svg', 'gif', 'bmp', 'ico'];
  for (const fId of sourcePriority) {
    add(allPairs.find((p) => p.from.id === fId && p.to.id === to.id));
  }

  // 4. 若仍不足 5 个，按剩余同源/同目标补足
  for (const p of allPairs) {
    if (p.from.id === from.id || p.to.id === to.id) add(p);
  }

  return picked;
}

function getRelatedTools(from: FormatInfo, to: FormatInfo, lang: Lang): RelatedToolLink[] {
  const links: RelatedToolLink[] = [];
  const push = (slug: string, enLabel: string, zhLabel: string, enReason: string, zhReason: string) => {
    if (links.some((l) => l.slug === slug)) return;
    links.push({
      slug,
      label: lang === 'zh' ? zhLabel : enLabel,
      reason: lang === 'zh' ? zhReason : enReason,
    });
  };

  if (to.id === 'ico' || from.id === 'ico') {
    push(
      'favicon-generator',
      'Favicon Generator',
      'Favicon 生成器',
      'Generate a genuine multi-resolution ICO file, PNG app icons, and HTML link tags in one ZIP.',
      '生成真正的多尺寸 ICO 文件、各规格 PNG 图标及 HTML 引用代码。',
    );
  }
  if (to.id === 'svg' || from.id === 'svg') {
    push(
      'svg-editor',
      'SVG Editor',
      'SVG 编辑器',
      'Inspect or edit vector SVG XML markup directly and export clean SVG or raster PNG output.',
      '直接查看或编辑矢量 SVG 代码，并支持导出 SVG 或栅格 PNG。',
    );
  }
  if (from.id === 'heic' || to.id === 'jpg' || to.id === 'webp' || to.id === 'avif') {
    push(
      'compress',
      'Image Compressor',
      '图片压缩工具',
      'Compare compressed output size with optional maximum width control and batch ZIP export.',
      '支持调整最大宽度与压缩质量，并可批量打包下载优化结果。',
    );
  }
  if (from.id === 'jpg' || from.id === 'heic' || from.id === 'png') {
    push(
      'remove-exif',
      'Remove EXIF Data',
      '清除 EXIF 元数据',
      'Strip GPS location, camera model, and timestamp fields before publishing photos online.',
      '公开发布照片前移除 GPS 位置、设备型号和拍摄时间等元数据。',
    );
  }

  return links.slice(0, 3);
}

/** 生成面向真实能力的转换页内容（en / zh 完整；其余 locale 回退至 en） */
export function getConverterPageContent(
  from: FormatInfo,
  to: FormatInfo,
  locale: string,
): ConverterPageContent {
  const isZh = locale === 'zh';
  const lang: Lang = isZh ? 'zh' : 'en';
  const fromP = getProfile(from);
  const toP = getProfile(to);
  const showQuality = hasQualitySlider(to.id);
  const isHeicIn = from.id === 'heic';
  const losesTransparency = fromP.transparency && !toP.transparency;
  const isFallbackOutput = toP.canvasEncode === 'fallback-png';
  const isLimitedOutput = toP.canvasEncode === 'limited';

  const yesNo = (val: boolean) => (isZh ? (val ? '支持' : '不支持') : val ? 'Yes' : 'No');
  const encodeSupportText = (mode: FormatProfile['canvasEncode']) => {
    if (isZh) {
      if (mode === 'native') return '浏览器 Canvas 原生导出';
      if (mode === 'limited') return '依赖浏览器编码器支持';
      return '回退为 PNG 字节流导出';
    }
    if (mode === 'native') return 'Native browser Canvas export';
    if (mode === 'limited') return 'Depends on browser encoder support';
    return 'Falls back to PNG bytes';
  };

  const specs: ConverterSpecRow[] = [
    {
      label: isZh ? '文件扩展名' : 'File extension',
      fromValue: from.extension,
      toValue: to.extension,
    },
    {
      label: isZh ? 'MIME 类型' : 'Declared MIME type',
      fromValue: from.mimeType,
      toValue: to.mimeType,
    },
    {
      label: isZh ? '图像类型' : 'Image type',
      fromValue: fromP.kind[lang],
      toValue: toP.kind[lang],
    },
    {
      label: isZh ? '压缩特性' : 'Compression',
      fromValue: fromP.compression[lang],
      toValue: toP.compression[lang],
    },
    {
      label: isZh ? '透明通道' : 'Transparency',
      fromValue: yesNo(fromP.transparency),
      toValue: yesNo(toP.transparency),
    },
    {
      label: isZh ? '动画帧' : 'Animation',
      fromValue: yesNo(fromP.animation),
      toValue: yesNo(toP.animation),
    },
    {
      label: isZh ? '当前转换器编码' : 'Converter export behavior',
      fromValue: isHeicIn
        ? isZh
          ? '本地 heic2any 先解码为 PNG'
          : 'Decoded locally via heic2any to PNG'
        : isZh
          ? '浏览器原生解码'
          : 'Decoded by browser image engine',
      toValue: encodeSupportText(toP.canvasEncode),
    },
  ];

  // 差异化概述
  const overviewBody: string[] = [];
  if (isZh) {
    overviewBody.push(
      `将 ${fromP.fullName.zh} 转换为 ${toP.fullName.zh}，适用于从「${fromP.exampleAsset.zh}」转向「${toP.bestFor.zh}」的常见场景。${from.name} ${fromP.tradeoff.zh}；而 ${to.name} ${toP.tradeoff.zh}。`,
    );
    if (isHeicIn) {
      overviewBody.push(
        `由于多数浏览器无法直接解码苹果 HEIC/HEIF 容器，本页面在浏览器本地通过 heic2any 将文件先行解码为 PNG，再通过 HTML5 Canvas 导出为 ${to.name}。`,
      );
    } else if (losesTransparency) {
      overviewBody.push(
        `需要特别注意：${from.name} 支持透明背景，但 ${to.name} 不支持透明通道。转换时透明像素将被扁平化，建议在下载后先检查背景显示效果。`,
      );
    } else if (fromP.vector) {
      overviewBody.push(
        `本工具通过浏览器 Canvas 对 ${from.name} 进行绘制，因此转换结果是固定像素尺寸的位图，不再保留 XML 矢量节点。`,
      );
    } else if (isFallbackOutput) {
      overviewBody.push(
        `技术说明：当前浏览器 Canvas 转换器仅原生映射 PNG、JPG、WebP、AVIF 与 BMP 输出；选择 ${to.name} 时底层会以 PNG 编码导出并附加 ${to.extension} 后缀。如需真实矢量、动画或多尺寸图标，请参阅下方限制说明与专用工具链接。`,
      );
    } else if (showQuality) {
      overviewBody.push(
        `导出 ${to.name} 时可直接在页面中调整 10%–100% 的质量滑块（默认 92%），方便在画质与文件体积之间找到合适平衡。`,
      );
    } else {
      overviewBody.push(
        `当前转换器会按照原图自然像素尺寸在浏览器本地重绘并导出，适合需要快速完成单文件格式切换而不安装桌面软件的场景。`,
      );
    }
  } else {
    overviewBody.push(
      `Converting ${fromP.fullName.en} to ${toP.fullName.en} bridges workflows that start with ${fromP.exampleAsset.en} and need ${toP.bestFor.en}. ${from.name} ${fromP.tradeoff.en}. In contrast, ${to.name} ${toP.tradeoff.en}.`,
    );
    if (isHeicIn) {
      overviewBody.push(
        `Because most desktop and mobile browsers cannot decode Apple HEIC/HEIF files natively, this converter uses the heic2any library directly in your browser to decode the file to PNG before drawing it onto an HTML5 Canvas for ${to.name} export.`,
      );
    } else if (losesTransparency) {
      overviewBody.push(
        `An important trade-off is transparency: ${from.name} supports alpha transparency, while ${to.name} does not. Any transparent pixels are flattened during Canvas export, so inspect the downloaded image before publishing.`,
      );
    } else if (fromP.vector) {
      overviewBody.push(
        `Because rendering runs through the HTML5 Canvas API, your ${from.name} input is rasterized at its natural dimensions into fixed pixels rather than kept as editable XML paths.`,
      );
    } else if (isFallbackOutput) {
      overviewBody.push(
        `Important technical note: this browser converter maps PNG, JPG, WebP, AVIF, and BMP to native Canvas MIME types. When exporting ${to.name}, canvas.toBlob falls back to image/png bytes with a ${to.extension} filename. See the limitations section below for dedicated tools when you need true vector or multi-size icon output.`,
      );
    } else if (showQuality) {
      overviewBody.push(
        `For ${to.name} output, the tool provides a quality slider from 10% to 100% (defaulting to 92%) so you can balance visible clarity against final download size right inside the browser.`,
      );
    } else {
      overviewBody.push(
        `Conversion preserves the source image pixel dimensions through local Canvas rendering, giving you a quick single-file workflow with no desktop software installation required.`,
      );
    }
  }

  // 分步说明（真实对应 ImageConverter.tsx UI 交互）
  const steps: string[] = isZh
    ? [
        `选择或拖放一个 ${from.name}（${from.extension}${isHeicIn ? ' / .heif' : ''}）文件到上方上传区域（当前转换器为单文件模式）。`,
        isHeicIn
          ? `等待浏览器通过 heic2any 在本地将 ${from.name} 解码为 PNG 缓冲数据；耗时取决于照片分辨率与设备性能。`
          : `确认文件名与原始大小显示正常，如需更换图片可点击“上传其他图片”。`,
        showQuality
          ? `将质量滑块在 10%–100% 间调整（默认 92%）：照片分享一般可从 80%–92% 开始对比。`
          : `确认输出格式为 ${to.name}；由于当前输出不提供有损质量滑块，转换器将按原图自然宽高直接导出。`,
        `点击转换按钮生成结果，查看输出文件大小并点击下载按钮保存为 converted${to.extension}。`,
      ]
    : [
        `Drop or select one ${from.name} (${from.extension}${isHeicIn ? ' / .heif' : ''}) image in the upload box above. This converter processes one file at a time.`,
        isHeicIn
          ? `Let the browser decode your ${from.name} file locally using heic2any into a temporary PNG before Canvas rendering begins. Larger photos take longer depending on your device.`
          : `Confirm the selected filename and original file size. Use the upload-different button if you want to swap in another image.`,
        showQuality
          ? `Adjust the quality slider between 10% and 100% (default 92%) to trade off visual sharpness against output size for ${to.name}.`
          : `Leave the output format as ${to.name}. No lossy quality slider is shown for this target, so the Canvas exports directly at the source pixel dimensions.`,
        `Click the convert button, review the reported output size in the preview area, and download the result as converted${to.extension}.`,
      ];

  // 常见用途 / 实际示例
  const useCases: string[] = isZh
    ? [
        `场景一（从 ${from.name} 切换到 ${to.name}）：把${fromP.exampleAsset.zh}转为 ${to.name}，用于${toP.bestFor.zh}。`,
        showQuality
          ? `场景二（文件大小与画质平衡）：在同一张原图上分别以 92% 和 75%–80% 质量导出 ${to.name}，直观对比预览区显示的文件体积变化。`
          : `场景二（跨工具与兼容性准备）：当目标平台或编辑器不接受 ${from.extension} 文件时，快速在本地生成便于读取的转换副本。`,
        isHeicIn
          ? `场景三（手机照片桌面使用）：将 iPhone 导出的 ${from.extension} 照片转成 ${to.name}，方便在 Windows、网页表单或旧版设计软件中直接打开。`
          : fromP.transparency && toP.transparency
            ? `场景三（保留透明图形）：当你需要从 ${from.name} 切换到 ${to.name} 并尽量维持透明边缘时，可在本地完成重编码并复检透明区域。`
            : `场景三（敏感素材本地处理）：处理未公开的客户截图、内部文档插图或个人照片时，无需先上传至外部转换服务器。`,
      ]
    : [
        `Everyday workflow: convert ${fromP.exampleAsset.en} into ${to.name} when your destination calls for ${toP.bestFor.en}.`,
        showQuality
          ? `Balancing size and clarity: test exporting the same ${from.name} source at the default 92% and again around 75%–80% quality, comparing the reported byte count before picking the final ${to.name} file.`
          : `Quick format compatibility: create a browser-readable ${to.name} copy whenever a CMS, form uploader, or desktop editor rejects your original ${from.extension} file.`,
        isHeicIn
          ? `Cross-platform photo sharing: turn iPhone ${from.extension} camera photos into ${to.name} so they open cleanly on Windows PCs, web uploaders, and older editing software.`
          : fromP.transparency && toP.transparency
            ? `Keeping transparent edges: move transparent assets from ${from.name} to ${to.name} when you want a different container without switching to a format that strips alpha.`
            : `Working with sensitive images: prepare internal screenshots, client drafts, or private photos directly on your device without transmitting originals to a conversion server.`,
      ];

  // 隐私说明（完全对齐实际实现）
  const privacyBody = isZh
    ? `转换过程完全在您的浏览器本地执行：文件通过 URL.createObjectURL 读取并绘制到 HTML5 Canvas${isHeicIn ? '（HEIC/HEIF 文件先由 heic2any 在本地解码为 PNG）' : ''}，无需注册账号，也不会将图片上传到转换服务器。`
    : `All conversion work runs locally inside your browser using URL.createObjectURL and the HTML5 Canvas API${isHeicIn ? ' (with heic2any decoding HEIC/HEIF files locally to PNG first)' : ''}. You do not need an account, and selected images are not uploaded to a conversion server.`;

  // 限制与注意事项（诚实列举全部命中项）
  const limitations: string[] = [];
  if (isZh) {
    limitations.push('单文件模式：此转换页面一次仅处理一张图片；如需多图压缩或去元数据，请使用下方相关批量工具。');
    if (isFallbackOutput) {
      limitations.push(
        `编码回退限制：当前转换器的 MIME 映射表不包含 ${to.name}（${to.mimeType}），canvas.toBlob 实际会回退为 image/png 编码数据并保存为 ${to.extension} 后缀。它不会生成多帧动画 GIF、可编辑 SVG 矢量路径或多分辨率 ICO 容器。`,
      );
    }
    if (isLimitedOutput) {
      limitations.push(
        `浏览器编码器差异：并非所有浏览器都原生支持通过 Canvas 导出 ${to.name}。如果当前浏览器缺少对应编码器，Canvas 规范会将其回退为 PNG 输出。`,
      );
    }
    if (losesTransparency) {
      limitations.push(
        `透明背景丢失：${to.name} 不支持透明通道，且转换器绘制 Canvas 时未预填白色底色，透明区域通常会被导出为黑色背景。`,
      );
    }
    if (from.id === 'gif') {
      limitations.push('动画帧不会保留：GIF 通过 Canvas 绘制时仅捕获静态画面（通常为第一帧），不会保留多帧动画效果。');
    }
    if (from.id === 'svg') {
      limitations.push('矢量会被栅格化：SVG 绘制到 Canvas 后会变成固定像素位图，放大时可能出现锯齿或模糊。');
    }
    if (isHeicIn) {
      limitations.push('HEIC 解码性能：heic2any 完全在浏览器内存运行，高分辨率或多张连拍 HEIC 文件可能导致短暂卡顿或解码失败。');
    }
    if (from.id === 'avif') {
      limitations.push('解码兼容性：旧版浏览器可能无法原生解码 AVIF；若转换无响应，请使用最新版本的 Chrome、Firefox、Safari 或 Edge。');
    }
    if (fromP.compression.en === 'Lossy' || to.id === 'jpg') {
      limitations.push('有损压缩不可逆：重复对已压缩的 JPG 或低质量图片进行重新编码，可能加重噪点与边缘伪影，无法恢复已丢失细节。');
    }
    limitations.push('内存与元数据：超大分辨率图片受设备可用内存限制，且通过 Canvas 重新导出的副本通常不会保留原有 EXIF 元数据。');
  } else {
    limitations.push('Single-file workflow: this converter processes one image at a time. For batch jobs such as compressing or stripping metadata from multiple files, use the linked tools below.');
    if (isFallbackOutput) {
      limitations.push(
        `Encoder fallback limitation: the current converter MIME map does not encode ${to.name} (${to.mimeType}) natively, so canvas.toBlob falls back to image/png bytes saved with a ${to.extension} extension. It does not produce animated GIFs, vector SVG paths, or multi-resolution ICO bundles.`,
      );
    }
    if (isLimitedOutput) {
      limitations.push(
        `Browser encoder support varies: not every browser can natively encode ${to.name} via canvas.toBlob. When unsupported, browsers fall back to PNG data per the HTML Canvas specification.`,
      );
    }
    if (losesTransparency) {
      limitations.push(
        `Transparency is not preserved: ${to.name} does not support alpha transparency. Because the converter draws directly onto an unfilled Canvas, transparent pixels commonly export as a solid black background.`,
      );
    }
    if (from.id === 'gif') {
      limitations.push('Animation is flattened: drawing a GIF onto an HTML5 Canvas captures only a static frame (typically the first frame) and does not keep animation.');
    }
    if (from.id === 'svg') {
      limitations.push('Vector paths are rasterized: rendering an SVG through Canvas turns it into fixed-size pixels, so it can look soft if scaled up later.');
    }
    if (isHeicIn) {
      limitations.push('HEIC decoding load: heic2any runs entirely in browser memory, so very large HEIC/HEIF photos may take several seconds or fail on memory-constrained mobile devices.');
    }
    if (from.id === 'avif') {
      limitations.push('Decoder compatibility: older browsers may not decode AVIF natively. Use a current version of Chrome, Firefox, Safari, or Edge if loading fails.');
    }
    if (fromP.compression.en === 'Lossy' || to.id === 'jpg') {
      limitations.push('Lossy re-encoding cannot restore detail: repeatedly exporting lossy images can introduce blockiness or softer text edges.');
    }
    limitations.push('Memory and metadata: very large images depend on available browser memory, and Canvas re-export typically drops original EXIF metadata.');
  }

  // 针对性 FAQ（页面可见与 JSON-LD 共用，保持一致）
  const faqs: ConverterFaqItem[] = isZh
    ? [
        {
          q: `使用 ${from.name} 转 ${to.name} 会上传我的图片吗？`,
          a: `不会。本工具通过浏览器本地 API（URL.createObjectURL 与 HTML5 Canvas${isHeicIn ? '，以及用于解码 HEIC 的 heic2any' : ''}）完成处理，图片无需上传至服务器。`,
        },
        {
          q: isFallbackOutput
            ? `导出的 ${to.extension} 文件是真正的 ${to.name} 吗？`
            : losesTransparency
              ? `${from.name} 转 ${to.name} 会保留透明背景吗？`
              : from.id === 'gif'
                ? `${from.name} 转 ${to.name} 会保留动画效果吗？`
                : `转换时可以调整 ${to.name} 的画质或文件大小吗？`,
          a: isFallbackOutput
            ? `当前基于 Canvas 的转换器底层会回退为 PNG 数据并附加 ${to.extension} 扩展名。如果需要真正的多尺寸 ICO 文件或可编辑 SVG 矢量图，请使用站内的专用工具（如 Favicon 生成器或 SVG 编辑器）。`
            : losesTransparency
              ? `不会。${to.name} 不支持透明通道，透明像素在当前未预填背景的 Canvas 导出时通常会变成黑色。如需保留透明背景，建议改转为 PNG 或 WebP。`
              : from.id === 'gif'
                ? `不会。Canvas API 只会绘制 GIF 的静态帧，因此输出图像为静态图片。`
                : showQuality
                  ? `可以。选择文件后可拖动质量滑块（10%–100%，默认 92%），再点击转换按钮并对比输出文件大小。`
                  : `当前输出格式在转换器中不显示有损质量滑块，会按原图自然尺寸直接导出。若想进一步缩小体积，可考虑转为 WebP 或 JPG。`,
        },
        {
          q: `这个 ${from.name} 转 ${to.name} 工具免费且支持批量吗？`,
          a: `工具完全免费、无需注册，目前每次处理一张图片。如需批量压缩、批量加水印或批量清除 EXIF，可切换到对应的批量工具页面。`,
        },
      ]
    : [
        {
          q: `Are my ${from.name} files uploaded when converting to ${to.name}?`,
          a: `No. Conversion happens locally in your browser using URL.createObjectURL and HTML5 Canvas${isHeicIn ? ' (plus heic2any to decode HEIC files locally)' : ''}, so your files do not need to be uploaded to a server.`,
        },
        {
          q: isFallbackOutput
            ? `Does this produce a true ${to.name} (${to.extension}) file?`
            : losesTransparency
              ? `Does converting ${from.name} to ${to.name} keep transparency?`
              : from.id === 'gif'
                ? `Are animated ${from.name} frames preserved in ${to.name}?`
                : `Can I adjust output quality when converting ${from.name} to ${to.name}?`,
          a: isFallbackOutput
            ? `Because canvas.toBlob does not natively encode ${to.name} in this converter, it falls back to image/png bytes saved with a ${to.extension} extension. Use our dedicated Favicon Generator for multi-size ICO files or SVG Editor for vector SVG markup.`
            : losesTransparency
              ? `No. ${to.name} does not support transparent pixels. With an unfilled Canvas export, transparent areas usually render as black. Convert to PNG or WebP instead if you need transparency.`
              : from.id === 'gif'
                ? `No. Rendering a GIF onto an HTML5 Canvas outputs a single static frame rather than preserving animation.`
                : showQuality
                  ? `Yes. After selecting a file, adjust the quality slider between 10% and 100% (default 92%) before clicking Convert, then check the reported file size.`
                  : `This target format does not display a quality slider in the converter and exports directly at the original pixel dimensions. Try converting to WebP or JPG if you need smaller lossy files.`,
        },
        {
          q: `Is this ${from.name} to ${to.name} converter free, and does it support batch mode?`,
          a: `Yes, it is free with no account required. This converter handles one image at a time; for batch compression, watermarking, or EXIF removal, use the dedicated tools linked above.`,
        },
      ];

  return {
    isZh,
    overviewHeading: isZh
      ? `何时将 ${from.name} 转换为 ${to.name}`
      : `When to Convert ${from.name} to ${to.name}`,
    overviewBody,
    specsHeading: isZh
      ? `${from.name} 与 ${to.name} 格式对比`
      : `${from.name} vs ${to.name} at a Glance`,
    specsInputLabel: `${from.name} (${from.extension})`,
    specsOutputLabel: `${to.name} (${to.extension})`,
    specs,
    stepsHeading: isZh
      ? `如何将 ${from.name} 转换为 ${to.name}`
      : `How to Convert ${from.name} to ${to.name}`,
    steps,
    useCasesHeading: isZh ? '常见用途与示例' : 'Common Uses & Practical Examples',
    useCases,
    privacyHeading: isZh ? '浏览器本地处理与隐私说明' : 'Local Browser Processing & Privacy',
    privacyBody,
    limitationsHeading: isZh ? '限制与注意事项' : 'Limitations & Notes',
    limitations,
    relatedToolsHeading: isZh ? '相关推荐工具' : 'Related Image Tools',
    relatedTools: getRelatedTools(from, to, lang),
    faqHeading: isZh ? '常见问题' : 'Frequently Asked Questions',
    faqs,
    labels: {
      inputFormat: isZh ? '特性' : 'Feature',
      outputFormat: isZh ? '输出' : 'Output',
    },
  };
}
