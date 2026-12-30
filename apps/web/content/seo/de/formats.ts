import type { SeoContent } from '@/lib/seo/content.ts';

const UPDATED = '2026-11-30';

export const formats: SeoContent['formats'] = {
  jpg: {
    title: 'JPG oder JPEG: Was ist der Unterschied?',
    description:
      'Was eine JPG-Datei ist, warum JPG und JPEG dasselbe Format sind, wie es Fotos komprimiert und wann es besser passt als PNG, WebP oder AVIF.',
    answer:
      'JPG oder JPEG ist das am breitesten unterstützte Bildformat, 1992 für Fotos entwickelt. Durch verlustbehaftete Kompression bleiben die Dateien klein und lassen sich auf jedem Gerät öffnen.',
    body: [
      'JPEG zerlegt das Bild in kleine Blöcke und verwirft die feinen Details, die das Auge am wenigsten wahrnimmt. Bei hoher Qualität ist das Ergebnis nicht vom Original zu unterscheiden, und die Datei ist um ein Vielfaches kleiner als ein unkomprimiertes Bild. Zu stark komprimiert, zeigen sich Blockmuster und Säume an harten Kanten.',
      'Seine Stärke ist die Universalität: Kameras, Handys, Browser, Drucker und alle Fotodienste akzeptieren es. Seine Grenzen hängen mit seinem Alter zusammen: keine Transparenz, keine Animation, 8 Bit pro Kanal, und jedes erneute Speichern kostet etwas Qualität.',
      'Nimm JPG für Fotos, die du teilst, mailst, druckst oder dort hochlädst, wo Kompatibilität zählt. Für Websites liefern WebP oder AVIF kleinere Dateien; für Grafiken, Text und Screenshots bleibt PNG schärfer.',
    ],
    support: 'Alle Geräte, Browser und Apps',
    size: 'Klein bei Fotos',
    updated: UPDATED,
  },
  png: {
    title: 'PNG: das verlustfreie Bildformat erklärt',
    description:
      'Was PNG ist, warum es verlustfrei arbeitet, wie es mit Transparenz umgeht und wann es JPG, WebP oder AVIF schlägt.',
    answer:
      'PNG ist ein verlustfreies Bildformat aus dem Jahr 1996. Es bewahrt jedes Pixel exakt, unterstützt Transparenz und ist ideal für Screenshots, Logos und Grafiken.',
    body: [
      'PNG komprimiert Bilder, ohne etwas wegzulassen, mit demselben Deflate-Verfahren wie ZIP-Dateien. Farbflächen, Text und harte Kanten lassen sich sehr gut komprimieren, deshalb sind Screenshots und Illustrationen als PNG oft kleiner als als JPG. Bei Fotos ist es umgekehrt: Ihr natürliches Rauschen lässt sich verlustfrei kaum komprimieren, ein Foto als PNG ist groß.',
      'PNG unterstützt volle Transparenz mit weichen Kanten, funktioniert in jedem Browser und Bildprogramm und verliert beim erneuten Speichern nichts – damit ist es das Standard-Arbeitsformat für Design und Bildbearbeitung.',
      'Nimm PNG für alles mit Text, Linien oder Transparenz und als Masterkopie während der Bearbeitung. Für Fotos im Web sind WebP oder AVIF viel kleiner, zum Teilen von Fotos ist JPG kleiner.',
    ],
    support: 'Alle Geräte, Browser und Apps',
    size: 'Groß bei Fotos, klein bei Grafiken',
    updated: UPDATED,
  },
  webp: {
    title: 'WebP: Googles Bildformat fürs Web erklärt',
    description:
      'WebP erklärt: verlustbehafteter und verlustfreier Modus, Transparenz, Animation, Browserunterstützung und der Vergleich mit JPG und PNG.',
    answer:
      'WebP ist ein Bildformat, das Google 2010 fürs Web veröffentlicht hat. Es macht Dateien etwa 25–35 % kleiner als JPG und unterstützt Transparenz und Animation.',
    body: [
      'WebP hat zwei Modi. Verlustbehaftetes WebP basiert auf dem Videocodec VP8, konkurriert mit JPG und liefert bei ähnlicher Qualität kleinere Dateien. Verlustfreies WebP konkurriert mit PNG und ist meist rund ein Viertel kleiner. Beide Modi unterstützen Transparenz, und WebP kann auch Animationen enthalten und so GIF ersetzen.',
      'Alle aktuellen Browser zeigen WebP an, Safari seit Version 14 – damit ist es eine sichere Wahl für Websites. Außerhalb des Browsers ist die Unterstützung auf neueren Systemen gut, fehlt aber noch in manchen älteren Bildprogrammen, Office-Programmen und Upload-Formularen.',
      'Nutze WebP, um Bilder auf Websites und in Apps zu veröffentlichen. Für maximale Kompression in modernen Browsern vergleiche mit AVIF; für Dateien, die du verschickst oder druckst, behalte eine JPG- oder PNG-Kopie.',
    ],
    support: 'Alle aktuellen Browser; die meisten neueren Apps',
    size: 'Kleiner als JPG und PNG',
    updated: UPDATED,
  },
  avif: {
    title: 'AVIF: das AV1-Bildformat erklärt',
    description:
      'Was AVIF ist, warum die Dateien so klein sind, welche Browser es unterstützen und wann es WebP oder JPG vorzuziehen ist.',
    answer:
      'AVIF ist ein Bildformat auf Basis des Videocodecs AV1, veröffentlicht 2019. Es macht Bilder oft nur halb so groß wie ein JPG ähnlicher Qualität.',
    body: [
      'AVIF stammt von der Alliance for Open Media, zu deren Mitgliedern Google, Apple, Microsoft, Mozilla und Netflix gehören, und ist lizenzfrei. Es kommt besonders gut mit weichen Verläufen und niedrigen Bitraten zurecht, unterstützt Transparenz, HDR und 10-Bit-Farbe und kann Animationen speichern.',
      'Chrome, Edge, Firefox und Safari ab Version 16 zeigen AVIF an. Das Kodieren dauert länger als bei JPG oder WebP, deshalb erledigen Konverter es im Hintergrund, und Desktop-Software holt bei der Unterstützung noch auf.',
      'Nutze AVIF für Websites und Apps, bei denen jedes Kilobyte zählt, am besten mit WebP- oder JPG-Fallback für ältere Browser. Zum Bearbeiten und Teilen behalte PNG- oder JPG-Versionen.',
    ],
    support: 'Aktuelle Browser; eingeschränkt in Desktop-Apps',
    size: 'Sehr klein',
    updated: UPDATED,
  },
  gif: {
    title: 'GIF: das Format für animierte Bilder',
    description:
      'GIF erklärt: 256 Farben, einfache Transparenz und Animation, warum die Dateien groß sind und moderne Alternativen wie WebP.',
    answer:
      'GIF ist ein Bildformat von 1987, das einfache Animation und Transparenz unterstützt, aber nur 256 Farben pro Frame. Bekannt ist es vor allem für kurze Animationen in Endlosschleife.',
    body: [
      'GIF nutzt eine Palette von höchstens 256 Farben und verlustfreie LZW-Kompression. Das passt zu Logos, Icons und einfachen Zeichnungen, doch Fotos verlieren Nuancen und zeigen Streifen. Transparenz gibt es nur ganz oder gar nicht: Ein Pixel ist entweder vollständig transparent oder vollständig deckend.',
      'Animierte GIFs sind in Messengern und im Web allgegenwärtig, dabei aber ineffizient: Wenige Sekunden Animation können mehrere Megabyte wiegen. Animiertes WebP, AVIF und kurze Videos sehen besser aus und sind viel kleiner.',
      'Verwende GIF, wenn eine Plattform es verlangt. Ansonsten wandle statische GIFs in PNG oder WebP um und nutze für neue Animationen moderne Formate.',
    ],
    support: 'Alle Browser und Apps',
    size: 'Oft groß',
    updated: UPDATED,
  },
  jxl: {
    title: 'JPEG XL (JXL): das JPEG der nächsten Generation',
    description:
      'JPEG XL erklärt: Kompression, verlustfreie JPEG-Neukomprimierung, HDR, Transparenz, aktuelle Browserunterstützung und Einsatzzwecke.',
    answer:
      'JPEG XL (.jxl) ist ein modernes Bildformat, 2022 als Nachfolger von JPEG standardisiert. Es bietet bessere Kompression, HDR und Transparenz.',
    body: [
      'JPEG XL deckt verlustbehaftete und verlustfreie Kompression ab, hohe Bittiefen, große Farbräume, Transparenz und Animation. Einzigartig ist die verlustfreie JPEG-Neukomprimierung: Ein vorhandenes JPEG lässt sich etwa 20 % kleiner speichern und Bit für Bit wiederherstellen.',
      'Die Unterstützung ist uneinheitlich. Safari ab Version 17 zeigt es an, und einige Kameras und Bildprogramme speichern es, Chrome und Edge zeigen es derzeit aber nicht an. Für sich allein ist es deshalb noch kein sicheres Webformat.',
      'Nutze JPEG XL für Archive und Abläufe, deren Software es unterstützt. Fürs Web sind heute AVIF und WebP die praktische Wahl, und JPG bleibt der universelle Fallback.',
    ],
    support: 'Safari 17+, einige Apps',
    size: 'Sehr klein',
    updated: UPDATED,
  },
  heic: {
    title: 'HEIC / HEIF: das iPhone-Fotoformat erklärt',
    description:
      'Was HEIC ist, warum iPhones es nutzen, warum Windows sich damit schwertut und wie du HEIC-Fotos in JPG umwandelst.',
    answer:
      'HEIC ist das Fotoformat, das iPhone und iPad seit iOS 11 (2017) standardmäßig verwenden. Es basiert auf dem HEVC-Codec und macht Fotos etwa halb so groß wie JPGs.',
    body: [
      'HEIC ist Apples Bezeichnung für HEIF-Bilder, die mit HEVC (H.265) komprimiert sind. Neben kleinen Dateien kann der Container Tiefenkarten, Live Photos und Bildsequenzen enthalten, und er unterstützt 10-Bit-Farbe.',
      'Apple-Geräte öffnen HEIC von Haus aus, außerhalb dieser Welt ist die Unterstützung aber lückenhaft: Windows braucht eine Erweiterung, viele Websites lehnen HEIC-Uploads ab, und ältere Apps können es nicht lesen. HEVC ist außerdem patentgeschützt, was die Verbreitung in Browsern bremst; nur Safari zeigt HEIC an.',
      'Behalte HEIC auf deinen Geräten, um Platz zu sparen, und wandle in JPG um, wenn du Fotos teilst, hochlädst oder langfristig archivierst. Du kannst die iPhone-Kamera auch auf „Maximale Kompatibilität“ stellen und direkt JPGs aufnehmen.',
    ],
    support: 'Apple-Geräte; anderswo eingeschränkt',
    size: 'Klein',
    updated: UPDATED,
  },
  svg: {
    title: 'SVG: Vektorgrafik fürs Web erklärt',
    description:
      'SVG erklärt: warum Vektorbilder in jeder Größe scharf bleiben, wann du sie nutzen solltest und wie du SVG in PNG umwandelst.',
    answer:
      'SVG ist ein Vektorbildformat auf XML-Basis. Es beschreibt Formen und Text statt Pixeln und bleibt deshalb in jeder Größe scharf.',
    body: [
      'Eine SVG-Datei ist Text: Pfade, Kreise, Verläufe und Schriften, beschrieben als Markup, das der Browser in jeder benötigten Größe zeichnet. Das ist ideal für Logos, Icons, Diagramme und Illustrationen, die auf jedem Bildschirm gestochen scharf bleiben und oft winzig sind.',
      'Für Fotos ist SVG nicht geeignet, und weil es Skripte und Verweise auf externe Ressourcen enthalten kann, lehnen viele Plattformen SVG-Uploads aus Sicherheitsgründen ab. Soziale Netzwerke, E-Mail-Programme und Office-Tools wollen meist eine Rastergrafik.',
      'Nutze SVG für Oberflächengrafiken im Web. Wird eine Rastergrafik verlangt, wandle es in PNG um, damit Transparenz und scharfe Kanten erhalten bleiben.',
    ],
    support: 'Alle Browser; in Apps eingeschränkt',
    size: 'Winzig bei einfachen Grafiken',
    updated: UPDATED,
  },
  bmp: {
    title: 'BMP: das Windows-Bitmap-Format erklärt',
    description:
      'BMP erklärt: ein unkomprimiertes Windows-Bildformat, warum die Dateien riesig sind und in welches Format du es umwandeln solltest.',
    answer:
      'BMP ist das Bitmap-Bildformat von Windows. Es speichert die Pixel meist ohne Kompression, die Dateien sind deshalb sehr groß.',
    body: [
      'BMP kam mit den frühen Windows-Versionen auf. Eine typische BMP speichert jedes Pixel als rohe Farbwerte: leicht zu lesen, aber schwer. Ein Full-HD-Screenshot wiegt als BMP rund 6 MB, als PNG nur einige Hundert Kilobyte.',
      'Manche ältere Software, Industrieanlagen und wissenschaftliche Werkzeuge erzeugen es noch, und Windows öffnet es überall, zum Teilen oder fürs Web ist es aber eine schlechte Wahl.',
      'Wandle BMP für Screenshots und Grafiken in PNG um, für Fotos in JPG. Beide sind viel kleiner und überall lesbar.',
    ],
    support: 'Windows, die meisten Browser',
    size: 'Sehr groß',
    updated: UPDATED,
  },
  ico: {
    title: 'ICO-Datei: favicon.ico einfach erklärt',
    description:
      'Was eine ICO-Datei ist, warum eine favicon.ico mehrere Größen enthält und wie du kostenlos ein Favicon aus einem PNG oder JPG erstellst.',
    answer:
      'ICO ist das Icon-Format von Windows. Eine .ico-Datei enthält mehrere Größen desselben Icons, deshalb wird sie für Favicons von Websites verwendet.',
    body: [
      'Eine ICO-Datei ist ein kleiner Container für Bilder, meist 16, 32, 48 und 256 Pixel im Quadrat. System oder Browser wählt die passende Größe: Tab, Verknüpfung, Taskleiste. Moderne ICO-Dateien speichern jede Größe als PNG, Transparenz inklusive.',
      'Websites legen seit Ende der 1990er-Jahre eine favicon.ico ins Hauptverzeichnis, und Browser fragen sie immer noch automatisch ab. Heute deklarieren viele Websites zusätzlich PNG- und SVG-Icons, die ICO bleibt aber der universellste Fallback.',
      'Erstelle eine ICO aus einem quadratischen PNG von mindestens 256 × 256 Pixeln mit einem einfachen Motiv; feine Details verschwinden bei 16 Pixeln.',
    ],
    support: 'Windows, alle Browser (Favicons)',
    size: 'Klein',
    updated: UPDATED,
  },
  tiff: {
    title: 'TIFF: das Format für Scan und Druck',
    description:
      'TIFF erklärt: verlustfreie Bilder mit hoher Bittiefe für Scan und Druck, mehrseitige Dateien und die Umwandlung von TIFF in JPG.',
    answer:
      'TIFF ist ein Bildformat von 1986 für Scans, Druck und professionelle Fotografie. Es speichert Bilder in hoher Qualität, oft verlustfrei, in großen Dateien.',
    body: [
      'TIFF ist flexibel: unkomprimiert oder mit LZW, Deflate oder JPEG komprimiert, mit 8 oder 16 Bit pro Kanal, mit mehreren Seiten und umfangreichen Metadaten. Diese Flexibilität machte es zum Referenzformat für Scanner, Verlage und Fotoarchive.',
      'Browser und Handys können TIFF in der Regel nicht anzeigen, und die Dateien sind groß – zum Teilen ist das unpraktisch.',
      'Behalte TIFF für Archiv und professionellen Druck, und wandle in JPG oder PNG um, wenn du teilst, mailst oder veröffentlichst.',
    ],
    support: 'Profi- und Drucksoftware; keine Browser',
    size: 'Groß',
    updated: UPDATED,
  },
  tga: {
    title: 'TGA (Targa): das Grafikformat erklärt',
    description:
      'TGA erklärt: ein einfaches Rasterformat aus den 1980ern, das in Spielen und 3D noch genutzt wird, und wie du es umwandelst.',
    answer:
      'TGA oder Targa ist ein Rasterbildformat aus dem Jahr 1984. Es ist einfach, unterstützt Transparenz und wird noch für Spieletexturen und 3D-Rendering verwendet.',
    body: [
      'TGA speichert Pixel unkomprimiert oder mit einfacher Lauflängenkodierung, optional mit Alphakanal. Diese Einfachheit machte es bei frühen Grafikkarten, in der Videoproduktion und in Spiele-Engines beliebt, und manche 3D- und Textur-Tools nutzen es bis heute.',
      'Browser und die meisten Foto-Apps können TGA-Dateien nicht öffnen. Als PNG bleibt die Transparenz erhalten, und das Bild lässt sich überall ansehen.',
      'Wandle TGA zum Teilen oder Veröffentlichen in PNG um und behalte die TGA, wenn eine Spiele-Engine oder ein Tool sie verlangt.',
    ],
    support: 'Spiele- und 3D-Tools',
    size: 'Groß',
    updated: UPDATED,
  },
  psd: {
    title: 'PSD: Photoshop-Dokumente erklärt',
    description:
      'Was eine PSD-Datei enthält, warum sie Photoshop oder ein kompatibles Programm braucht und wie du daraus ein PNG machst.',
    answer:
      'PSD ist das native Dateiformat von Adobe Photoshop. Es speichert Ebenen, Masken, Text und Effekte, damit das Dokument bearbeitbar bleibt.',
    body: [
      'Eine PSD speichert jedes Element eines Photoshop-Dokuments separat, deshalb sind die Dateien groß und auf Bildbearbeitungsprogramme zugeschnitten. Ist „Kompatibilität maximieren“ aktiv, legt Photoshop außerdem eine zusammengefügte Vorschau des gesamten Bildes in der Datei ab.',
      'Bildbetrachter und Browser zeigen PSD nicht an; Programme wie Photopea, GIMP und Affinity Photo öffnen viele PSD-Dateien.',
      'Um ein Design zu teilen, wandle die PSD in PNG um, das die Transparenz behält, oder bei Fotos in JPG.',
    ],
    support: 'Photoshop und kompatible Programme',
    size: 'Groß',
    updated: UPDATED,
  },
  raw: {
    title: 'Kamera-RAW (NEF, CR2, ARW, DNG) erklärt',
    description:
      'Was Kamera-RAW-Dateien sind, warum Fotografen in RAW fotografieren und wie du NEF, CR2, ARW oder DNG in JPG umwandelst.',
    answer:
      'Eine RAW-Datei enthält die unbearbeiteten Daten eines Kamerasensors. Jeder Hersteller hat ein eigenes RAW-Format, etwa Nikon NEF, Canon CR2 und CR3, Sony ARW und Adobe DNG.',
    body: [
      'RAW-Dateien bewahren alles, was der Sensor aufgezeichnet hat, meist mit 12 oder 14 Bit pro Kanal, noch vor Weißabgleich, Schärfung und Kompression. Dieser Spielraum erlaubt es Fotografen, Lichter und Schatten zu retten und Farben im RAW-Konverter präzise einzustellen.',
      'Der Preis sind Dateigröße und Kompatibilität: RAW-Dateien sind groß, die Formate meist proprietär, und Handys, Browser und Websites können sie nicht anzeigen. Sie müssen erst zu einem normalen Bild entwickelt werden.',
      'Behalte RAW-Dateien als Originale und wandle sie in JPG um, um schnell zu teilen, hochzuladen oder zu drucken.',
    ],
    support: 'Nur RAW-Programme',
    size: 'Sehr groß',
    updated: UPDATED,
  },
  pdf: {
    title: 'PDF-Seiten als Bilder: das Wichtigste',
    description:
      'Wie PDF-Dokumente und Bilder zusammenhängen, wann du eine PDF-Seite in JPG oder PNG umwandelst und welche Auflösung dich erwartet.',
    answer:
      'PDF ist ein Dokumentformat, das Adobe 1993 entwickelt hat und das als ISO 32000 standardisiert ist. Eine Seite kann Text, Vektorgrafik und Bilder mischen und lässt sich als Bild rendern.',
    body: [
      'Ein PDF beschreibt Seiten so genau, dass sie überall gleich aussehen, mit eingebetteten Schriften und Bildern. Text und Vektorzeichnungen bleiben bei jedem Zoom scharf, anders als bei einem Bild.',
      'Manchmal brauchst du trotzdem ein Bild der Seite: einen Post in sozialen Netzwerken, eine Folie, ein Vorschaubild oder ein Formular, das nur Bilder annimmt. Wird die Seite in einer festgelegten Auflösung gerendert, entsteht dieses Bild.',
      'Wandle eine PDF-Seite für Text und Diagramme in PNG um, oder in JPG, wenn die Seite hauptsächlich aus Fotos besteht.',
    ],
    support: 'Alle Geräte (als Dokumente)',
    size: 'Unterschiedlich',
    updated: UPDATED,
  },
};
