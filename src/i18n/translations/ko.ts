import type { Translations } from '../types';

const ko: Translations = {
  common: {
    siteName: 'ImageTools',
    tagline: '무료 온라인 이미지 도구 — 100% 브라우저 측 처리, 업로드 불필요, 회원가입 없음.',
    privacyBadge: '🔒 100% 프라이빗',
    noUploadBadge: '⚡ 업로드 불필요',
    freeBadge: '🆓 평생 무료',
    batchBadge: '📦 일괄 처리 지원',
    upload: '업로드',
    download: '다운로드',
    processing: '처리 중...',
    loading: '로딩 중...',
    original: '원본',
    result: '결과',
    change: '← 변경',
    clear: '← 지우기',
    apply: '적용',
    copy: '복사',
    copied: '복사됨!',
    close: '닫기',
    downloadBtn: '다운로드',
    originalLabel: '원본',
    resultLabel: '결과',
    changeImage: '← 변경',
    clearAll: '← 지우기',
    applyBtn: '적용',
    copyBtn: '📋 복사',
    seoTitleSuffix: '무료 온라인, 업로드 불필요 | ImageTools',
    seoDescription: '무료 온라인 이미지 도구 — 압축, 변환, 크기 조정, 자르기. 100% 브라우저 기반, 업로드 불필요, 가입 불필요.',
    breadcrumbTools: '도구',
  },
  nav: {
    home: '홈',
    compress: '압축',
    resize: '크기 조정',
    convert: '변환',
    allTools: '모든 도구',
    themeLight: '라이트',
    themeDark: '다크',
    themeSystem: '시스템',
  },
  home: {
    title: '무료 온라인 이미지 도구',
    tagline: '',
    subtitle: '100% 브라우저 측 처리. 업로드 불필요. 회원가입 없음.\n압축, 변환, 크기 조정, 자르기 — 모두 브라우저에서 즉시 처리.',
    privacyLine1: '🔒 100% 프라이빗 — 파일이 기기를 떠나지 않습니다',
    privacyLine2: '⚡ 즉시 처리 — 업로드 불필요, 대기 시간 없음',
    privacyLine3: '🆓 평생 무료 — 회원가입 불필요',
    popularConversions: '🔄 인기 형식 변환',
    footerText: '모든 도구는 HTML5 Canvas API를 사용하여 브라우저 내에서 완전히 실행됩니다. 어떤 이미지도 서버에 업로드되지 않습니다. 추적 없음, 쿠키 없음, 속임수 없음.',
    categoryEdit: '✂️ 편집 도구',
    categoryConvert: '🔄 변환 도구',
    categoryCompress: '📦 압축 도구',
    categoryGenerate: '✨ 생성 도구',
    categoryUtility: '🔧 유틸리티 도구',
  },
  footer: {
    alsoTry: '다음도 사용해보세요:',
  },
  toolPage: {
    relatedTools: '관련 도구',
    allImageTools: '모든 이미지 도구',
    faqTitle: '자주 묻는 질문',
    dropHere: '이미지를 드롭하거나 클릭하여 찾아보기',
    dropHint: 'JPG, PNG, WebP, AVIF, HEIC — 각각 최대 50MB',
    uploadDifferent: '← 다른 이미지 업로드',
    comingSoon: '이 도구는 현재 사용할 수 없습니다',
    comingSoonDesc: '이 버전에서는 제공되지 않습니다. 사용 가능한 이미지 도구를 목록에서 선택하세요.',
    formatInput: '입력',
    formatOutput: '출력',
    quality: '품질',
    maxWidth: '최대 너비 (px)',
    compressBtn: '압축',
    smaller: '더 작게',
  },
  tools: {
    compress: {
      title: '이미지 압축기',
      description: 'JPG, PNG, WebP 이미지를 온라인으로 압축합니다. 품질을 유지하면서 파일 크기를 줄입니다. 100% 브라우저 측 처리, 업로드 불필요.',
      longDescription: '품질 손실 없이 이미지를 압축하세요. 압축 수준을 실시간으로 조정하고 다운로드 전에 결과를 확인하세요. 모든 처리는 브라우저에서 이루어집니다 — 이미지가 기기를 떠나지 않습니다.',
      keywords: ['compress image online', 'image compressor', 'compress jpg', 'compress png', 'reduce image size', 'optimize images for web'],
      formatLabel: '형식',
      qualityLabel: '품질',
      maxWidthLabel: '최대 너비 (px)',
      maxWidthPlaceholder: '예: 1920',
      compressBtn: '압축',
      compressing: '압축 중...',
      smallerLabel: '더 작게',
      originalLabel: '원본',
      resultLabel: '결과',
      uploadDifferent: '← 다른 이미지 업로드',
      downloadBtn: '다운로드',
      batchThumbnail: '일괄 썸네일',
      downloadAll: '모두 다운로드 (ZIP)',
    },
    resize: {
      title: '이미지 크기 조정기',
      description: '이미지를 정확한 치수로 온라인 크기 조정합니다. Instagram, YouTube, Twitter용 소셜 미디어 프리셋 제공. 업로드 불필요.',
      longDescription: '이미지를 정확한 픽셀 크기로 조정하세요. 소셜 미디어 프리셋을 선택하거나 사용자 정의 너비와 높이를 입력하세요. 종횡비를 고정하여 왜곡을 방지합니다.',
      keywords: ['resize image online', 'image resizer', 'resize photo', 'instagram image size', 'youtube thumbnail size', 'image dimension changer'],
      width: '너비',
      height: '높이',
      lockAspect: '종횡비 고정됨',
      resizeBtn: '크기 조정',
      resized: '크기 조정됨',
      widthLabel: '너비',
      heightLabel: '높이',
      lockAspectTitle: '종횡비 고정',
      resizedLabel: '크기 조정됨',
      formatLabel: '형식',
      qualityLabel: '품질',
      changeImage: '← 변경',
      compareLabel: '원본과 비교',
      originalLabel: '원본',
    },
    crop: {
      title: '이미지 자르기',
      description: '종횡비 프리셋으로 이미지를 온라인에서 자릅니다. 원형 자르기, 정사각형, 16:9, 4:3 등. 무료 & 프라이빗.',
      longDescription: '정밀하게 이미지를 자르세요. 선택 핸들을 드래그하거나 미리 설정된 종횡비를 선택하세요. 다운로드 전에 실시간으로 미리보기.',
      keywords: ['crop image online', 'image cropper', 'crop photo', 'circle crop', 'square crop', 'image crop tool'],
      cropBtn: '자르기',
      free: '자유',
      formatLabel: '형식',
      changeImage: '← 변경',
    },
    rotate: {
      title: '이미지 회전 & 뒤집기',
      description: '이미지를 90°, 180°, 270° 회전하거나 가로/세로로 뒤집습니다. 무료 온라인 도구, 업로드 불필요.',
      longDescription: '이미지를 원하는 각도로 회전하거나 가로/세로로 뒤집으세요. 가능한 모든 처리는 무손실 — 이미지 품질이 그대로 유지됩니다.',
      keywords: ['rotate image online', 'flip image', 'rotate photo', 'mirror image', 'image rotation tool'],
      rotate90: '↻ 90°',
      rotate180: '↻ 180°',
      rotate270: '↻ 270°',
      flipH: '↔ 좌우 뒤집기',
      flipV: '↕ 상하 뒤집기',
      formatLabel: '형식',
      changeImage: '← 변경',
      reset: '↺ 재설정',
      originalLabel: '원본',
      resultLabel: '결과',
    },
    watermark: {
      title: '이미지에 워터마크 추가',
      description: '텍스트 또는 로고 워터마크를 이미지에 온라인으로 추가합니다. 불투명도, 위치, 타일링 조절 가능. 일괄 처리 지원. 100% 프라이빗.',
      longDescription: '맞춤 워터마크로 이미지를 보호하세요. 텍스트를 추가하거나 로고를 업로드하세요. 불투명도, 위치, 회전 및 타일링을 제어할 수 있습니다. 여러 이미지를 한 번에 처리합니다.',
      keywords: ['add watermark to image', 'watermark image online', 'copyright watermark', 'batch watermark', 'photo watermark'],
      watermarkText: '워터마크 텍스트',
      watermarkPlaceholder: '워터마크 텍스트 입력',
      fontSize: '글꼴 크기',
      fontSizeLabel: '글꼴 크기',
      opacity: '불투명도',
      opacityLabel: '불투명도',
      position: '위치',
      positionLabel: '위치',
      tile: '타일',
      tileLabel: '타일',
      applyBtn: '적용',
      processing: '처리 중...',
      downloadAll: '모두 다운로드 (ZIP)',
      downloadBtn: '다운로드',
      imagesLoaded: '개 이미지 로드됨',
      clearAll: '← 지우기',
      changeImage: '← 변경',
      addLayer: '추가',
      colorLabel: '색상',
      rotationLabel: '회전',
      positions: {
        topLeft: '왼쪽 상단',
        topCenter: '상단 중앙',
        topRight: '오른쪽 상단',
        centerLeft: '중앙 왼쪽',
        center: '중앙',
        centerRight: '중앙 오른쪽',
        bottomLeft: '왼쪽 하단',
        bottomCenter: '하단 중앙',
        bottomRight: '오른쪽 하단',
      },
    },
    colorPalette: {
      title: '색상 팔레트 추출기',
      description: '모든 이미지에서 주요 색상을 추출합니다. HEX, RGB 코드를 얻으세요. 팔레트를 PNG 또는 JSON으로 다운로드. 무료 온라인 도구.',
      longDescription: '이미지를 업로드하고 주요 색상 팔레트를 즉시 추출하세요. 정확한 HEX 및 RGB 값을 얻으세요. 색상 영감이 필요한 디자이너와 개발자에게 완벽합니다.',
      keywords: ['color palette from image', 'extract colors from image', 'image color picker', 'color palette generator', 'dominant colors'],
      downloadPalette: '팔레트 다운로드 (PNG)',
      copyHex: 'HEX 복사',
      changeImage: '← 변경',
      deduplicate: '색상 중복 제거',
      tolerance: '허용 범위',
      colorsCount: '색상',
    },
    faviconGenerator: {
      title: 'Favicon 생성기',
      description: '모든 이미지에서 favicon을 생성합니다. 모든 크기(16×16 ~ 512×512), ICO 파일 및 HTML 코드를 얻으세요. 무료 & 브라우저 측 처리.',
      longDescription: '모든 이미지를 완벽한 favicon 패키지로 변환합니다. 모든 표준 크기, 다중 해상도 ICO 파일 및 즉시 사용 가능한 HTML link 태그를 생성합니다. 웹 개발자에게 완벽합니다.',
      keywords: ['favicon generator', 'favicon maker', 'ico converter', 'website icon generator', 'png to ico'],
      generateAll: '모든 크기 생성',
      htmlCode: 'HTML 코드 (&lt;head&gt;에 복사하여 붙여넣기)',
      htmlCodeLabel: 'HTML 코드',
      downloadAll: '모두 다운로드 (ZIP)',
      changeImage: '← 변경',
      dropHint: 'JPG, PNG, WebP, AVIF — 각각 최대 50MB',
    },
    screenshotBeautify: {
      title: '스크린샷 미화 도구',
      description: '스크린샷을 프로페셔널하게 만듭니다. 그라데이션 배경, 그림자, 모서리 둥글게, 기기 프레임 추가. 무료 온라인.',
      longDescription: '평범한 스크린샷을 세련된 마케팅 이미지로 변환합니다. 그라데이션 배경, 부드러운 그림자, 둥근 모서리 및 패딩을 추가하세요. SaaS 랜딩 페이지, 앱 스토어 스크린샷 및 소셜 미디어 게시물에 완벽합니다.',
      keywords: ['screenshot beautifier', 'screenshot mockup', 'beautify screenshot', 'screenshot editor', 'app screenshot design'],
      padding: '패딩',
      cornerRadius: '모서리 둥글기',
      shadow: '그림자',
      background: '배경',
      beautifyBtn: '미화',
      changeImage: '← 변경',
    },
    base64: {
      title: '이미지를 Base64로 변환',
      description: '이미지를 Base64 데이터 URI로 변환하여 HTML/CSS에 포함합니다. 크기 오버헤드를 확인하세요. 무료 온라인, 업로드 불필요.',
      longDescription: '모든 이미지를 Base64 데이터 URI로 변환하여 HTML, CSS 또는 JavaScript에 인라인으로 포함합니다. 데이터 URI, 파일 크기 비교 및 즉시 사용 가능한 코드 스니펫을 얻으세요.',
      keywords: ['image to base64', 'base64 encoder', 'data uri generator', 'encode image to base64', 'base64 image converter'],
      copyDataUri: '📋 Data URI 복사',
      viewSnippets: '코드 스니펫 보기',
      overhead: '오버헤드',
      overheadLabel: '오버헤드',
      htmlLabel: 'HTML',
      cssLabel: 'CSS',
      changeImage: '← 변경',
    },
    instagramGrid: {
      title: 'Instagram 그리드 메이커',
      description: '사진을 Instagram 퍼즐 그리드로 분할합니다. 3×3, 3×2, 3×1 레이아웃. 멋진 Instagram 피드를 만드세요. 무료 & 프라이빗.',
      longDescription: '단일 이미지를 Instagram 퍼즐 그리드로 분할합니다. 3×3(9개 게시물), 3×2(6개 게시물) 또는 3×1(3개 게시물) 레이아웃을 선택하세요. 각 타일을 개별적으로 다운로드하여 순서대로 게시하면 완벽한 프로필 피드가 완성됩니다.',
      keywords: ['instagram grid maker', 'instagram puzzle', 'split image for instagram', 'instagram grid splitter', 'instagram carousel maker'],
      splitBtn: '분할',
      postOrder: '순서대로 게시하여 완벽한 피드 만들기',
      downloadAll: '모두 다운로드 (ZIP)',
      downloadTile: '타일 다운로드',
      changeImage: '← 변경',
      dropHint: 'JPG, PNG, WebP — 각각 최대 50MB',
      layout3x3: '3×3 그리드 (9개)',
      layout3x2: '3×2 그리드 (6개)',
      layout3x1: '3×1 행 (3개)',
      layout2x2: '2×2 그리드 (4개)',
      layout2x1: '2×1 행 (2개)',
    },
    removeExif: {
      title: 'EXIF 데이터 제거',
      description: '이미지에서 위치, 카메라 및 타임스탬프 메타데이터를 제거합니다. 개인정보를 보호하세요. 무료 온라인, 업로드 불필요.',
      longDescription: '이미지에서 모든 EXIF 메타데이터를 제거합니다 — GPS 위치, 카메라 모델, 타임스탬프 등. 온라인으로 사진을 공유하기 전에 개인정보를 보호하세요. 한 번의 클릭으로 즉시 결과.',
      keywords: ['remove exif data', 'remove metadata from image', 'strip exif', 'photo privacy', 'remove location from photo'],
      removeBtn: 'EXIF 제거',
      removeBtnMultiple: '모든 EXIF 제거',
      processing: '처리 중...',
      howItWorks: '🔒 작동 방식',
      howItWorksTitle: '작동 방식',
      howItWorksDesc: '"EXIF 제거"를 클릭하면 각 이미지가 Canvas에 다시 그려집니다. 브라우저의 Canvas 내보내기(toBlob)가 모든 메타데이터를 자동으로 제거합니다 — GPS 위치, 카메라 모델, 타임스탬프 등. 픽셀 데이터는 동일하게 유지됩니다.',
      stripped: '제거됨',
      strippedLabel: '제거됨',
      noExifData: 'EXIF 데이터가 감지되지 않았습니다',
      noExifLabel: 'EXIF 데이터 없음',
      downloadBtn: '다운로드',
      downloadAll: '모두 다운로드 (ZIP)',
      clearAll: '← 지우기',
      changeImage: '← 변경',
      imagesCount: '{count}개 이미지',
    },
    collage: {
      title: '사진 콜라주 메이커',
      description: '여러 장의 사진을 아름다운 콜라주 그리드로 결합하세요. 2, 3, 4 또는 6개 이미지 템플릿 중에서 선택하세요. 무료 온라인, 업로드 불필요.',
      longDescription: '브라우저에서 바로 멋진 사진 콜라주를 만드세요. 여러 이미지를 업로드하고 드래그 앤 드롭으로 정렬하며 여러 그리드 템플릿 중에서 선택하세요. 간격, 배경색을 조정하고 PNG, JPG 또는 WebP로 내보내세요. 모든 처리는 로컬에서 이루어집니다 — 이미지가 기기를 떠나지 않습니다.',
      keywords: ['사진 콜라주 메이커', '이미지 콜라주 온라인', '콜라주 만들기', '포토 그리드', '이미지 결합'],
      templateLabel: '템플릿',
      spacingLabel: '간격',
      bgColorLabel: '배경',
      noImagesLabel: '이미지를 추가하여 미리보기 확인',
      addImages: '+ 이미지 추가',
      exportBtn: '내보내기',
    },
    svgEditor: {
      title: 'SVG 편집기',
      description: '코드 편집기와 미리보기로 SVG 파일을 온라인에서 편집하세요. 도형 추가, 색상 맞춤 설정, SVG 또는 PNG로 내보내기. 무료 브라우저 기반 도구.',
      longDescription: '브라우저에서 직접 SVG 그래픽을 만들고 편집하세요. 코드 편집기로 SVG를 세부 조정하고, 한 번의 클릭으로 기본 도형을 추가하고, 색상과 선 두께를 사용자 지정하며, 실시간으로 변경 사항을 미리 봅니다. SVG 또는 PNG로 내보내세요.',
      keywords: ['svg 편집기', 'svg 코드 편집기', 'svg 온라인 편집', 'svg 뷰어', 'svg를 png로', '벡터 그래픽 편집기'],
      uploadLabel: 'SVG 열기',
      codeEditor: '코드 편집기',
      preview: '미리보기',
      formatBtn: '서식',
      fillColor: '채우기',
      strokeColor: '선',
      strokeWidth: '두께',
      exportSvg: 'SVG 내보내기',
      exportPng: 'PNG 내보내기',
      width: '너비',
      chars: '문자',
      shapes: {
        rect: '직사각형',
        circle: '원',
        line: '직선',
        ellipse: '타원',
        path: '경로',
        text: '텍스트',
        image: '이미지',
      },
      dragHint: '요소를 클릭하여 드래그',
      addText: '텍스트 추가',
      addImage: '이미지 추가',
      imageLoaded: '이미지 로드됨',
      deleteSelected: '선택 삭제',
      updateSelected: '업데이트',
      minify: '축소',
    },
  },
  converter: {
    title: '→',
    description: '온라인에서 무료로 이미지를 변환하세요. 100% 브라우저 기반 — 파일이 기기를 떠나지 않습니다. 회원가입 불필요, 업로드 불필요, 즉시 다운로드.',
    convertBtn: '(으)로 변환',
    aboutTitle: '정보',
    aboutFormat: '{from} 및 {to} 정보',
    pageTitleFormat: '{from}에서 {to}(으)로 변환기',
    relatedConversions: '관련 변환',
    allFormats: '지원되는 모든 형식',
    format: {
      png: 'Portable Network Graphics — 무손실 압축, 투명도 지원',
      jpg: 'JPEG — 손실 압축, 사진에 최적',
      webp: 'Google WebP — 최신 형식, 손실+무손실, JPEG보다 30% 작음',
      avif: 'AV1 이미지 형식 — 차세대, 동일 품질에서 JPEG보다 50% 작음',
      bmp: '비트맵 — 무압축 래스터 형식',
      gif: 'Graphics Interchange Format — 애니메이션 지원',
      svg: 'Scalable Vector Graphics — XML 기반, 무한 확장 가능',
      ico: '아이콘 형식 — 파비콘용, 여러 크기 지원',
      heic: 'HEIC/HEIF',
    },
  },
  faq: {
    free: {
      q: '이 도구는 정말 무료인가요?',
      a: '네! 저희 도구는 완전히 무료로 사용할 수 있습니다. 회원가입 불필요, 신용카드 불필요, 숨은 비용 없음. 모든 이미지 처리는 브라우저에서 이루어집니다.',
    },
    upload: {
      q: '내 이미지가 서버에 업로드되나요?',
      a: '아니요. 이 사이트의 모든 도구는 Canvas API를 사용하여 브라우저 내에서 완전히 이미지를 처리합니다. 여러분의 이미지는 기기를 떠나지 않습니다. 업로드 불필요, 서버 불필요, 완벽한 개인정보 보호.',
    },
    formats: {
      q: '어떤 이미지 형식을 지원하나요?',
      a: 'JPG, PNG, WebP, AVIF, BMP, GIF, SVG 등을 지원합니다. 구체적인 입출력 형식은 도구에 따라 다릅니다.',
    },
    batch: {
      q: '여러 이미지를 한 번에 처리할 수 있나요?',
      a: '일부 도구는 일괄 처리를 지원합니다. 도구 페이지에서 "📦 일괄 처리 지원" 배지를 찾아보세요.',
    },
  },

  guides: {
    meta: {
      title: '가이드 및 튜토리얼',
      description: '이미지 편집, 변환 및 최적화를 위한 단계별 가이드입니다.',
    },
    'how-to-compress-images': {
      title: '온라인에서 무료로 이미지 압축하는 방법',
      description: '품질 저하 없이 이미지 파일 크기를 줄이는 방법을 알아보세요.',
      keywords: ['이미지 압축 무료', '이미지 압축 방법', '파일 크기 줄이기', '이미지 압축 가이드', '웹 이미지 최적화'],
      content: `## 소개

이미지 압축은 시각적 품질에 큰 영향을 주지 않으면서 이미지 파일 크기를 줄이는 과정입니다. 웹 개발자, 블로거 또는 단순히 온라인에서 사진을 공유하는 사람이라면 이미지 압축을 통해 페이지 로딩 시간을 획기적으로 개선하고 저장 공간을 절약할 수 있습니다.

## 이미지 압축의 이점

큰 이미지 파일은 웹사이트를 느리게 하고 대역폭을 소비하며 방문자를 불편하게 만듭니다. 연구에 따르면 페이지 로딩 시간이 1초 지연되면 전환율이 7% 감소할 수 있습니다. 이미지를 압축하면 다음과 같은 효과를 얻을 수 있습니다:

- **페이지 속도 향상** — 작은 파일이 더 빠르게 로드됩니다
- **대역폭 절약** — 데이터 전송 비용을 줄입니다
- **사용자 경험 향상** — 방문자가 더 오래 머무릅니다
- **SEO 개선** — Google은 빠르게 로딩되는 페이지를 선호합니다

## 1단계: 이미지 업로드

[이미지 압축 도구](/ko/tools/compress)로 이동하세요. 업로드 영역을 클릭하거나 이미지 파일을 드래그 앤 드롭하세요. JPG, PNG, WebP, AVIF, BMP 형식을 지원합니다 (각 최대 50MB).

모든 처리는 브라우저에서 이루어집니다. 이미지가 기기를 벗어나지 않으므로 완벽한 개인정보 보호가 보장됩니다.

## 2단계: 압축 설정 조정

업로드 후 원본 이미지와 함께 압축 컨트롤이 표시됩니다:

- **형식** — 출력 형식을 선택합니다 (JPG, PNG, WebP)
- **품질** — 슬라이더를 0(최소 파일)에서 100(최고 품질) 사이로 조정합니다. 미리보기가 실시간으로 업데이트됩니다
- **최대 너비** — 압축 중 이미지 크기를 조정할 최대 너비(픽셀)를 설정합니다

도구는 원본과 압축된 파일 크기를 실시간으로 비교하여 얼마나 많은 공간을 절약할 수 있는지 정확히 보여줍니다.

## 3단계: 압축된 이미지 다운로드

결과가 만족스러우면 **다운로드** 버튼을 클릭하세요. 압축된 이미지가 즉시 기기에 저장됩니다.

배치 압축의 경우 여러 이미지를 한 번에 업로드하면 됩니다. 개별적으로 압축하거나 모두 ZIP 파일로 다운로드할 수 있습니다.

## 최상의 결과를 위한 전문가 팁

1. **WebP 형식 사용** — 최고의 압축률을 제공합니다. 동일한 품질에서 WebP 이미지는 JPEG보다 일반적으로 25~35% 더 작습니다
2. **웹용 품질은 70~80%로 설정** — 시각적 차이를 거의 느낄 수 없지만 파일 크기 절감 효과는 상당합니다
3. **웹 이미지의 최대 너비는 1920px로 설정** — 대부분의 디스플레이는 더 큰 크기가 필요하지 않습니다
4. **항상 미리보기 확인** — 실시간 비교를 사용하여 품질이 기준을 충족하는지 확인하세요

## 자주 묻는 질문

**압축하면 이미지 품질이 저하되나요?**
손실 압축(JPG, WebP)은 품질을 약간 저하시키지만, Image Compressor에서 파일 크기와 품질 사이의 균형을 조절할 수 있습니다. PNG와 같은 무손실 형식은 품질 저하 없이 압축할 수 있습니다.

**손실 압축과 무손실 압축의 차이점은 무엇인가요?**
손실 압축은 파일 크기를 줄이기 위해 일부 이미지 데이터를 영구적으로 제거합니다. 무손실 압축은 데이터를 제거하지 않고 파일 크기를 줄이지만 일반적으로 절감 폭이 더 작습니다.

**이미지를 배치로 압축할 수 있나요?**
네! Image Compressor는 배치 처리를 지원합니다. 여러 이미지를 업로드하여 한 번에 모두 처리할 수 있습니다.`,
    },
    'how-to-convert-png-to-jpg': {
      title: 'PNG를 JPG로 변환하는 방법',
      description: 'PNG 이미지를 JPG 형식으로 변환하는 단계별 가이드입니다.',
      keywords: ['png를 jpg로 변환', 'png jpg 변환', 'png jpg 변환 방법', 'png jpg 무료', 'png jpg 변경'],
      content: `## 소개

PNG 이미지를 JPG 형식으로 변환하는 것은 웹 디자이너, 사진 작가 및 콘텐츠 제작자에게 일반적인 작업입니다. JPG 파일은 일반적으로 PNG보다 훨씬 작기 때문에 웹사이트, 이메일 첨부 파일 및 소셜 미디어에 이상적입니다.

## PNG vs JPG: 어떤 형식을 사용해야 할까요?

**PNG (Portable Network Graphics)** 는 다음에 가장 적합합니다:
- 투명도가 필요한 이미지
- 스크린샷
- 텍스트나 선명한 가장자리가 있는 그래픽
- 무손실 압축이 필요한 이미지

**JPG (JPEG)** 는 다음에 가장 적합합니다:
- 사진 및 복잡한 이미지
- 파일 크기가 중요한 웹 이미지
- 투명도가 필요하지 않은 이미지
- 소셜 미디어 및 공유

## 1단계: 변환기로 이동

[PNG에서 JPG 변환기](/ko/convert/png-to-jpg)로 이동하세요. 인터페이스는 깔끔하고 간단합니다 — 가입이 필요 없습니다.

## 2단계: PNG 업로드

업로드 영역을 클릭하거나 PNG 파일을 드래그 앤 드롭하세요. 배치 변환을 위해 여러 파일을 업로드할 수도 있습니다. 지원되는 입력 형식은 PNG, JPG, WebP, AVIF, BMP입니다.

## 3단계: 변환 설정 조정

고급 옵션을 통해 출력을 세밀하게 조정할 수 있습니다:

- **품질** — JPG 품질을 1~100으로 설정합니다. 값이 높을수록 품질은 좋아지지만 파일 크기가 커집니다
- **크기 조정** — 변환 중에 이미지를 선택적으로 크기를 조정할 수 있습니다

## 4단계: JPG 다운로드

**JPG로 변환**을 클릭하면 도구가 브라우저에서 즉시 이미지를 처리합니다. 결과를 다운로드하거나 편집을 계속합니다.

배치 변환의 경우 여러 PNG를 업로드하여 한 번에 모두 변환하세요. 각 이미지는 개별적으로 다운로드되거나 모두 ZIP 파일로 다운로드할 수 있습니다.

## PNG를 JPG로 변환해야 하는 경우

- **웹 성능** — JPG 파일은 사진의 경우 PNG보다 5~10배 더 작습니다
- **이메일 첨부** — 작은 파일이 더 빠르게 전송됩니다
- **소셜 미디어** — 대부분의 플랫폼은 어차피 이미지를 압축하므로 JPG로 시작하면 크기를 절약할 수 있습니다
- **전자상거래** — 제품 사진을 JPG로 하면 스토어 페이지에서 더 빠르게 로드됩니다

## 중요 사항: 투명도

JPG는 투명도를 지원하지 않습니다. PNG에 투명 배경이 있는 경우 변환기가 투명 영역을 흰색(또는 선택한 다른 배경색)으로 채웁니다. 투명도가 필요한 이미지에는 PNG 또는 WebP를 사용하세요.`,
    },
    'how-to-remove-exif': {
      title: '이미지에서 EXIF 데이터 제거 방법',
      description: '사진에서 EXIF 메타데이터를 제거하여 개인정보를 보호하세요.',
      keywords: ['exif 데이터 제거', '메타데이터 제거', 'exif 제거', '사진 개인정보', '위치 정보 제거'],
      content: `## 소개

디지털 카메라나 스마트폰으로 찍는 모든 사진에는 EXIF 데이터라고 하는 숨겨진 메타데이터가 포함되어 있습니다. 이 정보에는 위치(GPS 좌표), 카메라 모델, 날짜와 시간, 그리고 사진 편집에 사용된 소프트웨어까지 포함될 수 있습니다. 온라인으로 이미지를 공유하기 전에 개인정보를 보호하기 위해 이 데이터를 제거하는 것이 중요합니다.

## EXIF 데이터란?

EXIF(Exchangeable Image File Format) 데이터는 카메라와 스마트폰에서 이미지 파일에 삽입하는 메타데이터입니다. 일반적으로 다음을 포함합니다:

- **카메라 정보** — 제조사, 모델, 렌즈, 초점 거리
- **촬영 설정** — 조리개, 셔터 속도, ISO, 플래시
- **날짜와 시간** — 사진이 촬영된 시간
- **GPS 위치** — 위도와 경도 좌표
- **소프트웨어** — 사용된 편집 소프트웨어
- **썸네일** — 작은 미리보기 이미지

## EXIF 데이터를 제거해야 하는 이유

- **개인정보 보호** — GPS 좌표는 사진이 촬영된 정확한 위치를 드러내어 집 주소, 직장, 휴가지가 노출될 수 있습니다
- **보안** — 메타데이터는 사회 공학 또는 스토킹에 악용될 수 있습니다
- **전문적인 이유** — 사진 작가는 카메라 설정을 숨기고 싶을 수 있습니다
- **법적 준수** — 일부 업계에서는 이미지 공유 전 메타데이터 제거가 요구됩니다

## 1단계: 이미지 업로드

[EXIF 데이터 제거 도구](/ko/tools/remove-exif)로 이동하세요. 이미지를 드래그 앤 드롭하거나 클릭하여 찾아보세요. JPG, PNG, WebP, HEIC 형식을 지원합니다.

## 2단계: EXIF 데이터 제거

**EXIF 제거** 버튼을 클릭하세요. 도구가 브라우저에서 즉시 이미지를 처리합니다. 제거된 메타데이터의 양이 확인 표시됩니다.

## 3단계: 깨끗한 이미지 다운로드

메타데이터가 없는 이미지를 다운로드하세요. 모든 EXIF 데이터가 제거되었습니다 — GPS 위치, 카메라 정보, 타임스탬프가 모두 없습니다.

## 작동 원리

"EXIF 제거"를 클릭하면 이미지가 HTML5 Canvas 요소에 다시 그려집니다. 브라우저의 Canvas 내보내기가 자동으로 모든 메타데이터를 제거합니다. 픽셀 데이터는 동일하게 유지되며 숨겨진 메타데이터만 제거됩니다. 모든 처리는 브라우저 내에서 로컬로 이루어집니다.

## 결과 확인

처리 후 도구는 다음을 표시합니다:

- **제거됨** — 파일 크기 비교와 함께 메타데이터가 제거되었음을 확인
- **EXIF 데이터 없음** — 이미지에 원래 EXIF 데이터가 없었던 경우

## 사진 개인정보 보호를 위한 모범 사례

1. **공유 전 항상 확인** — 메시징 앱의 사진에도 EXIF 데이터가 포함될 수 있습니다
2. **일괄 정리에 도구 사용** — 여러 이미지를 한 번에 처리할 수 있습니다
3. **스마트폰 카메라 설정에서 위치 태깅 비활성화**
4. **소셜 미디어나 클라우드 스토리지에 업로드하기 전에 EXIF 제거`,
    },
  },
};
export default ko;
