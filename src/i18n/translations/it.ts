import type { Translations } from '../types';

const it: Translations = {
  common: {
    siteName: 'ImageTools',
    tagline: 'Strumenti gratuiti per immagini online — 100% lato browser, zero upload, nessuna registrazione.',
    privacyBadge: '🔒 100% Privato',
    noUploadBadge: '⚡ Nessun Upload',
    freeBadge: '🆓 Gratuito per Sempre',
    batchBadge: '📦 Supporto Batch',
    upload: 'Carica',
    download: 'Scarica',
    processing: 'Elaborazione...',
    loading: 'Caricamento...',
    original: 'Originale',
    result: 'Risultato',
    change: '← Cambia',
    clear: '← Cancella',
    apply: 'Applica',
    copy: 'Copia',
    copied: 'Copiato!',
    close: 'Chiudi',
    downloadBtn: 'Scarica',
    originalLabel: 'Originale',
    resultLabel: 'Risultato',
    changeImage: '← Cambia',
    clearAll: '← Cancella',
    applyBtn: 'Applica',
    copyBtn: '📋 Copia',
    seoTitleSuffix: 'Gratis online, nessun upload | ImageTools',
    seoDescription: 'Strumenti per immagini gratuiti online — comprimere, convertire, ridimensionare, ritagliare. 100% lato browser, zero upload, nessuna registrazione.',
    breadcrumbTools: 'Strumenti',
  },
  nav: {
    home: 'Home',
    compress: 'Comprimi',
    resize: 'Ridimensiona',
    convert: 'Converti',
    allTools: 'Tutti gli Strumenti',
    themeLight: 'Chiaro',
    themeDark: 'Scuro',
    themeSystem: 'Sistema',
  },
  home: {
    title: 'Strumenti Gratuiti per Immagini Online',
    tagline: '',
    subtitle: '100% lato browser. Zero upload. Nessuna registrazione.\nComprimi, converti, ridimensiona, ritaglia — tutto nel tuo browser, all\'istante.',
    privacyLine1: '🔒 100% Privato — i file non lasciano mai il tuo dispositivo',
    privacyLine2: '⚡ Istantaneo — nessun upload, nessuna attesa',
    privacyLine3: '🆓 Gratuito per sempre — nessuna registrazione richiesta',
    popularConversions: '🔄 Conversioni di Formato più Popolari',
    footerText: 'Tutti gli strumenti funzionano interamente nel tuo browser utilizzando l\'API Canvas HTML5. Nessuna immagine viene mai caricata su alcun server. Nessun tracciamento, nessun cookie, nessuna stronzata.',
    categoryEdit: '✂️ Strumenti di Modifica',
    categoryConvert: '🔄 Strumenti di Conversione',
    categoryCompress: '📦 Strumenti di Compressione',
    categoryGenerate: '✨ Strumenti di Generazione',
    categoryUtility: '🔧 Strumenti Utilità',
  },
  footer: {
    alsoTry: 'Prova anche:',
  },
  toolPage: {
    relatedTools: 'Strumenti Correlati',
    allImageTools: 'Tutti gli Strumenti per Immagini',
    faqTitle: 'Domande Frequenti',
    dropHere: 'Trascina le immagini qui o clicca per sfogliare',
    dropHint: 'JPG, PNG, WebP, AVIF, HEIC — fino a 50MB ciascuna',
    uploadDifferent: '← Carica un\'immagine diversa',
    comingSoon: 'Strumento non disponibile',
    comingSoonDesc: 'Questo strumento non è disponibile in questa versione. Scegli uno strumento immagine disponibile dall’elenco.',
    formatInput: 'Input',
    formatOutput: 'Output',
    quality: 'Qualità',
    maxWidth: 'Larghezza max (px)',
    compressBtn: 'Comprimi',
    smaller: 'più piccolo',
  },
  tools: {
    compress: {
      title: 'Compressore di Immagini',
      description: 'Comprimi immagini JPG, PNG, WebP online. Riduci la dimensione del file mantenendo la qualità. 100% lato browser, zero upload.',
      longDescription: 'Comprimi le tue immagini senza perdere qualità. Regola il livello di compressione in tempo reale e vedi il risultato prima di scaricare. Tutta l\'elaborazione avviene nel tuo browser — le tue immagini non lasciano mai il tuo dispositivo.',
      keywords: ['compress image online', 'image compressor', 'compress jpg', 'compress png', 'reduce image size', 'optimize images for web'],
      formatLabel: 'Formato',
      qualityLabel: 'Qualità',
      maxWidthLabel: 'Larghezza max (px)',
      maxWidthPlaceholder: 'es. 1920',
      compressBtn: 'Comprimi',
      compressing: 'Compressione in corso...',
      smallerLabel: 'più piccolo',
      originalLabel: 'Originale',
      resultLabel: 'Risultato',
      uploadDifferent: '← Carica un\'immagine diversa',
      downloadBtn: 'Scarica',
      batchThumbnail: 'Miniatura Batch',
      downloadAll: 'Scarica tutto (ZIP)',
    },
    resize: {
      title: 'Ridimensionatore di Immagini',
      description: 'Ridimensiona immagini online a dimensioni esatte. Preset per social media: Instagram, YouTube, Twitter. Nessun upload necessario.',
      longDescription: 'Ridimensiona le tue immagini a dimensioni esatte in pixel. Scegli tra preset per social media o inserisci larghezza e altezza personalizzate. Blocca il rapporto d\'aspetto per evitare distorsioni.',
      keywords: ['resize image online', 'image resizer', 'resize photo', 'instagram image size', 'youtube thumbnail size', 'image dimension changer'],
      width: 'Larghezza',
      height: 'Altezza',
      lockAspect: 'Rapporto d\'aspetto bloccato',
      resizeBtn: 'Ridimensiona',
      resized: 'Ridimensionato',
      widthLabel: 'Larghezza',
      heightLabel: 'Altezza',
      lockAspectTitle: 'Blocca rapporto d\'aspetto',
      resizedLabel: 'Ridimensionato',
      formatLabel: 'Formato',
      qualityLabel: 'Qualità',
      changeImage: '← Cambia',
      compareLabel: 'Confronta con originale',
      originalLabel: 'Originale',
    },
    crop: {
      title: 'Ritaglio Immagini',
      description: 'Ritaglia immagini online con preset di rapporto d\'aspetto. Ritaglio circolare, quadrato, 16:9, 4:3 e altro. Gratuito e privato.',
      longDescription: 'Ritaglia le tue immagini con precisione. Trascina i maniglie di selezione o scegli tra rapporti d\'aspetto preimpostati. Anteprima in tempo reale prima di scaricare.',
      keywords: ['crop image online', 'image cropper', 'crop photo', 'circle crop', 'square crop', 'image crop tool'],
      cropBtn: 'Ritaglia',
      free: 'Libero',
      formatLabel: 'Formato',
      changeImage: '← Cambia',
    },
    rotate: {
      title: 'Ruota e Capovolgi Immagine',
      description: 'Ruota immagini di 90°, 180°, 270° o capovolgile orizzontalmente/verticalmente. Strumento online gratuito, nessun upload richiesto.',
      longDescription: 'Ruota le tue immagini di qualsiasi angolo o capovolgile orizzontalmente/verticalmente. Tutta l\'elaborazione è senza perdita di qualità dove possibile — la qualità dell\'immagine rimane intatta.',
      keywords: ['rotate image online', 'flip image', 'rotate photo', 'mirror image', 'image rotation tool'],
      rotate90: '↻ 90°',
      rotate180: '↻ 180°',
      rotate270: '↻ 270°',
      flipH: '↔ Capovolgi O',
      flipV: '↕ Capovolgi V',
      formatLabel: 'Formato',
      changeImage: '← Cambia',
      reset: '↺ Ripristina',
      originalLabel: 'Originale',
      resultLabel: 'Risultato',
    },
    watermark: {
      title: 'Aggiungi Filigrana all\'Immagine',
      description: 'Aggiungi filigrana di testo o logo alle immagini online. Opacità, posizione e affiancamento regolabili. Supporto batch. 100% privato.',
      longDescription: 'Proteggi le tue immagini con filigrane personalizzate. Aggiungi testo o carica un logo. Controlla opacità, posizione, rotazione e affiancamento. Elabora più immagini contemporaneamente.',
      keywords: ['add watermark to image', 'watermark image online', 'copyright watermark', 'batch watermark', 'photo watermark'],
      watermarkText: 'Testo della Filigrana',
      watermarkPlaceholder: 'Inserisci il testo della filigrana',
      fontSize: 'Dimensione Carattere',
      fontSizeLabel: 'Dimensione Carattere',
      opacity: 'Opacità',
      opacityLabel: 'Opacità',
      position: 'Posizione',
      positionLabel: 'Posizione',
      tile: 'Affianca',
      tileLabel: 'Affianca',
      applyBtn: 'Applica',
      processing: 'Elaborazione...',
      downloadAll: 'Scarica Tutto (ZIP)',
      downloadBtn: 'Scarica',
      imagesLoaded: 'immagine/i caricata/e',
      clearAll: '← Cancella',
      changeImage: '← Cambia',
      addLayer: 'Aggiungi',
      colorLabel: 'Colore',
      rotationLabel: 'Rotazione',
      positions: {
        topLeft: 'In alto a sinistra',
        topCenter: 'In alto al centro',
        topRight: 'In alto a destra',
        centerLeft: 'Al centro a sinistra',
        center: 'Al centro',
        centerRight: 'Al centro a destra',
        bottomLeft: 'In basso a sinistra',
        bottomCenter: 'In basso al centro',
        bottomRight: 'In basso a destra',
      },
    },
    colorPalette: {
      title: 'Estrattore di Palette Colori',
      description: 'Estrai i colori dominanti da qualsiasi immagine. Ottieni codici HEX, RGB. Scarica la palette come PNG o JSON. Strumento online gratuito.',
      longDescription: 'Carica un\'immagine ed estrai istantaneamente la sua palette di colori dominanti. Ottieni valori HEX e RGB esatti. Perfetto per designer e sviluppatori che hanno bisogno di ispirazione cromatica.',
      keywords: ['color palette from image', 'extract colors from image', 'image color picker', 'color palette generator', 'dominant colors'],
      downloadPalette: 'Scarica Palette (PNG)',
      copyHex: 'Copia HEX',
      changeImage: '← Cambia',
      deduplicate: 'Rimuovi duplicati',
      tolerance: 'Tolleranza',
      colorsCount: 'colori',
    },
    faviconGenerator: {
      title: 'Generatore di Favicon',
      description: 'Genera favicon da qualsiasi immagine. Ottieni tutte le dimensioni (16×16 a 512×512), file ICO e codice HTML. Gratuito e lato browser.',
      longDescription: 'Converti qualsiasi immagine in un pacchetto favicon completo. Genera tutte le dimensioni standard, un file ICO multi-risoluzione e tag link HTML pronti all\'uso. Perfetto per sviluppatori web.',
      keywords: ['favicon generator', 'favicon maker', 'ico converter', 'website icon generator', 'png to ico'],
      generateAll: 'Genera Tutte le Dimensioni',
      htmlCode: 'Codice HTML (copia-incolla in &lt;head&gt;)',
      htmlCodeLabel: 'Codice HTML',
      downloadAll: 'Scarica Tutto (ZIP)',
      changeImage: '← Cambia',
      dropHint: 'JPG, PNG, WebP, AVIF — fino a 50MB ciascuna',
    },
    screenshotBeautify: {
      title: 'Abbellitore di Screenshot',
      description: 'Rendi gli screenshot dall\'aspetto professionale. Aggiungi gradienti di sfondo, ombre, angoli arrotondati e cornici per dispositivi. Gratuito online.',
      longDescription: 'Trasforma semplici screenshot in immagini di marketing raffinate. Aggiungi sfondi sfumati, ombre morbide, angoli arrotondati e padding. Perfetto per pagine di destinazione SaaS, screenshot per app store e post sui social media.',
      keywords: ['screenshot beautifier', 'screenshot mockup', 'beautify screenshot', 'screenshot editor', 'app screenshot design'],
      padding: 'Padding',
      cornerRadius: 'Raggio Angoli',
      shadow: 'Ombra',
      background: 'Sfondo',
      beautifyBtn: 'Abbellisci',
      changeImage: '← Cambia',
    },
    base64: {
      title: 'Immagine in Base64',
      description: 'Converti immagini in data URI Base64 per incorporarle in HTML/CSS. Visualizza l\'overhead di dimensione. Gratuito online, nessun upload.',
      longDescription: 'Converti qualsiasi immagine in un data URI Base64 per incorporarla inline in HTML, CSS o JavaScript. Ottieni il data URI, il confronto delle dimensioni del file e frammenti di codice pronti all\'uso.',
      keywords: ['image to base64', 'base64 encoder', 'data uri generator', 'encode image to base64', 'base64 image converter'],
      copyDataUri: '📋 Copia Data URI',
      viewSnippets: 'Visualizza frammenti di codice',
      overhead: 'sovraccarico',
      overheadLabel: 'Sovraccarico',
      htmlLabel: 'HTML',
      cssLabel: 'CSS',
      changeImage: '← Cambia',
    },
    instagramGrid: {
      title: 'Crea Griglia Instagram',
      description: 'Dividi le foto in griglie puzzle per Instagram. Layout 3×3, 3×2, 3×1. Crea splendidi feed Instagram. Gratuito e privato.',
      longDescription: 'Dividi una singola immagine in una griglia puzzle per Instagram. Scegli layout 3×3 (9 post), 3×2 (6 post) o 3×1 (3 post). Ogni tassello viene scaricato singolarmente, pronto per essere pubblicato in sequenza per un feed del profilo senza interruzioni.',
      keywords: ['instagram grid maker', 'instagram puzzle', 'split image for instagram', 'instagram grid splitter', 'instagram carousel maker'],
      splitBtn: 'Dividi',
      postOrder: 'Pubblica in ordine per un feed continuo',
      downloadAll: 'Scarica Tutto (ZIP)',
      downloadTile: 'Scarica Tassello',
      changeImage: '← Cambia',
      dropHint: 'JPG, PNG, WebP — fino a 50MB ciascuna',
      layout3x3: 'Griglia 3×3 (9 post)',
      layout3x2: 'Griglia 3×2 (6 post)',
      layout3x1: 'Riga 3×1 (3 post)',
      layout2x2: 'Griglia 2×2 (4 post)',
      layout2x1: 'Riga 2×1 (2 post)',
    },
    removeExif: {
      title: 'Rimuovi Dati EXIF',
      description: 'Rimuovi i metadati di posizione, fotocamera e timestamp dalle immagini. Proteggi la tua privacy. Gratuito online, nessun upload.',
      longDescription: 'Rimuovi tutti i metadati EXIF dalle tue immagini — posizione GPS, modello di fotocamera, timestamp e altro. Proteggi la tua privacy prima di condividere foto online. Un clic, risultati immediati.',
      keywords: ['remove exif data', 'remove metadata from image', 'strip exif', 'photo privacy', 'remove location from photo'],
      removeBtn: 'Rimuovi EXIF',
      removeBtnMultiple: 'Rimuovi EXIF da Tutte',
      processing: 'Elaborazione...',
      howItWorks: '🔒 Come funziona',
      howItWorksTitle: 'Come funziona',
      howItWorksDesc: 'Quando clicchi «Rimuovi EXIF», ogni immagine viene ridisegnata su una Canvas. L\'esportazione Canvas del browser (toBlob) rimuove automaticamente tutti i metadati — posizione GPS, modello di fotocamera, timestamp e altro. I dati dei pixel rimangono identici.',
      stripped: 'rimossi',
      strippedLabel: 'Rimossi',
      noExifData: 'Nessun dato EXIF rilevato',
      noExifLabel: 'Nessun dato EXIF',
      downloadBtn: 'Scarica',
      downloadAll: 'Scarica tutto (ZIP)',
      clearAll: '← Cancella',
      changeImage: '← Cambia',
      imagesCount: '{count} immagine/i',
    },
    svgEditor: {
      title: 'Editor SVG',
      description: 'Modifica file SVG online con editor di codice e anteprima. Aggiungi forme, personalizza colori, esporta come SVG o PNG. Strumento gratuito lato browser.',
      longDescription: 'Crea e modifica grafiche SVG direttamente nel tuo browser. Usa l\'editor di codice per ottimizzare il tuo SVG, aggiungi forme base con un clic, personalizza colori e spessori del tratto, e visualizza le modifiche in tempo reale. Esporta il tuo lavoro come SVG o PNG.',
      keywords: ['editor svg', 'editor di codice svg', 'modificare svg online', 'visualizzatore svg', 'svg in png', 'editor di grafica vettoriale'],
      uploadLabel: 'Apri SVG',
      codeEditor: 'Editor di Codice',
      preview: 'Anteprima',
      formatBtn: 'Formatta',
      fillColor: 'Riempi',
      strokeColor: 'Tratto',
      strokeWidth: 'Spessore',
      exportSvg: 'Esporta SVG',
      exportPng: 'Esporta PNG',
      width: 'Larghezza',
      chars: 'caratteri',
      shapes: {
        rect: 'Rettangolo',
        circle: 'Cerchio',
        line: 'Linea',
        ellipse: 'Ellisse',
        path: 'Percorso',
        text: 'Testo',
        image: 'Immagine',
      },
      dragHint: 'Clicca e trascina gli elementi',
      addText: 'Aggiungi Testo',
      addImage: 'Aggiungi Immagine',
      imageLoaded: 'Immagine caricata',
      deleteSelected: 'Elimina selezionato',
      updateSelected: 'Aggiorna',
      minify: 'Minimizza',
    },
    collage: {
      title: 'Crea Collage di Foto',
      description: 'Combina più foto in una bellissima griglia di collage. Scegli tra modelli da 2, 3, 4 o 6 immagini. Gratuito online, senza upload.',
      longDescription: 'Crea splendidi collage di foto direttamente nel tuo browser. Carica più immagini, disponile tramite trascinamento e scegli tra vari modelli di griglia. Regola la spaziatura, il colore di sfondo ed esporta in PNG, JPG o WebP. Tutta l\'elaborazione avviene localmente — le tue immagini non lasciano mai il tuo dispositivo.',
      keywords: ['creatore di collage di foto', 'collage di immagini online', 'fare un collage', 'griglia foto', 'unire immagini'],
      templateLabel: 'Modello',
      spacingLabel: 'Spaziatura',
      bgColorLabel: 'Sfondo',
      noImagesLabel: 'Aggiungi immagini per vedere l\'anteprima',
      addImages: '+ Aggiungi immagini',
      exportBtn: 'Esporta',
    },
  },
  converter: {
    title: 'in',
    description: 'Converti immagini online gratuitamente. 100% basato sul browser — i tuoi file non lasciano mai il tuo dispositivo. Nessuna registrazione, nessun upload, download immediato.',
    convertBtn: 'Converti in',
    aboutTitle: 'Informazioni',
    aboutFormat: 'Informazioni su {from} e {to}',
    pageTitleFormat: 'Convertitore da {from} a {to}',
    relatedConversions: 'Conversioni Correlate',
    allFormats: 'Tutti i Formati Supportati',
    format: {
      png: 'Portable Network Graphics — compressione senza perdita, supporta la trasparenza',
      jpg: 'JPEG — compressione con perdita, ideale per foto',
      webp: 'Google WebP — formato moderno, con/senza perdita, 30% più piccolo di JPEG',
      avif: 'Formato immagine AV1 — prossima generazione, 50% più piccolo di JPEG a parità di qualità',
      bmp: 'Bitmap — formato raster non compresso',
      gif: 'Graphics Interchange Format — supporta animazioni',
      svg: 'Grafica Vettoriale Scalabile — basata su XML, infinitamente scalabile',
      ico: 'Formato icona — usato per favicon, supporta più dimensioni',
      heic: 'HEIC/HEIF',
    },
  },
  faq: {
    free: {
      q: 'Questo strumento è davvero gratuito?',
      a: 'Sì! Il nostro strumento è completamente gratuito. Nessuna registrazione, nessuna carta di credito, nessuna commissione nascosta. Tutta l\'elaborazione delle immagini avviene nel tuo browser.',
    },
    upload: {
      q: 'Le mie immagini vengono caricate su un server?',
      a: 'No. Ogni strumento su questo sito elabora le tue immagini interamente nel tuo browser utilizzando l\'API Canvas. Le tue immagini non lasciano mai il tuo dispositivo. Ciò significa nessun upload, nessun server e completa privacy.',
    },
    formats: {
      q: 'Quali formati di immagine sono supportati?',
      a: 'Supportiamo JPG, PNG, WebP, AVIF, BMP, GIF, SVG e altri. I formati di input e output specifici variano a seconda dello strumento.',
    },
    batch: {
      q: 'Posso elaborare più immagini contemporaneamente?',
      a: 'Alcuni strumenti supportano l\'elaborazione batch. Cerca il badge «📦 Supporto Batch» sulla pagina dello strumento.',
    },
  },

  guides: {
    meta: {
      title: 'Guide e Tutorial',
      description: 'Guide passo passo e tutorial per modifica, conversione e ottimizzazione delle immagini.',
    },
    'how-to-compress-images': {
      title: 'Come Comprimere Immagini Online Gratis',
      description: 'Scopri come ridurre la dimensione dei file immagine senza perdere qualità.',
      keywords: ['comprimere immagini gratis', 'come comprimere immagini', 'ridurre dimensione immagine', 'guida compressione', 'ottimizzare immagini web'],
      content: `## Introduzione

La compressione delle immagini è il processo di riduzione della dimensione del file di un'immagine senza comprometterne significativamente la qualità visiva. Che tu sia uno sviluppatore web, un blogger o semplicemente qualcuno che condivide foto online, comprimere le tue immagini può migliorare drasticamente i tempi di caricamento del tuo sito e risparmiare spazio di archiviazione.

## Perché Comprimere le Immagini?

I file immagine di grandi dimensioni possono rallentare il tuo sito web, consumare larghezza di banda e frustrare i visitatori. Gli studi dimostrano che un secondo di ritardo nel tempo di caricamento di una pagina può ridurre le conversioni del 7%. Comprimendo le tue immagini, puoi:

- **Migliorare la velocità della pagina** — I file più piccoli caricano più velocemente
- **Risparmiare larghezza di banda** — Ridurre i costi di trasferimento dati
- **Migliorare l'esperienza utente** — I visitatori rimangono più a lungo
- **Migliorare la SEO** — Google favorisce le pagine a caricamento rapido

## Passo 1: Carica la Tua Immagine

Vai al nostro [Compressore di Immagini](/it/tools/compress). Clicca sull'area di caricamento o trascina un file immagine. Supportiamo i formati JPG, PNG, WebP, AVIF e BMP – fino a 50 MB ciascuno.

Tutta l'elaborazione avviene nel tuo browser. Le tue immagini non lasciano mai il tuo dispositivo, garantendo la massima privacy.

## Passo 2: Regola le Impostazioni di Compressione

Una volta caricata, vedrai l'immagine originale insieme ai controlli di compressione:

- **Formato** — Scegli il formato di output (JPG, PNG o WebP)
- **Qualità** — Sposta il cursore tra 0 (file più piccolo) e 100 (massima qualità). L'anteprima si aggiorna in tempo reale
- **Larghezza massima** — Imposta una larghezza massima in pixel per ridimensionare l'immagine durante la compressione

Lo strumento mostra un confronto in tempo reale tra le dimensioni del file originale e compresso, così puoi vedere esattamente quanto spazio risparmierai.

## Passo 3: Scarica la Tua Immagine Compressa

Quando sei soddisfatto del risultato, clicca sul pulsante **Scarica**. L'immagine compressa viene salvata sul tuo dispositivo all'istante.

Per la compressione in batch, carica semplicemente più immagini contemporaneamente. Puoi comprimerle singolarmente o scaricarle tutte come file ZIP.

## Suggerimenti Professionali per i Migliori Risultati

1. **Usa il formato WebP** per il miglior rapporto di compressione. Le immagini WebP sono in genere il 25-35% più piccole del JPEG a parità di qualità
2. **Abbassa la qualità al 70-80%** per uso web — la differenza visiva è spesso impercettibile, ma il risparmio in termini di dimensione del file è significativo
3. **Imposta una larghezza massima di 1920 px** per le immagini web. La maggior parte degli schermi non necessita di dimensioni maggiori
4. **Anteprima sempre** — usa il confronto in tempo reale per assicurarti che la qualità soddisfi i tuoi standard

## Domande Frequenti

**La compressione riduce la qualità dell'immagine?**
La compressione con perdita (JPG, WebP) riduce leggermente la qualità, ma il Compressore di Immagini ti permette di controllare l'equilibrio tra dimensione del file e qualità. I formati senza perdita come PNG possono essere compressi senza alcuna perdita di qualità.

**Qual è la differenza tra compressione con perdita e senza perdita?**
La compressione con perdita rimuove permanentemente alcuni dati dell'immagine per ridurre la dimensione del file. La compressione senza perdita riduce la dimensione del file senza rimuovere dati, ma in genere ottiene risparmi minori.

**Posso comprimere immagini in batch?**
Sì! Il Compressore di Immagini supporta l'elaborazione in batch. Carica più immagini e processale tutte in una volta.`,
    },
    'how-to-convert-png-to-jpg': {
      title: 'Come Convertire PNG in JPG Online',
      description: 'Guida passo passo per convertire immagini PNG in formato JPG online.',
      keywords: ['convertire png in jpg', 'png in jpg', 'come convertire png in jpg', 'png jpg gratis', 'cambiare png in jpg'],
      content: `## Introduzione

Convertire immagini PNG in formato JPG è un'attività comune per web designer, fotografi e creatori di contenuti. I file JPG sono in genere molto più piccoli dei PNG, il che li rende ideali per siti web, allegati email e social media.

## PNG vs JPG: Quale Formato Usare?

**Il PNG (Portable Network Graphics)** è ideale per:
- Immagini che necessitano di trasparenza
- Screenshot e catture dello schermo
- Grafiche con testo o bordi netti
- Immagini che richiedono compressione senza perdita

**Il JPG (JPEG)** è ideale per:
- Fotografie e immagini complesse
- Immagini web dove la dimensione del file è importante
- Immagini che non necessitano di trasparenza
- Social media e condivisione

## Passo 1: Vai al Convertitore

Naviga al nostro [Convertitore da PNG a JPG](/it/convert/png-to-jpg). L'interfaccia è pulita e semplice — nessuna registrazione richiesta.

## Passo 2: Carica il Tuo PNG

Clicca sull'area di caricamento o trascina il tuo file PNG. Puoi anche caricare più file per la conversione in batch. I formati di input supportati includono PNG, JPG, WebP, AVIF e BMP.

## Passo 3: Regola le Impostazioni di Conversione

Le opzioni avanzate ti permettono di ottimizzare l'output:

- **Qualità** — Imposta la qualità JPG da 1 a 100. Valori più alti significano migliore qualità ma file più grandi
- **Ridimensiona** — Opzionalmente ridimensiona l'immagine durante la conversione

## Passo 4: Scarica il Tuo JPG

Clicca su **Converti in JPG** e lo strumento elabora la tua immagine istantaneamente nel tuo browser. Scarica il risultato o continua a modificare.

Per la conversione in batch, carica più PNG e convertili tutti in una volta. Ogni immagine viene scaricata singolarmente, oppure puoi scaricare tutto come file ZIP.

## Quando Convertire PNG in JPG

- **Performance web** — I file JPG sono da 5 a 10 volte più piccoli dei PNG per le foto
- **Allegati email** — I file più piccoli si inviano più velocemente
- **Social media** — La maggior parte delle piattaforme comprime comunque le immagini, quindi iniziare con JPG risparmia spazio
- **E-commerce** — Le foto dei prodotti in JPG caricano più velocemente sulle pagine del negozio

## Nota Importante: Trasparenza

JPG non supporta la trasparenza. Se il tuo PNG ha uno sfondo trasparente, il convertitore riempirà le aree trasparenti con il bianco (o un altro colore di sfondo a tua scelta). Per immagini che richiedono trasparenza, usa PNG o WebP.`,
    },
    'how-to-remove-exif': {
      title: 'Come Rimuovere i Dati EXIF dalle Immagini',
      description: 'Proteggi la tua privacy rimuovendo i metadati EXIF dalle tue foto.',
      keywords: ['rimuovere dati exif', 'rimuovere metadati', 'eliminare exif', 'privacy foto', 'rimuovere posizione'],
      content: `## Introduzione

Ogni foto che scatti con una fotocamera digitale o uno smartphone contiene metadati nascosti chiamati dati EXIF. Queste informazioni possono includere la tua posizione (coordinate GPS), il modello della fotocamera, la data e l'ora e persino il software utilizzato per modificare la foto. Prima di condividere immagini online, è importante rimuovere questi dati per proteggere la tua privacy.

## Cosa Sono i Dati EXIF?

I dati EXIF (Exchangeable Image File Format) sono metadati incorporati nei file immagine da fotocamere e smartphone. Contengono tipicamente:

- **Informazioni sulla fotocamera** — Marca, modello, obiettivo, lunghezza focale
- **Impostazioni di scatto** — Apertura, velocità dell'otturatore, ISO, flash
- **Data e ora** — Quando è stata scattata la foto
- **Posizione GPS** — Coordinate di latitudine e longitudine
- **Software** — Software di editing utilizzato
- **Miniatura** — Una piccola immagine di anteprima

## Perché Rimuovere i Dati EXIF?

- **Protezione della privacy** — Le coordinate GPS rivelano esattamente dove è stata scattata una foto, esponendo potenzialmente il tuo indirizzo di casa, il luogo di lavoro o le destinazioni delle vacanze
- **Sicurezza** — I metadati possono essere utilizzati per ingegneria sociale o stalking
- **Motivi professionali** — I fotografi potrebbero voler nascondere le impostazioni della fotocamera
- **Conformità legale** — Alcuni settori richiedono la rimozione dei metadati prima di condividere le immagini

## Passo 1: Carica la Tua Immagine

Vai al nostro strumento [Rimuovi dati EXIF](/it/tools/remove-exif). Trascina la tua immagine o clicca per sfogliare. Supportiamo i formati JPG, PNG, WebP e HEIC.

## Passo 2: Rimuovi i Dati EXIF

Clicca sul pulsante **Rimuovi EXIF**. Lo strumento elabora la tua immagine istantaneamente nel tuo browser. Una conferma mostra quanti metadati sono stati rimossi.

## Passo 3: Scarica l'Immagine Pulita

Scarica la tua immagine senza metadati. Tutti i dati EXIF sono stati rimossi — nessuna posizione GPS, nessuna informazione sulla fotocamera, nessun timestamp.

## Come Funziona

Quando clicchi su "Rimuovi EXIF", l'immagine viene ridisegnata su un elemento Canvas HTML5. L'esportazione Canvas del browser rimuove automaticamente tutti i metadati. I dati dei pixel rimangono identici — solo i metadati nascosti vengono rimossi. Tutta l'elaborazione avviene localmente nel tuo browser.

## Verifica i Tuoi Risultati

Dopo l'elaborazione, lo strumento mostra:

- **Rimosso** — Conferma che i metadati sono stati rimossi con un confronto delle dimensioni del file
- **Nessun dato EXIF** — Se l'immagine non aveva dati EXIF

## Best Practice per la Privacy delle Foto

1. **Controlla sempre prima di condividere** — Anche le foto dalle app di messaggistica possono contenere dati EXIF
2. **Usa il nostro strumento per la pulizia in batch** — Elabora più immagini contemporaneamente
3. **Disattiva la geolocalizzazione** nelle impostazioni della fotocamera del tuo smartphone
4. **Rimuovi EXIF prima di caricare** sui social media o sul cloud storage`,
    },
  },
};
export default it;
