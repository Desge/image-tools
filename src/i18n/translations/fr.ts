import type { Translations } from '../types';

const fr: Translations = {
  common: {
    siteName: 'ImageTools',
    tagline: 'Outils d\'image en ligne gratuits — 100% côté navigateur, zéro téléversement, aucune inscription.',
    privacyBadge: '🔒 100% Privé',
    noUploadBadge: '⚡ Aucun Téléversement',
    freeBadge: '🆓 Gratuit pour Toujours',
    batchBadge: '📦 Traitement par Lots',
    upload: 'Téléverser',
    download: 'Télécharger',
    processing: 'Traitement en cours...',
    loading: 'Chargement...',
    original: 'Original',
    result: 'Résultat',
    change: '← Changer',
    clear: '← Effacer',
    apply: 'Appliquer',
    copy: 'Copier',
    copied: 'Copié !',
    close: 'Fermer',
    downloadBtn: 'Télécharger',
    originalLabel: 'Original',
    resultLabel: 'Résultat',
    changeImage: '← Changer',
    clearAll: '← Effacer',
    applyBtn: 'Appliquer',
    copyBtn: '📋 Copier',
    seoTitleSuffix: 'Gratuit en ligne, sans téléchargement | ImageTools',
    seoDescription: 'Outils d\'image gratuits en ligne — compresser, convertir, redimensionner, recadrer. 100% côté navigateur, zéro téléchargement, pas d\'inscription.',
    breadcrumbTools: 'Outils',
  },
  nav: {
    home: 'Accueil',
    compress: 'Compresser',
    resize: 'Redimensionner',
    convert: 'Convertir',
    allTools: 'Tous les Outils',
    themeLight: 'Clair',
    themeDark: 'Sombre',
    themeSystem: 'Système',
  },
  home: {
    title: 'Outils d\'Image en Ligne Gratuits',
    tagline: '',
    subtitle: '100% côté navigateur. Zéro téléversement. Aucune inscription.\nCompressez, convertissez, redimensionnez, recadrez — tout dans votre navigateur, instantanément.',
    privacyLine1: '🔒 100% Privé — les fichiers ne quittent jamais votre appareil',
    privacyLine2: '⚡ Instantané — pas de téléversement, pas d\'attente',
    privacyLine3: '🆓 Gratuit pour toujours — aucune inscription requise',
    popularConversions: '🔄 Conversions de Format Populaires',
    footerText: 'Tous les outils fonctionnent entièrement dans votre navigateur grâce à l\'API Canvas HTML5. Aucune image n\'est jamais téléversée sur un serveur. Pas de pistage, pas de cookies, pas d\'entourloupes.',
    categoryEdit: '✂️ Outils d\'Édition',
    categoryConvert: '🔄 Outils de Conversion',
    categoryCompress: '📦 Outils de Compression',
    categoryGenerate: '✨ Outils de Génération',
    categoryUtility: '🔧 Outils Utilitaires',
  },
  footer: {
    alsoTry: 'Essayez aussi:',
  },
  toolPage: {
    relatedTools: 'Outils Connexes',
    allImageTools: 'Tous les Outils d\'Image',
    faqTitle: 'Questions Fréquentes',
    dropHere: 'Déposez les images ici ou cliquez pour parcourir',
    dropHint: 'JPG, PNG, WebP, AVIF, HEIC — jusqu\'à 50Mo chacun',
    uploadDifferent: '← Téléverser une image différente',
    comingSoon: 'Outil indisponible',
    comingSoonDesc: 'Cet outil n’est pas disponible dans cette version. Choisissez un outil image disponible dans la liste.',
    formatInput: 'Entrée',
    formatOutput: 'Sortie',
    quality: 'Qualité',
    maxWidth: 'Largeur Max (px)',
    compressBtn: 'Compresser',
    smaller: 'plus petit',
  },
  tools: {
    compress: {
      title: 'Compresseur d\'Images',
      description: 'Compressez des images JPG, PNG, WebP en ligne. Réduisez la taille des fichiers tout en conservant la qualité. 100% côté navigateur, zéro téléversement.',
      longDescription: 'Compressez vos images sans perte de qualité. Ajustez le niveau de compression en temps réel et voyez le résultat avant de télécharger. Tout le traitement se fait dans votre navigateur — vos images ne quittent jamais votre appareil.',
      keywords: ['compress image online', 'image compressor', 'compress jpg', 'compress png', 'reduce image size', 'optimize images for web'],
      formatLabel: 'Format',
      qualityLabel: 'Qualité',
      maxWidthLabel: 'Largeur Max (px)',
      maxWidthPlaceholder: 'ex. 1920',
      compressBtn: 'Compresser',
      compressing: 'Compression en cours...',
      smallerLabel: 'plus petit',
      originalLabel: 'Original',
      resultLabel: 'Résultat',
      uploadDifferent: '← Téléverser une image différente',
      downloadBtn: 'Télécharger',
      batchThumbnail: 'Miniature par Lot',
      downloadAll: 'Tout télécharger (ZIP)',
    },
    resize: {
      title: 'Redimensionneur d\'Images',
      description: 'Redimensionnez des images en ligne aux dimensions exactes. Paramètres prédéfinis pour Instagram, YouTube, Twitter. Aucun téléversement nécessaire.',
      longDescription: 'Redimensionnez vos images aux dimensions exactes en pixels. Choisissez parmi des paramètres prédéfinis pour les réseaux sociaux ou saisissez une largeur et une hauteur personnalisées. Verrouillez le rapport hauteur/largeur pour éviter la distorsion.',
      keywords: ['resize image online', 'image resizer', 'resize photo', 'instagram image size', 'youtube thumbnail size', 'image dimension changer'],
      width: 'Largeur',
      height: 'Hauteur',
      lockAspect: 'Rapport hauteur/largeur verrouillé',
      resizeBtn: 'Redimensionner',
      resized: 'Redimensionnée',
      widthLabel: 'Largeur',
      heightLabel: 'Hauteur',
      lockAspectTitle: 'Verrouiller le rapport hauteur/largeur',
      resizedLabel: 'Redimensionnée',
      formatLabel: 'Format',
      qualityLabel: 'Qualité',
      changeImage: '← Changer',
      compareLabel: "Comparer à l'original",
      originalLabel: 'Original',
    },
    crop: {
      title: 'Recadreur d\'Images',
      description: 'Recadrez des images en ligne avec des rapports hauteur/largeur prédéfinis. Recadrage circulaire, carré, 16:9, 4:3 et plus. Gratuit et privé.',
      longDescription: 'Recadrez vos images avec précision. Faites glisser les poignées de sélection ou choisissez parmi les rapports hauteur/largeur prédéfinis. Aperçu en temps réel avant le téléchargement.',
      keywords: ['crop image online', 'image cropper', 'crop photo', 'circle crop', 'square crop', 'image crop tool'],
      cropBtn: 'Recadrer',
      free: 'Libre',
      formatLabel: 'Format',
      changeImage: '← Changer',
    },
    rotate: {
      title: 'Rotation et Retournement d\'Image',
      description: 'Faites pivoter les images à 90°, 180°, 270° ou retournez-les horizontalement/verticalement. Outil en ligne gratuit, sans téléversement requis.',
      longDescription: 'Faites pivoter vos images à n\'importe quel angle ou retournez-les horizontalement/verticalement. Tout le traitement est sans perte lorsque c\'est possible — la qualité de votre image reste intacte.',
      keywords: ['rotate image online', 'flip image', 'rotate photo', 'mirror image', 'image rotation tool'],
      rotate90: '↻ 90°',
      rotate180: '↻ 180°',
      rotate270: '↻ 270°',
      flipH: '↔ Retourner H',
      flipV: '↕ Retourner V',
      formatLabel: 'Format',
      changeImage: '← Changer',
      reset: '↺ Réinitialiser',
      originalLabel: 'Original',
      resultLabel: 'Résultat',
    },
    watermark: {
      title: 'Ajouter un Filigrane à une Image',
      description: 'Ajoutez un filigrane texte ou logo aux images en ligne. Opacité, position et pavage réglables. Prise en charge par lots. 100% privé.',
      longDescription: 'Protégez vos images avec des filigranes personnalisés. Ajoutez du texte ou téléversez un logo. Contrôlez l\'opacité, la position, la rotation et le pavage. Traitez plusieurs images à la fois.',
      keywords: ['add watermark to image', 'watermark image online', 'copyright watermark', 'batch watermark', 'photo watermark'],
      watermarkText: 'Texte du Filigrane',
      watermarkPlaceholder: 'Saisissez le texte du filigrane',
      fontSize: 'Taille de Police',
      fontSizeLabel: 'Taille de Police',
      opacity: 'Opacité',
      opacityLabel: 'Opacité',
      position: 'Position',
      positionLabel: 'Position',
      tile: 'Pavage',
      tileLabel: 'Pavage',
      applyBtn: 'Appliquer',
      processing: 'Traitement en cours...',
      downloadAll: 'Tout Télécharger (ZIP)',
      downloadBtn: 'Télécharger',
      imagesLoaded: 'image(s) chargée(s)',
      clearAll: '← Effacer',
      changeImage: '← Changer',
      addLayer: 'Ajouter',
      colorLabel: 'Couleur',
      rotationLabel: 'Rotation',
      positions: {
        topLeft: 'En haut à gauche',
        topCenter: 'En haut au centre',
        topRight: 'En haut à droite',
        centerLeft: 'Au centre à gauche',
        center: 'Au centre',
        centerRight: 'Au centre à droite',
        bottomLeft: 'En bas à gauche',
        bottomCenter: 'En bas au centre',
        bottomRight: 'En bas à droite',
      },
    },
    colorPalette: {
      title: 'Extracteur de Palette de Couleurs',
      description: 'Extrayez les couleurs dominantes de n\'importe quelle image. Obtenez les codes HEX, RVB. Téléchargez la palette en PNG ou JSON. Outil en ligne gratuit.',
      longDescription: 'Téléversez une image et extrayez instantanément sa palette de couleurs dominantes. Obtenez des valeurs HEX et RVB exactes. Parfait pour les designers et développeurs qui ont besoin d\'inspiration chromatique.',
      keywords: ['color palette from image', 'extract colors from image', 'image color picker', 'color palette generator', 'dominant colors'],
      downloadPalette: 'Télécharger la Palette (PNG)',
      copyHex: 'Copier HEX',
      changeImage: '← Changer',
      deduplicate: 'Dédupliquer',
      tolerance: 'Tolérance',
      colorsCount: 'couleurs',
    },
    faviconGenerator: {
      title: 'Générateur de Favicons',
      description: 'Générez des favicons à partir de n\'importe quelle image. Obtenez toutes les tailles (16×16 à 512×512), fichier ICO et code HTML. Gratuit et côté navigateur.',
      longDescription: 'Convertissez n\'importe quelle image en un ensemble complet de favicon. Génère toutes les tailles standard, un fichier ICO multi-résolution et des balises HTML prêtes à l\'emploi. Parfait pour les développeurs web.',
      keywords: ['favicon generator', 'favicon maker', 'ico converter', 'website icon generator', 'png to ico'],
      generateAll: 'Générer Toutes les Tailles',
      htmlCode: 'Code HTML (copier-coller dans &lt;head&gt;)',
      htmlCodeLabel: 'Code HTML',
      downloadAll: 'Tout Télécharger (ZIP)',
      changeImage: '← Changer',
      dropHint: 'JPG, PNG, WebP, AVIF — jusqu\'à 50Mo chacun',
    },
    screenshotBeautify: {
      title: 'Embellisseur de Captures d\'Écran',
      description: 'Donnez un aspect professionnel à vos captures d\'écran. Ajoutez des fonds dégradés, des ombres, des coins arrondis et des cadres d\'appareil. Gratuit en ligne.',
      longDescription: 'Transformez de simples captures d\'écran en images marketing soignées. Ajoutez des fonds dégradés, des ombres subtiles, des coins arrondis et du remplissage. Parfait pour les pages d\'atterrissage SaaS, les captures d\'écran d\'app store et les publications sur les réseaux sociaux.',
      keywords: ['screenshot beautifier', 'screenshot mockup', 'beautify screenshot', 'screenshot editor', 'app screenshot design'],
      padding: 'Remplissage',
      cornerRadius: 'Rayon de Coin',
      shadow: 'Ombre',
      background: 'Arrière-plan',
      beautifyBtn: 'Embellir',
      changeImage: '← Changer',
    },
    base64: {
      title: 'Image vers Base64',
      description: 'Convertissez des images en URI de données Base64 pour les intégrer dans du HTML/CSS. Voir le surplus de taille. Gratuit en ligne, sans téléversement.',
      longDescription: 'Convertissez n\'importe quelle image en une URI de données Base64 pour une intégration en ligne dans du HTML, CSS ou JavaScript. Obtenez l\'URI de données, la comparaison de taille de fichier et des extraits de code prêts à l\'emploi.',
      keywords: ['image to base64', 'base64 encoder', 'data uri generator', 'encode image to base64', 'base64 image converter'],
      copyDataUri: '📋 Copier l\'URI de Données',
      viewSnippets: 'Voir les extraits de code',
      overhead: 'surplus',
      overheadLabel: 'Surplus',
      htmlLabel: 'HTML',
      cssLabel: 'CSS',
      changeImage: '← Changer',
    },
    instagramGrid: {
      title: 'Créateur de Grille Instagram',
      description: 'Divisez des photos en grilles puzzle pour Instagram. Dispositions 3×3, 3×2, 3×1. Créez des fils Instagram époustouflants. Gratuit et privé.',
      longDescription: 'Divisez une seule image en une grille puzzle Instagram. Choisissez parmi les dispositions 3×3 (9 publications), 3×2 (6 publications) ou 3×1 (3 publications). Chaque tuile se télécharge individuellement, prête à être publiée en séquence pour un fil de profil fluide.',
      keywords: ['instagram grid maker', 'instagram puzzle', 'split image for instagram', 'instagram grid splitter', 'instagram carousel maker'],
      splitBtn: 'Diviser',
      postOrder: 'Publiez dans l\'ordre pour un fil fluide',
      downloadAll: 'Tout Télécharger (ZIP)',
      downloadTile: 'Télécharger la Tuile',
      changeImage: '← Changer',
      dropHint: 'JPG, PNG, WebP — jusqu\'à 50Mo chacun',
      layout3x3: '3×3 Grille (9 publications)',
      layout3x2: '3×2 Grille (6 publications)',
      layout3x1: '3×1 Rangée (3 publications)',
      layout2x2: '2×2 Grille (4 publications)',
      layout2x1: '2×1 Rangée (2 publications)',
    },
    removeExif: {
      title: 'Supprimer les Données EXIF',
      description: 'Supprimez les métadonnées de localisation, d\'appareil photo et d\'horodatage des images. Protégez votre vie privée. Gratuit en ligne, sans téléversement.',
      longDescription: 'Supprimez toutes les métadonnées EXIF de vos images — localisation GPS, modèle d\'appareil photo, horodatage et plus encore. Protégez votre vie privée avant de partager des photos en ligne. Un clic, résultats instantanés.',
      keywords: ['remove exif data', 'remove metadata from image', 'strip exif', 'photo privacy', 'remove location from photo'],
      removeBtn: 'Supprimer l\'EXIF',
      removeBtnMultiple: 'Supprimer l\'EXIF de Toutes',
      processing: 'Traitement en cours...',
      howItWorks: '🔒 Comment ça marche',
      howItWorksTitle: 'Comment ça marche',
      howItWorksDesc: 'Lorsque vous cliquez sur "Supprimer l\'EXIF", chaque image est redessinée sur un Canvas. L\'exportation Canvas du navigateur (toBlob) supprime automatiquement toutes les métadonnées — localisation GPS, modèle d\'appareil photo, horodatage et plus encore. Les données des pixels restent identiques.',
      stripped: 'supprimé',
      strippedLabel: 'Supprimé',
      noExifData: 'Aucune donnée EXIF détectée',
      noExifLabel: 'Aucune donnée EXIF',
      downloadBtn: 'Télécharger',
      downloadAll: 'Tout télécharger (ZIP)',
      clearAll: '← Effacer',
      changeImage: '← Changer',
      imagesCount: '{count} image(s)',
    },
    collage: {
      title: 'Créeur de Collage Photo',
      description: 'Combinez plusieurs photos en une belle grille de collage. Choisissez parmi les modèles 2, 3, 4 ou 6 images. Gratuit en ligne, sans téléversement.',
      longDescription: 'Créez de superbes collages photo directement dans votre navigateur. Téléchargez plusieurs images, disposez-les par glisser-déposer et choisissez parmi plusieurs modèles de grille. Ajustez l\'espacement, la couleur d\'arrière-plan et exportez en PNG, JPG ou WebP. Tout le traitement se fait localement — vos images ne quittent jamais votre appareil.',
      keywords: ['créeur de collage photo', 'collage image en ligne', 'faire un collage', 'grille photo', 'assembler des images'],
      templateLabel: 'Modèle',
      spacingLabel: 'Espacement',
      bgColorLabel: 'Arrière-plan',
      noImagesLabel: 'Ajoutez des images pour voir l\'aperçu',
      addImages: '+ Ajouter des images',
      exportBtn: 'Exporter',
    },
    svgEditor: {
      title: 'Éditeur SVG',
      description: 'Éditez des fichiers SVG en ligne avec un éditeur de code et un aperçu. Ajoutez des formes, personnalisez les couleurs, exportez en SVG ou PNG. Outil gratuit côté navigateur.',
      longDescription: 'Créez et modifiez des graphiques SVG directement dans votre navigateur. Utilisez l\'éditeur de code pour affiner votre SVG, ajoutez des formes de base en un clic, personnalisez les couleurs et les épaisseurs de trait, et prévisualisez les modifications en temps réel. Exportez votre travail en SVG ou PNG.',
      keywords: ['éditeur svg', 'éditeur de code svg', 'modifier svg en ligne', 'visualiseur svg', 'svg vers png', 'éditeur de graphiques vectoriels'],
      uploadLabel: 'Ouvrir SVG',
      codeEditor: 'Éditeur de Code',
      preview: 'Aperçu',
      formatBtn: 'Formater',
      fillColor: 'Remplissage',
      strokeColor: 'Contour',
      strokeWidth: 'Épaisseur',
      exportSvg: 'Exporter SVG',
      exportPng: 'Exporter PNG',
      width: 'Largeur',
      chars: 'caractères',
      shapes: {
        rect: 'Rectangle',
        circle: 'Cercle',
        line: 'Ligne',
        ellipse: 'Ellipse',
        path: 'Chemin',
        text: 'Texte',
        image: 'Image',
      },
      dragHint: 'Cliquez et faites glisser les éléments',
      addText: 'Ajouter du Texte',
      addImage: 'Ajouter une Image',
      imageLoaded: 'Image chargée',
      deleteSelected: 'Supprimer la sélection',
      updateSelected: 'Mettre à jour',
      minify: 'Minifier',
    },
  },
  converter: {
    title: 'vers',
    description: 'Convertissez des images en ligne gratuitement. 100% basé sur le navigateur — vos fichiers ne quittent jamais votre appareil. Aucune inscription, aucun téléversement, téléchargement instantané.',
    convertBtn: 'Convertir en',
    aboutTitle: 'À Propos',
    aboutFormat: 'À propos de {from} et {to}',
    pageTitleFormat: 'Convertisseur {from} en {to}',
    relatedConversions: 'Conversions Connexes',
    allFormats: 'Tous les Formats Pris en Charge',
    format: {
      png: 'Portable Network Graphics — compression sans perte, prend en charge la transparence',
      jpg: 'JPEG — compression avec perte, idéal pour les photos',
      webp: 'Google WebP — format moderne, avec/sans perte, 30% plus petit que JPEG',
      avif: 'Format d\'image AV1 — nouvelle génération, 50% plus petit que JPEG à qualité égale',
      bmp: 'Bitmap — format raster non compressé',
      gif: 'Graphics Interchange Format — prend en charge l\'animation',
      svg: 'Graphiques vectoriels évolutifs — basé sur XML, évolutif à l\'infini',
      ico: 'Format d\'icône — utilisé pour les favicons, prend en charge plusieurs tailles',
      heic: 'HEIC/HEIF',
    },
  },
  faq: {
    free: {
      q: 'Cet outil est-il vraiment gratuit ?',
      a: 'Oui ! Notre outil est totalement gratuit. Aucune inscription, aucune carte de crédit, aucun frais caché. Tout le traitement d\'image se fait dans votre navigateur.',
    },
    upload: {
      q: 'Mes images sont-elles téléversées sur un serveur ?',
      a: 'Non. Chaque outil de ce site traite vos images entièrement dans votre navigateur en utilisant l\'API Canvas. Vos images ne quittent jamais votre appareil. Cela signifie pas de téléversement, pas de serveur, et une confidentialité totale.',
    },
    formats: {
      q: 'Quels formats d\'image sont pris en charge ?',
      a: 'Nous prenons en charge JPG, PNG, WebP, AVIF, BMP, GIF, SVG et plus encore. Les formats d\'entrée et de sortie spécifiques varient selon l\'outil.',
    },
    batch: {
      q: 'Puis-je traiter plusieurs images à la fois ?',
      a: 'Certains outils prennent en charge le traitement par lots. Cherchez le badge "📦 Traitement par Lots" sur la page de l\'outil.',
    },
  },

  guides: {
    meta: {
      title: 'Guides et Tutoriels',
      description: 'Guides pas à pas et tutoriels pour l\'édition, la conversion et l\'optimisation d\'images.',
    },
    'how-to-compress-images': {
      title: 'Comment Compresser des Images en Ligne Gratuitement',
      description: 'Apprenez à réduire la taille des fichiers image sans perte de qualité.',
      keywords: ['compresser images gratuit', 'compresser une image', 'réduire taille image', 'guide compression', 'optimiser images web'],
      content: `## Introduction

La compression d'images est le processus qui consiste à réduire la taille d'un fichier image sans affecter significativement sa qualité visuelle. Que vous soyez développeur web, blogueur ou simplement quelqu'un qui partage des photos en ligne, compresser vos images peut considérablement améliorer les temps de chargement de votre site et économiser de l'espace de stockage.

## Pourquoi Compresser les Images ?

Les fichiers image volumineux peuvent ralentir votre site web, consommer de la bande passante et frustrer les visiteurs. Des études montrent qu'une seconde de retard dans le temps de chargement d'une page peut réduire les conversions de 7 %. En compressant vos images, vous pouvez :

- **Améliorer la vitesse de la page** — Les fichiers plus petits chargent plus rapidement
- **Économiser de la bande passante** — Réduire les coûts de transfert de données
- **Améliorer l'expérience utilisateur** — Les visiteurs restent plus longtemps
- **Améliorer votre SEO** — Google favorise les pages à chargement rapide

## Étape 1 : Téléchargez Votre Image

Rendez-vous sur notre [Compresseur d'Images](/fr/tools/compress). Cliquez sur la zone de téléchargement ou glissez-déposez un fichier image. Nous prenons en charge les formats JPG, PNG, WebP, AVIF et BMP – jusqu'à 50 Mo chacun.

Tout le traitement s'effectue dans votre navigateur. Vos images ne quittent jamais votre appareil, garantissant une confidentialité totale.

## Étape 2 : Ajustez les Paramètres de Compression

Une fois téléchargée, vous verrez l'image originale ainsi que les contrôles de compression :

- **Format** — Choisissez votre format de sortie (JPG, PNG ou WebP)
- **Qualité** — Faites glisser entre 0 (fichier le plus petit) et 100 (meilleure qualité). L'aperçu se met à jour en temps réel
- **Largeur maximale** — Définissez une largeur maximale en pixels pour redimensionner l'image pendant la compression

L'outil affiche une comparaison en direct entre les tailles de fichier originale et compressée, afin que vous puissiez voir exactement combien d'espace vous économiserez.

## Étape 3 : Téléchargez Votre Image Comprimée

Lorsque le résultat vous convient, cliquez sur le bouton **Télécharger**. L'image compressée est sauvegardée instantanément sur votre appareil.

Pour la compression par lots, téléchargez simplement plusieurs images à la fois. Vous pouvez les compresser individuellement ou toutes les télécharger sous forme de fichier ZIP.

## Conseils de Pro pour les Meilleurs Résultats

1. **Utilisez le format WebP** pour le meilleur rapport de compression. Les images WebP sont généralement 25 à 35 % plus petites que le JPEG à qualité égale
2. **Abaissez la qualité à 70-80 %** pour une utilisation web — la différence visuelle est souvent imperceptible, mais l'économie de taille de fichier est significative
3. **Définissez une largeur maximale de 1920 px** pour les images web. La plupart des écrans n'ont pas besoin de dimensions plus grandes
4. **Prévisualisez toujours** — utilisez la comparaison en direct pour vous assurer que la qualité répond à vos normes

## Foire Aux Questions

**La compression réduit-elle la qualité de l'image ?**
La compression avec perte (JPG, WebP) réduit légèrement la qualité, mais le Compresseur d'Images vous permet de contrôler l'équilibre entre la taille du fichier et la qualité. Les formats sans perte comme le PNG peuvent être compressés sans aucune perte de qualité.

**Quelle est la différence entre la compression avec perte et sans perte ?**
La compression avec perte supprime définitivement certaines données de l'image pour réduire la taille du fichier. La compression sans perte réduit la taille du fichier sans supprimer aucune donnée, mais permet généralement des économies moindres.

**Puis-je compresser des images en lot ?**
Oui ! Le Compresseur d'Images prend en charge le traitement par lots. Téléchargez plusieurs images et traitez-les toutes en une seule fois.`,
    },
    'how-to-convert-png-to-jpg': {
      title: 'Comment Convertir PNG en JPG en Ligne',
      description: 'Guide étape par étape pour convertir des images PNG au format JPG en ligne.',
      keywords: ['convertir png en jpg', 'png en jpg', 'comment convertir png en jpg', 'png jpg gratuit', 'transformer png en jpg'],
      content: `## Introduction

Convertir des images PNG au format JPG est une tâche courante pour les concepteurs web, les photographes et les créateurs de contenu. Les fichiers JPG sont généralement beaucoup plus petits que les PNG, ce qui les rend idéaux pour les sites web, les pièces jointes et les réseaux sociaux.

## PNG vs JPG : Quel Format Utiliser ?

**Le PNG (Portable Network Graphics)** est idéal pour :
- Les images nécessitant de la transparence
- Les captures d'écran
- Les graphiques avec du texte ou des bords nets
- Les images nécessitant une compression sans perte

**Le JPG (JPEG)** est idéal pour :
- Les photographies et images complexes
- Les images web où la taille du fichier compte
- Les images qui n'ont pas besoin de transparence
- Les réseaux sociaux et le partage

## Étape 1 : Rendez-vous sur le Convertisseur

Accédez à notre [Convertisseur PNG en JPG](/fr/convert/png-to-jpg). L'interface est propre et simple — aucune inscription requise.

## Étape 2 : Téléchargez Votre PNG

Cliquez sur la zone de téléchargement ou glissez-déposez votre fichier PNG. Vous pouvez également télécharger plusieurs fichiers pour une conversion par lots. Les formats d'entrée pris en charge incluent PNG, JPG, WebP, AVIF et BMP.

## Étape 3 : Ajustez les Paramètres de Conversion

Les options avancées vous permettent d'affiner la sortie :

- **Qualité** — Définissez la qualité JPG de 1 à 100. Des valeurs plus élevées signifient une meilleure qualité mais des fichiers plus volumineux
- **Redimensionner** — Redimensionnez éventuellement l'image pendant la conversion

## Étape 4 : Téléchargez Votre JPG

Cliquez sur **Convertir en JPG** et l'outil traite votre image instantanément dans votre navigateur. Téléchargez le résultat ou continuez à éditer.

Pour la conversion par lots, téléchargez plusieurs PNG et convertissez-les tous à la fois. Chaque image se télécharge individuellement, ou vous pouvez tout télécharger sous forme de fichier ZIP.

## Quand Convertir le PNG en JPG

- **Performance web** — Les fichiers JPG sont 5 à 10 fois plus petits que les PNG pour les photos
- **Pièces jointes** — Les fichiers plus petits s'envoient plus rapidement
- **Réseaux sociaux** — La plupart des plateformes compressent de toute façon les images, donc commencer avec du JPG économise de la taille
- **E-commerce** — Les photos de produits en JPG chargent plus rapidement sur les pages de vente

## Note Importante : Transparence

Le JPG ne prend pas en charge la transparence. Si votre PNG a un fond transparent, le convertisseur remplira les zones transparentes de blanc (ou d'une autre couleur de fond de votre choix). Pour les images nécessitant de la transparence, utilisez le PNG ou le WebP.`,
    },
    'how-to-remove-exif': {
      title: 'Comment Supprimer les Données EXIF des Images',
      description: 'Protégez votre vie privée en supprimant les métadonnées EXIF de vos photos.',
      keywords: ['supprimer données exif', 'enlever métadonnées', 'supprimer exif', 'vie privée photo', 'supprimer localisation'],
      content: `## Introduction

Chaque photo que vous prenez avec un appareil photo numérique ou un smartphone contient des métadonnées cachées appelées données EXIF. Ces informations peuvent inclure votre position (coordonnées GPS), le modèle de l'appareil photo, la date et l'heure, et même le logiciel utilisé pour éditer la photo. Avant de partager des images en ligne, il est important de supprimer ces données pour protéger votre vie privée.

## Que Sont les Données EXIF ?

Les données EXIF (Exchangeable Image File Format) sont des métadonnées intégrées dans les fichiers image par les appareils photo et les smartphones. Elles contiennent généralement :

- **Informations sur l'appareil** — Marque, modèle, objectif, focale
- **Réglages de prise de vue** — Ouverture, vitesse d'obturation, ISO, flash
- **Date et heure** — Quand la photo a été prise
- **Localisation GPS** — Coordonnées de latitude et longitude
- **Logiciel** — Logiciel de retouche utilisé
- **Vignette** — Une petite image de prévisualisation

## Pourquoi Supprimer les Données EXIF ?

- **Protection de la vie privée** — Les coordonnées GPS révèlent exactement où une photo a été prise, exposant potentiellement votre adresse personnelle, votre lieu de travail ou vos destinations de vacances
- **Sécurité** — Les métadonnées peuvent être utilisées pour l'ingénierie sociale ou le harcèlement
- **Raisons professionnelles** — Les photographes peuvent vouloir cacher les réglages de l'appareil
- **Conformité légale** — Certaines industries exigent la suppression des métadonnées avant le partage d'images

## Étape 1 : Téléchargez Votre Image

Rendez-vous sur notre outil [Supprimer les données EXIF](/fr/tools/remove-exif). Glissez-déposez votre image ou cliquez pour parcourir. Nous prenons en charge les formats JPG, PNG, WebP et HEIC.

## Étape 2 : Supprimez les Données EXIF

Cliquez sur le bouton **Supprimer EXIF**. L'outil traite votre image instantanément dans votre navigateur. Une confirmation indique la quantité de métadonnées supprimées.

## Étape 3 : Téléchargez l'Image Nettoyée

Téléchargez votre image sans métadonnées. Toutes les données EXIF ont été supprimées — aucune localisation GPS, aucune information sur l'appareil, aucun horodatage.

## Comment Ça Fonctionne

Lorsque vous cliquez sur « Supprimer EXIF », l'image est redessinée sur un élément Canvas HTML5. L'exportation Canvas du navigateur supprime automatiquement toutes les métadonnées. Les données de pixels restent identiques — seules les métadonnées cachées sont supprimées. Tout le traitement s'effectue localement dans votre navigateur.

## Vérifiez Vos Résultats

Après le traitement, l'outil affiche :

- **Supprimé** — Confirme que les métadonnées ont été supprimées avec une comparaison de taille de fichier
- **Aucune donnée EXIF** — Si l'image n'avait pas de données EXIF au départ

## Meilleures Pratiques pour la Confidentialité des Photos

1. **Vérifiez toujours avant de partager** — Même les photos provenant d'applications de messagerie peuvent contenir des données EXIF
2. **Utilisez notre outil pour le nettoyage par lots** — Traitez plusieurs images à la fois
3. **Désactivez le géomarquage** dans les paramètres de l'appareil photo de votre smartphone
4. **Supprimez les EXIF avant de télécharger** sur les réseaux sociaux ou le stockage cloud`,
    },
  },
};
export default fr;
