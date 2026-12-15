import type { Translations } from '../types';

const zh: Translations = {
  common: {
    siteName: 'ImageTools',
    tagline: '免费在线图像工具 — 100% 浏览器端处理，无需上传，无需注册。',
    privacyBadge: '🔒 100% 隐私保护',
    noUploadBadge: '⚡ 无需上传',
    freeBadge: '🆓 永久免费',
    batchBadge: '📦 批量处理',
    upload: '上传',
    download: '下载',
    processing: '处理中...',
    loading: '加载中...',
    original: '原图',
    result: '结果',
    change: '← 更换',
    clear: '← 清除',
    apply: '应用',
    copy: '复制',
    copied: '已复制！',
    close: '关闭',
    downloadBtn: '下载',
    originalLabel: '原图',
    resultLabel: '结果',
    changeImage: '← 更换',
    clearAll: '← 清除',
    applyBtn: '应用',
    copyBtn: '📋 复制',
    seoTitleSuffix: '免费在线，无需上传 | ImageTools',
    seoDescription: '免费在线图像工具 — 压缩、转换、调整大小、裁剪。100% 浏览器端处理，无需上传，无需注册。',
    breadcrumbTools: '工具',
  },
  nav: {
    home: '首页',
    compress: '压缩',
    resize: '调整尺寸',
    convert: '转换格式',
    allTools: '所有工具',
    themeLight: '浅色',
    themeDark: '深色',
    themeSystem: '跟随系统',
  },
  home: {
    title: '免费在线图像工具',
    tagline: '',
    subtitle: '100% 浏览器端处理。无需上传。无需注册。\n压缩、转换、调整尺寸、裁剪 — 一切在浏览器中即时完成。',
    privacyLine1: '🔒 100% 隐私保护 — 文件从不离开你的设备',
    privacyLine2: '⚡ 即时处理 — 无需上传，无需等待',
    privacyLine3: '🆓 永久免费 — 无需注册',
    popularConversions: '🔄 热门格式转换',
    footerText: '所有工具完全在浏览器中运行，基于 HTML5 Canvas API。不会有任何图像上传至服务器。无追踪、无 Cookie、无套路。',
    categoryEdit: '✂️ 编辑工具',
    categoryConvert: '🔄 转换工具',
    categoryCompress: '📦 压缩工具',
    categoryGenerate: '✨ 生成工具',
    categoryUtility: '🔧 实用工具',
  },
  footer: {
    alsoTry: '也试试：',
  },
  toolPage: {
    relatedTools: '相关工具',
    allImageTools: '所有图像工具',
    faqTitle: '常见问题',
    dropHere: '将图片拖拽至此或点击浏览',
    dropHint: 'JPG、PNG、WebP、AVIF、HEIC — 每张最大 50MB',
    uploadDifferent: '← 上传其他图片',
    comingSoon: '此工具当前不可用',
    comingSoonDesc: '当前版本未提供此工具。请从列表中选择已可用的图片工具。',
    formatInput: '输入格式',
    formatOutput: '输出格式',
    quality: '质量',
    maxWidth: '最大宽度 (px)',
    compressBtn: '压缩',
    smaller: '更小',
  },
  tools: {
    compress: {
      title: '图像压缩器',
      description: '在线压缩 JPG、PNG、WebP 图像。在保持画质的同时减小文件大小。100% 浏览器端处理，无需上传。',
      longDescription: '在不损失画质的情况下压缩图像。实时调整压缩级别，下载前预览结果。所有处理均在浏览器中完成 — 你的图像永远不会离开你的设备。',
      keywords: ['compress image online', 'image compressor', 'compress jpg', 'compress png', 'reduce image size', 'optimize images for web'],
      formatLabel: '格式',
      qualityLabel: '质量',
      maxWidthLabel: '最大宽度 (px)',
      maxWidthPlaceholder: '例如 1920',
      compressBtn: '压缩',
      compressing: '压缩中...',
      smallerLabel: '更小',
      originalLabel: '原图',
      resultLabel: '结果',
      uploadDifferent: '← 上传其他图片',
      downloadBtn: '下载',
      batchThumbnail: '批量缩略图',
      downloadAll: '全部下载 (ZIP)',
    },
    resize: {
      title: '图像尺寸调整器',
      description: '在线调整图像至精确尺寸。支持 Instagram、YouTube、Twitter 等社交媒体预设。无需上传。',
      longDescription: '将图像调整为精确的像素尺寸。可选择社交媒体预设，或自定义宽度和高度。锁定宽高比防止失真。',
      keywords: ['resize image online', 'image resizer', 'resize photo', 'instagram image size', 'youtube thumbnail size', 'image dimension changer'],
      width: '宽度',
      height: '高度',
      lockAspect: '宽高比已锁定',
      resizeBtn: '调整尺寸',
      resized: '已调整',
      widthLabel: '宽度',
      heightLabel: '高度',
      lockAspectTitle: '锁定宽高比',
      resizedLabel: '已调整',
      formatLabel: '格式',
      qualityLabel: '质量',
      changeImage: '← 更换',
      compareLabel: '与原图对比',
      originalLabel: '原图',
    },
    crop: {
      title: '图像裁剪器',
      description: '在线裁剪图像，支持宽高比预设。圆形裁剪、方形裁剪、16:9、4:3 等。免费且保护隐私。',
      longDescription: '精确裁剪图像。拖拽选择手柄或选择预设宽高比。下载前实时预览。',
      keywords: ['crop image online', 'image cropper', 'crop photo', 'circle crop', 'square crop', 'image crop tool'],
      cropBtn: '裁剪',
      free: '自由',
      formatLabel: '格式',
      changeImage: '← 更换',
    },
    rotate: {
      title: '旋转与翻转图像',
      description: '将图像旋转 90°、180°、270° 或水平/垂直翻转。免费在线工具，无需上传。',
      longDescription: '以任意角度旋转图像，或水平/垂直翻转。在可能的情况下所有处理均为无损 — 图像质量保持不变。',
      keywords: ['rotate image online', 'flip image', 'rotate photo', 'mirror image', 'image rotation tool'],
      rotate90: '↻ 90°',
      rotate180: '↻ 180°',
      rotate270: '↻ 270°',
      flipH: '↔ 水平翻转',
      flipV: '↕ 垂直翻转',
      formatLabel: '格式',
      changeImage: '← 更换',
      reset: '↺ 重置',
      originalLabel: '原图',
      resultLabel: '结果',
    },
    watermark: {
      title: '添加水印到图像',
      description: '在线为图像添加文本或 Logo 水印。可调整透明度、位置和平铺。支持批量处理。100% 私密。',
      longDescription: '使用自定义水印保护你的图像。添加文字或上传 Logo。控制透明度、位置、旋转和平铺。一次性处理多张图像。',
      keywords: ['add watermark to image', 'watermark image online', 'copyright watermark', 'batch watermark', 'photo watermark'],
      watermarkText: '水印文字',
      watermarkPlaceholder: '输入水印文字',
      fontSize: '字号',
      fontSizeLabel: '字号',
      opacity: '透明度',
      opacityLabel: '透明度',
      position: '位置',
      positionLabel: '位置',
      tile: '平铺',
      tileLabel: '平铺',
      applyBtn: '应用',
      processing: '处理中...',
      downloadAll: '全部下载 (ZIP)',
      downloadBtn: '下载',
      imagesLoaded: '张图片已加载',
      clearAll: '← 清除',
      changeImage: '← 更换',
      addLayer: '添加',
      colorLabel: '颜色',
      rotationLabel: '旋转',
      positions: {
        topLeft: '左上',
        topCenter: '上方居中',
        topRight: '右上',
        centerLeft: '左侧居中',
        center: '居中',
        centerRight: '右侧居中',
        bottomLeft: '左下',
        bottomCenter: '下方居中',
        bottomRight: '右下',
      },
    },
    colorPalette: {
      title: '色彩调色板提取器',
      description: '从任意图像中提取主色调。获取 HEX、RGB 色值。以 PNG 或 JSON 格式下载调色板。免费在线工具。',
      longDescription: '上传图像，立即提取其主色调调色板。获取精确的 HEX 和 RGB 值。非常适合需要色彩灵感的设计师和开发者。',
      keywords: ['color palette from image', 'extract colors from image', 'image color picker', 'color palette generator', 'dominant colors'],
      downloadPalette: '下载调色板 (PNG)',
      copyHex: '复制 HEX',
      changeImage: '← 更换',
      deduplicate: '颜色去重',
      tolerance: '容差',
      colorsCount: '种颜色',
    },
    faviconGenerator: {
      title: 'Favicon 生成器',
      description: '从任意图像生成 favicon。获取所有尺寸 (16×16 到 512×512)、ICO 文件和 HTML 代码。免费且浏览器端处理。',
      longDescription: '将任意图像转换为完整的 favicon 包。生成所有标准尺寸、多分辨率 ICO 文件以及可直接使用的 HTML link 标签。非常适合网站开发者。',
      keywords: ['favicon generator', 'favicon maker', 'ico converter', 'website icon generator', 'png to ico'],
      generateAll: '生成所有尺寸',
      htmlCode: 'HTML 代码（复制粘贴至 &lt;head&gt;）',
      htmlCodeLabel: 'HTML 代码',
      downloadAll: '全部下载 (ZIP)',
      changeImage: '← 更换',
      dropHint: 'JPG、PNG、WebP、AVIF — 每张最大 50MB',
    },
    screenshotBeautify: {
      title: '截图美化器',
      description: '让截图看起来更专业。添加渐变背景、阴影、圆角和设备边框。免费在线工具。',
      longDescription: '将普通截图转化为精美的营销图片。添加渐变背景、柔和阴影、圆角和内边距。非常适合 SaaS 着陆页、应用商店截图和社交媒体帖子。',
      keywords: ['screenshot beautifier', 'screenshot mockup', 'beautify screenshot', 'screenshot editor', 'app screenshot design'],
      padding: '内边距',
      cornerRadius: '圆角半径',
      shadow: '阴影',
      background: '背景',
      beautifyBtn: '美化',
      changeImage: '← 更换',
    },
    base64: {
      title: '图像转 Base64',
      description: '将图像转换为 Base64 数据 URI，用于嵌入 HTML/CSS。查看体积开销。免费在线，无需上传。',
      longDescription: '将任意图像转换为 Base64 数据 URI，用于在 HTML、CSS 或 JavaScript 中内联嵌入。获取数据 URI、文件大小对比及可直接使用的代码片段。',
      keywords: ['image to base64', 'base64 encoder', 'data uri generator', 'encode image to base64', 'base64 image converter'],
      copyDataUri: '📋 复制 Data URI',
      viewSnippets: '查看代码片段',
      overhead: '额外开销',
      overheadLabel: '额外开销',
      htmlLabel: 'HTML',
      cssLabel: 'CSS',
      changeImage: '← 更换',
    },
    instagramGrid: {
      title: 'Instagram 九宫格制作器',
      description: '将照片分割成 Instagram 拼图网格。支持 3×3、3×2、3×1 布局。打造惊艳的 Instagram 主页。免费且保护隐私。',
      longDescription: '将单张图像分割成 Instagram 拼图网格。选择 3×3（9 张）、3×2（6 张）或 3×1（3 张）布局。每个图块单独下载，按顺序发布即可形成无缝的个人主页展示。',
      keywords: ['instagram grid maker', 'instagram puzzle', 'split image for instagram', 'instagram grid splitter', 'instagram carousel maker'],
      splitBtn: '分割',
      postOrder: '按顺序发布，打造无缝主页',
      downloadAll: '全部下载 (ZIP)',
      downloadTile: '下载图块',
      changeImage: '← 更换',
      dropHint: 'JPG、PNG、WebP — 每张最大 50MB',
      layout3x3: '3×3 网格 (9篇)',
      layout3x2: '3×2 网格 (6篇)',
      layout3x1: '3×1 行 (3篇)',
      layout2x2: '2×2 网格 (4篇)',
      layout2x1: '2×1 行 (2篇)',
    },
    removeExif: {
      title: '移除 EXIF 数据',
      description: '移除图片中的位置、相机和时间戳等元数据。保护您的隐私。免费在线，无需上传。',
      longDescription: '从您的图片中移除所有 EXIF 元数据 — GPS 位置、相机型号、时间戳等。在线分享照片前保护您的隐私。一键操作，即刻完成。',
      keywords: ['移除exif数据', '图片元数据清理', 'exif删除工具', '照片隐私保护', '移除图片位置信息'],
      removeBtn: '移除 EXIF',
      removeBtnMultiple: '全部移除 EXIF',
      processing: '处理中...',
      howItWorks: '🔒 工作原理',
      howItWorksTitle: '工作原理',
      howItWorksDesc: '点击"移除 EXIF"后，每张图片会被重新绘制到 Canvas 上。浏览器的 Canvas 导出（toBlob）会自动剥离所有元数据 — GPS 位置、相机型号、时间戳等。像素数据保持不变。',
      stripped: '已清除',
      strippedLabel: '已清除',
      noExifData: '未检测到 EXIF 数据',
      noExifLabel: '无 EXIF 数据',
      downloadBtn: '下载',
      downloadAll: '全部下载 (ZIP)',
      clearAll: '← 清除',
      changeImage: '← 更换',
      imagesCount: '{count} 张图片',
    },
    collage: {
      title: '图片拼图工具',
      description: '将多张照片组合成漂亮的拼图网格。选择 2、3、4 或 6 张图片模板。免费在线，无需上传。',
      longDescription: '在浏览器中直接创建精美的图片拼图。上传多张图片，通过拖拽排列顺序，从多种网格模板中选择。调整间距、背景颜色，导出为 PNG、JPG 或 WebP。所有处理在本地完成 — 您的图片不会离开您的设备。',
      keywords: ['图片拼图', '照片拼图', '拼图工具', '图片合并', '在线拼图', '网格拼图'],
      templateLabel: '模板',
      spacingLabel: '间距',
      bgColorLabel: '背景色',
      noImagesLabel: '添加图片以查看预览',
      addImages: '+ 添加图片',
      exportBtn: '导出',
    },
    svgEditor: {
      title: 'SVG 编辑器',
      description: '在线编辑 SVG 文件，支持代码编辑和实时预览。添加基本图形、自定义颜色，导出为 SVG 或 PNG。免费浏览器端工具。',
      longDescription: '直接在浏览器中创建和编辑 SVG 图形。使用代码编辑器精细调整 SVG，一键添加基本形状，自定义颜色和描边宽度，实时预览更改。导出为 SVG 或 PNG 格式。',
      keywords: ['svg编辑器', 'svg代码编辑', '在线编辑svg', 'svg查看器', 'svg转png', '矢量图形编辑器'],
      uploadLabel: '打开 SVG',
      codeEditor: '代码编辑器',
      preview: '预览',
      formatBtn: '格式化',
      fillColor: '填充',
      strokeColor: '描边',
      strokeWidth: '宽度',
      exportSvg: '导出 SVG',
      exportPng: '导出 PNG',
      width: '宽度',
      chars: '字符',
      shapes: {
        rect: '矩形',
        circle: '圆形',
        line: '直线',
        ellipse: '椭圆',
        path: '路径',
        text: '文本',
        image: '图片',
      },
      dragHint: '点击拖动图形',
      addText: '添加文字',
      addImage: '添加图片',
      imageLoaded: '图片已加载',
      deleteSelected: '删除选中',
      updateSelected: '更新',
      minify: '压缩',
    },
  },
  converter: {
    title: '转为',
    description: '在线免费转换图像。100% 基于浏览器 — 你的文件从不离开你的设备。无需注册、无需上传、即时下载。',
    convertBtn: '转换为',
    aboutTitle: '关于',
    aboutFormat: '关于 {from} 和 {to}',
    pageTitleFormat: '{from} 转 {to} 转换器',
    relatedConversions: '相关转换',
    allFormats: '所有支持的格式',
    format: {
      png: '便携式网络图形 — 无损压缩，支持透明背景',
      jpg: 'JPEG — 有损压缩，最适合照片',
      webp: 'Google WebP — 现代格式，支持有损+无损，比 JPEG 小 30%',
      avif: 'AV1 图像格式 — 下一代格式，相同质量比 JPEG 小 50%',
      bmp: '位图 — 未压缩的栅格格式',
      gif: '图形交换格式 — 支持动画',
      svg: '可缩放矢量图形 — 基于 XML，无限缩放',
      ico: '图标格式 — 用于 favicon，支持多种尺寸',
      heic: 'HEIC/HEIF',
    },
  },
  faq: {
    free: {
      q: '这个工具真的免费吗？',
      a: '是的！我们的工具完全免费使用。无需注册、无需信用卡、无隐藏费用。所有图像处理都在你的浏览器中完成。',
    },
    upload: {
      q: '我的图像会上传到服务器吗？',
      a: '不会。本站的每个工具都完全在你的浏览器中使用 Canvas API 处理图像。你的图像永远不会离开你的设备。这意味着无需上传、无需服务器，完全保护隐私。',
    },
    formats: {
      q: '支持哪些图像格式？',
      a: '我们支持 JPG、PNG、WebP、AVIF、BMP、GIF、SVG 等格式。具体的输入和输出格式因工具而异。',
    },
    batch: {
      q: '可以一次处理多张图像吗？',
      a: '部分工具支持批量处理。请在工具页面上查找"📦 批量处理"标识。',
    },
  },

  guides: {
    meta: {
      title: '指南与教程',
      description: '图像编辑、转换和优化的逐步指南与教程。',
    },
    'how-to-compress-images': {
      title: '如何在线免费压缩图片',
      description: '了解如何使用我们的免费在线图片压缩工具在不损失质量的情况下减小图片文件大小。包含网页优化的逐步指导与技巧。',
      keywords: ['免费在线压缩图片', '如何压缩图片', '减小图片文件大小', '图片压缩指南', '网页图片优化'],
      content: `## 简介

图片压缩是在不显著影响视觉质量的前提下减小图像文件大小的过程。无论你是网页开发者、博主还是分享照片的人，压缩图片可以显著提高页面加载速度并节省存储空间。

## 为什么要压缩图片？

大文件图片会拖慢网站速度、消耗带宽并让访客感到沮丧。研究表明，页面加载延迟一秒钟可能会导致转化率下降 7%。通过压缩图片，你可以：

- **提高页面速度** — 更小的文件加载更快
- **节省带宽** — 降低数据传输成本
- **增强用户体验** — 访客更愿意停留
- **提升 SEO** — Google 偏爱加载快速的页面

## 第一步：上传图片

访问我们的[图片压缩工具](/zh/tools/compress)。点击上传区域或拖放图片文件。我们支持 JPG、PNG、WebP、AVIF 和 BMP 格式 — 每张最大 50MB。

所有处理都在你的浏览器中进行。你的图片永远不会离开你的设备，确保完全隐私。

## 第二步：调整压缩设置

上传后，你将看到原始图片以及压缩控制选项：

- **格式** — 选择输出格式（JPG、PNG 或 WebP）
- **质量** — 在 0（最小文件）到 100（最佳质量）之间滑动。预览会实时更新
- **最大宽度** — 设置最大宽度（像素），在压缩的同时调整图片尺寸

工具会实时对比原始文件和压缩后文件的大小，让你确切了解能节省多少空间。

## 第三步：下载压缩后的图片

对结果满意后，点击**下载**按钮。压缩后的图片会立即保存到你的设备。

如需批量压缩，只需一次上传多张图片。你可以单独压缩它们，或一次性下载所有文件（ZIP 格式）。

## 最佳效果的专家技巧

1. **使用 WebP 格式**获得最佳压缩比。相同质量下，WebP 图片通常比 JPEG 小 25-35%
2. **网页用途将质量设为 70-80%** — 视觉差异通常难以察觉，但文件大小节省显著
3. **网页图片设置最大宽度 1920px** — 大多数显示器不需要更大的尺寸
4. **始终预览** — 使用实时对比确保质量符合你的标准

## 常见问题

**压缩会降低图像质量吗？**
有损压缩（JPG、WebP）会略微降低质量，但图片压缩器让你可以控制文件大小和质量之间的平衡。PNG 等无损格式可以在没有任何质量损失的情况下进行压缩。

**有损和无损压缩有什么区别？**
有损压缩会永久移除一些图像数据以减小文件大小。无损压缩在不移除任何数据的情况下减小文件大小，但通常节省空间较小。

**可以批量压缩图片吗？**
可以！图片压缩器支持批量处理。上传多张图片，一次性全部处理。`,
    },
    'how-to-convert-png-to-jpg': {
      title: '如何在线将 PNG 转换为 JPG',
      description: '逐步指南教你如何在线将 PNG 图像转换为 JPG 格式。了解何时使用 JPG 与 PNG，以及我们的免费转换器如何在浏览器中工作。',
      keywords: ['png 转 jpg', 'png 转 jpg 转换器', '如何将 png 转为 jpg', '在线免费 png 转 jpg', '更改 png 为 jpg'],
      content: `## 简介

将 PNG 图像转换为 JPG 格式是网页设计师、摄影师和内容创作者的常见任务。JPG 文件通常比 PNG 小得多，非常适合网站、电子邮件附件和社交媒体。

## PNG vs JPG：应该使用哪种格式？

**PNG（便携式网络图形）**最适合：
- 需要透明背景的图像
- 截图和屏幕捕获
- 包含文字或锐利边缘的图形
- 需要无损压缩的图像

**JPG（JPEG）**最适合：
- 照片和复杂图像
- 文件大小重要的网页图像
- 不需要透明背景的图像
- 社交媒体和分享

## 第一步：访问转换器

前往我们的[PNG 转 JPG 转换器](/zh/convert/png-to-jpg)。界面简洁直观 — 无需注册。

## 第二步：上传 PNG 文件

点击上传区域或拖放你的 PNG 文件。你也可以上传多个文件进行批量转换。支持的输入格式包括 PNG、JPG、WebP、AVIF 和 BMP。

## 第三步：调整转换设置

高级选项让你可以微调输出效果：

- **质量** — 设置 JPG 质量为 1 到 100。值越高意味着质量越好，但文件也越大
- **调整大小** — 可在转换过程中选择调整图片尺寸

## 第四步：下载 JPG 文件

点击**转换为 JPG**，工具会在你的浏览器中即时处理图像。下载结果或继续编辑。

对于批量转换，上传多个 PNG 并一次性全部转换。每张图片单独下载，你也可以将所有文件打包为 ZIP 下载。

## 何时将 PNG 转换为 JPG

- **网页性能** — JPG 文件比 PNG 小 5-10 倍（针对照片而言）
- **电子邮件附件** — 更小的文件发送更快
- **社交媒体** — 大多数平台无论如何都会压缩图片，从 JPG 开始可节省空间
- **电商** — JPG 格式的产品图片在商店页面加载更快

## 重要提示：透明度

JPG 不支持透明度。如果你的 PNG 具有透明背景，转换器会用白色（或你选择的其他背景色）填充透明区域。对于需要透明度的图像，请继续使用 PNG 或改用 WebP。`,
    },
    'how-to-remove-exif': {
      title: '如何移除图片中的 EXIF 数据',
      description: '通过移除照片中的 EXIF 元数据来保护你的隐私。了解什么是 EXIF 数据、为什么它很重要，以及如何在线免费清除。',
      keywords: ['移除 exif 数据', '移除图片元数据', '清除 exif', '照片隐私', '移除照片位置信息'],
      content: `## 简介

你使用数码相机或智能手机拍摄的每张照片都包含隐藏的元数据，称为 EXIF 数据。这些信息可能包括你的位置（GPS 坐标）、相机型号、日期和时间，甚至用于编辑照片的软件。在在线分享照片之前，移除这些数据对保护隐私非常重要。

## 什么是 EXIF 数据？

EXIF（可交换图像文件格式）数据是相机和智能手机嵌入在图像文件中的元数据。通常包含：

- **相机信息** — 品牌、型号、镜头、焦距
- **拍摄设置** — 光圈、快门速度、ISO、闪光灯
- **日期和时间** — 照片拍摄时间
- **GPS 位置** — 经纬度坐标
- **软件** — 使用的编辑软件
- **缩略图** — 小预览图像

## 为什么要移除 EXIF 数据？

- **隐私保护** — GPS 坐标精确显示照片拍摄地点，可能暴露你的家庭地址、工作地点或度假地点
- **安全** — 元数据可能被用于社会工程或跟踪
- **专业原因** — 摄影师可能希望隐藏相机设置
- **法律合规** — 某些行业要求在分享图像前移除元数据

## 第一步：上传图片

访问我们的[移除 EXIF 数据](/zh/tools/remove-exif)工具。拖放你的图像或点击浏览。我们支持 JPG、PNG、WebP 和 HEIC 格式。

## 第二步：移除 EXIF 数据

点击**移除 EXIF**按钮。工具会在你的浏览器中即时处理图像。确认信息会显示移除了多少元数据。

## 第三步：下载干净的图片

下载已移除元数据的图像。所有 EXIF 数据已被移除 — 没有 GPS 位置、没有相机信息、没有时间戳。

## 工作原理

当你点击"移除 EXIF"时，图像会在 HTML5 Canvas 元素上重新绘制。浏览器的 Canvas 导出会自动剥离所有元数据。像素数据保持不变 — 只有隐藏的元数据被移除。所有处理都在你的浏览器中本地完成。

## 检查结果

处理完成后，工具会显示：
- **已剥离** — 确认元数据已移除，附带文件大小对比
- **无 EXIF 数据** — 如果图片原本就没有 EXIF 数据

## 照片隐私最佳实践

1. **分享前务必检查** — 即使来自即时通讯应用的照片也可能包含 EXIF 数据
2. **使用我们的工具批量清理** — 一次处理多张图片
3. **在智能手机相机设置中禁用位置标记**
4. **上传到社交媒体或云存储前先移除 EXIF`,
    },
  },
}

export default zh;
