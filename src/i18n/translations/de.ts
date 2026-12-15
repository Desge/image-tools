import type { Translations } from '../types';

const de: Translations = {
  common: {
    siteName: 'ImageTools',
    tagline: 'Kostenlose Online-Bildwerkzeuge — 100% browserbasiert, kein Hochladen, keine Anmeldung.',
    privacyBadge: '🔒 100% Privat',
    noUploadBadge: '⚡ Kein Hochladen',
    freeBadge: '🆓 Für Immer Kostenlos',
    batchBadge: '📦 Stapelverarbeitung',
    upload: 'Hochladen',
    download: 'Herunterladen',
    processing: 'Verarbeitung...',
    loading: 'Wird geladen...',
    original: 'Original',
    result: 'Ergebnis',
    change: '← Ändern',
    clear: '← Löschen',
    apply: 'Anwenden',
    copy: 'Kopieren',
    copied: 'Kopiert!',
    close: 'Schließen',
    downloadBtn: 'Herunterladen',
    originalLabel: 'Original',
    resultLabel: 'Ergebnis',
    changeImage: '← Ändern',
    clearAll: '← Löschen',
    applyBtn: 'Anwenden',
    copyBtn: '📋 Kopieren',
    seoTitleSuffix: 'Kostenlos online, kein Upload | ImageTools',
    seoDescription: 'Kostenlose Online-Bildtools — komprimieren, konvertieren, skalieren, zuschneiden. 100% browserbasiert, kein Upload, keine Anmeldung.',
    breadcrumbTools: 'Werkzeuge',
  },
  nav: {
    home: 'Startseite',
    compress: 'Komprimieren',
    resize: 'Größe ändern',
    convert: 'Konvertieren',
    allTools: 'Alle Werkzeuge',
    themeLight: 'Hell',
    themeDark: 'Dunkel',
    themeSystem: 'System',
  },
  home: {
    title: 'Kostenlose Online-Bildwerkzeuge',
    tagline: '',
    subtitle: '100% browserbasiert. Kein Hochladen. Keine Anmeldung.\nKomprimieren, konvertieren, größe ändern, zuschneiden — alles in Ihrem Browser, sofort.',
    privacyLine1: '🔒 100% Privat — Dateien verlassen nie Ihr Gerät',
    privacyLine2: '⚡ Sofortig — kein Hochladen, kein Warten',
    privacyLine3: '🆓 Für immer kostenlos — keine Anmeldung erforderlich',
    popularConversions: '🔄 Beliebte Formatkonvertierungen',
    footerText: 'Alle Werkzeuge laufen vollständig in Ihrem Browser unter Verwendung der HTML5 Canvas API. Es werden niemals Bilder auf einen Server hochgeladen. Kein Tracking, keine Cookies, kein Unsinn.',
    categoryEdit: '✂️ Bearbeitungswerkzeuge',
    categoryConvert: '🔄 Konvertierungswerkzeuge',
    categoryCompress: '📦 Komprimierungswerkzeuge',
    categoryGenerate: '✨ Generierungswerkzeuge',
    categoryUtility: '🔧 Dienstprogramme',
  },
  footer: {
    alsoTry: 'Auch probieren:',
  },
  toolPage: {
    relatedTools: 'Verwandte Werkzeuge',
    allImageTools: 'Alle Bildwerkzeuge',
    faqTitle: 'Häufig gestellte Fragen',
    dropHere: 'Bilder hier ablegen oder klicken zum Durchsuchen',
    dropHint: 'JPG, PNG, WebP, AVIF, HEIC — bis zu 50MB pro Datei',
    uploadDifferent: '← Ein anderes Bild hochladen',
    comingSoon: 'Werkzeug nicht verfügbar',
    comingSoonDesc: 'Dieses Werkzeug ist in dieser Version nicht verfügbar. Wählen Sie ein verfügbares Bildwerkzeug aus der Liste.',
    formatInput: 'Eingabe',
    formatOutput: 'Ausgabe',
    quality: 'Qualität',
    maxWidth: 'Maximale Breite (px)',
    compressBtn: 'Komprimieren',
    smaller: 'kleiner',
  },
  tools: {
    compress: {
      title: 'Bildkomprimierer',
      description: 'Komprimieren Sie JPG-, PNG-, WebP-Bilder online. Reduzieren Sie die Dateigröße bei gleichbleibender Qualität. 100% browserbasiert, kein Hochladen.',
      longDescription: 'Komprimieren Sie Ihre Bilder ohne Qualitätsverlust. Passen Sie die Komprimierungsstufe in Echtzeit an und sehen Sie das Ergebnis vor dem Herunterladen. Die gesamte Verarbeitung erfolgt in Ihrem Browser — Ihre Bilder verlassen nie Ihr Gerät.',
      keywords: ['compress image online', 'image compressor', 'compress jpg', 'compress png', 'reduce image size', 'optimize images for web'],
      formatLabel: 'Format',
      qualityLabel: 'Qualität',
      maxWidthLabel: 'Maximale Breite (px)',
      maxWidthPlaceholder: 'z.B. 1920',
      compressBtn: 'Komprimieren',
      compressing: 'Komprimieren...',
      smallerLabel: 'kleiner',
      originalLabel: 'Original',
      resultLabel: 'Ergebnis',
      uploadDifferent: '← Ein anderes Bild hochladen',
      downloadBtn: 'Herunterladen',
      batchThumbnail: 'Stapel-Vorschaubild',
      downloadAll: 'Alle herunterladen (ZIP)',
    },
    resize: {
      title: 'Bildgrößenänderung',
      description: 'Ändern Sie die Größe von Bildern online auf exakte Maße. Voreinstellungen für soziale Medien wie Instagram, YouTube, Twitter. Kein Hochladen nötig.',
      longDescription: 'Ändern Sie die Größe Ihrer Bilder auf exakte Pixelmaße. Wählen Sie aus Voreinstellungen für soziale Medien oder geben Sie benutzerdefinierte Breite und Höhe ein. Sperren Sie das Seitenverhältnis, um Verzerrungen zu vermeiden.',
      keywords: ['resize image online', 'image resizer', 'resize photo', 'instagram image size', 'youtube thumbnail size', 'image dimension changer'],
      width: 'Breite',
      height: 'Höhe',
      lockAspect: 'Seitenverhältnis gesperrt',
      resizeBtn: 'Größe ändern',
      resized: 'Größe geändert',
      widthLabel: 'Breite',
      heightLabel: 'Höhe',
      lockAspectTitle: 'Seitenverhältnis sperren',
      resizedLabel: 'Größe geändert',
      formatLabel: 'Format',
      qualityLabel: 'Qualität',
      changeImage: '← Ändern',
      compareLabel: 'Mit Original vergleichen',
      originalLabel: 'Original',
    },
    crop: {
      title: 'Bildzuschneider',
      description: 'Schneiden Sie Bilder online mit Seitenverhältnis-Voreinstellungen zu. Kreisausschnitt, Quadrat, 16:9, 4:3 und mehr. Kostenlos & privat.',
      longDescription: 'Schneiden Sie Ihre Bilder präzise zu. Ziehen Sie die Auswahlgriffe oder wählen Sie aus voreingestellten Seitenverhältnissen. Vorschau in Echtzeit vor dem Herunterladen.',
      keywords: ['crop image online', 'image cropper', 'crop photo', 'circle crop', 'square crop', 'image crop tool'],
      cropBtn: 'Zuschneiden',
      free: 'Frei',
      formatLabel: 'Format',
      changeImage: '← Ändern',
    },
    rotate: {
      title: 'Bild drehen & spiegeln',
      description: 'Drehen Sie Bilder um 90°, 180°, 270° oder spiegeln Sie sie horizontal/vertikal. Kostenloses Online-Werkzeug, kein Hochladen erforderlich.',
      longDescription: 'Drehen Sie Ihre Bilder in jedem beliebigen Winkel oder spiegeln Sie sie horizontal/vertikal. Die Verarbeitung erfolgt nach Möglichkeit verlustfrei — die Bildqualität bleibt erhalten.',
      keywords: ['rotate image online', 'flip image', 'rotate photo', 'mirror image', 'image rotation tool'],
      rotate90: '↻ 90°',
      rotate180: '↻ 180°',
      rotate270: '↻ 270°',
      flipH: '↔ Horizontal spiegeln',
      flipV: '↕ Vertikal spiegeln',
      formatLabel: 'Format',
      changeImage: '← Ändern',
      reset: '↺ Zurücksetzen',
      originalLabel: 'Original',
      resultLabel: 'Ergebnis',
    },
    watermark: {
      title: 'Wasserzeichen zu Bild hinzufügen',
      description: 'Fügen Sie Text- oder Logo-Wasserzeichen zu Bildern online hinzu. Einstellbare Deckkraft, Position und Kachelung. Stapelverarbeitung. 100% privat.',
      longDescription: 'Schützen Sie Ihre Bilder mit benutzerdefinierten Wasserzeichen. Fügen Sie Text hinzu oder laden Sie ein Logo hoch. Kontrollieren Sie Deckkraft, Position, Drehung und Kachelung. Verarbeiten Sie mehrere Bilder gleichzeitig.',
      keywords: ['add watermark to image', 'watermark image online', 'copyright watermark', 'batch watermark', 'photo watermark'],
      watermarkText: 'Wasserzeichentext',
      watermarkPlaceholder: 'Geben Sie den Wasserzeichentext ein',
      fontSize: 'Schriftgröße',
      fontSizeLabel: 'Schriftgröße',
      opacity: 'Deckkraft',
      opacityLabel: 'Deckkraft',
      position: 'Position',
      positionLabel: 'Position',
      tile: 'Kacheln',
      tileLabel: 'Kacheln',
      applyBtn: 'Anwenden',
      processing: 'Verarbeitung...',
      downloadAll: 'Alle herunterladen (ZIP)',
      downloadBtn: 'Herunterladen',
      imagesLoaded: 'Bild(er) geladen',
      clearAll: '← Löschen',
      changeImage: '← Ändern',
      addLayer: 'Hinzufügen',
      colorLabel: 'Farbe',
      rotationLabel: 'Drehung',
      positions: {
        topLeft: 'Oben links',
        topCenter: 'Oben Mitte',
        topRight: 'Oben rechts',
        centerLeft: 'Mitte links',
        center: 'Mitte',
        centerRight: 'Mitte rechts',
        bottomLeft: 'Unten links',
        bottomCenter: 'Unten Mitte',
        bottomRight: 'Unten rechts',
      },
    },
    colorPalette: {
      title: 'Farbpaletten-Extraktor',
      description: 'Extrahieren Sie dominante Farben aus jedem Bild. Erhalten Sie HEX-, RGB-Codes. Laden Sie die Palette als PNG oder JSON herunter. Kostenloses Online-Werkzeug.',
      longDescription: 'Laden Sie ein Bild hoch und extrahieren Sie sofort dessen dominante Farbpalette. Erhalten Sie exakte HEX- und RGB-Werte. Perfekt für Designer und Entwickler, die Farbinspiration benötigen.',
      keywords: ['color palette from image', 'extract colors from image', 'image color picker', 'color palette generator', 'dominant colors'],
      downloadPalette: 'Palette herunterladen (PNG)',
      copyHex: 'HEX kopieren',
      changeImage: '← Ändern',
      deduplicate: 'Duplikate entfernen',
      tolerance: 'Toleranz',
      colorsCount: 'Farben',
    },
    faviconGenerator: {
      title: 'Favicon-Generator',
      description: 'Generieren Sie Favicons aus jedem Bild. Erhalten Sie alle Größen (16×16 bis 512×512), ICO-Datei und HTML-Code. Kostenlos & browserbasiert.',
      longDescription: 'Verwandeln Sie jedes Bild in ein komplettes Favicon-Paket. Generiert alle Standardgrößen, eine multi-auflösende ICO-Datei und gebrauchsfertige HTML-Link-Tags. Perfekt für Webentwickler.',
      keywords: ['favicon generator', 'favicon maker', 'ico converter', 'website icon generator', 'png to ico'],
      generateAll: 'Alle Größen generieren',
      htmlCode: 'HTML-Code (in &lt;head&gt; kopieren)',
      htmlCodeLabel: 'HTML-Code',
      downloadAll: 'Alle herunterladen (ZIP)',
      changeImage: '← Ändern',
      dropHint: 'JPG, PNG, WebP, AVIF — bis zu 50MB pro Datei',
    },
    screenshotBeautify: {
      title: 'Screenshot-Verschönerer',
      description: 'Lassen Sie Screenshots professionell aussehen. Fügen Sie Hintergrundverläufe, Schatten, abgerundete Ecken und Geräterahmen hinzu. Kostenlos online.',
      longDescription: 'Verwandeln Sie einfache Screenshots in polierte Marketingbilder. Fügen Sie Verlaufshintergründe, subtile Schatten, abgerundete Ecken und Innenabstände hinzu. Perfekt für SaaS-Landingpages, App-Store-Screenshots und Social-Media-Beiträge.',
      keywords: ['screenshot beautifier', 'screenshot mockup', 'beautify screenshot', 'screenshot editor', 'app screenshot design'],
      padding: 'Innenabstand',
      cornerRadius: 'Eckenradius',
      shadow: 'Schatten',
      background: 'Hintergrund',
      beautifyBtn: 'Verschönern',
      changeImage: '← Ändern',
    },
    base64: {
      title: 'Bild zu Base64',
      description: 'Konvertieren Sie Bilder in Base64-Daten-URIs zur Einbettung in HTML/CSS. Sehen Sie den Größenaufschlag. Kostenlos online, kein Hochladen.',
      longDescription: 'Konvertieren Sie jedes Bild in eine Base64-Daten-URI zur Inline-Einbettung in HTML, CSS oder JavaScript. Erhalten Sie die Daten-URI, Dateigrößenvergleich und gebrauchsfertige Code-Snippets.',
      keywords: ['image to base64', 'base64 encoder', 'data uri generator', 'encode image to base64', 'base64 image converter'],
      copyDataUri: '📋 Daten-URI kopieren',
      viewSnippets: 'Code-Snippets anzeigen',
      overhead: 'Aufschlag',
      overheadLabel: 'Aufschlag',
      htmlLabel: 'HTML',
      cssLabel: 'CSS',
      changeImage: '← Ändern',
    },
    instagramGrid: {
      title: 'Instagram-Grid-Ersteller',
      description: 'Teilen Sie Fotos in Instagram-Puzzle-Gitter auf. 3×3-, 3×2-, 3×1-Layouts. Erstellen Sie beeindruckende Instagram-Feeds. Kostenlos & privat.',
      longDescription: 'Teilen Sie ein einzelnes Bild in ein Instagram-Puzzle-Gitter auf. Wählen Sie 3×3 (9 Beiträge), 3×2 (6 Beiträge) oder 3×1 (3 Beiträge) Layouts. Jede Kachel wird einzeln heruntergeladen, bereit zur sequenziellen Veröffentlichung für einen nahtlosen Profil-Feed.',
      keywords: ['instagram grid maker', 'instagram puzzle', 'split image for instagram', 'instagram grid splitter', 'instagram carousel maker'],
      splitBtn: 'Aufteilen',
      postOrder: 'In Reihenfolge für einen nahtlosen Feed veröffentlichen',
      downloadAll: 'Alle herunterladen (ZIP)',
      downloadTile: 'Kachel herunterladen',
      changeImage: '← Ändern',
      dropHint: 'JPG, PNG, WebP — bis zu 50MB pro Datei',
      layout3x3: '3×3 Raster (9 Beiträge)',
      layout3x2: '3×2 Raster (6 Beiträge)',
      layout3x1: '3×1 Reihe (3 Beiträge)',
      layout2x2: '2×2 Raster (4 Beiträge)',
      layout2x1: '2×1 Reihe (2 Beiträge)',
    },
    removeExif: {
      title: 'EXIF-Daten entfernen',
      description: 'Entfernen Sie Standort-, Kamera- und Zeitstempel-Metadaten aus Bildern. Schützen Sie Ihre Privatsphäre. Kostenlos online, kein Hochladen.',
      longDescription: 'Entfernen Sie alle EXIF-Metadaten aus Ihren Bildern — GPS-Standort, Kameramodell, Zeitstempel und mehr. Schützen Sie Ihre Privatsphäre vor dem Teilen von Fotos online. Ein Klick, sofortige Ergebnisse.',
      keywords: ['remove exif data', 'remove metadata from image', 'strip exif', 'photo privacy', 'remove location from photo'],
      removeBtn: 'EXIF entfernen',
      removeBtnMultiple: 'EXIF von Allen entfernen',
      processing: 'Verarbeitung...',
      howItWorks: '🔒 So funktioniert es',
      howItWorksTitle: 'So funktioniert es',
      howItWorksDesc: 'Wenn Sie auf "EXIF entfernen" klicken, wird jedes Bild auf einer Canvas neu gezeichnet. Der Canvas-Export des Browsers (toBlob) entfernt automatisch alle Metadaten — GPS-Standort, Kameramodell, Zeitstempel und mehr. Die Pixeldaten bleiben identisch.',
      stripped: 'entfernt',
      strippedLabel: 'Entfernt',
      noExifData: 'Keine EXIF-Daten erkannt',
      noExifLabel: 'Keine EXIF-Daten',
      downloadBtn: 'Herunterladen',
      downloadAll: 'Alle herunterladen (ZIP)',
      clearAll: '← Löschen',
      changeImage: '← Ändern',
      imagesCount: '{count} Bild(er)',
    },
    collage: {
      title: 'Foto-Collage-Ersteller',
      description: 'Kombinieren Sie mehrere Fotos zu einem schönen Collage-Raster. Wählen Sie aus 2, 3, 4 oder 6 Bildvorlagen. Kostenlos online, kein Upload.',
      longDescription: 'Erstellen Sie atemberaubende Fotocollagen direkt in Ihrem Browser. Laden Sie mehrere Bilder hoch, ordnen Sie sie per Drag & Drop an und wählen Sie aus mehreren Rastervorlagen. Passen Sie Abstand, Hintergrundfarbe an und exportieren Sie als PNG, JPG oder WebP. Die gesamte Verarbeitung erfolgt lokal — Ihre Bilder verlassen niemals Ihr Gerät.',
      keywords: ['fotocollage ersteller', 'bildcollage online', 'collage maker', 'fotoraster', 'bilder zusammenfügen'],
      templateLabel: 'Vorlage',
      spacingLabel: 'Abstand',
      bgColorLabel: 'Hintergrund',
      noImagesLabel: 'Fügen Sie Bilder hinzu, um eine Vorschau zu sehen',
      addImages: '+ Bilder hinzufügen',
      exportBtn: 'Exportieren',
    },
    svgEditor: {
      title: 'SVG-Editor',
      description: 'Bearbeiten Sie SVG-Dateien online mit Code-Editor und Vorschau. Fügen Sie Formen hinzu, passen Sie Farben an, exportieren Sie als SVG oder PNG. Kostenloses browserbasiertes Tool.',
      longDescription: 'Erstellen und bearbeiten Sie SVG-Grafiken direkt in Ihrem Browser. Nutzen Sie den Code-Editor, um Ihr SVG zu verfeinern, fügen Sie mit einem Klick grundlegende Formen hinzu, passen Sie Farben und Strichstärken an und sehen Sie Änderungen in Echtzeit. Exportieren Sie Ihre Arbeit als SVG oder PNG.',
      keywords: ['svg-editor', 'svg-code-editor', 'svg online bearbeiten', 'svg-viewer', 'svg zu png', 'vektorgrafik-editor'],
      uploadLabel: 'SVG öffnen',
      codeEditor: 'Code-Editor',
      preview: 'Vorschau',
      formatBtn: 'Formatieren',
      fillColor: 'Füllung',
      strokeColor: 'Strich',
      strokeWidth: 'Breite',
      exportSvg: 'SVG exportieren',
      exportPng: 'PNG exportieren',
      width: 'Breite',
      chars: 'Zeichen',
      shapes: {
        rect: 'Rechteck',
        circle: 'Kreis',
        line: 'Linie',
        ellipse: 'Ellipse',
        path: 'Pfad',
        text: 'Text',
        image: 'Bild',
      },
      dragHint: 'Elemente klicken und ziehen',
      addText: 'Text hinzufügen',
      addImage: 'Bild hinzufügen',
      imageLoaded: 'Bild geladen',
      deleteSelected: 'Auswahl löschen',
      updateSelected: 'Aktualisieren',
      minify: 'Minimieren',
    },
  },
  converter: {
    title: 'zu',
    description: 'Konvertieren Sie Bilder online kostenlos. 100% browserbasiert — Ihre Dateien verlassen nie Ihr Gerät. Keine Anmeldung, kein Hochladen, sofortiger Download.',
    convertBtn: 'Konvertieren zu',
    aboutTitle: 'Über',
    aboutFormat: 'Über {from} und {to}',
    pageTitleFormat: '{from} zu {to} Konverter',
    relatedConversions: 'Verwandte Konvertierungen',
    allFormats: 'Alle unterstützten Formate',
    format: {
      png: 'Portable Network Graphics — verlustfreie Komprimierung, unterstützt Transparenz',
      jpg: 'JPEG — verlustbehaftete Komprimierung, am besten für Fotos',
      webp: 'Google WebP — modernes Format, verlustbehaftet + verlustfrei, 30% kleiner als JPEG',
      avif: 'AV1-Bildformat — der nächste Schritt, 50% kleiner als JPEG bei gleicher Qualität',
      bmp: 'Bitmap — unkomprimiertes Rasterformat',
      gif: 'Graphics Interchange Format — unterstützt Animationen',
      svg: 'Skalierbare Vektorgrafiken — XML-basiert, unendlich skalierbar',
      ico: 'Symbolformat — wird für Favicons verwendet, unterstützt mehrere Größen',
      heic: 'HEIC/HEIF',
    },
  },
  faq: {
    free: {
      q: 'Ist dieses Werkzeug wirklich kostenlos?',
      a: 'Ja! Unser Werkzeug ist völlig kostenlos nutzbar. Keine Anmeldung, keine Kreditkarte, keine versteckten Gebühren. Die gesamte Bildverarbeitung erfolgt in Ihrem Browser.',
    },
    upload: {
      q: 'Werden meine Bilder auf einen Server hochgeladen?',
      a: 'Nein. Jedes Werkzeug auf dieser Seite verarbeitet Ihre Bilder vollständig in Ihrem Browser mithilfe der Canvas-API. Ihre Bilder verlassen nie Ihr Gerät. Das bedeutet kein Hochladen, kein Server und absolute Privatsphäre.',
    },
    formats: {
      q: 'Welche Bildformate werden unterstützt?',
      a: 'Wir unterstützen JPG, PNG, WebP, AVIF, BMP, GIF, SVG und mehr. Die genauen Eingabe- und Ausgabeformate variieren je nach Werkzeug.',
    },
    batch: {
      q: 'Kann ich mehrere Bilder gleichzeitig verarbeiten?',
      a: 'Einige Werkzeuge unterstützen die Stapelverarbeitung. Achten Sie auf das "📦 Stapelverarbeitung"-Abzeichen auf der Werkzeugseite.',
    },
  },

  guides: {
    meta: {
      title: 'Anleitungen und Tutorials',
      description: 'Schritt-für-Schritt-Anleitungen für Bildbearbeitung, Konvertierung und Optimierung.',
    },
    'how-to-compress-images': {
      title: 'Bilder Kostenlos Online Komprimieren',
      description: 'Erfahren Sie, wie Sie die Dateigröße von Bildern reduzieren, ohne die Qualität zu beeinträchtigen.',
      keywords: ['bilder komprimieren kostenlos', 'bilder komprimieren', 'dateigröße reduzieren', 'bildkomprimierung anleitung', 'bilder für web optimieren'],
      content: `## Einleitung

Bildkomprimierung ist der Prozess, bei dem die Dateigröße eines Bildes reduziert wird, ohne die visuelle Qualität wesentlich zu beeinträchtigen. Ob Sie Webentwickler, Blogger oder einfach jemand sind, der Fotos online teilt – die Komprimierung Ihrer Bilder kann die Ladezeiten Ihrer Website drastisch verbessern und Speicherplatz sparen.

## Warum Bilder Komprimieren?

Große Bilddateien können Ihre Website verlangsamen, Bandbreite verbrauchen und Besucher frustrieren. Studien zeigen, dass bereits eine Sekunde Verzögerung der Seitenladezeit die Conversion-Rate um 7 % senken kann. Durch die Komprimierung Ihrer Bilder können Sie:

- **Die Seitengeschwindigkeit verbessern** — Kleinere Dateien laden schneller
- **Bandbreite sparen** — Datentransferkosten reduzieren
- **Die Benutzererfahrung verbessern** — Besucher bleiben länger auf Ihrer Seite
- **Ihr SEO verbessern** — Google bevorzugt schnell ladende Seiten

## Schritt 1: Laden Sie Ihr Bild Hoch

Gehen Sie zu unserem [Bildkomprimierer](/de/tools/compress). Klicken Sie auf den Upload-Bereich oder ziehen Sie eine Bilddatei per Drag & Drop hinein. Wir unterstützen die Formate JPG, PNG, WebP, AVIF und BMP – bis zu 50 MB pro Datei.

Die gesamte Verarbeitung erfolgt in Ihrem Browser. Ihre Bilder verlassen nie Ihr Gerät, was vollständige Privatsphäre gewährleistet.

## Schritt 2: Passen Sie die Komprimierungseinstellungen An

Nach dem Upload sehen Sie das Originalbild zusammen mit den Komprimierungsoptionen:

- **Format** — Wählen Sie Ihr Ausgabeformat (JPG, PNG oder WebP)
- **Qualität** — Bewegen Sie den Schieberegler zwischen 0 (kleinste Datei) und 100 (beste Qualität). Die Vorschau wird in Echtzeit aktualisiert
- **Maximale Breite** — Legen Sie eine maximale Breite in Pixeln fest, um das Bild während der Komprimierung zu skalieren

Das Tool zeigt einen Live-Vergleich zwischen der Original- und der komprimierten Dateigröße, sodass Sie genau sehen können, wie viel Speicherplatz Sie sparen.

## Schritt 3: Laden Sie Ihr Komprimiertes Bild Herunter

Wenn Sie mit dem Ergebnis zufrieden sind, klicken Sie auf den **Herunterladen**-Button. Das komprimierte Bild wird sofort auf Ihrem Gerät gespeichert.

Für die Stapelkomprimierung laden Sie einfach mehrere Bilder auf einmal hoch. Sie können sie einzeln komprimieren oder alle als ZIP-Datei herunterladen.

## Profi-Tipps für die Besten Ergebnisse

1. **Verwenden Sie das WebP-Format** für das beste Komprimierungsverhältnis. WebP-Bilder sind bei gleicher Qualität typischerweise 25–35 % kleiner als JPEG
2. **Stellen Sie die Qualität auf 70–80 %** für die Webnutzung ein – der visuelle Unterschied ist oft kaum wahrnehmbar, aber die Dateigrößenersparnis ist erheblich
3. **Legen Sie eine maximale Breite von 1920 px** für Webbilder fest. Die meisten Bildschirme benötigen keine größeren Abmessungen
4. **Prüfen Sie immer die Vorschau** — Nutzen Sie den Live-Vergleich, um sicherzustellen, dass die Qualität Ihren Standards entspricht

## Häufig Gestellte Fragen

**Beeinträchtigt die Komprimierung die Bildqualität?**
Verlustbehaftete Komprimierung (JPG, WebP) reduziert die Qualität geringfügig, aber der Bildkomprimierer ermöglicht Ihnen, das Gleichgewicht zwischen Dateigröße und Qualität genau zu steuern. Verlustfreie Formate wie PNG können ohne Qualitätsverlust komprimiert werden.

**Was ist der Unterschied zwischen verlustbehafteter und verlustfreier Komprimierung?**
Die verlustbehaftete Komprimierung entfernt dauerhaft einige Bilddaten, um die Dateigröße zu reduzieren. Die verlustfreie Komprimierung reduziert die Dateigröße, ohne Daten zu entfernen, erzielt aber in der Regel geringere Einsparungen.

**Kann ich Bilder stapelweise komprimieren?**
Ja! Der Bildkomprimierer unterstützt die Stapelverarbeitung. Laden Sie einfach mehrere Bilder hoch und verarbeiten Sie sie alle auf einmal.`,
    },
    'how-to-convert-png-to-jpg': {
      title: 'PNG in JPG Konvertieren',
      description: 'Schritt-für-Schritt-Anleitung zum Konvertieren von PNG-Bildern in das JPG-Format.',
      keywords: ['png in jpg konvertieren', 'png zu jpg', 'png jpg umwandeln', 'png jpg kostenlos', 'png in jpg ändern'],
      content: `## Einleitung

Die Konvertierung von PNG-Bildern in das JPG-Format ist eine häufige Aufgabe für Webdesigner, Fotografen und Content-Ersteller. JPG-Dateien sind in der Regel wesentlich kleiner als PNGs, was sie ideal für Websites, E-Mail-Anhänge und soziale Medien macht.

## PNG vs. JPG: Welches Format Sollten Sie Verwenden?

**PNG (Portable Network Graphics)** ist am besten geeignet für:
- Bilder, die Transparenz benötigen
- Screenshots und Bildschirmaufnahmen
- Grafiken mit Text oder scharfen Kanten
- Bilder, die verlustfreie Komprimierung erfordern

**JPG (JPEG)** ist am besten geeignet für:
- Fotos und komplexe Bilder
- Webbilder, bei denen die Dateigröße wichtig ist
- Bilder, die keine Transparenz benötigen
- Soziale Medien und zum Teilen

## Schritt 1: Gehen Sie zum Konverter

Navigieren Sie zu unserem [PNG-zu-JPG-Konverter](/de/convert/png-to-jpg). Die Oberfläche ist sauber und übersichtlich – keine Anmeldung erforderlich.

## Schritt 2: Laden Sie Ihr PNG Hoch

Klicken Sie auf den Upload-Bereich oder ziehen Sie Ihre PNG-Datei per Drag & Drop hinein. Sie können auch mehrere Dateien für die Stapelkonvertierung hochladen. Unterstützte Eingabeformate sind PNG, JPG, WebP, AVIF und BMP.

## Schritt 3: Passen Sie die Konvertierungseinstellungen An

Erweiterte Optionen ermöglichen Ihnen die Feinabstimmung der Ausgabe:

- **Qualität** — Stellen Sie die JPG-Qualität von 1 bis 100 ein. Höhere Werte bedeuten bessere Qualität, aber größere Dateien
- **Größe ändern** — Optional können Sie das Bild während der Konvertierung skalieren

## Schritt 4: Laden Sie Ihr JPG Herunter

Klicken Sie auf **In JPG konvertieren** und das Tool verarbeitet Ihr Bild sofort in Ihrem Browser. Laden Sie das Ergebnis herunter oder fahren Sie mit der Bearbeitung fort.

Für die Stapelkonvertierung laden Sie mehrere PNGs hoch und konvertieren Sie alle auf einmal. Jedes Bild wird einzeln heruntergeladen, oder Sie können alle als ZIP-Datei herunterladen.

## Wann Sie PNG in JPG Konvertieren Sollten

- **Web-Performance** — JPG-Dateien sind für Fotos 5- bis 10-mal kleiner als PNGs
- **E-Mail-Anhänge** — Kleinere Dateien werden schneller versendet
- **Soziale Medien** — Die meisten Plattformen komprimieren Bilder ohnehin, daher spart das Starten mit JPG Speicherplatz
- **E-Commerce** — Produktfotos im JPG-Format laden auf Shop-Seiten schneller

## Wichtiger Hinweis: Transparenz

JPG unterstützt keine Transparenz. Wenn Ihr PNG einen transparenten Hintergrund hat, füllt der Konverter die transparenten Bereiche mit Weiß (oder einer anderen von Ihnen gewählten Hintergrundfarbe). Für Bilder, die Transparenz benötigen, verwenden Sie weiterhin PNG oder stattdessen WebP.`,
    },
    'how-to-remove-exif': {
      title: 'EXIF-Daten aus Bildern Entfernen',
      description: 'Schützen Sie Ihre Privatsphäre, indem Sie EXIF-Metadaten aus Ihren Fotos entfernen.',
      keywords: ['exif daten entfernen', 'metadaten entfernen', 'exif löschen', 'foto privatsphäre', 'standort entfernen'],
      content: `## Einleitung

Jedes Foto, das Sie mit einer Digitalkamera oder einem Smartphone aufnehmen, enthält versteckte Metadaten, die als EXIF-Daten bezeichnet werden. Diese Informationen können Ihren Standort (GPS-Koordinaten), das Kameramodell, Datum und Uhrzeit sowie sogar die zur Bearbeitung verwendete Software umfassen. Bevor Sie Bilder online teilen, ist es wichtig, diese Daten zu entfernen, um Ihre Privatsphäre zu schützen.

## Was Sind EXIF-Daten?

EXIF (Exchangeable Image File Format) Daten sind Metadaten, die von Kameras und Smartphones in Bilddateien eingebettet werden. Sie enthalten typischerweise:

- **Kamerainformationen** — Hersteller, Modell, Objektiv, Brennweite
- **Aufnahmeeinstellungen** — Blende, Verschlusszeit, ISO, Blitz
- **Datum und Uhrzeit** — Wann das Foto aufgenommen wurde
- **GPS-Standort** — Breiten- und Längengradkoordinaten
- **Software** — Verwendete Bearbeitungssoftware
- **Vorschaubild** — Ein kleines Vorschauimage

## Warum EXIF-Daten Entfernen?

- **Datenschutz** — GPS-Koordinaten verraten genau, wo ein Foto aufgenommen wurde, und können möglicherweise Ihre Privatadresse, Ihren Arbeitsplatz oder Ihre Urlaubsziele preisgeben
- **Sicherheit** — Metadaten können für Social Engineering oder Stalking verwendet werden
- **Professionelle Gründe** — Fotografen möchten möglicherweise Kameraeinstellungen verbergen
- **Rechtliche Anforderungen** — In einigen Branchen ist die Entfernung von Metadaten vor dem Teilen von Bildern vorgeschrieben

## Schritt 1: Laden Sie Ihr Bild Hoch

Gehen Sie zu unserem [EXIF-Daten entfernen](/de/tools/remove-exif)-Tool. Ziehen Sie Ihr Bild per Drag & Drop hinein oder klicken Sie zum Durchsuchen. Wir unterstützen die Formate JPG, PNG, WebP und HEIC.

## Schritt 2: EXIF-Daten Entfernen

Klicken Sie auf den **EXIF entfernen**-Button. Das Tool verarbeitet Ihr Bild sofort in Ihrem Browser. Eine Bestätigung zeigt an, wie viele Metadaten entfernt wurden.

## Schritt 3: Laden Sie das Bereinigte Bild Herunter

Laden Sie Ihr metadatenfreies Bild herunter. Alle EXIF-Daten wurden entfernt – keine GPS-Standorte, keine Kamerainformationen, keine Zeitstempel.

## Wie Es Funktioniert

Wenn Sie auf „EXIF entfernen" klicken, wird das Bild auf einem HTML5-Canvas-Element neu gezeichnet. Der Canvas-Export des Browsers entfernt automatisch alle Metadaten. Die Pixeldaten bleiben identisch – nur die versteckten Metadaten werden entfernt. Die gesamte Verarbeitung erfolgt lokal in Ihrem Browser.

## Überprüfen Sie Ihre Ergebnisse

Nach der Verarbeitung zeigt das Tool:

- **Entfernt** — Bestätigt, dass die Metadaten entfernt wurden, mit einem Dateigrößenvergleich
- **Keine EXIF-Daten** — Wenn das Bild von Anfang an keine EXIF-Daten enthielt

## Best Practices für den Fotodatenschutz

1. **Prüfen Sie vor dem Teilen immer** — Selbst Fotos aus Messaging-Apps können EXIF-Daten enthalten
2. **Verwenden Sie unser Tool für die Stapelbereinigung** — Verarbeiten Sie mehrere Bilder auf einmal
3. **Deaktivieren Sie die Standortmarkierung** in den Kameraeinstellungen Ihres Smartphones
4. **Entfernen Sie EXIF vor dem Hochladen** auf soziale Medien oder in die Cloud`,
    },
  },
};
export default de;
