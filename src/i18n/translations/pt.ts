import type { Translations } from '../types';

const pt: Translations = {
  common: {
    siteName: 'ImageTools',
    tagline: 'Ferramentas de imagem online gratuitas — 100% no navegador, zero upload, sem cadastro.',
    privacyBadge: '🔒 100% Privado',
    noUploadBadge: '⚡ Sem Upload',
    freeBadge: '🆓 Gratuito para Sempre',
    batchBadge: '📦 Suporte a Lotes',
    upload: 'Enviar',
    download: 'Baixar',
    processing: 'Processando...',
    loading: 'Carregando...',
    original: 'Original',
    result: 'Resultado',
    change: '← Alterar',
    clear: '← Limpar',
    apply: 'Aplicar',
    copy: 'Copiar',
    copied: 'Copiado!',
    close: 'Fechar',
    downloadBtn: 'Baixar',
    originalLabel: 'Original',
    resultLabel: 'Resultado',
    changeImage: '← Alterar',
    clearAll: '← Limpar',
    applyBtn: 'Aplicar',
    copyBtn: '📋 Copiar',
    seoTitleSuffix: 'Grátis online, sem upload | ImageTools',
    seoDescription: 'Ferramentas de imagem gratuitas online — comprimir, converter, redimensionar, recortar. 100% no navegador, sem upload, sem cadastro.',
    breadcrumbTools: 'Ferramentas',
  },
  nav: {
    home: 'Início',
    compress: 'Comprimir',
    resize: 'Redimensionar',
    convert: 'Converter',
    allTools: 'Todas as Ferramentas',
    themeLight: 'Claro',
    themeDark: 'Escuro',
    themeSystem: 'Sistema',
  },
  home: {
    title: 'Ferramentas de Imagem Online Gratuitas',
    tagline: '',
    subtitle: '100% no navegador. Zero upload. Sem cadastro.\nComprima, converta, redimensione, corte — tudo no seu navegador, instantaneamente.',
    privacyLine1: '🔒 100% Privado — arquivos nunca saem do seu dispositivo',
    privacyLine2: '⚡ Instantâneo — sem upload, sem espera',
    privacyLine3: '🆓 Gratuito para sempre — sem necessidade de cadastro',
    popularConversions: '🔄 Conversões de Formato Populares',
    footerText: 'Todas as ferramentas funcionam inteiramente no seu navegador usando a API Canvas HTML5. Nenhuma imagem é enviada a qualquer servidor. Sem rastreamento, sem cookies, sem enrolação.',
    categoryEdit: '✂️ Ferramentas de Edição',
    categoryConvert: '🔄 Ferramentas de Conversão',
    categoryCompress: '📦 Ferramentas de Compressão',
    categoryGenerate: '✨ Ferramentas de Geração',
    categoryUtility: '🔧 Ferramentas Utilitárias',
  },
  footer: {
    alsoTry: 'Experimente também:',
  },
  toolPage: {
    relatedTools: 'Ferramentas Relacionadas',
    allImageTools: 'Todas as Ferramentas de Imagem',
    faqTitle: 'Perguntas Frequentes',
    dropHere: 'Arraste imagens aqui ou clique para procurar',
    dropHint: 'JPG, PNG, WebP, AVIF, HEIC — até 50MB cada',
    uploadDifferent: '← Enviar uma imagem diferente',
    comingSoon: 'Ferramenta indisponível',
    comingSoonDesc: 'Esta ferramenta não está disponível nesta versão. Escolha uma ferramenta de imagem disponível na lista.',
    formatInput: 'Entrada',
    formatOutput: 'Saída',
    quality: 'Qualidade',
    maxWidth: 'Largura Máxima (px)',
    compressBtn: 'Comprimir',
    smaller: 'menor',
  },
  tools: {
    compress: {
      title: 'Compressor de Imagens',
      description: 'Comprima imagens JPG, PNG, WebP online. Reduza o tamanho do arquivo mantendo a qualidade. 100% no navegador, zero upload.',
      longDescription: 'Comprima suas imagens sem perder qualidade. Ajuste o nível de compressão em tempo real e veja o resultado antes de baixar. Todo o processamento acontece no seu navegador — suas imagens nunca saem do seu dispositivo.',
      keywords: ['compress image online', 'image compressor', 'compress jpg', 'compress png', 'reduce image size', 'optimize images for web'],
      formatLabel: 'Formato',
      qualityLabel: 'Qualidade',
      maxWidthLabel: 'Largura Máxima (px)',
      maxWidthPlaceholder: 'ex. 1920',
      compressBtn: 'Comprimir',
      compressing: 'Comprimindo...',
      smallerLabel: 'menor',
      originalLabel: 'Original',
      resultLabel: 'Resultado',
      uploadDifferent: '← Enviar uma imagem diferente',
      downloadBtn: 'Baixar',
      batchThumbnail: 'Miniatura em Lote',
      downloadAll: 'Baixar tudo (ZIP)',
    },
    resize: {
      title: 'Redimensionador de Imagens',
      description: 'Redimensione imagens online para dimensões exatas. Predefinições para redes sociais como Instagram, YouTube, Twitter. Sem necessidade de upload.',
      longDescription: 'Redimensione suas imagens para dimensões exatas em pixels. Escolha entre predefinições para redes sociais ou insira largura e altura personalizadas. Trave a proporção para evitar distorções.',
      keywords: ['resize image online', 'image resizer', 'resize photo', 'instagram image size', 'youtube thumbnail size', 'image dimension changer'],
      width: 'Largura',
      height: 'Altura',
      lockAspect: 'Proporção bloqueada',
      resizeBtn: 'Redimensionar',
      resized: 'Redimensionada',
      widthLabel: 'Largura',
      heightLabel: 'Altura',
      lockAspectTitle: 'Travar proporção',
      resizedLabel: 'Redimensionada',
      formatLabel: 'Formato',
      qualityLabel: 'Qualidade',
      changeImage: '← Alterar',
      compareLabel: 'Comparar com original',
      originalLabel: 'Original',
    },
    crop: {
      title: 'Cortador de Imagens',
      description: 'Corte imagens online com predefinições de proporção. Corte circular, quadrado, 16:9, 4:3 e mais. Gratuito e privado.',
      longDescription: 'Corte suas imagens com precisão. Arraste as alças de seleção ou escolha entre proporções predefinidas. Visualização em tempo real antes de baixar.',
      keywords: ['crop image online', 'image cropper', 'crop photo', 'circle crop', 'square crop', 'image crop tool'],
      cropBtn: 'Cortar',
      free: 'Livre',
      formatLabel: 'Formato',
      changeImage: '← Alterar',
    },
    rotate: {
      title: 'Girar e Virar Imagem',
      description: 'Gire imagens em 90°, 180°, 270° ou vire horizontal/verticalmente. Ferramenta online gratuita, sem necessidade de upload.',
      longDescription: 'Gire suas imagens em qualquer ângulo ou vire-as horizontal/verticalmente. Todo o processamento é sem perdas quando possível — a qualidade da sua imagem permanece intacta.',
      keywords: ['rotate image online', 'flip image', 'rotate photo', 'mirror image', 'image rotation tool'],
      rotate90: '↻ 90°',
      rotate180: '↻ 180°',
      rotate270: '↻ 270°',
      flipH: '↔ Virar H',
      flipV: '↕ Virar V',
      formatLabel: 'Formato',
      changeImage: '← Alterar',
      reset: '↺ Redefinir',
      originalLabel: 'Original',
      resultLabel: 'Resultado',
    },
    watermark: {
      title: 'Adicionar Marca D\'água à Imagem',
      description: 'Adicione marca d\'água de texto ou logotipo a imagens online. Opacidade, posição e repetição ajustáveis. Suporte a lotes. 100% privado.',
      longDescription: 'Proteja suas imagens com marcas d\'água personalizadas. Adicione texto ou envie um logotipo. Controle opacidade, posição, rotação e repetição. Processe várias imagens de uma só vez.',
      keywords: ['add watermark to image', 'watermark image online', 'copyright watermark', 'batch watermark', 'photo watermark'],
      watermarkText: 'Texto da Marca D\'água',
      watermarkPlaceholder: 'Digite o texto da marca d\'água',
      fontSize: 'Tamanho da Fonte',
      fontSizeLabel: 'Tamanho da Fonte',
      opacity: 'Opacidade',
      opacityLabel: 'Opacidade',
      position: 'Posição',
      positionLabel: 'Posição',
      tile: 'Repetir',
      tileLabel: 'Repetir',
      applyBtn: 'Aplicar',
      processing: 'Processando...',
      downloadAll: 'Baixar Tudo (ZIP)',
      downloadBtn: 'Baixar',
      imagesLoaded: 'imagem(ns) carregada(s)',
      clearAll: '← Limpar',
      changeImage: '← Alterar',
      addLayer: 'Adicionar',
      colorLabel: 'Cor',
      rotationLabel: 'Rotação',
      positions: {
        topLeft: 'Superior esquerda',
        topCenter: 'Superior centro',
        topRight: 'Superior direita',
        centerLeft: 'Centro esquerda',
        center: 'Centro',
        centerRight: 'Centro direita',
        bottomLeft: 'Inferior esquerda',
        bottomCenter: 'Inferior centro',
        bottomRight: 'Inferior direita',
      },
    },
    colorPalette: {
      title: 'Extrator de Paleta de Cores',
      description: 'Extraia cores dominantes de qualquer imagem. Obtenha códigos HEX, RGB. Baixe a paleta como PNG ou JSON. Ferramenta online gratuita.',
      longDescription: 'Envie uma imagem e extraia instantaneamente sua paleta de cores dominantes. Obtenha valores HEX e RGB exatos. Perfeito para designers e desenvolvedores que precisam de inspiração de cores.',
      keywords: ['color palette from image', 'extract colors from image', 'image color picker', 'color palette generator', 'dominant colors'],
      downloadPalette: 'Baixar Paleta (PNG)',
      copyHex: 'Copiar HEX',
      changeImage: '← Alterar',
      deduplicate: 'Remover duplicados',
      tolerance: 'Tolerância',
      colorsCount: 'cores',
    },
    faviconGenerator: {
      title: 'Gerador de Favicons',
      description: 'Gere favicons a partir de qualquer imagem. Obtenha todos os tamanhos (16×16 a 512×512), arquivo ICO e código HTML. Gratuito e no navegador.',
      longDescription: 'Converta qualquer imagem em um pacote completo de favicon. Gera todos os tamanhos padrão, um arquivo ICO multirresolução e tags HTML prontas para uso. Perfeito para desenvolvedores web.',
      keywords: ['favicon generator', 'favicon maker', 'ico converter', 'website icon generator', 'png to ico'],
      generateAll: 'Gerar Todos os Tamanhos',
      htmlCode: 'Código HTML (copie e cole em &lt;head&gt;)',
      htmlCodeLabel: 'Código HTML',
      downloadAll: 'Baixar Tudo (ZIP)',
      changeImage: '← Alterar',
      dropHint: 'JPG, PNG, WebP, AVIF — até 50MB cada',
    },
    screenshotBeautify: {
      title: 'Embelezador de Capturas de Tela',
      description: 'Deixe suas capturas de tela com aspecto profissional. Adicione fundos gradientes, sombras, cantos arredondados e molduras de dispositivo. Gratuito online.',
      longDescription: 'Transforme capturas de tela simples em imagens de marketing polidas. Adicione fundos gradientes, sombras sutis, cantos arredondados e preenchimento. Perfeito para páginas de destino SaaS, capturas de loja de aplicativos e publicações em redes sociais.',
      keywords: ['screenshot beautifier', 'screenshot mockup', 'beautify screenshot', 'screenshot editor', 'app screenshot design'],
      padding: 'Preenchimento',
      cornerRadius: 'Raio do Canto',
      shadow: 'Sombra',
      background: 'Fundo',
      beautifyBtn: 'Embelezar',
      changeImage: '← Alterar',
    },
    base64: {
      title: 'Imagem para Base64',
      description: 'Converta imagens em URIs de dados Base64 para incorporar em HTML/CSS. Veja o acréscimo de tamanho. Gratuito online, sem upload.',
      longDescription: 'Converta qualquer imagem em uma URI de dados Base64 para incorporação inline em HTML, CSS ou JavaScript. Obtenha a URI de dados, comparação de tamanho de arquivo e trechos de código prontos para uso.',
      keywords: ['image to base64', 'base64 encoder', 'data uri generator', 'encode image to base64', 'base64 image converter'],
      copyDataUri: '📋 Copiar URI de Dados',
      viewSnippets: 'Ver trechos de código',
      overhead: 'acréscimo',
      overheadLabel: 'Acréscimo',
      htmlLabel: 'HTML',
      cssLabel: 'CSS',
      changeImage: '← Alterar',
    },
    instagramGrid: {
      title: 'Criador de Grade Instagram',
      description: 'Divida fotos em grades de quebra-cabeça para Instagram. Layouts 3×3, 3×2, 3×1. Crie feeds impressionantes do Instagram. Gratuito e privado.',
      longDescription: 'Divida uma única imagem em uma grade de quebra-cabeça do Instagram. Escolha layouts 3×3 (9 publicações), 3×2 (6 publicações) ou 3×1 (3 publicações). Cada peça é baixada individualmente, pronta para publicar em sequência para um feed de perfil contínuo.',
      keywords: ['instagram grid maker', 'instagram puzzle', 'split image for instagram', 'instagram grid splitter', 'instagram carousel maker'],
      splitBtn: 'Dividir',
      postOrder: 'Publique em ordem para um feed contínuo',
      downloadAll: 'Baixar Tudo (ZIP)',
      downloadTile: 'Baixar Peça',
      changeImage: '← Alterar',
      dropHint: 'JPG, PNG, WebP — até 50MB cada',
      layout3x3: 'Grade 3×3 (9 publicações)',
      layout3x2: 'Grade 3×2 (6 publicações)',
      layout3x1: 'Linha 3×1 (3 publicações)',
      layout2x2: 'Grade 2×2 (4 publicações)',
      layout2x1: 'Linha 2×1 (2 publicações)',
    },
    removeExif: {
      title: 'Remover Dados EXIF',
      description: 'Remova metadados de localização, câmera e carimbo de data/hora de imagens. Proteja sua privacidade. Gratuito online, sem upload.',
      longDescription: 'Remova todos os metadados EXIF das suas imagens — localização GPS, modelo de câmera, carimbo de data/hora e mais. Proteja sua privacidade antes de compartilhar fotos online. Um clique, resultados instantâneos.',
      keywords: ['remove exif data', 'remove metadata from image', 'strip exif', 'photo privacy', 'remove location from photo'],
      removeBtn: 'Remover EXIF',
      removeBtnMultiple: 'Remover EXIF de Todas',
      processing: 'Processando...',
      howItWorks: '🔒 Como funciona',
      howItWorksTitle: 'Como funciona',
      howItWorksDesc: 'Quando você clica em "Remover EXIF", cada imagem é redesenhada em um Canvas. A exportação do Canvas do navegador (toBlob) remove automaticamente todos os metadados — localização GPS, modelo de câmera, carimbo de data/hora e mais. Os dados de pixel permanecem idênticos.',
      stripped: 'removido',
      strippedLabel: 'Removido',
      noExifData: 'Nenhum dado EXIF detectado',
      noExifLabel: 'Sem dados EXIF',
      downloadBtn: 'Baixar',
      downloadAll: 'Baixar tudo (ZIP)',
      clearAll: '← Limpar',
      changeImage: '← Alterar',
      imagesCount: '{count} imagem(ns)',
    },
    svgEditor: {
      title: 'Editor SVG',
      description: 'Edite arquivos SVG online com editor de código e pré-visualização. Adicione formas, personalize cores, exporte como SVG ou PNG. Ferramenta gratuita do lado do navegador.',
      longDescription: 'Crie e edite gráficos SVG diretamente no seu navegador. Use o editor de código para ajustar seu SVG, adicione formas básicas com um clique, personalize cores e larguras de traço, e pré-visualize as alterações em tempo real. Exporte seu trabalho como SVG ou PNG.',
      keywords: ['editor svg', 'editor de código svg', 'editar svg online', 'visualizador svg', 'svg para png', 'editor de gráficos vetoriais'],
      uploadLabel: 'Abrir SVG',
      codeEditor: 'Editor de Código',
      preview: 'Pré-visualização',
      formatBtn: 'Formatar',
      fillColor: 'Preenchimento',
      strokeColor: 'Traço',
      strokeWidth: 'Largura',
      exportSvg: 'Exportar SVG',
      exportPng: 'Exportar PNG',
      width: 'Largura',
      chars: 'caracteres',
      shapes: {
        rect: 'Retângulo',
        circle: 'Círculo',
        line: 'Linha',
        ellipse: 'Elipse',
        path: 'Caminho',
        text: 'Texto',
        image: 'Imagem',
      },
      dragHint: 'Clique e arraste elementos',
      addText: 'Adicionar Texto',
      addImage: 'Adicionar Imagem',
      imageLoaded: 'Imagem carregada',
      deleteSelected: 'Excluir selecionado',
      updateSelected: 'Atualizar',
      minify: 'Minificar',
    },
    collage: {
      title: 'Criador de Colagem de Fotos',
      description: 'Combine várias fotos em uma bela grade de colagem. Escolha entre modelos de 2, 3, 4 ou 6 imagens. Gratuito online, sem upload.',
      longDescription: 'Crie impressionantes colagens de fotos diretamente no seu navegador. Envie várias imagens, organize-as por arrastar e soltar e escolha entre vários modelos de grade. Ajuste o espaçamento, a cor de fundo e exporte como PNG, JPG ou WebP. Todo o processamento acontece localmente — suas imagens nunca saem do seu dispositivo.',
      keywords: ['criador de colagem de fotos', 'colagem de imagens online', 'fazer colagem', 'grade de fotos', 'combinar imagens'],
      templateLabel: 'Modelo',
      spacingLabel: 'Espaçamento',
      bgColorLabel: 'Fundo',
      noImagesLabel: 'Adicione imagens para ver a prévia',
      addImages: '+ Adicionar imagens',
      exportBtn: 'Exportar',
    },
  },
  converter: {
    title: 'para',
    description: 'Converta imagens online gratuitamente. 100% baseado no navegador — seus arquivos nunca saem do seu dispositivo. Sem cadastro, sem upload, download instantâneo.',
    convertBtn: 'Converter para',
    aboutTitle: 'Sobre',
    aboutFormat: 'Sobre {from} e {to}',
    pageTitleFormat: 'Conversor de {from} para {to}',
    relatedConversions: 'Conversões Relacionadas',
    allFormats: 'Todos os Formatos Suportados',
    format: {
      png: 'Portable Network Graphics — compressão sem perdas, suporta transparência',
      jpg: 'JPEG — compressão com perdas, melhor para fotos',
      webp: 'Google WebP — formato moderno, com/sem perdas, 30% menor que JPEG',
      avif: 'Formato de imagem AV1 — próxima geração, 50% menor que JPEG na mesma qualidade',
      bmp: 'Bitmap — formato raster não comprimido',
      gif: 'Graphics Interchange Format — suporta animação',
      svg: 'Gráficos Vetoriais Escaláveis — baseado em XML, infinitamente escalável',
      ico: 'Formato de ícone — usado para favicons, suporta vários tamanhos',
      heic: 'HEIC/HEIF',
    },
  },
  faq: {
    free: {
      q: 'Esta ferramenta é realmente gratuita?',
      a: 'Sim! Nossa ferramenta é completamente gratuita. Sem cadastro, sem cartão de crédito, sem taxas ocultas. Todo o processamento de imagem acontece no seu navegador.',
    },
    upload: {
      q: 'Minhas imagens são enviadas para um servidor?',
      a: 'Não. Cada ferramenta neste site processa suas imagens inteiramente no seu navegador usando a API Canvas. Suas imagens nunca saem do seu dispositivo. Isso significa sem upload, sem servidor e privacidade completa.',
    },
    formats: {
      q: 'Quais formatos de imagem são suportados?',
      a: 'Suportamos JPG, PNG, WebP, AVIF, BMP, GIF, SVG e mais. Os formatos específicos de entrada e saída variam por ferramenta.',
    },
    batch: {
      q: 'Posso processar várias imagens de uma vez?',
      a: 'Algumas ferramentas suportam processamento em lote. Procure pelo selo "📦 Suporte a Lotes" na página da ferramenta.',
    },
  },

  guides: {
    meta: {
      title: 'Guias e Tutoriais',
      description: 'Guias passo a passo e tutoriais para edição, conversão e otimização de imagens.',
    },
    'how-to-compress-images': {
      title: 'Como Comprimir Imagens Online Grátis',
      description: 'Aprenda a reduzir o tamanho de arquivos de imagem sem perder qualidade.',
      keywords: ['comprimir imagens grátis', 'como comprimir imagens', 'reduzir tamanho imagem', 'guia compressão', 'otimizar imagens web'],
      content: `## Introdução

A compressão de imagens é o processo de reduzir o tamanho do arquivo de uma imagem sem afetar significativamente sua qualidade visual. Seja você um desenvolvedor web, blogueiro ou alguém que compartilha fotos online, comprimir suas imagens pode melhorar drasticamente os tempos de carregamento do seu site e economizar espaço de armazenamento.

## Por que Comprimir Imagens?

Arquivos de imagem grandes podem desacelerar seu site, consumir largura de banda e frustrar os visitantes. Estudos mostram que um segundo de atraso no tempo de carregamento de uma página pode reduzir as conversões em 7%. Ao comprimir suas imagens, você pode:

- **Melhorar a velocidade da página** — Arquivos menores carregam mais rápido
- **Economizar largura de banda** — Reduzir custos de transferência de dados
- **Melhorar a experiência do usuário** — Visitantes permanecem mais tempo
- **Melhorar seu SEO** — Google favorece páginas de carregamento rápido

## Passo 1: Carregue Sua Imagem

Vá ao nosso [Compressor de Imagens](/pt/tools/compress). Clique na área de upload ou arraste e solte um arquivo de imagem. Suportamos os formatos JPG, PNG, WebP, AVIF e BMP – até 50 MB cada.

Todo o processamento ocorre no seu navegador. Suas imagens nunca saem do seu dispositivo, garantindo privacidade total.

## Passo 2: Ajuste as Configurações de Compressão

Após o upload, você verá a imagem original junto com os controles de compressão:

- **Formato** — Escolha seu formato de saída (JPG, PNG ou WebP)
- **Qualidade** — Deslize entre 0 (arquivo menor) e 100 (melhor qualidade). A pré-visualização é atualizada em tempo real
- **Largura máxima** — Defina uma largura máxima em pixels para redimensionar a imagem durante a compressão

A ferramenta mostra uma comparação ao vivo entre os tamanhos de arquivo original e comprimido, para que você veja exatamente quanto espaço economizará.

## Passo 3: Baixe Sua Imagem Comprimida

Quando estiver satisfeito com o resultado, clique no botão **Baixar**. A imagem comprimida é salva no seu dispositivo instantaneamente.

Para compressão em lote, basta carregar várias imagens de uma vez. Você pode comprimi-las individualmente ou baixar todas como um arquivo ZIP.

## Dicas Profissionais para Melhores Resultados

1. **Use o formato WebP** para a melhor relação de compressão. Imagens WebP são tipicamente 25-35% menores que JPEG na mesma qualidade
2. **Reduza a qualidade para 70-80%** para uso web — a diferença visual é muitas vezes imperceptível, mas a economia no tamanho do arquivo é significativa
3. **Defina uma largura máxima de 1920 px** para imagens web. A maioria das telas não precisa de dimensões maiores
4. **Sempre pré-visualize** — use a comparação ao vivo para garantir que a qualidade atenda aos seus padrões

## Perguntas Frequentes

**A compressão reduz a qualidade da imagem?**
A compressão com perdas (JPG, WebP) reduz ligeiramente a qualidade, mas o Compressor de Imagens permite controlar o equilíbrio entre tamanho do arquivo e qualidade. Formatos sem perdas como PNG podem ser comprimidos sem qualquer perda de qualidade.

**Qual é a diferença entre compressão com e sem perdas?**
A compressão com perdas remove permanentemente alguns dados da imagem para reduzir o tamanho do arquivo. A compressão sem perdas reduz o tamanho do arquivo sem remover dados, mas geralmente obtém economias menores.

**Posso comprimir imagens em lote?**
Sim! O Compressor de Imagens suporta processamento em lote. Carregue várias imagens e processe todas de uma vez.`,
    },
    'how-to-convert-png-to-jpg': {
      title: 'Como Converter PNG para JPG Online',
      description: 'Guia passo a passo para converter imagens PNG para o formato JPG online.',
      keywords: ['converter png para jpg', 'png para jpg', 'como converter png para jpg', 'png jpg grátis', 'mudar png para jpg'],
      content: `## Introdução

Converter imagens PNG para o formato JPG é uma tarefa comum para designers web, fotógrafos e criadores de conteúdo. Arquivos JPG são tipicamente muito menores que PNGs, tornando-os ideais para sites, anexos de e-mail e redes sociais.

## PNG vs JPG: Qual Formato Usar?

**PNG (Portable Network Graphics)** é melhor para:
- Imagens que precisam de transparência
- Capturas de tela
- Gráficos com texto ou bordas nítidas
- Imagens que exigem compressão sem perdas

**JPG (JPEG)** é melhor para:
- Fotografias e imagens complexas
- Imagens web onde o tamanho do arquivo importa
- Imagens que não precisam de transparência
- Redes sociais e compartilhamento

## Passo 1: Vá ao Conversor

Navegue até nosso [Conversor de PNG para JPG](/pt/convert/png-to-jpg). A interface é limpa e simples — nenhum cadastro necessário.

## Passo 2: Carregue Seu PNG

Clique na área de upload ou arraste e solte seu arquivo PNG. Você também pode carregar vários arquivos para conversão em lote. Os formatos de entrada suportados incluem PNG, JPG, WebP, AVIF e BMP.

## Passo 3: Ajuste as Configurações de Conversão

Opções avançadas permitem ajustar a saída:

- **Qualidade** — Defina a qualidade JPG de 1 a 100. Valores mais altos significam melhor qualidade, mas arquivos maiores
- **Redimensionar** — Opcionalmente redimensione a imagem durante a conversão

## Passo 4: Baixe Seu JPG

Clique em **Converter para JPG** e a ferramenta processa sua imagem instantaneamente no seu navegador. Baixe o resultado ou continue editando.

Para conversão em lote, carregue vários PNGs e converta todos de uma vez. Cada imagem é baixada individualmente, ou você pode baixar tudo como um arquivo ZIP.

## Quando Converter PNG para JPG

- **Desempenho web** — Arquivos JPG são 5 a 10 vezes menores que PNGs para fotos
- **Anexos de e-mail** — Arquivos menores enviam mais rápido
- **Redes sociais** — A maioria das plataformas comprime imagens de qualquer forma, então começar com JPG economiza tamanho
- **E-commerce** — Fotos de produtos em JPG carregam mais rápido nas páginas da loja

## Nota Importante: Transparência

JPG não suporta transparência. Se seu PNG tiver um fundo transparente, o conversor preencherá as áreas transparentes com branco (ou outra cor de fundo de sua escolha). Para imagens que exigem transparência, use PNG ou WebP.`,
    },
    'how-to-remove-exif': {
      title: 'Como Remover Dados EXIF de Imagens',
      description: 'Proteja sua privacidade removendo metadados EXIF de suas fotos.',
      keywords: ['remover dados exif', 'remover metadados', 'remover exif', 'privacidade fotos', 'remover localização'],
      content: `## Introdução

Toda foto que você tira com uma câmera digital ou smartphone contém metadados ocultos chamados dados EXIF. Essas informações podem incluir sua localização (coordenadas GPS), o modelo da câmera, data e hora, e até mesmo o software usado para editar a foto. Antes de compartilhar imagens online, é importante remover esses dados para proteger sua privacidade.

## O que São Dados EXIF?

Os dados EXIF (Exchangeable Image File Format) são metadados incorporados em arquivos de imagem por câmeras e smartphones. Eles normalmente contêm:

- **Informações da câmera** — Marca, modelo, lente, distância focal
- **Configurações de disparo** — Abertura, velocidade do obturador, ISO, flash
- **Data e hora** — Quando a foto foi tirada
- **Localização GPS** — Coordenadas de latitude e longitude
- **Software** — Software de edição utilizado
- **Miniatura** — Uma pequena imagem de pré-visualização

## Por que Remover Dados EXIF?

- **Proteção de privacidade** — Coordenadas GPS revelam exatamente onde uma foto foi tirada, potencialmente expondo seu endereço residencial, local de trabalho ou destinos de férias
- **Segurança** — Metadados podem ser usados para engenharia social ou perseguição
- **Razões profissionais** — Fotógrafos podem querer ocultar configurações da câmera
- **Conformidade legal** — Alguns setores exigem a remoção de metadados antes de compartilhar imagens

## Passo 1: Carregue Sua Imagem

Vá à nossa ferramenta [Remover Dados EXIF](/pt/tools/remove-exif). Arraste e solte sua imagem ou clique para procurar. Suportamos os formatos JPG, PNG, WebP e HEIC.

## Passo 2: Remova os Dados EXIF

Clique no botão **Remover EXIF**. A ferramenta processa sua imagem instantaneamente no seu navegador. Uma confirmação mostra quantos metadados foram removidos.

## Passo 3: Baixe a Imagem Limpa

Baixe sua imagem livre de metadados. Todos os dados EXIF foram removidos — sem localização GPS, sem informações da câmera, sem carimbos de data/hora.

## Como Funciona

Quando você clica em "Remover EXIF", a imagem é redesenhada em um elemento Canvas HTML5. A exportação Canvas do navegador remove automaticamente todos os metadados. Os dados de pixel permanecem idênticos — apenas os metadados ocultos são removidos. Todo o processamento acontece localmente no seu navegador.

## Verifique Seus Resultados

Após o processamento, a ferramenta mostra:

- **Removido** — Confirma que os metadados foram removidos com uma comparação de tamanho de arquivo
- **Sem dados EXIF** — Se a imagem não tinha dados EXIF

## Melhores Práticas para Privacidade de Fotos

1. **Sempre verifique antes de compartilhar** — Mesmo fotos de aplicativos de mensagens podem conter dados EXIF
2. **Use nossa ferramenta para limpeza em lote** — Processe várias imagens de uma vez
3. **Desative a marcação de localização** nas configurações da câmera do seu smartphone
4. **Remova EXIF antes de enviar** para redes sociais ou armazenamento em nuvem`,
    },
  },
};
export default pt;
