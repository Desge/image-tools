import type { Translations } from '../types';

const es: Translations = {
  common: {
    siteName: 'ImageTools',
    tagline: 'Herramientas de imagen online gratuitas — 100% en el navegador, cero subidas, sin registro.',
    privacyBadge: '🔒 100% Privado',
    noUploadBadge: '⚡ Sin Subida',
    freeBadge: '🆓 Gratis para Siempre',
    batchBadge: '📦 Soporte por Lotes',
    upload: 'Subir',
    download: 'Descargar',
    processing: 'Procesando...',
    loading: 'Cargando...',
    original: 'Original',
    result: 'Resultado',
    change: '← Cambiar',
    clear: '← Limpiar',
    apply: 'Aplicar',
    copy: 'Copiar',
    copied: '¡Copiado!',
    close: 'Cerrar',
    downloadBtn: 'Descargar',
    originalLabel: 'Original',
    resultLabel: 'Resultado',
    changeImage: '← Cambiar',
    clearAll: '← Limpiar',
    applyBtn: 'Aplicar',
    copyBtn: '📋 Copiar',
    seoTitleSuffix: 'Gratis en línea, sin carga | ImageTools',
    seoDescription: 'Herramientas de imagen gratuitas en línea — comprime, convierte, redimensiona, recorta. 100% en el navegador, sin carga, sin registro.',
    breadcrumbTools: 'Herramientas',
  },
  nav: {
    home: 'Inicio',
    compress: 'Comprimir',
    resize: 'Redimensionar',
    convert: 'Convertir',
    allTools: 'Todas las Herramientas',
    themeLight: 'Claro',
    themeDark: 'Oscuro',
    themeSystem: 'Sistema',
  },
  home: {
    title: 'Herramientas de Imagen Online Gratuitas',
    tagline: '',
    subtitle: '100% en el navegador. Sin subidas. Sin registro.\nComprime, convierte, redimensiona, recorta — todo en tu navegador, al instante.',
    privacyLine1: '🔒 100% Privado — los archivos nunca salen de tu dispositivo',
    privacyLine2: '⚡ Instantáneo — sin subidas, sin esperas',
    privacyLine3: '🆓 Gratis para siempre — sin necesidad de registro',
    popularConversions: '🔄 Conversiones de Formato Populares',
    footerText: 'Todas las herramientas funcionan completamente en tu navegador usando la API Canvas de HTML5. Ninguna imagen se sube a ningún servidor. Sin seguimiento, sin cookies, sin tonterías.',
    categoryEdit: '✂️ Herramientas de Edición',
    categoryConvert: '🔄 Herramientas de Conversión',
    categoryCompress: '📦 Herramientas de Compresión',
    categoryGenerate: '✨ Herramientas de Generación',
    categoryUtility: '🔧 Herramientas de Utilidad',
  },
  footer: {
    alsoTry: 'También prueba:',
  },
  toolPage: {
    relatedTools: 'Herramientas Relacionadas',
    allImageTools: 'Todas las Herramientas de Imagen',
    faqTitle: 'Preguntas Frecuentes',
    dropHere: 'Arrastra imágenes aquí o haz clic para examinar',
    dropHint: 'JPG, PNG, WebP, AVIF, HEIC — hasta 50MB cada una',
    uploadDifferent: '← Subir una imagen diferente',
    comingSoon: 'Herramienta no disponible',
    comingSoonDesc: 'Esta herramienta no está disponible en esta versión. Elige una herramienta de imagen disponible en la lista.',
    formatInput: 'Entrada',
    formatOutput: 'Salida',
    quality: 'Calidad',
    maxWidth: 'Ancho Máximo (px)',
    compressBtn: 'Comprimir',
    smaller: 'más pequeño',
  },
  tools: {
    compress: {
      title: 'Compresor de Imágenes',
      description: 'Comprime imágenes JPG, PNG, WebP online. Reduce el tamaño del archivo manteniendo la calidad. 100% en el navegador, cero subidas.',
      longDescription: 'Comprime tus imágenes sin perder calidad. Ajusta el nivel de compresión en tiempo real y ve el resultado antes de descargar. Todo el procesamiento ocurre en tu navegador — tus imágenes nunca salen de tu dispositivo.',
      keywords: ['compress image online', 'image compressor', 'compress jpg', 'compress png', 'reduce image size', 'optimize images for web'],
      formatLabel: 'Formato',
      qualityLabel: 'Calidad',
      maxWidthLabel: 'Ancho Máximo (px)',
      maxWidthPlaceholder: 'ej. 1920',
      compressBtn: 'Comprimir',
      compressing: 'Comprimiendo...',
      smallerLabel: 'más pequeño',
      originalLabel: 'Original',
      resultLabel: 'Resultado',
      uploadDifferent: '← Subir una imagen diferente',
      downloadBtn: 'Descargar',
      batchThumbnail: 'Miniatura por Lotes',
      downloadAll: 'Descargar todo (ZIP)',
    },
    resize: {
      title: 'Redimensionador de Imágenes',
      description: 'Redimensiona imágenes online a dimensiones exactas. Ajustes preestablecidos para Instagram, YouTube, Twitter. Sin necesidad de subir archivos.',
      longDescription: 'Redimensiona tus imágenes a dimensiones exactas en píxeles. Elige entre ajustes preestablecidos para redes sociales o ingresa un ancho y alto personalizados. Bloquea la relación de aspecto para evitar distorsiones.',
      keywords: ['resize image online', 'image resizer', 'resize photo', 'instagram image size', 'youtube thumbnail size', 'image dimension changer'],
      width: 'Ancho',
      height: 'Alto',
      lockAspect: 'Relación de aspecto bloqueada',
      resizeBtn: 'Redimensionar',
      resized: 'Redimensionada',
      widthLabel: 'Ancho',
      heightLabel: 'Alto',
      lockAspectTitle: 'Bloquear relación de aspecto',
      resizedLabel: 'Redimensionada',
      formatLabel: 'Formato',
      qualityLabel: 'Calidad',
      changeImage: '← Cambiar',
      compareLabel: 'Comparar con original',
      originalLabel: 'Original',
    },
    crop: {
      title: 'Recortador de Imágenes',
      description: 'Recorta imágenes online con ajustes preestablecidos de relación de aspecto. Recorte circular, cuadrado, 16:9, 4:3 y más. Gratuito y privado.',
      longDescription: 'Recorta tus imágenes con precisión. Arrastra los controladores de selección o elige entre relaciones de aspecto preestablecidas. Vista previa en tiempo real antes de descargar.',
      keywords: ['crop image online', 'image cropper', 'crop photo', 'circle crop', 'square crop', 'image crop tool'],
      cropBtn: 'Recortar',
      free: 'Libre',
      formatLabel: 'Formato',
      changeImage: '← Cambiar',
    },
    rotate: {
      title: 'Rotar y Voltear Imagen',
      description: 'Rota imágenes 90°, 180°, 270° o voltea horizontal/verticalmente. Herramienta online gratuita, sin necesidad de subir archivos.',
      longDescription: 'Rota tus imágenes en cualquier ángulo o voltéalas horizontal/verticalmente. Todo el procesamiento es sin pérdida cuando es posible — la calidad de tu imagen se mantiene intacta.',
      keywords: ['rotate image online', 'flip image', 'rotate photo', 'mirror image', 'image rotation tool'],
      rotate90: '↻ 90°',
      rotate180: '↻ 180°',
      rotate270: '↻ 270°',
      flipH: '↔ Voltear H',
      flipV: '↕ Voltear V',
      formatLabel: 'Formato',
      changeImage: '← Cambiar',
      reset: '↺ Restablecer',
      originalLabel: 'Original',
      resultLabel: 'Resultado',
    },
    watermark: {
      title: 'Añadir Marca de Agua a Imagen',
      description: 'Añade marca de agua de texto o logotipo a imágenes online. Opacidad, posición y mosaico ajustables. Soporte por lotes. 100% privado.',
      longDescription: 'Protege tus imágenes con marcas de agua personalizadas. Añade texto o sube un logotipo. Controla la opacidad, posición, rotación y mosaico. Procesa múltiples imágenes a la vez.',
      keywords: ['add watermark to image', 'watermark image online', 'copyright watermark', 'batch watermark', 'photo watermark'],
      watermarkText: 'Texto de Marca de Agua',
      watermarkPlaceholder: 'Introduce el texto de la marca de agua',
      fontSize: 'Tamaño de Fuente',
      fontSizeLabel: 'Tamaño de Fuente',
      opacity: 'Opacidad',
      opacityLabel: 'Opacidad',
      position: 'Posición',
      positionLabel: 'Posición',
      tile: 'Mosaico',
      tileLabel: 'Mosaico',
      applyBtn: 'Aplicar',
      processing: 'Procesando...',
      downloadAll: 'Descargar Todo (ZIP)',
      downloadBtn: 'Descargar',
      imagesLoaded: 'imagen(es) cargada(s)',
      clearAll: '← Limpiar',
      changeImage: '← Cambiar',
      addLayer: 'Añadir',
      colorLabel: 'Color',
      rotationLabel: 'Rotación',
      positions: {
        topLeft: 'Superior izquierda',
        topCenter: 'Superior centro',
        topRight: 'Superior derecha',
        centerLeft: 'Centro izquierda',
        center: 'Centro',
        centerRight: 'Centro derecha',
        bottomLeft: 'Inferior izquierda',
        bottomCenter: 'Inferior centro',
        bottomRight: 'Inferior derecha',
      },
    },
    colorPalette: {
      title: 'Extractor de Paleta de Colores',
      description: 'Extrae colores dominantes de cualquier imagen. Obtén códigos HEX, RGB. Descarga la paleta como PNG o JSON. Herramienta online gratuita.',
      longDescription: 'Sube una imagen y extrae instantáneamente su paleta de colores dominantes. Obtén valores HEX y RGB exactos. Perfecto para diseñadores y desarrolladores que necesitan inspiración cromática.',
      keywords: ['color palette from image', 'extract colors from image', 'image color picker', 'color palette generator', 'dominant colors'],
      downloadPalette: 'Descargar Paleta (PNG)',
      copyHex: 'Copiar HEX',
      changeImage: '← Cambiar',
      deduplicate: 'Eliminar duplicados',
      tolerance: 'Tolerancia',
      colorsCount: 'colores',
    },
    faviconGenerator: {
      title: 'Generador de Favicons',
      description: 'Genera favicons a partir de cualquier imagen. Obtén todos los tamaños (16×16 a 512×512), archivo ICO y código HTML. Gratuito y en el navegador.',
      longDescription: 'Convierte cualquier imagen en un paquete completo de favicon. Genera todos los tamaños estándar, un archivo ICO multirresolución y etiquetas HTML listas para usar. Perfecto para desarrolladores web.',
      keywords: ['favicon generator', 'favicon maker', 'ico converter', 'website icon generator', 'png to ico'],
      generateAll: 'Generar Todos los Tamaños',
      htmlCode: 'Código HTML (copiar y pegar en &lt;head&gt;)',
      htmlCodeLabel: 'Código HTML',
      downloadAll: 'Descargar Todo (ZIP)',
      changeImage: '← Cambiar',
      dropHint: 'JPG, PNG, WebP, AVIF — hasta 50MB cada una',
    },
    screenshotBeautify: {
      title: 'Embellecedor de Capturas',
      description: 'Haz que tus capturas de pantalla se vean profesionales. Añade fondos degradados, sombras, esquinas redondeadas y marcos de dispositivo. Gratuito online.',
      longDescription: 'Transforma capturas de pantalla simples en imágenes de marketing pulidas. Añade fondos degradados, sombras sutiles, esquinas redondeadas y relleno. Perfecto para páginas de aterrizaje SaaS, capturas de la tienda de aplicaciones y publicaciones en redes sociales.',
      keywords: ['screenshot beautifier', 'screenshot mockup', 'beautify screenshot', 'screenshot editor', 'app screenshot design'],
      padding: 'Relleno',
      cornerRadius: 'Radio de Esquina',
      shadow: 'Sombra',
      background: 'Fondo',
      beautifyBtn: 'Embellecer',
      changeImage: '← Cambiar',
    },
    base64: {
      title: 'Imagen a Base64',
      description: 'Convierte imágenes a URIs de datos Base64 para incrustar en HTML/CSS. Consulta el tamaño adicional. Gratuito online, sin subidas.',
      longDescription: 'Convierte cualquier imagen a una URI de datos Base64 para incrustación en línea en HTML, CSS o JavaScript. Obtén la URI de datos, la comparación de tamaño de archivo y fragmentos de código listos para usar.',
      keywords: ['image to base64', 'base64 encoder', 'data uri generator', 'encode image to base64', 'base64 image converter'],
      copyDataUri: '📋 Copiar Data URI',
      viewSnippets: 'Ver fragmentos de código',
      overhead: 'sobretamaño',
      overheadLabel: 'Sobretamaño',
      htmlLabel: 'HTML',
      cssLabel: 'CSS',
      changeImage: '← Cambiar',
    },
    instagramGrid: {
      title: 'Creador de Cuadrícula Instagram',
      description: 'Divide fotos en cuadrículas de rompecabezas para Instagram. Diseños 3×3, 3×2, 3×1. Crea feeds impresionantes de Instagram. Gratuito y privado.',
      longDescription: 'Divide una sola imagen en una cuadrícula de rompecabezas de Instagram. Elige diseños 3×3 (9 publicaciones), 3×2 (6 publicaciones) o 3×1 (3 publicaciones). Cada mosaico se descarga individualmente, listo para publicar en secuencia para un feed de perfil sin interrupciones.',
      keywords: ['instagram grid maker', 'instagram puzzle', 'split image for instagram', 'instagram grid splitter', 'instagram carousel maker'],
      splitBtn: 'Dividir',
      postOrder: 'Publica en orden para un feed sin interrupciones',
      downloadAll: 'Descargar Todo (ZIP)',
      downloadTile: 'Descargar Mosaico',
      changeImage: '← Cambiar',
      dropHint: 'JPG, PNG, WebP — hasta 50MB cada una',
      layout3x3: 'Cuadrícula 3×3 (9 publicaciones)',
      layout3x2: 'Cuadrícula 3×2 (6 publicaciones)',
      layout3x1: 'Fila 3×1 (3 publicaciones)',
      layout2x2: 'Cuadrícula 2×2 (4 publicaciones)',
      layout2x1: 'Fila 2×1 (2 publicaciones)',
    },
    removeExif: {
      title: 'Eliminar Datos EXIF',
      description: 'Elimina metadatos de ubicación, cámara y marca de tiempo de las imágenes. Protege tu privacidad. Gratuito online, sin subidas.',
      longDescription: 'Elimina todos los metadatos EXIF de tus imágenes — ubicación GPS, modelo de cámara, marca de tiempo y más. Protege tu privacidad antes de compartir fotos online. Un clic, resultados instantáneos.',
      keywords: ['remove exif data', 'remove metadata from image', 'strip exif', 'photo privacy', 'remove location from photo'],
      removeBtn: 'Eliminar EXIF',
      removeBtnMultiple: 'Eliminar EXIF de Todas',
      processing: 'Procesando...',
      howItWorks: '🔒 Cómo funciona',
      howItWorksTitle: 'Cómo funciona',
      howItWorksDesc: 'Cuando haces clic en "Eliminar EXIF", cada imagen se redibuja en un Canvas. La exportación Canvas del navegador (toBlob) elimina automáticamente todos los metadatos — ubicación GPS, modelo de cámara, marca de tiempo y más. Los datos de píxeles permanecen idénticos.',
      stripped: 'eliminado',
      strippedLabel: 'Eliminado',
      noExifData: 'No se detectaron datos EXIF',
      noExifLabel: 'Sin datos EXIF',
      downloadBtn: 'Descargar',
      downloadAll: 'Descargar todo (ZIP)',
      clearAll: '← Limpiar',
      changeImage: '← Cambiar',
      imagesCount: '{count} imagen(es)',
    },
    collage: {
      title: 'Creador de Collages de Fotos',
      description: 'Combine varias fotos en una hermosa cuadrícula de collage. Elija entre plantillas de 2, 3, 4 o 6 imágenes. Gratis online, sin subida.',
      longDescription: 'Cree impresionantes collages de fotos directamente en su navegador. Suba múltiples imágenes, ordénelas arrastrando y soltando, y elija entre varias plantillas de cuadrícula. Ajuste el espaciado, el color de fondo y exporte como PNG, JPG o WebP. Todo el procesamiento ocurre localmente — sus imágenes nunca salen de su dispositivo.',
      keywords: ['creador de collages de fotos', 'collage de imágenes online', 'hacer collage', 'cuadrícula de fotos', 'combinar imágenes'],
      templateLabel: 'Plantilla',
      spacingLabel: 'Espaciado',
      bgColorLabel: 'Fondo',
      noImagesLabel: 'Añada imágenes para ver la vista previa',
      addImages: '+ Añadir imágenes',
      exportBtn: 'Exportar',
    },
    svgEditor: {
      title: 'Editor SVG',
      description: 'Edita archivos SVG en línea con editor de código y vista previa. Añade formas, personaliza colores, exporta como SVG o PNG. Herramienta gratuita del lado del navegador.',
      longDescription: 'Crea y edita gráficos SVG directamente en tu navegador. Usa el editor de código para ajustar tu SVG, añade formas básicas con un clic, personaliza colores y grosores de trazo, y previsualiza cambios en tiempo real. Exporta tu trabajo como SVG o PNG.',
      keywords: ['editor svg', 'editor de código svg', 'editar svg online', 'visor svg', 'svg a png', 'editor de gráficos vectoriales'],
      uploadLabel: 'Abrir SVG',
      codeEditor: 'Editor de Código',
      preview: 'Vista Previa',
      formatBtn: 'Formatear',
      fillColor: 'Relleno',
      strokeColor: 'Trazo',
      strokeWidth: 'Ancho',
      exportSvg: 'Exportar SVG',
      exportPng: 'Exportar PNG',
      width: 'Ancho',
      chars: 'caracteres',
      shapes: {
        rect: 'Rectángulo',
        circle: 'Círculo',
        line: 'Línea',
        ellipse: 'Elipse',
        path: 'Ruta',
        text: 'Texto',
        image: 'Imagen',
      },
      dragHint: 'Haz clic y arrastra elementos',
      addText: 'Añadir Texto',
      addImage: 'Añadir Imagen',
      imageLoaded: 'Imagen cargada',
      deleteSelected: 'Eliminar seleccionado',
      updateSelected: 'Actualizar',
      minify: 'Minificar',
    },
  },
  converter: {
    title: 'a',
    description: 'Convierte imágenes online gratis. 100% basado en el navegador — tus archivos nunca salen de tu dispositivo. Sin registro, sin subidas, descarga instantánea.',
    convertBtn: 'Convertir a',
    aboutTitle: 'Acerca de',
    aboutFormat: 'Acerca de {from} y {to}',
    pageTitleFormat: 'Convertidor de {from} a {to}',
    relatedConversions: 'Conversiones Relacionadas',
    allFormats: 'Todos los Formatos Soportados',
    format: {
      png: 'Portable Network Graphics — compresión sin pérdida, soporta transparencia',
      jpg: 'JPEG — compresión con pérdida, ideal para fotos',
      webp: 'Google WebP — formato moderno, con/sin pérdida, 30% más pequeño que JPEG',
      avif: 'Formato de imagen AV1 — próxima generación, 50% más pequeño que JPEG a igual calidad',
      bmp: 'Mapa de bits — formato rasterizado sin comprimir',
      gif: 'Graphics Interchange Format — soporta animación',
      svg: 'Gráficos Vectoriales Escalables — basado en XML, escalable infinitamente',
      ico: 'Formato de icono — usado para favicons, soporta múltiples tamaños',
      heic: 'HEIC/HEIF',
    },
  },
  faq: {
    free: {
      q: '¿Esta herramienta es realmente gratuita?',
      a: '¡Sí! Nuestra herramienta es completamente gratuita. Sin registro, sin tarjeta de crédito, sin cargos ocultos. Todo el procesamiento de imágenes ocurre en tu navegador.',
    },
    upload: {
      q: '¿Mis imágenes se suben a un servidor?',
      a: 'No. Cada herramienta de este sitio procesa tus imágenes completamente en tu navegador usando la API Canvas. Tus imágenes nunca salen de tu dispositivo. Esto significa sin subidas, sin servidor y privacidad total.',
    },
    formats: {
      q: '¿Qué formatos de imagen son compatibles?',
      a: 'Soportamos JPG, PNG, WebP, AVIF, BMP, GIF, SVG y más. Los formatos específicos de entrada y salida varían según la herramienta.',
    },
    batch: {
      q: '¿Puedo procesar varias imágenes a la vez?',
      a: 'Algunas herramientas admiten procesamiento por lotes. Busca la insignia "📦 Soporte por Lotes" en la página de la herramienta.',
    },
  },

  guides: {
    meta: {
      title: 'Guías y Tutoriales',
      description: 'Guías paso a paso y tutoriales para edición, conversión y optimización de imágenes.',
    },
    'how-to-compress-images': {
      title: 'Cómo Comprimir Imágenes en Línea Gratis',
      description: 'Aprende a reducir el tamaño de archivos de imagen sin perder calidad usando nuestro compresor gratuito.',
      keywords: ['comprimir imágenes gratis', 'cómo comprimir imágenes', 'reducir tamaño de imagen', 'guía de compresión', 'optimizar imágenes web'],
      content: `## Introducción

La compresión de imágenes es el proceso de reducir el tamaño de archivo de una imagen sin afectar significativamente su calidad visual. Ya sea que seas desarrollador web, blogger o alguien que comparte fotos en línea, comprimir tus imágenes puede mejorar drásticamente los tiempos de carga de tu sitio web y ahorrar espacio de almacenamiento.

## ¿Por Qué Comprimir Imágenes?

Los archivos de imagen grandes pueden ralentizar tu sitio web, consumir ancho de banda y frustrar a los visitantes. Los estudios demuestran que un segundo de retraso en el tiempo de carga de una página puede reducir las conversiones en un 7%. Al comprimir tus imágenes, puedes:

- **Mejorar la velocidad de la página** — Los archivos más pequeños cargan más rápido
- **Ahorrar ancho de banda** — Reducir los costos de transferencia de datos
- **Mejorar la experiencia del usuario** — Los visitantes permanecen más tiempo
- **Mejorar tu SEO** — Google favorece las páginas de carga rápida

## Paso 1: Sube Tu Imagen

Ve a nuestro [Compresor de Imágenes](/es/tools/compress). Haz clic en el área de carga o arrastra y suelta un archivo de imagen. Compatimos con formatos JPG, PNG, WebP, AVIF y BMP – hasta 50 MB cada uno.

Todo el procesamiento ocurre en tu navegador. Tus imágenes nunca salen de tu dispositivo, lo que garantiza una privacidad total.

## Paso 2: Ajusta la Configuración de Compresión

Una vez subida, verás la imagen original junto con los controles de compresión:

- **Formato** — Elige tu formato de salida (JPG, PNG o WebP)
- **Calidad** — Desliza entre 0 (archivo más pequeño) y 100 (mejor calidad). La vista previa se actualiza en tiempo real
- **Ancho máximo** — Establece un ancho máximo en píxeles para redimensionar la imagen durante la compresión

La herramienta muestra una comparación en vivo entre los tamaños de archivo original y comprimido, para que puedas ver exactamente cuánto espacio ahorrarás.

## Paso 3: Descarga Tu Imagen Comprimida

Cuando estés satisfecho con el resultado, haz clic en el botón **Descargar**. La imagen comprimida se guarda en tu dispositivo al instante.

Para compresión por lotes, simplemente sube varias imágenes a la vez. Puedes comprimirlas individualmente o descargarlas todas como un archivo ZIP.

## Consejos Profesionales para los Mejores Resultados

1. **Usa el formato WebP** para la mejor relación de compresión. Las imágenes WebP suelen ser 25-35% más pequeñas que JPEG con la misma calidad
2. **Reduce la calidad al 70-80%** para uso web — la diferencia visual suele ser imperceptible, pero el ahorro en tamaño de archivo es significativo
3. **Establece un ancho máximo de 1920 px** para imágenes web. La mayoría de las pantallas no necesitan dimensiones mayores
4. **Siempre previsualiza** — utiliza la comparación en vivo para asegurarte de que la calidad cumple con tus estándares

## Preguntas Frecuentes

**¿La compresión reduce la calidad de la imagen?**
La compresión con pérdida (JPG, WebP) reduce ligeramente la calidad, pero el Compresor de Imágenes te permite controlar el equilibrio entre el tamaño del archivo y la calidad. Los formatos sin pérdida como PNG se pueden comprimir sin pérdida de calidad.

**¿Cuál es la diferencia entre compresión con pérdida y sin pérdida?**
La compresión con pérdida elimina permanentemente algunos datos de la imagen para reducir el tamaño del archivo. La compresión sin pérdida reduce el tamaño del archivo sin eliminar ningún dato, pero generalmente logra ahorros menores.

**¿Puedo comprimir imágenes por lote?**
¡Sí! El Compresor de Imágenes admite el procesamiento por lotes. Sube varias imágenes y procésalas todas a la vez.`,
    },
    'how-to-convert-png-to-jpg': {
      title: 'Cómo Convertir PNG a JPG en Línea',
      description: 'Guía paso a paso para convertir imágenes PNG a formato JPG en línea.',
      keywords: ['convertir png a jpg', 'png a jpg', 'cómo convertir png a jpg', 'png a jpg gratis', 'cambiar png a jpg'],
      content: `## Introducción

Convertir imágenes PNG a formato JPG es una tarea común para diseñadores web, fotógrafos y creadores de contenido. Los archivos JPG suelen ser mucho más pequeños que los PNG, lo que los hace ideales para sitios web, archivos adjuntos de correo electrónico y redes sociales.

## PNG vs JPG: ¿Qué Formato Deberías Usar?

**PNG (Portable Network Graphics)** es mejor para:
- Imágenes que necesitan transparencia
- Capturas de pantalla
- Gráficos con texto o bordes nítidos
- Imágenes que requieren compresión sin pérdida

**JPG (JPEG)** es mejor para:
- Fotografías e imágenes complejas
- Imágenes web donde el tamaño del archivo importa
- Imágenes que no necesitan transparencia
- Redes sociales y uso compartido

## Paso 1: Ve al Convertidor

Navega a nuestro [Convertidor de PNG a JPG](/es/convert/png-to-jpg). La interfaz es limpia y sencilla – no requiere registro.

## Paso 2: Sube Tu PNG

Haz clic en el área de carga o arrastra y suelta tu archivo PNG. También puedes subir varios archivos para conversión por lotes. Los formatos de entrada compatibles incluyen PNG, JPG, WebP, AVIF y BMP.

## Paso 3: Ajusta la Configuración de Conversión

Las opciones avanzadas te permiten ajustar la salida:

- **Calidad** — Establece la calidad JPG de 1 a 100. Los valores más altos significan mejor calidad pero archivos más grandes
- **Redimensionar** — Opcionalmente redimensiona la imagen durante la conversión

## Paso 4: Descarga Tu JPG

Haz clic en **Convertir a JPG** y la herramienta procesa tu imagen al instante en tu navegador. Descarga el resultado o continúa editando.

Para conversión por lotes, sube varios PNG y conviértelos todos a la vez. Cada imagen se descarga individualmente, o puedes descargar todo como un archivo ZIP.

## Cuándo Convertir PNG a JPG

- **Rendimiento web** — Los archivos JPG son de 5 a 10 veces más pequeños que los PNG para fotos
- **Archivos adjuntos de correo** — Los archivos más pequeños se envían más rápido
- **Redes sociales** — La mayoría de las plataformas comprimen las imágenes de todos modos, por lo que comenzar con JPG ahorra tamaño
- **Comercio electrónico** — Las fotos de productos en JPG cargan más rápido en las páginas de la tienda

## Nota Importante: Transparencia

JPG no admite transparencia. Si tu PNG tiene un fondo transparente, el convertidor rellenará las áreas transparentes con blanco (u otro color de fondo que elijas). Para imágenes que requieran transparencia, quédate con PNG o usa WebP.`,
    },
    'how-to-remove-exif': {
      title: 'Cómo Eliminar Datos EXIF de Imágenes',
      description: 'Protege tu privacidad eliminando metadatos EXIF de tus fotos.',
      keywords: ['eliminar datos exif', 'quitar metadatos', 'eliminar exif', 'privacidad fotos', 'eliminar ubicación'],
      content: `## Introducción

Cada foto que tomas con una cámara digital o un teléfono inteligente contiene metadatos ocultos llamados datos EXIF. Esta información puede incluir tu ubicación (coordenadas GPS), el modelo de la cámara, la fecha y hora, e incluso el software utilizado para editar la foto. Antes de compartir imágenes en línea, es importante eliminar estos datos para proteger tu privacidad.

## ¿Qué Son los Datos EXIF?

Los datos EXIF (Exchangeable Image File Format) son metadatos incrustados en los archivos de imagen por las cámaras y teléfonos inteligentes. Normalmente contienen:

- **Información de la cámara** — Marca, modelo, lente, distancia focal
- **Configuración de disparo** — Apertura, velocidad de obturación, ISO, flash
- **Fecha y hora** — Cuándo se tomó la foto
- **Ubicación GPS** — Coordenadas de latitud y longitud
- **Software** — Software de edición utilizado
- **Miniatura** — Una pequeña imagen de vista previa

## ¿Por Qué Eliminar los Datos EXIF?

- **Protección de la privacidad** — Las coordenadas GPS revelan exactamente dónde se tomó una foto, potencialmente exponiendo tu dirección particular, lugar de trabajo o destinos de vacaciones
- **Seguridad** — Los metadatos pueden utilizarse para ingeniería social o acoso
- **Razones profesionales** — Los fotógrafos pueden querer ocultar la configuración de la cámara
- **Cumplimiento legal** — Algunas industrias requieren la eliminación de metadatos antes de compartir imágenes

## Paso 1: Sube Tu Imagen

Ve a nuestra herramienta [Eliminar Datos EXIF](/es/tools/remove-exif). Arrastra y suelta tu imagen o haz clic para examinar. Compatimos con formatos JPG, PNG, WebP y HEIC.

## Paso 2: Elimina los Datos EXIF

Haz clic en el botón **Eliminar EXIF**. La herramienta procesa tu imagen al instante en tu navegador. Una confirmación muestra cuántos metadatos se eliminaron.

## Paso 3: Descarga la Imagen Limpia

Descarga tu imagen libre de metadatos. Todos los datos EXIF han sido eliminados — sin ubicación GPS, sin información de cámara, sin marcas de tiempo.

## Cómo Funciona

Cuando haces clic en "Eliminar EXIF", la imagen se redibuja en un elemento Canvas de HTML5. La exportación del Canvas del navegador elimina automáticamente todos los metadatos. Los datos de píxeles permanecen idénticos — solo se eliminan los metadatos ocultos. Todo el procesamiento ocurre localmente en tu navegador.

## Verifica Tus Resultados

Después del procesamiento, la herramienta muestra:

- **Eliminado** — Confirma que los metadatos fueron eliminados con una comparación de tamaño de archivo
- **Sin datos EXIF** — Si la imagen no tenía datos EXIF desde el principio

## Mejores Prácticas para la Privacidad de Fotos

1. **Verifica siempre antes de compartir** — Incluso las fotos de aplicaciones de mensajería pueden contener datos EXIF
2. **Usa nuestra herramienta para limpieza por lotes** — Procesa varias imágenes a la vez
3. **Desactiva el etiquetado de ubicación** en la configuración de la cámara de tu teléfono inteligente
4. **Elimina EXIF antes de subir** a redes sociales o almacenamiento en la nube`,
    },
  },
};
export default es;
