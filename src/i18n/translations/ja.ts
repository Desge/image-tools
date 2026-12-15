import type { Translations } from '../types';

const ja: Translations = {
  common: {
    siteName: 'ImageTools',
    tagline: '無料オンライン画像ツール — 100% ブラウザ側処理、アップロード不要、登録不要。',
    privacyBadge: '🔒 100% プライベート',
    noUploadBadge: '⚡ アップロード不要',
    freeBadge: '🆓 永久無料',
    batchBadge: '📦 一括処理対応',
    upload: 'アップロード',
    download: 'ダウンロード',
    processing: '処理中...',
    loading: '読み込み中...',
    original: '元画像',
    result: '結果',
    change: '← 変更',
    clear: '← クリア',
    apply: '適用',
    copy: 'コピー',
    copied: 'コピーしました！',
    close: '閉じる',
    downloadBtn: 'ダウンロード',
    originalLabel: '元画像',
    resultLabel: '結果',
    changeImage: '← 変更',
    clearAll: '← クリア',
    applyBtn: '適用',
    copyBtn: '📋 コピー',
    seoTitleSuffix: '無料オンライン、アップロード不要 | ImageTools',
    seoDescription: '無料オンライン画像ツール — 圧縮、変換、リサイズ、トリミング。100%ブラウザ側、アップロード不要、登録不要。',
    breadcrumbTools: 'ツール',
  },
  nav: {
    home: 'ホーム',
    compress: '圧縮',
    resize: 'リサイズ',
    convert: '変換',
    allTools: 'すべてのツール',
    themeLight: 'ライト',
    themeDark: 'ダーク',
    themeSystem: 'システム',
  },
  home: {
    title: '無料オンライン画像ツール',
    tagline: '',
    subtitle: '100% ブラウザ側処理。アップロード不要。登録不要。\n圧縮、変換、リサイズ、トリミング — すべてブラウザ上で即座に。',
    privacyLine1: '🔒 100% プライベート — ファイルが端末から送信されることはありません',
    privacyLine2: '⚡ 即時処理 — アップロード不要、待ち時間なし',
    privacyLine3: '🆓 永久無料 — 登録不要',
    popularConversions: '🔄 人気のフォーマット変換',
    footerText: 'すべてのツールは HTML5 Canvas API を使用してブラウザ内で完全に動作します。画像がサーバーにアップロードされることは一切ありません。トラッキングなし、Cookie なし、一切のごまかしなし。',
    categoryEdit: '✂️ 編集ツール',
    categoryConvert: '🔄 変換ツール',
    categoryCompress: '📦 圧縮ツール',
    categoryGenerate: '✨ 生成ツール',
    categoryUtility: '🔧 ユーティリティツール',
  },
  footer: {
    alsoTry: 'こちらもお試しください:',
  },
  toolPage: {
    relatedTools: '関連ツール',
    allImageTools: 'すべての画像ツール',
    faqTitle: 'よくある質問',
    dropHere: '画像をドロップするか、クリックして選択',
    dropHint: 'JPG、PNG、WebP、AVIF、HEIC — 各ファイル最大 50MB',
    uploadDifferent: '← 別の画像をアップロード',
    comingSoon: 'このツールは現在利用できません',
    comingSoonDesc: 'このバージョンでは利用できません。利用可能な画像ツールを一覧から選択してください。',
    formatInput: '入力',
    formatOutput: '出力',
    quality: '品質',
    maxWidth: '最大幅 (px)',
    compressBtn: '圧縮',
    smaller: 'より小さい',
  },
  tools: {
    compress: {
      title: '画像圧縮ツール',
      description: 'JPG、PNG、WebP 画像をオンラインで圧縮。画質を保ちながらファイルサイズを削減。100% ブラウザ側処理、アップロード不要。',
      longDescription: '画質を損なわずに画像を圧縮。圧縮レベルをリアルタイムで調整し、ダウンロード前に結果を確認。すべての処理はブラウザ内で実行 — 画像が端末から送信されることはありません。',
      keywords: ['compress image online', 'image compressor', 'compress jpg', 'compress png', 'reduce image size', 'optimize images for web'],
      formatLabel: 'フォーマット',
      qualityLabel: '品質',
      maxWidthLabel: '最大幅 (px)',
      maxWidthPlaceholder: '例：1920',
      compressBtn: '圧縮',
      compressing: '圧縮中...',
      smallerLabel: 'より小さい',
      originalLabel: '元画像',
      resultLabel: '結果',
      uploadDifferent: '← 別の画像をアップロード',
      downloadBtn: 'ダウンロード',
      batchThumbnail: '一括サムネイル',
      downloadAll: 'すべてダウンロード (ZIP)',
    },
    resize: {
      title: '画像リサイズツール',
      description: '画像をオンラインで正確な寸法にリサイズ。Instagram、YouTube、Twitter 向けのソーシャルメディアプリセット。アップロード不要。',
      longDescription: '画像を正確なピクセル寸法にリサイズ。ソーシャルメディアのプリセットから選択するか、カスタムの幅と高さを入力。アスペクト比を固定して歪みを防止。',
      keywords: ['resize image online', 'image resizer', 'resize photo', 'instagram image size', 'youtube thumbnail size', 'image dimension changer'],
      width: '幅',
      height: '高さ',
      lockAspect: 'アスペクト比固定中',
      resizeBtn: 'リサイズ',
      resized: 'リサイズ済み',
      widthLabel: '幅',
      heightLabel: '高さ',
      lockAspectTitle: 'アスペクト比を固定',
      resizedLabel: 'リサイズ済み',
      formatLabel: 'フォーマット',
      qualityLabel: '品質',
      changeImage: '← 変更',
      compareLabel: '元画像と比較',
      originalLabel: '元画像',
    },
    crop: {
      title: '画像トリミングツール',
      description: 'アスペクト比プリセット付きで画像をオンラインでトリミング。円形トリミング、正方形、16:9、4:3 など。無料＆プライベート。',
      longDescription: '画像を正確にトリミング。選択ハンドルをドラッグするか、プリセットのアスペクト比から選択。ダウンロード前にリアルタイムでプレビュー。',
      keywords: ['crop image online', 'image cropper', 'crop photo', 'circle crop', 'square crop', 'image crop tool'],
      cropBtn: 'トリミング',
      free: '自由',
      formatLabel: 'フォーマット',
      changeImage: '← 変更',
    },
    rotate: {
      title: '画像回転＆反転',
      description: '画像を 90°、180°、270° 回転、または水平/垂直に反転。無料オンラインツール、アップロード不要。',
      longDescription: '画像を任意の角度で回転、または水平/垂直に反転。可能な限りすべての処理はロスレス — 画質はそのまま維持されます。',
      keywords: ['rotate image online', 'flip image', 'rotate photo', 'mirror image', 'image rotation tool'],
      rotate90: '↻ 90°',
      rotate180: '↻ 180°',
      rotate270: '↻ 270°',
      flipH: '↔ 水平反転',
      flipV: '↕ 垂直反転',
      formatLabel: 'フォーマット',
      changeImage: '← 変更',
      reset: '↺ リセット',
      originalLabel: '元画像',
      resultLabel: '結果',
    },
    watermark: {
      title: '画像に透かしを追加',
      description: '画像にテキストまたはロゴの透かしをオンラインで追加。不透明度、位置、タイリングを調整可能。一括対応。100% プライベート。',
      longDescription: 'カスタム透かしで画像を保護。テキストを追加するか、ロゴをアップロード。不透明度、位置、回転、タイリングを制御。複数の画像を一度に処理。',
      keywords: ['add watermark to image', 'watermark image online', 'copyright watermark', 'batch watermark', 'photo watermark'],
      watermarkText: '透かしテキスト',
      watermarkPlaceholder: '透かしテキストを入力',
      fontSize: 'フォントサイズ',
      fontSizeLabel: 'フォントサイズ',
      opacity: '不透明度',
      opacityLabel: '不透明度',
      position: '位置',
      positionLabel: '位置',
      tile: 'タイリング',
      tileLabel: 'タイリング',
      applyBtn: '適用',
      processing: '処理中...',
      downloadAll: 'すべてダウンロード (ZIP)',
      downloadBtn: 'ダウンロード',
      imagesLoaded: '枚の画像を読み込み済み',
      clearAll: '← クリア',
      changeImage: '← 変更',
      addLayer: '追加',
      colorLabel: '色',
      rotationLabel: '回転',
      positions: {
        topLeft: '左上',
        topCenter: '上中央',
        topRight: '右上',
        centerLeft: '中央左',
        center: '中央',
        centerRight: '中央右',
        bottomLeft: '左下',
        bottomCenter: '下中央',
        bottomRight: '右下',
      },
    },
    colorPalette: {
      title: 'カラーパレット抽出ツール',
      description: '任意の画像から支配的な色を抽出。HEX、RGB コードを取得。パレットを PNG または JSON でダウンロード。無料オンラインツール。',
      longDescription: '画像をアップロードして、支配的なカラーパレットを即座に抽出。正確な HEX および RGB 値を取得。色のインスピレーションが必要なデザイナーや開発者に最適。',
      keywords: ['color palette from image', 'extract colors from image', 'image color picker', 'color palette generator', 'dominant colors'],
      downloadPalette: 'パレットをダウンロード (PNG)',
      copyHex: 'HEX をコピー',
      changeImage: '← 変更',
      deduplicate: '重複色を統合',
      tolerance: '許容差',
      colorsCount: '色',
    },
    faviconGenerator: {
      title: 'Favicon ジェネレーター',
      description: '任意の画像から favicon を生成。すべてのサイズ（16×16 〜 512×512）、ICO ファイル、HTML コードを取得。無料＆ブラウザ側処理。',
      longDescription: '任意の画像を完全な favicon パッケージに変換。すべての標準サイズ、マルチ解像度 ICO ファイル、すぐに使える HTML link タグを生成。ウェブ開発者に最適。',
      keywords: ['favicon generator', 'favicon maker', 'ico converter', 'website icon generator', 'png to ico'],
      generateAll: '全サイズを生成',
      htmlCode: 'HTML コード（&lt;head&gt; にコピー＆ペースト）',
      htmlCodeLabel: 'HTML コード',
      downloadAll: 'すべてダウンロード (ZIP)',
      changeImage: '← 変更',
      dropHint: 'JPG、PNG、WebP、AVIF — 各ファイル最大 50MB',
    },
    screenshotBeautify: {
      title: 'スクリーンショット美化ツール',
      description: 'スクリーンショットをプロフェッショナルに。グラデーション背景、シャドウ、角丸、デバイスフレームを追加。無料オンライン。',
      longDescription: 'プレーンなスクリーンショットを洗練されたマーケティング画像に変身。グラデーション背景、繊細なシャドウ、角丸、パディングを追加。SaaS ランディングページ、アプリストアのスクリーンショット、ソーシャルメディア投稿に最適。',
      keywords: ['screenshot beautifier', 'screenshot mockup', 'beautify screenshot', 'screenshot editor', 'app screenshot design'],
      padding: 'パディング',
      cornerRadius: '角の丸み',
      shadow: 'シャドウ',
      background: '背景',
      beautifyBtn: '美化',
      changeImage: '← 変更',
    },
    base64: {
      title: '画像を Base64 に変換',
      description: '画像を Base64 データ URI に変換して HTML/CSS に埋め込み。サイズ増加を確認。無料オンライン、アップロード不要。',
      longDescription: '任意の画像を Base64 データ URI に変換し、HTML、CSS、JavaScript にインライン埋め込み。データ URI、ファイルサイズ比較、すぐに使えるコードスニペットを取得。',
      keywords: ['image to base64', 'base64 encoder', 'data uri generator', 'encode image to base64', 'base64 image converter'],
      copyDataUri: '📋 Data URI をコピー',
      viewSnippets: 'コードスニペットを表示',
      overhead: 'オーバーヘッド',
      overheadLabel: 'オーバーヘッド',
      htmlLabel: 'HTML',
      cssLabel: 'CSS',
      changeImage: '← 変更',
    },
    instagramGrid: {
      title: 'Instagram グリッドメーカー',
      description: '写真を Instagram パズルグリッドに分割。3×3、3×2、3×1 レイアウト。見事な Instagram フィードを作成。無料＆プライベート。',
      longDescription: '一枚の画像を Instagram パズルグリッドに分割。3×3（9 投稿）、3×2（6 投稿）、3×1（3 投稿）のレイアウトから選択。各タイルを個別にダウンロードし、順番に投稿してシームレスなプロフィールフィードを実現。',
      keywords: ['instagram grid maker', 'instagram puzzle', 'split image for instagram', 'instagram grid splitter', 'instagram carousel maker'],
      splitBtn: '分割',
      postOrder: '順番に投稿してシームレスなフィードに',
      downloadAll: 'すべてダウンロード (ZIP)',
      downloadTile: 'タイルをダウンロード',
      changeImage: '← 変更',
      dropHint: 'JPG、PNG、WebP — 各ファイル最大 50MB',
      layout3x3: '3×3 グリッド（9枚）',
      layout3x2: '3×2 グリッド（6枚）',
      layout3x1: '3×1 列（3枚）',
      layout2x2: '2×2 グリッド（4枚）',
      layout2x1: '2×1 列（2枚）',
    },
    removeExif: {
      title: 'EXIF データを削除',
      description: '画像から位置情報、カメラ情報、タイムスタンプなどのメタデータを削除。プライバシーを保護。無料オンライン、アップロード不要。',
      longDescription: '画像からすべての EXIF メタデータを削除 — GPS 位置情報、カメラ機種、タイムスタンプなど。写真をオンラインで共有する前にプライバシーを保護。ワンクリック、即座に結果。',
      keywords: ['remove exif data', 'remove metadata from image', 'strip exif', 'photo privacy', 'remove location from photo'],
      removeBtn: 'EXIF を削除',
      removeBtnMultiple: 'すべての EXIF を削除',
      processing: '処理中...',
      howItWorks: '🔒 仕組み',
      howItWorksTitle: '仕組み',
      howItWorksDesc: '「EXIF を削除」をクリックすると、各画像が Canvas 上で再描画されます。ブラウザの Canvas エクスポート（toBlob）は自動的にすべてのメタデータを除去します — GPS 位置情報、カメラ機種、タイムスタンプなど。ピクセルデータはそのまま維持されます。',
      stripped: '削除済み',
      strippedLabel: '削除済み',
      noExifData: 'EXIFデータが検出されませんでした',
      noExifLabel: 'EXIFデータなし',
      downloadBtn: 'ダウンロード',
      downloadAll: 'すべてダウンロード (ZIP)',
      clearAll: '← クリア',
      changeImage: '← 変更',
      imagesCount: '{count} 枚の画像',
    },
    collage: {
      title: '写真コラージュメーカー',
      description: '複数の写真を美しいコラージュグリッドに結合。2、3、4、6枚の画像テンプレートから選択。無料オンライン、アップロード不要。',
      longDescription: 'ブラウザ上で直接、見事なフォトコラージュを作成。複数の画像をアップロードし、ドラッグ＆ドロップで配置し、複数のグリッドテンプレートから選択。間隔、背景色を調整し、PNG、JPG、WebPとしてエクスポート。すべての処理はローカルで行われます — 画像が端末から送信されることはありません。',
      keywords: ['写真コラージュメーカー', '画像コラージュオンライン', 'コラージュ作成', 'フォトグリッド', '画像を結合'],
      templateLabel: 'テンプレート',
      spacingLabel: '間隔',
      bgColorLabel: '背景',
      noImagesLabel: '画像を追加してプレビューを表示',
      addImages: '+ 画像を追加',
      exportBtn: 'エクスポート',
    },
    svgEditor: {
      title: 'SVG エディター',
      description: 'コードエディターとプレビューでSVGファイルを編集。図形を追加、色をカスタマイズ、SVGまたはPNGとしてエクスポート。無料ブラウザベースツール。',
      longDescription: 'ブラウザ上で直接SVGグラフィックを作成・編集。コードエディターでSVGを微調整し、ワンクリックで基本図形を追加、色や線幅をカスタマイズ、リアルタイムでプレビュー。SVGまたはPNG形式でエクスポート。',
      keywords: ['svgエディター', 'svgコードエディター', 'svgオンライン編集', 'svgビューアー', 'svgからpng', 'ベクターグラフィックエディター'],
      uploadLabel: 'SVGを開く',
      codeEditor: 'コードエディター',
      preview: 'プレビュー',
      formatBtn: 'フォーマット',
      fillColor: '塗りつぶし',
      strokeColor: '線',
      strokeWidth: '幅',
      exportSvg: 'SVGとしてエクスポート',
      exportPng: 'PNGとしてエクスポート',
      width: '幅',
      chars: '文字',
      shapes: {
        rect: '長方形',
        circle: '円',
        line: '直線',
        ellipse: '楕円',
        path: 'パス',
        text: 'テキスト',
        image: '画像',
      },
      dragHint: '要素をクリック＆ドラッグ',
      addText: 'テキスト追加',
      addImage: '画像追加',
      imageLoaded: '画像読み込み完了',
      deleteSelected: '選択を削除',
      updateSelected: '更新',
      minify: '縮小',
    },
  },
  converter: {
    title: '→',
    description: '画像をオンラインで無料変換。100% ブラウザベース — ファイルが端末から送信されることはありません。登録不要、アップロード不要、即時ダウンロード。',
    convertBtn: 'に変換',
    aboutTitle: 'について',
    aboutFormat: '{from}と{to}について',
    pageTitleFormat: '{from}から{to}への変換ツール',
    relatedConversions: '関連変換',
    allFormats: '対応フォーマット一覧',
    format: {
      png: 'Portable Network Graphics — ロスレス圧縮、透明度対応',
      jpg: 'JPEG — 非可逆圧縮、写真に最適',
      webp: 'Google WebP — 最新フォーマット、可逆+非可逆、JPEGより30%小さい',
      avif: 'AV1画像フォーマット — 次世代、同じ品質でJPEGより50%小さい',
      bmp: 'ビットマップ — 非圧縮ラスターフォーマット',
      gif: 'Graphics Interchange Format — アニメーション対応',
      svg: 'Scalable Vector Graphics — XMLベース、無限に拡大可能',
      ico: 'アイコンフォーマット — favicon用、複数サイズ対応',
      heic: 'HEIC/HEIF',
    },
  },
  faq: {
    free: {
      q: 'このツールは本当に無料ですか？',
      a: 'はい！当ツールは完全に無料でご利用いただけます。登録不要、クレジットカード不要、隠れた費用もありません。すべての画像処理はブラウザ内で行われます。',
    },
    upload: {
      q: '私の画像はサーバーにアップロードされますか？',
      a: 'いいえ。このサイトのすべてのツールは、Canvas API を使用してブラウザ内で完全に画像を処理します。あなたの画像が端末から送信されることは決してありません。アップロード不要、サーバー不要、完全なプライバシーです。',
    },
    formats: {
      q: '対応している画像フォーマットは？',
      a: 'JPG、PNG、WebP、AVIF、BMP、GIF、SVG などに対応しています。具体的な入出力フォーマットはツールによって異なります。',
    },
    batch: {
      q: '複数の画像を一度に処理できますか？',
      a: '一部のツールは一括処理に対応しています。ツールページで「📦 一括処理対応」のバッジを探してください。',
    },
  },

  guides: {
    meta: {
      title: 'ガイドとチュートリアル',
      description: '画像編集、変換、最適化のためのステップバイステップガイド。',
    },
    'how-to-compress-images': {
      title: 'オンラインで無料画像圧縮方法',
      description: '無料のオンライン画像圧縮ツールを使って、品質を損なわずにファイルサイズを削減する方法を学びます。',
      keywords: ['画像圧縮 無料', '画像圧縮方法', 'ファイルサイズ削減', '画像圧縮ガイド', 'ウェブ用画像最適化'],
      content: `## はじめに

画像圧縮とは、視覚品質を大きく損なうことなく画像ファイルのサイズを減らすプロセスです。ウェブ開発者、ブロガー、あるいは単にオンラインで写真を共有する人であれば、画像を圧縮することでページの読み込み時間を劇的に改善し、ストレージ容量を節約できます。

## 画像圧縮の利点

大きな画像ファイルはウェブサイトを遅くし、帯域幅を消費し、訪問者をイライラさせます。調査によると、ページの読み込みが1秒遅れるだけでコンバージョン率が7%低下する可能性があります。画像を圧縮することで、以下の効果が得られます：

- **ページ速度の向上** — ファイルが小さいほど読み込みが速くなります
- **帯域幅の節約** — データ転送コストを削減できます
- **ユーザー体験の向上** — 訪問者が長く滞在します
- **SEOの改善** — Googleは読み込みの速いページを優先します

## ステップ1：画像をアップロード

[画像圧縮ツール](/ja/tools/compress)にアクセスしてください。アップロードエリアをクリックするか、画像ファイルをドラッグ＆ドロップします。JPG、PNG、WebP、AVIF、BMP形式に対応しています（各50MBまで）。

すべての処理はブラウザ内で行われます。画像がデバイスから外部に出ることはなく、完全なプライバシーが保証されます。

## ステップ2：圧縮設定を調整

アップロード後、元の画像とともに圧縮コントロールが表示されます：

- **形式** — 出力形式を選択します（JPG、PNG、WebP）
- **品質** — スライダーを0（最小ファイル）から100（最高品質）の間で調整します。プレビューはリアルタイムで更新されます
- **最大幅** — 圧縮中に画像をリサイズするための最大幅（ピクセル）を設定します

ツールは元のファイルサイズと圧縮後のファイルサイズをライブ比較し、どれだけ容量を節約できるかを正確に表示します。

## ステップ3：圧縮画像をダウンロード

結果に満足したら、**ダウンロード**ボタンをクリックします。圧縮画像が即座にデバイスに保存されます。

バッチ圧縮の場合は、複数の画像を一度にアップロードするだけです。個別に圧縮することも、すべてをZIPファイルとしてダウンロードすることもできます。

## 最良の結果を得るためのプロのヒント

1. **WebP形式を使用する**と、最も高い圧縮率が得られます。同じ品質でWebP画像はJPEGより通常25〜35%小さくなります
2. **ウェブ用の品質は70〜80%** に設定します — 画質の違いはほとんど目立ちませんが、ファイルサイズの節約は大きいです
3. **ウェブ画像の最大幅は1920px** に設定します。ほとんどのディスプレイはこれ以上の大きさを必要としません
4. **常にプレビューを確認** — ライブ比較を使用して、品質が基準を満たしていることを確認してください

## よくある質問

**圧縮によって画質は低下しますか？**
非可逆圧縮（JPG、WebP）は画質をわずかに低下させますが、Image Compressorではファイルサイズと品質のバランスを調整できます。PNGなどの可逆形式は品質を損なうことなく圧縮できます。

**非可逆圧縮と可逆圧縮の違いは何ですか？**
非可逆圧縮はファイルサイズを減らすために一部の画像データを永久に削除します。可逆圧縮はデータを削除せずにファイルサイズを減らしますが、通常は削減率が小さくなります。

**画像をバッチで圧縮できますか？**
はい！Image Compressorはバッチ処理に対応しています。複数の画像をアップロードして、一度にすべて処理できます。`,
    },
    'how-to-convert-png-to-jpg': {
      title: 'PNGをJPGに変換する方法',
      description: 'PNG画像をJPG形式に変換するステップバイステップガイド。',
      keywords: ['pngをjpgに変換', 'png jpg変換', 'png jpg 変換方法', 'png jpg 無料', 'pngをjpgに変更'],
      content: `## はじめに

PNG画像をJPG形式に変換することは、ウェブデザイナー、写真家、コンテンツ制作者にとって一般的な作業です。JPGファイルは通常PNGよりもはるかに小さいため、ウェブサイト、メール添付、ソーシャルメディアに最適です。

## PNG vs JPG：どちらの形式を使うべきか

**PNG（Portable Network Graphics）** は以下に最適です：
- 透明度（透過）が必要な画像
- スクリーンショット
- テキストやシャープなエッジを含むグラフィック
- 可逆圧縮が必要な画像

**JPG（JPEG）** は以下に最適です：
- 写真や複雑な画像
- ファイルサイズが重要なウェブ画像
- 透明度が不要な画像
- ソーシャルメディアや共有

## ステップ1：変換ツールにアクセス

[PNGからJPGへの変換ツール](/ja/convert/png-to-jpg)に移動します。インターフェースはシンプルで明確です — 登録は不要です。

## ステップ2：PNGをアップロード

アップロードエリアをクリックするか、PNGファイルをドラッグ＆ドロップします。バッチ変換のために複数のファイルをアップロードすることもできます。対応入力形式はPNG、JPG、WebP、AVIF、BMPです。

## ステップ3：変換設定を調整

詳細オプションで出力を微調整できます：

- **品質** — JPG品質を1〜100で設定します。値が高いほど画質は良くなりますが、ファイルサイズが大きくなります
- **リサイズ** — 変換中に画像をオプションでリサイズできます

## ステップ4：JPGをダウンロード

**JPGに変換**をクリックすると、ツールがブラウザ内で即座に画像を処理します。結果をダウンロードするか、編集を続けます。

バッチ変換の場合は、複数のPNGをアップロードして一度に変換します。各画像は個別にダウンロードされるか、すべてをZIPファイルとしてダウンロードできます。

## PNGをJPGに変換すべきタイミング

- **ウェブパフォーマンス** — JPGファイルは写真でPNGより5〜10倍小さい
- **メール添付** — 小さなファイルは送信が速い
- **ソーシャルメディア** — ほとんどのプラットフォームは画像を圧縮するため、JPGで始めるとサイズを節約できる
- **Eコマース** — 商品写真をJPGにするとストアページの読み込みが速くなる

## 重要な注意：透明度（透過）

JPGは透明度をサポートしていません。PNGに透明な背景がある場合、変換ツールは透明領域を白（または選択した別の背景色）で塗りつぶします。透明度が必要な画像には、PNGまたはWebPを使用してください。`,
    },
    'how-to-remove-exif': {
      title: '画像からEXIFデータを削除する方法',
      description: '写真からEXIFメタデータを削除してプライバシーを保護します。',
      keywords: ['exif削除', 'exifデータ削除', 'メタデータ削除', '写真プライバシー', '位置情報削除'],
      content: `## はじめに

デジタルカメラやスマートフォンで撮影したすべての写真には、EXIFデータと呼ばれる隠れたメタデータが含まれています。この情報には、位置情報（GPS座標）、カメラの機種、日時、さらには写真の編集に使用したソフトウェアまで含まれる可能性があります。オンラインで画像を共有する前に、プライバシーを保護するためにこのデータを削除することが重要です。

## EXIFデータとは？

EXIF（Exchangeable Image File Format）データは、カメラやスマートフォンによって画像ファイルに埋め込まれるメタデータです。通常、以下のものが含まれます：

- **カメラ情報** — メーカー、機種、レンズ、焦点距離
- **撮影設定** — 絞り、シャッタースピード、ISO、フラッシュ
- **日時** — 写真が撮影された日時
- **GPS位置情報** — 緯度・経度の座標
- **ソフトウェア** — 使用された編集ソフトウェア
- **サムネイル** — 小さなプレビュー画像

## EXIFデータを削除する理由

- **プライバシー保護** — GPS座標は写真が撮影された正確な場所を明らかにし、自宅の住所、職場、旅行先などを特定される可能性があります
- **セキュリティ** — メタデータはソーシャルエンジニアリングやストーカー行為に悪用される可能性があります
- **プロフェッショナルな理由** — 写真家はカメラ設定を隠したい場合があります
- **法的コンプライアンス** — 一部の業界では、画像共有前にメタデータの削除が義務付けられています

## ステップ1：画像をアップロード

[EXIFデータ削除ツール](/ja/tools/remove-exif)にアクセスしてください。画像をドラッグ＆ドロップするか、クリックしてファイルを選択します。JPG、PNG、WebP、HEIC形式に対応しています。

## ステップ2：EXIFデータを削除

**EXIFを削除**ボタンをクリックします。ツールがブラウザ内で即座に画像を処理します。削除されたメタデータの量が確認表示されます。

## ステップ3：クリーンな画像をダウンロード

メタデータのない画像をダウンロードします。すべてのEXIFデータが削除されています — GPS位置情報、カメラ情報、タイムスタンプはすべて除去されています。

## 仕組み

「EXIFを削除」をクリックすると、画像はHTML5 Canvas要素上で再描画されます。ブラウザのCanvasエクスポートは自動的にすべてのメタデータを除去します。ピクセルデータは同一のまま — 隠れたメタデータのみが削除されます。すべての処理はブラウザ内でローカルに実行されます。

## 結果の確認

処理後、ツールは以下を表示します：

- **削除済み** — ファイルサイズ比較とともにメタデータが削除されたことを確認
- **EXIFデータなし** — 画像に元々EXIFデータがなかった場合

## 写真プライバシーのベストプラクティス

1. **共有する前に必ず確認** — メッセージアプリからの写真にもEXIFデータが含まれている可能性があります
2. **バッチクリーンアップに当ツールを活用** — 複数の画像を一度に処理できます
3. **スマートフォンのカメラ設定で位置情報タグ付けを無効にする**
4. **ソーシャルメディアやクラウドストレージにアップロードする前にEXIFを削除する`,
    },
  },
};
export default ja;
