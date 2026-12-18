import type { SeoContent } from '@/lib/seo/content.ts';

const UPDATED = '2026-11-30';

export const pairs: SeoContent['pairs'] = {
  'heic-to-jpg': {
    title: 'HEIC in JPG umwandeln – kostenlos & privat',
    description:
      'iPhone-HEIC-Fotos kostenlos im Browser in JPG umwandeln, unter Windows, Mac, Android oder iPhone. Ohne Anmeldung, ohne Upload.',
    answer:
      'Um HEIC in JPG umzuwandeln, zieh deine iPhone-Fotos auf ImgAlchemy und lade die JPGs herunter. Das ist kostenlos, ohne Anmeldung und funktioniert in jedem Browser, ohne dass deine Fotos irgendwohin geschickt werden.',
    explainer: [
      'Seit iOS 11 (2017) speichern iPhone und iPad Fotos im HEIC-Format. Das Bild wird mit dem Videocodec HEVC (H.265) komprimiert und braucht dadurch meist nur halb so viel Platz wie ein JPEG ähnlicher Qualität. Der Haken ist die Kompatibilität: Windows braucht eine Erweiterung, um HEIC zu öffnen, viele Websites lehnen es beim Hochladen ab, und ältere Programme zeigen schlicht eine Fehlermeldung.',
      'JPG setzt auf das Gegenteil. Es stammt von 1992, komprimiert weniger effizient und lässt sich dafür überall öffnen: auf jedem Handy, Computer und Browser, an jedem Fotoautomaten und bei jedem Fotodienst.',
      'HEIC in JPG umzuwandeln ist deshalb die sichere Wahl, wenn du Fotos verschickst, in ein Formular oder auf einen Marktplatz hochlädst oder in einem Archiv aufbewahrst, das lange halten soll. ImgAlchemy behält die Ausrichtung deiner Fotos bei, entfernt standardmäßig Standort- und Kameradaten und lässt dich die JPG-Qualität wählen (standardmäßig 82, ein guter Kompromiss aus Dateigröße und Details). Safari liest HEIC selbst; in Chrome, Edge und Firefox lädt ImgAlchemy beim ersten Foto einen eigenen HEIC-Decoder, sodass die Umwandlung immer auf deinem Gerät läuft.',
    ],
    faq: [
      {
        q: 'Wie wandle ich HEIC unter Windows in JPG um?',
        a: 'Öffne diese Seite in Chrome, Edge oder Firefox, zieh die HEIC-Dateien hinein und lade die JPGs herunter. Die HEIF- oder HEVC-Erweiterungen von Windows brauchst du nicht: Das Dekodieren passiert im Browser selbst.',
      },
      {
        q: 'Verliert man beim Umwandeln von HEIC in JPG Qualität?',
        a: 'Ein wenig, weil JPG anders komprimiert. Bei der Standardqualität 82 ist der Unterschied aber kaum zu sehen. Erhöhe die Qualität in den Einstellungen, wenn du die Fotos bearbeiten oder drucken willst.',
      },
      {
        q: 'Ist es sicher, HEIC-Fotos online umzuwandeln?',
        a: 'Ja. Die Fotos werden in deinem Browser umgewandelt und verlassen nie dein Gerät: Es wird nichts hochgeladen, und Standortdaten werden standardmäßig aus den JPGs entfernt.',
      },
      {
        q: 'Kann ich viele HEIC-Fotos auf einmal umwandeln?',
        a: 'Ja. Zieh einen ganzen Ordner hinein oder wähle Hunderte Fotos aus. Sie werden nacheinander umgewandelt, und du kannst alle zusammen als ZIP herunterladen.',
      },
      {
        q: 'Warum sind meine iPhone-Fotos im HEIC-Format?',
        a: 'Weil „High Efficiency“ das Standardformat der Kamera ist. Unter Einstellungen > Kamera > Formate kannst du auf „Maximale Kompatibilität“ umstellen und direkt JPGs aufnehmen.',
      },
    ],
    updated: UPDATED,
  },
  'heic-to-png': {
    title: 'HEIC in PNG umwandeln – kostenlos & privat',
    description:
      'iPhone-HEIC-Fotos in jedem Browser verlustfrei in PNG umwandeln, kostenlos und ohne Anmeldung. Alles passiert auf deinem Gerät.',
    answer:
      'Um HEIC in PNG umzuwandeln, zieh die Fotos auf ImgAlchemy, lass PNG ausgewählt und lade die Dateien herunter. Das ist kostenlos, und die Umwandlung läuft in jedem Browser auf deinem Gerät.',
    explainer: [
      'HEIC-Fotos stammen von iPhone und iPad. Durch die HEVC-Kompression sind sie klein, lassen sich außerhalb der Apple-Welt aber schlecht öffnen. PNG dagegen ist verlustfrei: Liegt dein Foto erst einmal als PNG vor, kannst du es beliebig oft bearbeiten und speichern, ohne dass neue Kompressionsartefakte entstehen.',
      'Damit ist PNG das bessere Ziel, wenn das Foto ein Ausgangspunkt ist und kein Endergebnis: ein Screenshot vom Handy, den du beschriften willst, ein Bild für die Retusche, ein Motiv für ein Layout oder ein Freisteller, der später Transparenz braucht. Der Preis ist die Dateigröße. Ein Foto als PNG ist oft um ein Vielfaches größer als dasselbe Foto als JPG, weil verlustfreie Kompression das feine Rauschen echter Fotos nicht weglassen darf.',
      'Wenn du deine Fotos nur teilen oder hochladen willst, ist HEIC in JPG meist die bessere Wahl. Willst du jedes Pixel genau so behalten, wie es dekodiert wurde, nimm PNG. ImgAlchemy behält die Ausrichtung bei, entfernt Standortdaten und bietet in den Einstellungen die OxiPNG-Optimierung an, die ohne jeden Verlust noch ein paar Bytes einspart.',
    ],
    faq: [
      {
        q: 'Ist PNG für iPhone-Fotos besser als JPG?',
        a: 'PNG behält jedes Pixel, erzeugt aber deutlich größere Dateien. Zum Teilen reicht JPG; für Bearbeitung, Gestaltung oder eine dekodierte Masterkopie ist PNG sicherer.',
      },
      {
        q: 'Warum ist mein PNG so viel größer als das HEIC?',
        a: 'HEIC nutzt eine moderne verlustbehaftete Kompression, PNG eine verlustfreie. Fotos enthalten viele feine Details, die PNG vollständig speichern muss, deshalb wächst die Datei.',
      },
      {
        q: 'Kann ich HEIC in PNG umwandeln, ohne etwas hochzuladen?',
        a: 'Ja. Safari dekodiert HEIC selbst, und andere Browser nutzen den eingebauten Decoder von ImgAlchemy: Die Fotos werden auf deinem Gerät umgewandelt, und nichts wird hochgeladen.',
      },
      {
        q: 'Bleibt im PNG die Transparenz erhalten?',
        a: 'Kamerafotos haben keine transparenten Bereiche, also gibt es nichts zu erhalten. Hat das HEIC-Bild einen Alphakanal, übernimmt das PNG ihn.',
      },
    ],
    updated: UPDATED,
  },
  'webp-to-jpg': {
    title: 'WebP in JPG umwandeln – kostenlos & privat',
    description:
      'WebP-Bilder im Browser in JPG umwandeln: kostenlos, ohne Anmeldung, ohne Upload. Mehrere Dateien auf einmal und alles als ZIP herunterladen.',
    answer:
      'Um WebP in JPG umzuwandeln, zieh die Bilder auf ImgAlchemy und lade die JPGs herunter. Das ist kostenlos, unbegrenzt, und deine Bilder verlassen nie dein Gerät.',
    explainer: [
      'Google hat WebP 2010 vorgestellt, um Webseiten leichter zu machen. Heute zeigen alle großen Browser das Format an – deshalb landen so viele Bilder, die du von Websites speicherst, als .webp-Datei auf deinem Rechner. Außerhalb des Browsers sieht es anders aus: Manche Bildbearbeitungen, ältere Office-Versionen, Druckdienste und Upload-Formulare lehnen WebP noch ab.',
      'JPG ist die universelle Ausweichlösung. Bei gleicher Qualität etwas größer als WebP, aber niemand fragt, was das für eine Datei ist. WebP in JPG umzuwandeln ist der schnellste Weg, ein heruntergeladenes Bild in einem Dokument, als E-Mail-Anhang, für eine Fotobestellung oder auf einer Website zu verwenden, die nur JPG akzeptiert.',
      'Gut zu wissen: JPG kennt keine Transparenz. Hat das WebP transparente Bereiche, wie es bei Logos und Stickern oft der Fall ist, werden sie standardmäßig weiß gefüllt; eine andere Hintergrundfarbe wählst du in den Einstellungen. Soll die Transparenz erhalten bleiben, wandle WebP stattdessen in PNG um. Animierte WebP-Dateien werden zu einem Standbild-JPG ihres ersten Frames.',
    ],
    faq: [
      {
        q: 'Wie speichere ich ein WebP-Bild als JPG?',
        a: 'Speichere das Bild, zieh die .webp-Datei hierher und lade das JPG herunter. Die Umwandlung erledigt dein Browser, also klappt das unter Windows, macOS, Linux, Android und auf dem iPhone.',
      },
      {
        q: 'Warum verwenden Websites WebP statt JPG?',
        a: 'Laut Google sind WebP-Dateien meist 25–35 % kleiner als JPGs ähnlicher Qualität, Seiten laden dadurch schneller.',
      },
      {
        q: 'Was passiert beim Umwandeln von WebP in JPG mit transparenten Bereichen?',
        a: 'JPG kann keine Transparenz speichern, daher bekommen diese Bereiche eine Hintergrundfarbe: standardmäßig Weiß oder die Farbe, die du in den Einstellungen wählst.',
      },
      {
        q: 'Verschlechtert sich die Qualität von WebP zu JPG?',
        a: 'Nur minimal. Bei der Standardqualität 82 siehst du auf dem Bildschirm keinen Unterschied; für den Druck wähle einen höheren Wert.',
      },
    ],
    updated: UPDATED,
  },
  'webp-to-png': {
    title: 'WebP in PNG umwandeln – kostenlos & privat',
    description:
      'WebP mit Transparenz in PNG umwandeln, direkt im Browser. Kostenlos, ohne Anmeldung, nichts wird hochgeladen, ZIP-Download für viele Dateien.',
    answer:
      'Um WebP in PNG umzuwandeln, zieh die Bilder auf ImgAlchemy, wähle PNG und lade die Dateien herunter. Die Transparenz bleibt erhalten, es ist kostenlos, und nichts verlässt dein Gerät.',
    explainer: [
      'WebP-Bilder können verlustbehaftet oder verlustfrei sein, und beide Varianten unterstützen Transparenz. PNG ist das bewährte verlustfreie Format, das jedes Bildprogramm, Designtool und Betriebssystem versteht – das natürliche Ziel, wenn ein WebP bearbeitet werden soll.',
      'Diese Umwandlung passt zu Logos, Icons, Stickern, Screenshots und Grafiken mit harten Kanten oder transparentem Hintergrund. Ein verlustfreies WebP wird als PNG pixelgenau übernommen. Ein verlustbehaftetes WebP wird so eingefroren, wie es ist: PNG kann bereits verlorene Details nicht zurückholen, fügt aber auch beim hundertsten Speichern keine neuen Artefakte hinzu.',
      'Rechne mit größeren Dateien. PNG komprimiert Flächen und Text effizient, Fotos aber deutlich schlechter, sodass ein WebP-Foto als PNG um ein Vielfaches wachsen kann. Geht es um ein Foto und brauchst du nur Kompatibilität, ist WebP in JPG die kleinere Lösung. In den Einstellungen kannst du die OxiPNG-Optimierung aktivieren, die das PNG verlustfrei nachkomprimiert.',
      'Typische Beispiele sind Logos aus einem Onlineshop, Sticker aus Messengern oder Grafiken von einer Website, die du in einem Designprogramm weiterverwenden möchtest.',
    ],
    faq: [
      {
        q: 'Bleibt bei WebP zu PNG die Transparenz erhalten?',
        a: 'Ja. Transparente und halbtransparente Bereiche bleiben exakt erhalten – das ist der Hauptgrund, PNG statt JPG zu wählen.',
      },
      {
        q: 'Warum ist das PNG größer als das WebP?',
        a: 'WebP komprimiert besser, vor allem im verlustbehafteten Modus. PNG ist verlustfrei und speichert mehr Daten, daher braucht dasselbe Bild mehr Platz.',
      },
      {
        q: 'Kann ich animierte WebP-Dateien in PNG umwandeln?',
        a: 'Ja: Du bekommst ein animiertes PNG (APNG), das jeder aktuelle Browser abspielt. Manche Apps zeigen nur den ersten Frame, im Zweifel ist GIF die sichere Wahl.',
      },
      {
        q: 'Läuft die Umwandlung auf meinem Computer?',
        a: 'Ja. Dein Browser dekodiert das WebP und schreibt das PNG lokal, die Datei wird nie hochgeladen.',
      },
    ],
    updated: '2026-12-18',
  },
  'png-to-jpg': {
    title: 'PNG in JPG umwandeln – kostenlos & privat',
    description:
      'PNG-Bilder im Browser in JPG umwandeln und verkleinern. Kostenlos, unbegrenzt, ohne Upload. Qualität und Hintergrundfarbe frei wählbar.',
    answer:
      'Um PNG in JPG umzuwandeln, zieh deine PNG-Dateien auf ImgAlchemy und lade die JPGs herunter. Das ist kostenlos, unbegrenzt, und die Bilder verlassen nie dein Gerät.',
    explainer: [
      'PNG speichert Bilder verlustfrei. Für Screenshots, Diagramme und Grafiken mit Text ist das ideal, für Fotos aber schwer. Ein als PNG gespeichertes Foto ist oft drei- bis fünfmal so groß wie dasselbe Foto als gutes JPG – und das merkst du an langsamen Seiten, vollen Postfächern und Upload-Limits.',
      'PNG in JPG umzuwandeln tauscht einen kleinen, meist unsichtbaren Detailverlust gegen eine deutlich kleinere Datei. Das lohnt sich bei Fotos, Scans und Screenshots von Fotos, die du mailen, hochladen oder veröffentlichen willst. Bei Bildern aus Farbflächen und scharfem Text kann die JPG-Kompression leichte Säume um Buchstaben erzeugen; behalte solche Bilder als PNG oder probier PNG in WebP, das beides gut kann.',
      'Der zweite Unterschied ist die Transparenz. JPG hat keine, daher werden transparente Pixel mit einer Hintergrundfarbe gefüllt, standardmäßig Weiß. Bei ImgAlchemy wählst du diese Farbe und die JPG-Qualität selbst. Kodiert wird standardmäßig mit MozJPEG im progressiven Modus, was bei gleicher Qualität kleinere Dateien liefert als die meisten Bildbearbeitungen.',
    ],
    faq: [
      {
        q: 'Wie viel kleiner ist JPG als PNG?',
        a: 'Bei Fotos oft drei- bis fünfmal kleiner bei Qualität 82. Bei Screenshots mit großen Farbflächen ist der Gewinn geringer, manchmal ist PNG sogar kleiner.',
      },
      {
        q: 'Was passiert mit dem transparenten Hintergrund?',
        a: 'Er wird standardmäßig weiß. Wähle vor der Umwandlung in den Einstellungen eine andere Hintergrundfarbe.',
      },
      {
        q: 'Ist die Umwandlung von PNG in JPG verlustfrei?',
        a: 'Nein, JPG ist ein verlustbehaftetes Format. Bei hoher Qualität sieht man den Verlust nicht, für eine exakte Kopie behalte aber das PNG.',
      },
      {
        q: 'Kann ich PNG auf dem Handy in JPG umwandeln?',
        a: 'Ja. Öffne diese Seite auf Android oder dem iPhone, wähle die Bilder aus der Galerie und lade die JPGs herunter. Umgewandelt wird auf dem Handy selbst.',
      },
    ],
    updated: UPDATED,
  },
  'jpg-to-png': {
    title: 'JPG in PNG umwandeln – kostenlos & privat',
    description:
      'JPG-Fotos im Browser in verlustfreies PNG umwandeln, für Bearbeitung und Design. Kostenlos, ohne Anmeldung und Upload, ZIP-Download.',
    answer:
      'Um JPG in PNG umzuwandeln, zieh die JPG-Dateien auf ImgAlchemy, wähle PNG und lade das Ergebnis herunter. Das ist kostenlos und läuft komplett auf deinem Gerät.',
    explainer: [
      'Es gibt zwei typische Gründe, JPG in PNG umzuwandeln: Ein Tool oder eine Vorlage akzeptiert nur PNG, oder das Bild wird mehrmals bearbeitet. Ein JPG wird bei jedem Speichern erneut komprimiert und verliert dabei weitere Details; ein PNG lässt sich beliebig oft bearbeiten und speichern, ohne diesen Generationsverlust.',
      'Was die Umwandlung nicht kann: Qualität zurückbringen. Das PNG ist eine exakte Kopie des dekodierten JPGs, mitsamt aller Kompressionsartefakte, und es erzeugt auch keine Transparenz von selbst – der Hintergrund bleibt, wie er war. Für einen transparenten Hintergrund musst du das Motiv nach der Umwandlung in einem Bildprogramm freistellen.',
      'Das PNG wird größer als das JPG, bei Fotos manchmal deutlich, weil es jedes Pixel verlustfrei speichert. Geht es dir um eine kleinere oder modernere Datei statt um Bearbeitung, bist du mit JPG in WebP oder JPG in AVIF besser beraten. In den Einstellungen kann die OxiPNG-Optimierung das PNG noch etwas verkleinern, ohne ein einziges Pixel zu verändern.',
    ],
    faq: [
      {
        q: 'Verbessert die Umwandlung von JPG in PNG die Qualität?',
        a: 'Nein. Das PNG übernimmt das JPG genau so, wie es ist, Artefakte inklusive. Es verhindert nur weitere Verluste beim erneuten Bearbeiten und Speichern.',
      },
      {
        q: 'Hat das PNG einen transparenten Hintergrund?',
        a: 'Nein. Ein JPG hat keine Transparenz, also behält das PNG denselben deckenden Hintergrund. Entferne ihn bei Bedarf danach in einem Bildprogramm.',
      },
      {
        q: 'Warum ist mein PNG größer als das JPG?',
        a: 'PNG komprimiert verlustfrei und behält deshalb alle feinen Details des Fotos – das braucht mehr Platz als die verlustbehaftete JPG-Kompression.',
      },
      {
        q: 'Wie wandle ich mehrere JPGs gleichzeitig in PNG um?',
        a: 'Wähle alle Dateien zusammen aus oder zieh sie gemeinsam hinein. Sie werden parallel umgewandelt, und du lädst sie in einem ZIP herunter.',
      },
    ],
    updated: UPDATED,
  },
  'png-to-webp': {
    title: 'PNG in WebP umwandeln – kostenlos & privat',
    description:
      'PNG-Bilder fürs Web verkleinern: im Browser in WebP umwandeln, mit Transparenz. Kostenlos, unbegrenzt, nichts wird hochgeladen.',
    answer:
      'Um PNG in WebP umzuwandeln, zieh deine PNGs auf ImgAlchemy und lade die WebP-Dateien herunter. Das ist kostenlos, die Transparenz bleibt erhalten, und alles läuft in deinem Browser.',
    explainer: [
      'WebP wurde entwickelt, um im Web sowohl JPG als auch PNG zu ersetzen. Im verlustfreien Modus ist es meist rund ein Viertel kleiner als PNG, im verlustbehafteten Modus kann es ein PNG-Foto um ein Vielfaches verkleinern und trotzdem Transparenz behalten – das kann JPG nicht.',
      'Genau diese Kombination macht PNG in WebP zur klassischen Optimierung für Websites: Produktfotos auf weißem oder transparentem Hintergrund, Illustrationen, Banner und Screenshots. Kleinere Bilder bedeuten schnellere Seiten, bessere Core Web Vitals und weniger Datenvolumen, und jeder aktuelle Browser zeigt WebP an.',
      'ImgAlchemy nutzt standardmäßig verlustbehaftetes WebP mit Qualität 80, passend für Fotos und die meisten Grafiken. Für Logos, Text und Pixel-Art schaltest du in den Einstellungen „Verlustfrei“ ein und behältst jedes Pixel; ein höherer Aufwand holt noch ein paar Bytes heraus, dauert aber länger. Behalte deine PNG-Originale für den Druck und für Programme, die WebP noch nicht öffnen.',
      'Für einen Onlineshop mit vielen Produktbildern kann der Wechsel von PNG zu WebP die Gesamtgröße einer Seite spürbar senken.',
    ],
    faq: [
      {
        q: 'Ist WebP besser als PNG?',
        a: 'Fürs Web meistens ja: kleinere Dateien mit Transparenz. PNG bleibt kompatibler mit älterer Software und Druckabläufen.',
      },
      {
        q: 'Bleibt bei PNG zu WebP die Transparenz erhalten?',
        a: 'Ja, in verlustbehaftetem wie verlustfreiem WebP. Auch halbtransparente Kanten bleiben erhalten.',
      },
      {
        q: 'Soll ich verlustfreies oder verlustbehaftetes WebP nehmen?',
        a: 'Verlustbehaftet für Fotos und die meisten Bilder, verlustfrei für Logos, Text, Screenshots und Pixel-Art, bei denen jedes Pixel zählt.',
      },
      {
        q: 'Unterstützen alle Browser WebP?',
        a: 'Ja, Chrome, Edge, Firefox und Safari (ab Version 14) zeigen WebP an.',
      },
    ],
    updated: UPDATED,
  },
  'jpg-to-webp': {
    title: 'JPG in WebP umwandeln – kostenlos & privat',
    description:
      'JPG-Fotos für schnellere Websites in WebP umwandeln, kostenlos und im Browser. Ohne Upload, ohne Limit, mit Qualitätsregler und ZIP-Download.',
    answer:
      'Um JPG in WebP umzuwandeln, zieh deine Fotos auf ImgAlchemy und lade die WebP-Dateien herunter. Das ist kostenlos, unbegrenzt, und die Fotos verlassen nie dein Gerät.',
    explainer: [
      'Laut Google sind WebP-Bilder etwa 25–35 % kleiner als JPGs vergleichbarer Qualität. Auf einer Seite voller Fotos spart das spürbar Ladezeit, mobiles Datenvolumen und Hosting-Kosten. Deshalb empfehlen Performance-Tools wie Lighthouse, Bilder als WebP auszuliefern.',
      'Beim Umwandeln von JPG in WebP wird das Foto neu kodiert. Starte also mit dem besten JPG, das du hast – am besten mit dem Original aus der Kamera oder dem Export aus deinem Bildprogramm statt mit einem Bild, das schon mehrfach komprimiert wurde. Bei der Standardqualität 80 können die meisten Menschen WebP und JPG auf dem Bildschirm nicht unterscheiden.',
      'WebP ist zum Veröffentlichen gedacht: für Websites, Onlineshops, Blogs und Apps. Zum Verschicken oder Drucken ist JPG weiterhin kompatibler, behalte also die Originale. Optimierst du eine Website, deren Besucher aktuelle Browser nutzen, vergleich auch mit JPG in AVIF – das wird oft noch kleiner.',
      'Ein typischer Fall ist ein Blog oder eine Portfolio-Seite mit großen Fotos: Als WebP laden die Bilder schneller, gerade über Mobilfunk.',
    ],
    faq: [
      {
        q: 'Wie viel kleiner ist WebP als JPG?',
        a: 'Meist 25–35 % bei ähnlicher Bildqualität, je nach Foto. Probier ein paar Qualitätsstufen aus, um deinen Kompromiss zu finden.',
      },
      {
        q: 'Verliert man beim Umwandeln von JPG in WebP Qualität?',
        a: 'Es ist eine zweite verlustbehaftete Kompression, aber bei Qualität 80 sieht man beim normalen Betrachten keinen Unterschied.',
      },
      {
        q: 'Ist WebP gut für SEO?',
        a: 'Kleinere Bilder machen Seiten schneller, und Geschwindigkeit gehört zur Seitennutzererfahrung, die Google misst. Das Format selbst ist kein Rankingfaktor.',
      },
      {
        q: 'Kann ich viele JPGs auf einmal in WebP umwandeln?',
        a: 'Ja. Zieh einen Ordner mit Fotos hinein; sie werden parallel in deinem Browser umgewandelt und gemeinsam als ZIP heruntergeladen.',
      },
    ],
    updated: UPDATED,
  },
  'avif-to-jpg': {
    title: 'AVIF in JPG umwandeln – kostenlos & privat',
    description:
      'AVIF-Bilder überall öffnen, indem du sie in JPG umwandelst. Kostenlos, im Browser, ohne Anmeldung und ohne Upload. ZIP-Download für viele Dateien.',
    answer:
      'Um AVIF in JPG umzuwandeln, zieh die AVIF-Dateien auf ImgAlchemy und lade die JPGs herunter. Das ist kostenlos, und die Umwandlung passiert auf deinem Gerät, ganz ohne Upload.',
    explainer: [
      'AVIF ist ein junges Bildformat auf Basis des Videocodecs AV1, 2019 von der Alliance for Open Media veröffentlicht. Es ist bemerkenswert effizient, bei gleicher Qualität oft kleiner als WebP, und moderne Browser zeigen es an. Deshalb liefern immer mehr Websites AVIF aus – und deshalb entpuppen sich gespeicherte Bilder aus dem Netz manchmal als .avif-Dateien.',
      'Das Problem beginnt, sobald das Bild den Browser verlässt. Viele Bildbetrachter, Office-Pakete, ältere Handys, Druckdienste und Upload-Formulare können AVIF noch nicht öffnen. Als JPG funktioniert die Datei überall, ist dafür aber größer.',
      'Wie JPG wird AVIF meist verlustbehaftet genutzt, die Umwandlung kostet also kaum mehr, als das AVIF ohnehin schon verloren hat. AVIF kann außerdem Transparenz enthalten, JPG nicht: Transparente Bereiche werden standardmäßig weiß gefüllt oder mit der Farbe, die du in den Einstellungen wählst. Soll die Transparenz bleiben, wandle AVIF stattdessen in PNG um.',
      'Typisch ist das bei Produktbildern oder Fotos, die du aus einem Onlineshop oder einer Bildergalerie gespeichert hast und nun in einem Dokument verwenden willst.',
    ],
    faq: [
      {
        q: 'Warum kann ich eine AVIF-Datei nicht öffnen?',
        a: 'Außerhalb von Browsern ist die Unterstützung noch lückenhaft, vor allem in älteren Windows-Apps und Bildprogrammen. Als JPG lässt sich das Bild überall öffnen.',
      },
      {
        q: 'Ist AVIF besser als JPG?',
        a: 'Bei der Kompression ja: AVIF-Dateien sind bei ähnlicher Qualität oft halb so groß wie ein JPG. Bei der Kompatibilität gewinnt JPG.',
      },
      {
        q: 'Funktioniert AVIF zu JPG auf dem iPhone?',
        a: 'Ja. Safari unterstützt AVIF seit iOS 16, ältere Geräte nutzen unseren eingebauten Decoder, umgewandelt wird also auf dem Handy.',
      },
      {
        q: 'Was passiert mit der Transparenz eines AVIF-Bildes?',
        a: 'JPG hat keine, daher bekommen transparente Pixel eine Hintergrundfarbe, standardmäßig Weiß. Mit AVIF zu PNG bleibt sie erhalten.',
      },
    ],
    updated: UPDATED,
  },
  'avif-to-png': {
    title: 'AVIF in PNG umwandeln – kostenlos & privat',
    description:
      'AVIF mit Transparenz in PNG umwandeln, direkt im Browser. Kostenlos, ohne Anmeldung, nichts wird hochgeladen, ZIP-Download für viele Dateien.',
    answer:
      'Um AVIF in PNG umzuwandeln, zieh die AVIF-Bilder auf ImgAlchemy, wähle PNG und lade die Dateien herunter. Die Transparenz bleibt erhalten, und die Umwandlung bleibt auf deinem Gerät.',
    explainer: [
      'AVIF speichert transparente Bilder mit hervorragender Kompression und ist daher beliebt für Sticker, freigestellte Produktfotos und Illustrationen auf modernen Websites. Bei Bildbearbeitungs- und Designprogrammen sieht es anders aus: Viele öffnen AVIF noch nicht, PNG dagegen funktioniert in allen.',
      'Beim Umwandeln von AVIF in PNG erhältst du eine verlustfreie Kopie des dekodierten Bildes, Alphakanal inklusive. Danach kannst du es bearbeiten, mit Ebenen kombinieren und beliebig oft speichern, ohne neue Artefakte. Was der AVIF-Encoder schon verworfen hat, kommt nicht zurück, aber es geht auch nichts mehr verloren.',
      'Das PNG wird deutlich größer als das AVIF – das ist der Preis verlustfreier Speicherung. Für eine Datei, die nur angesehen oder geteilt wird, ist AVIF in JPG kleiner, verliert aber die Transparenz. Unser Konverter liest AVIF mit dem Decoder deines Browsers, falls vorhanden, sonst mit einem eingebauten Decoder – es funktioniert also in jedem Browser.',
      'So kannst du etwa einen Sticker oder ein freigestelltes Produktbild aus dem Web in einem Layout weiterverwenden, ohne Kanten oder Hintergrund nachzuarbeiten.',
    ],
    faq: [
      {
        q: 'Bleibt bei AVIF zu PNG der transparente Hintergrund erhalten?',
        a: 'Ja. Der Alphakanal wird ins PNG übernommen, auch weiche, halbtransparente Kanten.',
      },
      {
        q: 'Was ist besser, AVIF oder PNG?',
        a: 'AVIF ist viel kleiner, PNG verlustfrei und überall lesbar. AVIF zum Veröffentlichen, PNG zum Bearbeiten.',
      },
      {
        q: 'Kann ich AVIF mit Paint unter Windows in PNG umwandeln?',
        a: 'Nur mit zusätzlich installierten Codecs. Diese Seite wandelt in jedem Browser um, ohne Installation.',
      },
      {
        q: 'Wird mein AVIF-Bild irgendwo hochgeladen?',
        a: 'Nein. Das AVIF wird in deinem Browser dekodiert und das PNG dort geschrieben.',
      },
    ],
    updated: UPDATED,
  },
  'jpg-to-avif': {
    title: 'JPG in AVIF umwandeln – kostenlos & privat',
    description:
      'JPG-Fotos als AVIF komprimieren und sehr leichte Webbilder erhalten. Kostenlos, im Browser, ohne Upload. Qualität und Tempo einstellbar.',
    answer:
      'Um JPG in AVIF umzuwandeln, zieh deine Fotos auf ImgAlchemy, wähle AVIF und lade die Dateien herunter. Das ist kostenlos, und die Kodierung läuft auf deinem Gerät.',
    explainer: [
      'AVIF gehört zu den effizientesten Bildformaten überhaupt. Es basiert auf dem lizenzfreien AV1-Codec, erzeugt oft Dateien, die nur halb so groß sind wie ein JPG mit ähnlicher Bildqualität, und hält Verläufe und Himmel bei kleinen Dateigrößen sauberer als JPG. Chrome, Edge, Firefox und Safari ab Version 16 zeigen es an.',
      'JPG in AVIF umzuwandeln ist deshalb eine starke Optimierung für fotolastige Websites, Galerien und Onlineshops. Es ist eine zweite verlustbehaftete Kompression, starte also mit dem hochwertigsten JPG, das du hast. Die Standardqualität 60 auf unserer AVIF-Skala liefert Ergebnisse, die einem guten JPG entsprechen; erhöhe sie für sehr detailreiche Bilder.',
      'AVIF zu kodieren ist rechenintensiv. Die Umwandlung läuft in Hintergrund-Workern, damit die Seite reaktionsschnell bleibt, große Stapel dauern aber länger als mit WebP. Der Aufwand-Regler wägt Tempo gegen Dateigröße ab. Behalte deine JPG-Originale: AVIF ist zum Veröffentlichen da, und ältere Software öffnet es nicht.',
      'Für einen Onlineshop oder eine Fotogalerie kann das die Ladezeit der Seiten deutlich verkürzen, ohne dass Besucher einen Unterschied sehen.',
    ],
    faq: [
      {
        q: 'Wie viel kleiner ist AVIF als JPG?',
        a: 'Oft rund 50 %, manchmal mehr, bei ähnlicher Bildqualität. Der genaue Gewinn hängt vom Foto und von den Einstellungen ab.',
      },
      {
        q: 'Warum dauert die Umwandlung in AVIF länger als in WebP?',
        a: 'Der AV1-Encoder sucht gründlicher nach einem effizienten Ergebnis. Mit geringerem Aufwand geht es schneller, die Dateien werden etwas größer.',
      },
      {
        q: 'Unterstützt das iPhone AVIF?',
        a: 'Ja, Safari zeigt AVIF seit iOS 16 und macOS Ventura an.',
      },
      {
        q: 'Soll ich für meine Website AVIF oder WebP nehmen?',
        a: 'AVIF gewinnt meist bei der Dateigröße, WebP beim Kodiertempo und bei älteren Browsern. Viele Websites liefern AVIF mit WebP- oder JPG-Fallback aus.',
      },
    ],
    updated: UPDATED,
  },
  'png-to-avif': {
    title: 'PNG in AVIF umwandeln – kostenlos & privat',
    description:
      'PNG in AVIF umwandeln und Bilder deutlich verkleinern, ohne die Transparenz zu verlieren. Kostenlos, im Browser, ohne Anmeldung und Upload.',
    answer:
      'Um PNG in AVIF umzuwandeln, zieh deine PNG-Dateien auf ImgAlchemy, wähle AVIF und lade das Ergebnis herunter. Die Transparenz bleibt erhalten, und die Dateien verlassen nie dein Gerät.',
    explainer: [
      'PNG ist verlustfrei und überall lesbar, aber groß. AVIF unterstützt ebenfalls Transparenz, kombiniert mit moderner AV1-Kompression: Eine PNG-Illustration, ein freigestelltes Produktfoto oder ein Screenshot schrumpft so auf einen Bruchteil, und der transparente Hintergrund bleibt.',
      'Am größten ist der Gewinn bei fotografischen PNGs, die sich verlustfrei schlecht komprimieren lassen. Auch flache Grafiken mit Text werden als AVIF kleiner, prüfe das Ergebnis aber bei der gewählten Qualität: Sehr niedrige Einstellungen können feine Linien weichzeichnen. Für Logos und Icons, die pixelgenau bleiben müssen, ist PNG in verlustfreies WebP die sicherere Optimierung.',
      'AVIF zielt auf Websites und Apps. Jeder aktuelle Browser zeigt es an, viele Desktop-Programme öffnen es aber noch nicht – behalte also die PNG-Originale. Der Encoder läuft in Hintergrund-Workern in deinem Browser, sodass selbst große Stapel die Seite nicht einfrieren.',
      'Ein typischer Anwendungsfall ist ein Produktkatalog: Hunderte freigestellte Fotos auf transparentem Hintergrund, die als AVIF um ein Vielfaches kleiner werden als die ursprünglichen PNG-Dateien.',
    ],
    faq: [
      {
        q: 'Unterstützt AVIF Transparenz wie PNG?',
        a: 'Ja. AVIF hat einen vollständigen Alphakanal, transparente Hintergründe überstehen die Umwandlung also.',
      },
      {
        q: 'Ist PNG zu AVIF verlustfrei?',
        a: 'Nein, unsere AVIF-Ausgabe ist verlustbehaftet. Bei der Standardqualität ist der Unterschied kaum zu sehen, für eine exakte Kopie behalte aber das PNG.',
      },
      {
        q: 'Wie mache ich die Bilder meiner Website kleiner?',
        a: 'Wandle PNG- und JPG-Bilder in AVIF oder WebP um, skaliere sie auf ihre Anzeigegröße und behalte die Originale für die Bearbeitung.',
      },
      {
        q: 'Lassen sich AVIF-Dateien in Photoshop öffnen?',
        a: 'Nur in neueren Versionen oder mit Plug-ins. Bearbeite das PNG und veröffentliche das AVIF.',
      },
    ],
    updated: UPDATED,
  },
  'png-to-ico': {
    title: 'PNG in ICO umwandeln – Favicons gratis',
    description:
      'Aus einem PNG im Browser ein ICO-Favicon mit mehreren Größen erstellen: 16, 32, 48 und 256 px in einer Datei. Kostenlos und ohne Upload.',
    answer:
      'Um PNG in ICO umzuwandeln, zieh ein quadratisches PNG auf ImgAlchemy und lade die ICO-Datei mit den Größen 16, 32, 48 und 256 Pixel herunter. Das ist kostenlos und läuft in deinem Browser.',
    explainer: [
      'ICO ist das Icon-Format von Windows und das klassische Format der Datei favicon.ico, nach der Browser im Hauptverzeichnis einer Website suchen. Die Besonderheit: Eine einzige Datei enthält mehrere Größen desselben Icons, damit jede Stelle – Browser-Tab, Verknüpfung, Taskleiste – die schärfste Variante nutzen kann.',
      'ImgAlchemy baut diese Datei aus deinem PNG: Für jede Größe wird das Bild in ein transparentes Quadrat eingepasst und als PNG in der ICO-Datei abgelegt, was jedes moderne System versteht. Standardmäßig bekommst du 16, 32, 48 und 256 Pixel; in den Einstellungen kannst du einen kleineren Satz wählen.',
      'Starte mit einem quadratischen PNG von mindestens 256 × 256 Pixeln mit transparentem Hintergrund und halte das Motiv einfach: Bei 16 Pixeln verschwinden feine Schrift und dünne Linien. Moderne Websites deklarieren im HTML meist zusätzlich PNG-Icons und ein SVG-Favicon, aber eine favicon.ico im Hauptverzeichnis bleibt der am breitesten verstandene Fallback.',
      'Wenn du das Favicon später änderst, ersetze die Datei und leere den Browser-Cache: Browser speichern Favicons oft sehr lange zwischen.',
    ],
    faq: [
      {
        q: 'Wie groß sollte das PNG für ein Favicon sein?',
        a: 'Starte mit einem quadratischen PNG von mindestens 256 × 256 Pixeln. Die kleineren Varianten in der ICO-Datei werden daraus erzeugt.',
      },
      {
        q: 'Welche Größen enthält die ICO-Datei?',
        a: 'Standardmäßig 16, 32, 48 und 256 Pixel. In den Einstellungen gibt es kleinere Sätze, etwa 16, 32 und 48.',
      },
      {
        q: 'Bleibt im ICO die Transparenz erhalten?',
        a: 'Ja. Jede Größe wird als PNG mit Alphakanal in der ICO-Datei gespeichert.',
      },
      {
        q: 'Wie binde ich eine favicon.ico in meine Website ein?',
        a: 'Leg die Datei als /favicon.ico ins Hauptverzeichnis deiner Website. Browser fragen sie automatisch ab; du kannst sie zusätzlich mit einem link rel="icon"-Tag angeben.',
      },
    ],
    updated: UPDATED,
  },
  'svg-to-png': {
    title: 'SVG in PNG umwandeln – kostenlos & privat',
    description:
      'SVG-Dateien sicher im Browser in PNG mit Transparenz umwandeln. Kostenlos, ohne Anmeldung, nichts wird hochgeladen, ZIP-Download.',
    answer:
      'Um SVG in PNG umzuwandeln, zieh die SVG-Dateien auf ImgAlchemy und lade die PNGs herunter. Die Transparenz bleibt erhalten, und umgewandelt wird in deinem Browser.',
    explainer: [
      'Ein SVG beschreibt ein Bild mit Formen und Text statt mit Pixeln und bleibt deshalb in jeder Größe scharf. Für Logos und Icons im Web ist das perfekt, doch viele Stellen verlangen weiterhin eine Rastergrafik: soziale Netzwerke, E-Mail-Signaturen, Präsentationsprogramme, App-Stores und ältere Bildprogramme.',
      'Beim Umwandeln von SVG in PNG wird die Zeichnung in der im SVG festgelegten Größe in Pixel gerendert, transparente Bereiche bleiben transparent. PNG ist das richtige Ziel, weil es verlustfrei ist: Kanten und Farbflächen bleiben knackig, ohne die Säume, die JPG darum herum erzeugen würde.',
      'Aus Sicherheitsgründen wird das SVG so gezeichnet wie von einem Bild-Tag: Skripte in der Datei werden nie ausgeführt, externe Bilder und Schriften nie geladen. Ein SVG, das auf extern geladene Webfonts angewiesen ist, erscheint deshalb mit einer Ersatzschrift; wandle den Text in deinem Designprogramm in Pfade um, dann passiert das nicht. Dateien ohne angegebene Größe werden 1024 Pixel breit gerendert.',
      'Typische Fälle sind ein Logo für ein Profilbild, ein Icon für eine Präsentation oder eine Grafik für eine E-Mail-Signatur.',
    ],
    faq: [
      {
        q: 'Wie groß wird das PNG?',
        a: 'So breit und hoch, wie im SVG angegeben. Dateien ohne Größenangabe werden 1024 Pixel breit gerendert, mit unveränderten Proportionen.',
      },
      {
        q: 'Bleibt bei SVG zu PNG der transparente Hintergrund erhalten?',
        a: 'Ja. Bereiche ohne Füllung bleiben im PNG transparent.',
      },
      {
        q: 'Warum sieht meine Schrift im PNG anders aus?',
        a: 'Externe Webfonts werden aus Sicherheitsgründen nicht geladen. Wandle den Text in Pfade um oder bette die Schrift ins SVG ein.',
      },
      {
        q: 'Ist es sicher, eine SVG-Datei umzuwandeln?',
        a: 'Ja. Das SVG wird wie ein Bild gerendert, enthaltene Skripte laufen also nie, und es wird nichts hochgeladen.',
      },
    ],
    updated: UPDATED,
  },
  'gif-to-webp': {
    title: 'GIF in WebP umwandeln – kostenlos & privat',
    description:
      'GIF-Bilder im Browser in kleinere WebP-Dateien umwandeln. Kostenlos, ohne Anmeldung und Upload. Viele Dateien auf einmal, ZIP-Download.',
    answer:
      'Um GIF in WebP umzuwandeln, zieh die GIF-Dateien auf ImgAlchemy und lade die WebP-Bilder herunter. Das ist kostenlos und läuft auf deinem Gerät.',
    explainer: [
      'GIF stammt aus dem Jahr 1987. Es ist auf 256 Farben pro Frame begrenzt und komprimiert schlecht, deshalb sind GIF-Dateien oft erstaunlich groß. WebP unterstützt Millionen Farben und volle Transparenz und ist meist viel kleiner.',
      'Animationen bleiben Animationen: Alle Frames werden umgewandelt, mit ihrer Anzeigedauer und der Zahl der Wiederholungen des Originals. ImgAlchemy speichert nur den Teil, der sich von Frame zu Frame ändert, deshalb ist das WebP oft nur halb so groß wie das GIF oder noch kleiner. In den Einstellungen änderst du Geschwindigkeit und Wiedergaben oder lässt jeden zweiten Frame weg. Statische GIFs wie alte Logos und Buttons lassen sich genauso gut umwandeln.',
      'Jeder aktuelle Browser zeigt WebP an, die umgewandelten Bilder können also direkt auf eine Website. Bei Grafiken mit Farbflächen und Text schalte in den Einstellungen „Verlustfrei“ ein, damit die Kanten scharf bleiben.',
      'Statische GIF-Buttons, Badges und alte Banner eignen sich besonders: Das WebP behält ihr Aussehen, erlaubt halbtransparente Kanten und lädt über Mobilfunk schneller.',
      'Wandle nach Möglichkeit das Original-GIF um, nicht eine bereits mehrfach bearbeitete Kopie.',
    ],
    faq: [
      {
        q: 'Ist WebP kleiner als GIF?',
        a: 'Fast immer, bei Standbildern oft um ein Mehrfaches, und es stehen viel mehr Farben zur Verfügung.',
      },
      {
        q: 'Bleibt bei GIF zu WebP die Animation erhalten?',
        a: 'Ja. Alle Frames, ihre Dauer und die Zahl der Wiederholungen bleiben erhalten, und die Dateikarte zeigt, wie viele Frames das WebP hat.',
      },
      {
        q: 'Behält WebP die Transparenz des GIFs?',
        a: 'Ja, und sogar besser: WebP kennt halbtransparente Pixel, GIF nur vollständig transparente.',
      },
      {
        q: 'Kann ich auf meiner Website WebP statt GIF verwenden?',
        a: 'Ja, jeder aktuelle Browser zeigt WebP an, und kleinere Bilder machen Seiten schneller.',
      },
    ],
    updated: '2026-12-18',
  },
  'webp-to-gif': {
    title: 'WebP in GIF umwandeln – kostenlos & privat',
    description:
      'WebP-Bilder in GIF umwandeln, für Apps und ältere Software, die das brauchen. Kostenlos, im Browser, ohne Upload. Farbanzahl einstellbar.',
    answer:
      'Um WebP in GIF umzuwandeln, zieh die WebP-Dateien auf ImgAlchemy, wähle GIF und lade das Ergebnis herunter. Das ist kostenlos, und die Umwandlung bleibt auf deinem Gerät.',
    explainer: [
      'GIF ist alt und eingeschränkt, doch manche Stellen akzeptieren nichts anderes: Messenger und Foren, die GIF nehmen, aber kein WebP, betagte Content-Management-Systeme, E-Mail-Newsletter und Software aus der Zeit vor WebP. WebP in GIF umzuwandeln ist eine Frage der Kompatibilität.',
      'Die wichtigste Grenze ist die Farbe. Ein GIF enthält höchstens 256 Farben, ImgAlchemy erstellt dafür die bestmögliche Palette für dein Bild. Fotos können etwas Streifenbildung zeigen, Logos, Icons und flächige Illustrationen werden dagegen sauber umgewandelt. In den Einstellungen kannst du die Farbanzahl senken, um die Datei zu verkleinern.',
      'Transparenz bleibt erhalten, aber GIF kennt nur vollständig transparente oder vollständig deckende Pixel, weiche Kanten werden also hart. Ein animiertes WebP wird zu einem animierten GIF mit denselben Frames und demselben Tempo, meist aber zu einer größeren Datei: Weniger Farben oder nur jeder zweite Frame machen sie kleiner. Für Fotos, die du breit teilen willst, liefert WebP in JPG ein schöneres und kleineres Ergebnis.',
      'Bei Stickern und einfachen Grafiken mit wenigen Farben ist das GIF oft klein und vom WebP nicht zu unterscheiden.',
    ],
    faq: [
      {
        q: 'Warum wirkt mein GIF körnig?',
        a: 'GIF ist auf 256 Farben begrenzt. Fotos mit weichen Verläufen verlieren Nuancen, Grafiken mit wenigen Farben sehen gleich aus.',
      },
      {
        q: 'Bleibt bei WebP zu GIF die Animation erhalten?',
        a: 'Ja. Aus einem animierten WebP wird ein animiertes GIF mit denselben Frames, demselben Tempo und gleich vielen Wiederholungen.',
      },
      {
        q: 'Wie wird das GIF kleiner?',
        a: 'Senke die Farbanzahl in den Einstellungen. Für einfache Grafiken reichen oft 64 oder 128 Farben.',
      },
      {
        q: 'Bleibt der transparente Hintergrund erhalten?',
        a: 'Ja, aber GIF kennt nur Transparenz an oder aus, halbtransparente Kanten werden also entweder deckend oder transparent.',
      },
    ],
    updated: '2026-12-18',
  },
  'apng-to-gif': {
    title: 'APNG in GIF umwandeln – kostenlos & privat',
    description:
      'Animierte PNG-Dateien in GIFs umwandeln, die überall laufen, mit allen Frames und ihrem Tempo. Kostenlos, im Browser, ohne Upload.',
    answer:
      'Um APNG in GIF umzuwandeln, zieh die animierten PNG-Dateien auf ImgAlchemy und lade die GIFs herunter. Alle Frames bleiben erhalten, es ist kostenlos, und die Dateien bleiben auf deinem Gerät.',
    explainer: [
      'APNG ist die animierte Variante von PNG. Es zeigt Millionen Farben und weiche Transparenz, und jeder aktuelle Browser spielt es ab. Anderswo sieht das anders aus: E-Mail-Programme, Office-Pakete, ältere Handys und etliche Messenger zeigen nur ein eingefrorenes erstes Bild. GIF ist das Animationsformat, das alle verstehen.',
      'ImgAlchemy liest jeden Frame des APNG mit Position, Dauer und Überblendung und schreibt ein GIF im selben Rhythmus. Für die ganze Animation wird eine gemeinsame Palette mit höchstens 256 Farben gewählt, damit die Farben nicht von Frame zu Frame flackern, und Dithering deutet die fehlenden Töne an.',
      'Zwei Dinge ändern sich. Halbtransparente Pixel werden ganz transparent oder ganz deckend, weil GIF nichts dazwischen kennt, und Animationen mit Fotos oder Verläufen können größer werden. Kleiner wird die Datei mit weniger Farben, ohne jeden zweiten Frame oder mit einer maximalen Dateigröße auf der Seite „GIF optimieren“.',
      'Typische Fälle sind animierte Sticker, als APNG gespeicherte Bildschirmaufnahmen, Ladeanzeigen und Emojis aus Designprogrammen. Ein normales PNG ohne Animation funktioniert ebenfalls und ergibt ein statisches GIF.',
    ],
    faq: [
      {
        q: 'Was ist der Unterschied zwischen APNG und GIF?',
        a: 'APNG bietet Millionen Farben und weiche Transparenz, GIF nur 256 Farben und Transparenz an oder aus. Dafür verstehen weit mehr Apps GIF.',
      },
      {
        q: 'Woran erkenne ich, ob mein PNG animiert ist?',
        a: 'Öffne es im Browser: Ein APNG bewegt sich. Nach der Umwandlung zeigt auch die Dateikarte, wie viele Frames übernommen wurden.',
      },
      {
        q: 'Wird das GIF größer als das APNG?',
        a: 'Manchmal, vor allem bei Fotos und Verläufen. Flächige Zeichnungen mit wenigen Farben werden oft kleiner.',
      },
      {
        q: 'Bleibt die Geschwindigkeit der Animation gleich?',
        a: 'Ja, Frame für Frame. In den Einstellungen kannst du sie auch verlangsamen oder beschleunigen, von ×0,5 bis ×2.',
      },
    ],
    updated: '2026-12-18',
  },
  'jfif-to-jpg': {
    title: 'JFIF in JPG umwandeln – kostenlos & privat',
    description:
      '.jfif-Dateien direkt im Browser in normale .jpg-Bilder umwandeln. Kostenlos, ohne Upload, mit ZIP-Download für viele Dateien.',
    answer:
      'Um JFIF in JPG umzuwandeln, zieh die .jfif-Dateien auf ImgAlchemy und lade sie als .jpg herunter. Das ist kostenlos, geht sofort, und die Bilder verlassen nie dein Gerät.',
    explainer: [
      'Eine .jfif-Datei ist ein JPEG. JFIF, das JPEG File Interchange Format, ist seit Anfang der 1990er-Jahre die übliche Art, JPEG-Bilder zu speichern. Die Endung .jfif taucht vor allem auf, wenn Windows ein Bild aus dem Browser speichert, weil eine Registry-Einstellung den Bildtyp dieser Endung zuordnet.',
      'Das Bild selbst ist in Ordnung, doch manche Upload-Formulare, Apps und Onlinedienste prüfen die Endung und lehnen alles ab, was nicht .jpg oder .jpeg heißt. Oft genügt deshalb eine schnelle Umwandlung von JFIF in JPG.',
      'ImgAlchemy erkennt die Datei am Inhalt, nicht am Namen, identifiziert sie als JPEG und schreibt ein normales .jpg. Stell in den Einstellungen eine hohe Qualität ein, dann gibt es keine sichtbare Veränderung; Standortdaten werden standardmäßig entfernt. Hast du nur eine einzige vertrauenswürdige Datei, reicht es auch, .jfif in .jpg umzubenennen.',
      'Nebenbei räumt die Umwandlung auf: ein sauberer .jpg-Name, die Ausrichtung direkt in den Pixeln und keine versteckten Metadaten, die mit dem Bild mitreisen.',
    ],
    faq: [
      {
        q: 'Was ist eine JFIF-Datei?',
        a: 'Ein JPEG-Bild mit der Endung .jfif. JFIF ist das Dateiformat hinter den meisten JPEG-Bildern.',
      },
      {
        q: 'Kann ich .jfif einfach in .jpg umbenennen?',
        a: 'Meistens ja, es ist dasselbe Format. Umwandeln ist sicherer, wenn du viele Dateien hast oder Metadaten entfernen willst.',
      },
      {
        q: 'Warum speichert Windows Bilder als JFIF?',
        a: 'Auf manchen Systemen ordnet eine Registry-Einstellung den JPEG-Typ der Endung .jfif zu, und Browser verwenden sie dann beim Speichern.',
      },
      {
        q: 'Verliert das Bild beim Umwandeln von JFIF in JPG an Qualität?',
        a: 'Das Bild wird neu kodiert; bei der Standardqualität 82 ist die Veränderung unsichtbar, höhere Einstellungen bleiben noch näher am Original.',
      },
    ],
    updated: UPDATED,
  },
  'tiff-to-jpg': {
    title: 'TIFF in JPG umwandeln – kostenlos & privat',
    description:
      'Große TIFF-Scans und -Fotos im Browser in kleine JPGs umwandeln. Kostenlos, ohne Upload, mit Hinweis bei mehrseitigen Dateien und ZIP-Download.',
    answer:
      'Um TIFF in JPG umzuwandeln, zieh die TIFF-Dateien auf ImgAlchemy und lade die JPGs herunter. Das ist kostenlos, und die Umwandlung läuft auf deinem Gerät.',
    explainer: [
      'TIFF gibt es seit 1986, und es ist bis heute das Format von Scannern, Profifotografie und Druck. Es kann Bilder verlustfrei und mit hoher Farbtiefe speichern, was die Dateien groß macht: Eine einzige gescannte Seite oder ein Foto kann Dutzende Megabyte wiegen.',
      'Zum Teilen, Mailen oder für das Web sind solche Dateien unpraktisch, und viele Browser und Handys können TIFF gar nicht anzeigen. Als JPG wird die Datei drastisch kleiner, die Qualität reicht für den Bildschirm und normale Abzüge aber mehr als aus.',
      'ImgAlchemy liest unkomprimierte, LZW- und Deflate-TIFFs mit einem eigenen Decoder, das funktioniert also in jedem Browser. Ein TIFF kann mehrere Seiten enthalten, etwa bei einem mehrseitigen Scan; vorerst wird die erste Seite umgewandelt, und die Dateikarte zeigt, wie viele Seiten die Datei hatte. Behalte deine TIFF-Originale für Archiv und professionellen Druck.',
      'Ein typischer Fall sind eingescannte Dokumente oder Negative: Als JPG wird ein ganzes Album klein genug, um es per E-Mail zu verschicken oder bei einem Fotodienst hochzuladen.',
    ],
    faq: [
      {
        q: 'Warum sind TIFF-Dateien so groß?',
        a: 'Sie speichern Bilder meist verlustfrei, manchmal mit 16 Bit pro Kanal. Jedes Detail bleibt erhalten, kostet aber viel Speicherplatz.',
      },
      {
        q: 'Kann ich ein mehrseitiges TIFF in JPG umwandeln?',
        a: 'Vorerst wird die erste Seite umgewandelt, und die Karte zeigt, wie viele Seiten die Datei enthält.',
      },
      {
        q: 'Reicht JPG statt TIFF?',
        a: 'Für Bildschirm, E-Mail und die meisten Abzüge ja, bei hoher Qualität. Für Archiv und professionellen Druck behalte das TIFF.',
      },
      {
        q: 'Brauche ich Photoshop, um TIFF zu öffnen?',
        a: 'Nein. Diese Seite wandelt TIFF in jedem Browser um, und das JPG öffnet sich überall.',
      },
    ],
    updated: UPDATED,
  },
  'bmp-to-jpg': {
    title: 'BMP in JPG umwandeln – kostenlos & privat',
    description:
      'Schwere BMP-Bilder im Browser in JPG umwandeln und verkleinern. Kostenlos, unbegrenzt, ohne Upload, mit ZIP-Download für viele Dateien.',
    answer:
      'Um BMP in JPG umzuwandeln, zieh die BMP-Dateien auf ImgAlchemy und lade die JPGs herunter. Das ist kostenlos, unbegrenzt und läuft auf deinem Gerät.',
    explainer: [
      'BMP ist das Bitmap-Format von Windows. Es speichert jedes Pixel meist völlig unkomprimiert, deshalb ist ein BMP oft zehnmal so groß wie dasselbe Bild als JPG. Alte Software, Screenshots älterer Systeme und manche Industrie- und Laborgeräte erzeugen bis heute BMP-Dateien.',
      'Als JPG werden diese Bilder klein genug zum Mailen, Hochladen und Archivieren und lassen sich auf jedem Handy und jeder Website anzeigen. Bei Fotos und Scans ist der Qualitätsverlust mit üblichen Einstellungen unsichtbar.',
      'Für Screenshots, Diagramme und Bilder mit Text ist PNG oft das bessere Ziel als JPG: verlustfrei, trotzdem viel kleiner als BMP und mit scharfer Schrift. Beide Umwandlungen laufen komplett in deinem Browser.',
      'Typische Beispiele sind Screenshots aus älteren Windows-Versionen, Bilder aus Messgeräten und Fotos früher Digitalkameras. Weil BMP so einfach aufgebaut ist, dekodiert dein Browser es direkt: Selbst große Stapel sind schnell umgewandelt, ganz ohne Upload, und alle Ergebnisse lädst du gemeinsam in einem ZIP herunter.',
      'Behalte die BMP-Originale nur, wenn ein Gerät oder Programm sie ausdrücklich verlangt.',
    ],
    faq: [
      {
        q: 'Wie viel kleiner ist JPG als BMP?',
        a: 'Bei Fotos oft 10- bis 20-mal kleiner, weil BMP meist unkomprimiert ist.',
      },
      {
        q: 'Soll ich BMP in JPG oder in PNG umwandeln?',
        a: 'In JPG für Fotos, in PNG für Screenshots, Text und Grafiken, die scharf bleiben müssen.',
      },
      {
        q: 'Verliert man bei BMP zu JPG Qualität?',
        a: 'Ein wenig, denn JPG ist verlustbehaftet; ab Qualität 82 ist das auf dem Bildschirm nicht zu sehen.',
      },
      {
        q: 'Wird BMP heute noch verwendet?',
        a: 'Für Fotos kaum noch, in älterer Windows-Software, eingebetteten Systemen und manchen wissenschaftlichen Tools aber weiterhin.',
      },
    ],
    updated: UPDATED,
  },
  'raw-to-jpg': {
    title: 'RAW in JPG umwandeln – kostenlos',
    description:
      'Kamera-RAW-Dateien (NEF, CR2, ARW, DNG und mehr) kostenlos in JPG umwandeln. Verarbeitet auf unserem sicheren Server, nach spätestens 1 Stunde gelöscht.',
    answer:
      'Um RAW in JPG umzuwandeln, zieh deine Kameradateien auf ImgAlchemy, stimm der Nutzung unseres sicheren Servers zu und lade die JPGs herunter. Das ist kostenlos, und die Dateien werden innerhalb einer Stunde gelöscht.',
    explainer: [
      'Eine RAW-Datei enthält, was der Kamerasensor aufgezeichnet hat, noch vor jeder Verarbeitung: Nikon NEF, Canon CR2 und CR3, Sony ARW, Fujifilm RAF, Panasonic RW2, Olympus ORF und Adobe DNG sind allesamt RAW-Formate. Sie speichern weit mehr Informationen als ein JPG, was beim Anpassen von Belichtung und Weißabgleich enorm hilft, sind aber groß und brauchen spezielle Software.',
      'Browser können RAW-Dateien nicht lesen, deshalb läuft diese Umwandlung auf unserem Server mit LibRaw, der Open-Source-Bibliothek hinter vielen RAW-Werkzeugen. Sie übernimmt den Weißabgleich deiner Kamera und erzeugt ein normales sRGB-Bild, das wir als JPG speichern. Das Ergebnis kommt dem Foto nahe, das du auf dem Kameradisplay gesehen hast, und ist bereit zum Teilen.',
      'Das ist eine schnelle Entwicklung, kein Ersatz für einen vollwertigen RAW-Konverter: Es gibt keine manuelle Belichtungskorrektur und kein Color Grading. Vor dem Hochladen fragen wir immer nach deiner Zustimmung. Die Dateien werden innerhalb einer Stunde gelöscht, kostenlos sind 20 Cloud-Umwandlungen pro Tag möglich, und jede Datei darf bis zu 50 MB groß sein.',
    ],
    faq: [
      {
        q: 'Welche RAW-Formate kann ich umwandeln?',
        a: 'NEF, NRW, CR2, CR3, ARW, DNG, ORF, RAF, RW2 und weitere Formate, die LibRaw unterstützt.',
      },
      {
        q: 'Warum brauchen RAW-Dateien einen Server?',
        a: 'Browser können Kamera-RAW nicht dekodieren, daher nutzen wir LibRaw auf unserem sicheren Server. Die Dateien werden innerhalb einer Stunde gelöscht.',
      },
      {
        q: 'Sieht das JPG aus wie das JPG meiner Kamera?',
        a: 'Ähnlich, weil der Weißabgleich der Kamera verwendet wird. Kameras wenden aber eigene Bildstile an, die LibRaw nicht exakt nachbildet.',
      },
      {
        q: 'Gibt es ein Limit?',
        a: 'Bis zu 50 MB pro Datei und 20 Cloud-Umwandlungen pro Tag, kostenlos. Formate, die dein Browser selbst umwandelt, sind unbegrenzt.',
      },
    ],
    updated: UPDATED,
  },
  'nef-to-jpg': {
    title: 'NEF in JPG umwandeln – Nikon-RAW gratis',
    description:
      'Nikon-NEF-RAW-Fotos kostenlos in JPG umwandeln. Verarbeitet mit LibRaw auf unserem sicheren Server, innerhalb einer Stunde gelöscht.',
    answer:
      'Um NEF in JPG umzuwandeln, zieh deine Nikon-RAW-Dateien auf ImgAlchemy, stimm der Nutzung unseres sicheren Servers zu und lade die JPGs herunter. Das ist kostenlos, und die Dateien werden innerhalb einer Stunde gelöscht.',
    explainer: [
      'NEF steht für Nikon Electronic Format und ist das RAW-Format der Nikon-Kameras, von Einsteiger-DSLRs bis zu den spiegellosen Modellen der Z-Serie. Eine NEF-Datei enthält alle Daten, die der Sensor erfasst hat, meist mit 12 oder 14 Bit pro Kanal, dazu die Aufnahmeeinstellungen. Diese Flexibilität ist bei der Bearbeitung Gold wert, doch NEF-Dateien sind groß, und die meisten Handys, Websites und Office-Programme können sie nicht öffnen.',
      'Als JPG erhältst du eine kleine, universelle Kopie zum Teilen, Hochladen oder Verschicken an jemanden ohne RAW-Software. Unser Server entwickelt die Datei mit LibRaw, übernimmt den von der Kamera gespeicherten Weißabgleich und speichert ein normales sRGB-JPG.',
      'Weil Browser NEF nicht lesen können, fragen wir vor dem Hochladen nach deiner Zustimmung; die Dateien werden innerhalb einer Stunde gelöscht. Behalte die NEF-Originale: Für jede ernsthafte Bearbeitung in Nikon NX Studio, Lightroom oder darktable sind sie die beste Grundlage.',
      'Praktisch ist das etwa nach einer Reise oder einer Feier: Du schickst Familie und Freunden schnell JPGs und bearbeitest die besten Aufnahmen später in Ruhe als NEF.',
    ],
    faq: [
      {
        q: 'Wie öffne ich eine NEF-Datei ohne Nikon-Software?',
        a: 'Wandle sie hier in JPG um oder nutze einen RAW-Konverter wie darktable, RawTherapee oder Lightroom.',
      },
      {
        q: 'Verliert man bei NEF zu JPG Qualität?',
        a: 'Das JPG enthält weniger Daten als die NEF, behalte also das Original für die Bearbeitung. Zum Ansehen und Teilen ist das JPG bestens geeignet.',
      },
      {
        q: 'Werden NEF-Dateien von Z-Kameras unterstützt?',
        a: 'Ja, sofern LibRaw das Kameramodell kennt, und das gilt für aktuelle Nikon-Kameras.',
      },
      {
        q: 'Bleiben meine NEF-Dateien auf eurem Server?',
        a: 'Nein. Sie werden sofort umgewandelt und innerhalb einer Stunde gelöscht; du kannst sie auch direkt selbst löschen.',
      },
    ],
    updated: UPDATED,
  },
  'cr2-to-jpg': {
    title: 'CR2 in JPG umwandeln – Canon-RAW gratis',
    description:
      'Canon-CR2-RAW-Fotos kostenlos in JPG umwandeln, auf unserem sicheren Server mit LibRaw. Nach spätestens 1 Stunde gelöscht, ohne Anmeldung.',
    answer:
      'Um CR2 in JPG umzuwandeln, zieh deine Canon-RAW-Dateien auf ImgAlchemy, stimm der Nutzung unseres sicheren Servers zu und lade die JPGs herunter. Das ist kostenlos, und nichts wird länger als eine Stunde aufbewahrt.',
    explainer: [
      'CR2 ist das RAW-Format, das Canon über ein Jahrzehnt lang genutzt hat, etwa von 2004 bis 2018, in EOS-Kameras wie der 5D, 6D, 7D und den Einsteigermodellen. Neuere Canon-Kameras speichern CR3. Wie jede RAW-Datei enthält eine CR2 die unbearbeiteten Sensordaten: viel Spielraum für die Bearbeitung, aber eine Datei, die die meisten Alltags-Apps nicht öffnen.',
      'Die Umwandlung von CR2 in JPG liefert ein teilbares Foto mit dem Weißabgleich, den deine Kamera gespeichert hat. Entwickelt wird mit LibRaw auf unserem sicheren Server, denn kein Browser kann CR2 dekodieren. Heraus kommt ein normales sRGB-JPG in der Qualität deiner Wahl.',
      'Hast du viele CR2-Dateien, zieh sie alle auf einmal hinein: Sie werden nacheinander verarbeitet, und du kannst alles als ZIP herunterladen. Kostenlos sind 20 Cloud-Umwandlungen pro Tag und Dateien bis 50 MB. CR3-Dateien funktionieren genauso.',
      'Das ist praktisch, wenn du alte Fotoarchive auf der Festplatte durchsiehst: Die JPGs lassen sich auf jedem Gerät anzeigen und mit anderen teilen, während die CR2-Dateien als Originale für eine spätere Bearbeitung erhalten bleiben.',
    ],
    faq: [
      {
        q: 'Was ist der Unterschied zwischen CR2 und CR3?',
        a: 'CR3 ist das neuere RAW-Format von Canon, seit 2018 im Einsatz und mit kleineren Dateien. Beide lassen sich hier in JPG umwandeln.',
      },
      {
        q: 'Kann ich CR2 auf dem Handy in JPG umwandeln?',
        a: 'Ja. Das Handy schickt die Datei an unseren Server, der sie entwickelt und das JPG zurückschickt.',
      },
      {
        q: 'Warum wirkt das JPG flauer als auf meiner Kamera?',
        a: 'Kameras wenden auf ihre eigenen JPGs Bildstile an. Unsere Entwicklung ist neutral und nutzt den Weißabgleich der Kamera.',
      },
      {
        q: 'Wie lange werden CR2-Dateien aufbewahrt?',
        a: 'Sie werden innerhalb einer Stunde gelöscht, und du kannst sie direkt nach dem Herunterladen selbst löschen.',
      },
    ],
    updated: UPDATED,
  },
  'dng-to-jpg': {
    title: 'DNG in JPG umwandeln – kostenlos & privat',
    description:
      'DNG-RAW-Fotos von Smartphones und Kameras kostenlos in JPG umwandeln. Verarbeitet auf unserem sicheren Server, innerhalb einer Stunde gelöscht.',
    answer:
      'Um DNG in JPG umzuwandeln, zieh die DNG-Dateien auf ImgAlchemy, stimm der Nutzung unseres sicheren Servers zu und lade die JPGs herunter. Das ist kostenlos, und die Dateien werden innerhalb einer Stunde gelöscht.',
    explainer: [
      'DNG, das Digital Negative, ist ein offenes RAW-Format, das Adobe 2004 veröffentlicht hat. Manche Kameras wie Modelle von Leica und Pentax speichern direkt DNG, Smartphones nutzen es für ihre Pro- oder RAW-Modi, darunter Apple ProRAW auf dem iPhone, und Fotografen wandeln andere RAW-Formate zur Archivierung in DNG um.',
      'Technisch basiert DNG auf TIFF, das Bild darin sind aber rohe Sensordaten, die erst entwickelt werden müssen. Deshalb zeigen Browser und die meisten Apps es nicht an, und deshalb entwickeln wir es auf unserem sicheren Server mit LibRaw – mit dem Weißabgleich der Kamera –, bevor wir ein normales JPG speichern.',
      'DNG-Dateien vom Handy können groß sein, oft 20 bis 40 MB; unser kostenloses Cloud-Limit liegt bei 50 MB pro Datei und 20 Umwandlungen pro Tag. Wir fragen immer, bevor etwas hochgeladen wird, und die Dateien werden innerhalb einer Stunde gelöscht. Behalte die DNG, wenn du das Foto später bearbeiten willst.',
      'Das Ergebnis ist ein normales sRGB-JPG, bereit für jedes Handy, jede Website und jeden Fotodienst.',
    ],
    faq: [
      {
        q: 'Wie öffne ich eine DNG-Datei?',
        a: 'Wandle sie hier in JPG um oder nutze einen RAW-Konverter wie Lightroom, darktable oder die Fotos-App auf neueren Macs.',
      },
      {
        q: 'Kann ich iPhone-ProRAW-DNGs in JPG umwandeln?',
        a: 'Ja. Zieh die DNG hierher; sie wird auf unserem sicheren Server entwickelt und kommt als JPG zurück.',
      },
      {
        q: 'Warum ist meine DNG-Datei so groß?',
        a: 'Sie enthält rohe Sensordaten mit hoher Bittiefe, manchmal plus zusätzliche Verarbeitungsdaten, und ist deshalb viel größer als ein JPG.',
      },
      {
        q: 'Ist es sicher, DNG in JPG umzuwandeln?',
        a: 'Dateien werden nur mit deiner Zustimmung hochgeladen, sofort umgewandelt und innerhalb einer Stunde gelöscht. Standortdaten werden standardmäßig entfernt.',
      },
    ],
    updated: UPDATED,
  },
  'psd-to-png': {
    title: 'PSD in PNG umwandeln – kostenlos & privat',
    description:
      'Photoshop-PSD-Dateien ohne Photoshop in PNG-Bilder umwandeln. Kostenlos, auf unserem sicheren Server, innerhalb einer Stunde gelöscht.',
    answer:
      'Um PSD in PNG umzuwandeln, zieh die PSD-Dateien auf ImgAlchemy, stimm der Nutzung unseres sicheren Servers zu und lade die PNGs herunter. Das ist kostenlos, und die Dateien werden innerhalb einer Stunde gelöscht.',
    explainer: [
      'PSD ist das Arbeitsformat von Adobe Photoshop. Es speichert Ebenen, Masken, Einstellungsebenen und Text getrennt – genau das macht es bearbeitbar, und genau deshalb kann ein Browser oder die meisten Bildbetrachter eine PSD nicht öffnen.',
      'Zum Glück legt Photoshop in jeder PSD ein zusammengefügtes Gesamtbild ab, wenn „Kompatibilität maximieren“ aktiv ist, und das ist standardmäßig der Fall. ImgAlchemy liest dieses Gesamtbild mit ImageMagick auf unserem sicheren Server und speichert es als PNG, Transparenz inklusive. Du bekommst genau das, wie das Dokument beim letzten Speichern aussah.',
      'Ebenen werden nicht einzeln exportiert, und wurde eine PSD ohne die Kompatibilitätsoption gespeichert, fehlt das Gesamtbild womöglich; erneutes Speichern mit aktivierter Option behebt das. Weil PSD einen Server braucht, fragen wir vor dem Hochladen; die Dateien werden innerhalb einer Stunde gelöscht, mit 20 kostenlosen Cloud-Umwandlungen pro Tag und bis zu 50 MB pro Datei.',
      'So kannst du ein Design ganz einfach mit Kunden oder Kollegen teilen, die kein Photoshop nutzen.',
    ],
    faq: [
      {
        q: 'Wie öffne ich eine PSD-Datei ohne Photoshop?',
        a: 'Wandle sie hier in PNG um, um das Bild anzusehen und zu teilen. Zum Bearbeiten der Ebenen nutze ein Programm wie Photopea, GIMP oder Affinity Photo.',
      },
      {
        q: 'Bleibt bei PSD zu PNG die Transparenz erhalten?',
        a: 'Ja. Transparente Bereiche des Dokuments bleiben im PNG transparent.',
      },
      {
        q: 'Kann ich jede Ebene als PNG exportieren?',
        a: 'Hier nicht: Wir exportieren das zusammengefügte Bild. Ebenen einzeln exportierst du in einem Bildprogramm.',
      },
      {
        q: 'Warum sieht meine umgewandelte PSD anders aus?',
        a: 'Das Gesamtbild wird beim Speichern abgelegt. Wurde die PSD ohne „Kompatibilität maximieren“ gespeichert, speichere sie mit dieser Option erneut.',
      },
    ],
    updated: UPDATED,
  },
  'pdf-to-jpg': {
    title: 'PDF in JPG',
    description:
      'Wandle PDF-Seiten im Browser in JPG um. Wähle die Auflösung und die Hintergrundfarbe.',
    answer: 'Wandle PDF-Seiten im Browser in JPG um. Wähle die Auflösung und die Hintergrundfarbe.',
    explainer: [
      'JPG spart Platz bei Seiten mit vielen Fotos. Lass das Feld leer, um das gesamte Dokument in JPG umzuwandeln. Mit der Eingabe 1-3,5 erhältst du die ersten drei Seiten und die fünfte Seite. Der Name jeder JPG-Datei enthält die ursprüngliche Seitenzahl. So findest du die Vorlage auch dann wieder, wenn du ein ganzes Kapitel auslässt.',
      'Die Einstellung gilt für alle ausgewählten Seiten. Beginne mit 150 DPI für eine gut lesbare JPG-Datei auf dem Bildschirm. Wähle 72 DPI für kleine Vorschaubilder und 300 DPI für feine Details im Druck. Bei doppelter Auflösung hat jede Seite viermal so viele Pixel. Teste eine einzelne Seite, bevor du ein langes Dokument in JPG umwandelst.',
      'Lade jedes JPG-Bild einzeln herunter oder speichere nach der Umwandlung alle Bilder als ZIP. Öffne eine Seite in Originalgröße und prüfe die Hintergrundfarbe und kleine Buchstaben, bevor du die übrigen JPG-Bilder an andere weitergibst. Der Browser erstellt die JPG-Bilder lokal. Entferne vorher den Passwortschutz.',
    ],
    faq: [
      {
        q: 'Welche Seiten werden zu JPG?',
        a: 'Lass das Feld leer, um das gesamte Dokument in JPG umzuwandeln.',
      },
      {
        q: 'Welche Auflösung eignet sich für JPG?',
        a: 'Beginne mit 150 DPI für eine gut lesbare JPG-Datei auf dem Bildschirm.',
      },
      {
        q: 'Wie speichere ich mehrere JPG-Bilder?',
        a: 'Lade jedes JPG-Bild einzeln herunter oder speichere nach der Umwandlung alle Bilder als ZIP.',
      },
      {
        q: 'Muss ich für JPG die PDF hochladen?',
        a: 'Der Browser erstellt die JPG-Bilder lokal.',
      },
    ],
    updated: '2026-12-18',
  },
  'pdf-to-png': {
    title: 'PDF in PNG',
    description:
      'Wandle PDF-Seiten im Browser in PNG um. Wähle die Auflösung und die Hintergrundfarbe.',
    answer: 'Wandle PDF-Seiten im Browser in PNG um. Wähle die Auflösung und die Hintergrundfarbe.',
    explainer: [
      'PNG bewahrt die scharfen Kanten von Buchstaben und Linien. Lass das Feld leer, um das gesamte Dokument in PNG umzuwandeln. Mit der Eingabe 1-3,5 erhältst du die ersten drei Seiten und die fünfte Seite. Der Name jeder PNG-Datei enthält die ursprüngliche Seitenzahl. So findest du die Vorlage auch dann wieder, wenn du ein ganzes Kapitel auslässt.',
      'Die Einstellung gilt für alle ausgewählten Seiten. Beginne mit 150 DPI für eine gut lesbare PNG-Datei auf dem Bildschirm. Wähle 72 DPI für kleine Vorschaubilder und 300 DPI für feine Details im Druck. Bei doppelter Auflösung hat jede Seite viermal so viele Pixel. Teste eine einzelne Seite, bevor du ein langes Dokument in PNG umwandelst.',
      'Lade jedes PNG-Bild einzeln herunter oder speichere nach der Umwandlung alle Bilder als ZIP. Öffne eine Seite in Originalgröße und prüfe die Hintergrundfarbe und kleine Buchstaben, bevor du die übrigen PNG-Bilder an andere weitergibst. Der Browser erstellt die PNG-Bilder lokal. Entferne vorher den Passwortschutz.',
    ],
    faq: [
      {
        q: 'Welche Seiten werden zu PNG?',
        a: 'Lass das Feld leer, um das gesamte Dokument in PNG umzuwandeln.',
      },
      {
        q: 'Welche Auflösung eignet sich für PNG?',
        a: 'Beginne mit 150 DPI für eine gut lesbare PNG-Datei auf dem Bildschirm.',
      },
      {
        q: 'Wie speichere ich mehrere PNG-Bilder?',
        a: 'Lade jedes PNG-Bild einzeln herunter oder speichere nach der Umwandlung alle Bilder als ZIP.',
      },
      {
        q: 'Muss ich für PNG die PDF hochladen?',
        a: 'Der Browser erstellt die PNG-Bilder lokal.',
      },
    ],
    updated: '2026-12-18',
  },
  'jxl-to-jpg': {
    title: 'JPEG XL in JPG umwandeln – kostenlos & privat',
    description:
      'JPEG-XL-Bilder (.jxl) im Browser in JPG umwandeln, damit sie sich überall öffnen lassen. Kostenlos, ohne Upload, mit ZIP-Download.',
    answer:
      'Um JXL in JPG umzuwandeln, zieh die .jxl-Dateien auf ImgAlchemy und lade die JPGs herunter. Das ist kostenlos, und dekodiert wird in deinem Browser.',
    explainer: [
      'JPEG XL ist ein modernes Bildformat, das 2022 standardisiert wurde. Es komprimiert sehr effizient, unterstützt große Farbräume, hohe Bittiefe und Transparenz und kann vorhandene JPEG-Dateien sogar verlustfrei um etwa 20 % verkleinern. Safari 17 zeigt es an, und manche Kameras und Bildprogramme speichern es inzwischen.',
      'Anderswo ist die Unterstützung noch dünn: Chrome und Edge zeigen JPEG XL nicht an, und viele Apps und Upload-Formulare lehnen .jxl-Dateien ab. Als JPG bekommst du eine Datei, die jeder öffnen kann.',
      'Unser Konverter nutzt den Decoder deines Browsers, falls vorhanden; sonst lädt er beim ersten Umwandeln einer .jxl-Datei einmalig einen JPEG-XL-Decoder herunter. Der ist größer als unsere anderen Codecs, die erste Umwandlung kann bei langsamer Verbindung also kurz dauern – die Umwandlung selbst passiert aber auf deinem Gerät. Transparente Bereiche werden weiß gefüllt oder mit der Farbe aus den Einstellungen.',
      'Danach kannst du das JPG überall teilen, drucken oder hochladen und behältst das JPEG-XL-Original.',
    ],
    faq: [
      {
        q: 'Was ist eine JXL-Datei?',
        a: 'Ein JPEG-XL-Bild, ein modernes Format, das besser komprimiert als JPEG und HDR sowie Transparenz unterstützt.',
      },
      {
        q: 'Warum öffnet Chrome keine JXL-Bilder?',
        a: 'Chrome hat seine experimentelle JPEG-XL-Unterstützung entfernt. Safari zeigt das Format an; für andere Browser wandle es in JPG um.',
      },
      {
        q: 'Verliert man bei JXL zu JPG Qualität?',
        a: 'Das JPG ist eine verlustbehaftete Kopie, aber bei der Standardqualität ist der Unterschied auf dem Bildschirm nicht zu sehen.',
      },
      {
        q: 'Wird die JXL-Datei hochgeladen?',
        a: 'Nein, das JPEG XL wird in deinem Browser dekodiert und das JPG dort geschrieben.',
      },
    ],
    updated: UPDATED,
  },
  'jpg-to-jxl': {
    title: 'JPG in JPEG XL umwandeln – kostenlos',
    description:
      'JPG-Fotos in JPEG XL umwandeln und kleinere, moderne Dateien erhalten. Kostenlos, kodiert auf unserem sicheren Server, nach 1 Stunde gelöscht.',
    answer:
      'Um JPG in JPEG XL umzuwandeln, zieh deine Fotos auf ImgAlchemy, stimm der Nutzung unseres sicheren Servers zu und lade die .jxl-Dateien herunter. Das ist kostenlos, und die Dateien werden innerhalb einer Stunde gelöscht.',
    explainer: [
      'JPEG XL ist als langfristiger Nachfolger von JPEG gedacht. Es liefert bei gleicher Qualität kleinere Dateien, bewahrt mehr Details in Lichtern und Schatten und unterstützt HDR, große Farbräume und Transparenz. Fotografen und Archivare schätzen es, weil es effizient und lizenzfrei ist.',
      'JPEG XL zu kodieren braucht Rechenleistung und einen großen Encoder. Deshalb erledigt ImgAlchemy das auf unserem sicheren Server, statt deinen Browser den Encoder herunterladen zu lassen. Wir fragen vor dem Hochladen, kodieren das Foto mit Qualität und Aufwand aus den Einstellungen und löschen die Dateien innerhalb einer Stunde.',
      'Bevor du JPEG-XL-Bilder veröffentlichst, prüfe, wo sie angesehen werden: Safari zeigt sie an, Chrome und Edge derzeit nicht, Websites brauchen also weiterhin einen JPG-, WebP- oder AVIF-Fallback. Für die Web-Performance von heute sind JPG in AVIF oder JPG in WebP die sicherere Wahl; JPEG XL spielt seine Stärken in Archiven und Abläufen aus, die es unterstützen.',
      'Deine JPG-Originale bleiben unverändert auf deinem Gerät; an den Server gehen nur Kopien.',
    ],
    faq: [
      {
        q: 'Ist JPEG XL besser als JPG?',
        a: 'Bei Kompression und Funktionen ja: kleinere Dateien, HDR und Transparenz. Bei der Kompatibilität liegt JPG weiter vorn.',
      },
      {
        q: 'Welche Browser unterstützen JPEG XL?',
        a: 'Safari ab Version 17. Chrome und Edge zeigen es derzeit nicht an.',
      },
      {
        q: 'Warum läuft JPG zu JXL über einen Server?',
        a: 'Der JPEG-XL-Encoder ist zu groß, um ihn in jeden Browser zu laden. Wir betreiben ihn auf unserem sicheren Server und löschen die Dateien innerhalb einer Stunde.',
      },
      {
        q: 'Sollte ich mein Fotoarchiv in JPEG XL umwandeln?',
        a: 'Das kann Platz sparen, aber behalte die JPG-Originale, bis die Software, auf die du angewiesen bist, JPEG XL liest.',
      },
    ],
    updated: UPDATED,
  },
  'svg-to-jpg': {
    title: 'SVG in JPG umwandeln – kostenlos & privat',
    description:
      'SVG-Logos und -Zeichnungen im Browser in JPG-Bilder umwandeln, mit weißem oder eigenem Hintergrund. Kostenlos, ohne Anmeldung, ohne Upload.',
    answer:
      'Um SVG in JPG umzuwandeln, zieh die SVG-Dateien auf ImgAlchemy und lade die JPGs herunter. Transparente Bereiche bekommen einen weißen Hintergrund, und nichts verlässt deinen Browser.',
    explainer: [
      'SVG ist ein Vektorformat: Es beschreibt Formen, Linien und Text statt Pixel, deshalb bleibt ein Logo oder ein Diagramm in jeder Größe scharf. Trotzdem lehnen viele Stellen es ab. Online-Formulare, Marktplätze, Druckdienste, Office-Dokumente und Messenger akzeptieren oft nur normale Bilder, und JPG nehmen sie alle.',
      'Beim Umwandeln von SVG in JPG wird die Zeichnung in der Größe, die in der Datei steht, in Pixel gerendert, oder mit 1024 Pixel Breite, wenn das SVG keine Größe angibt. JPG kennt keine Transparenz, also werden transparente Bereiche mit einer Hintergrundfarbe gefüllt: standardmäßig Weiß oder die Farbe, die du in den Einstellungen wählst. Wenn die Transparenz bleiben soll, wandle das SVG lieber in PNG um.',
      'Die Datei wird so gezeichnet wie von einem Bild-Tag: Skripte im SVG laufen nie, und nichts wird aus dem Internet geladen. Text in einer Webschrift, die von außerhalb geladen wird, erscheint in einer Systemschrift; wenn du den Text vor dem Export in deinem Grafikprogramm in Pfade umwandelst, gibt es keine Überraschung.',
      'Ein typischer Fall: Ein Firmenlogo liegt als SVG vor und muss in eine Präsentation, ein Angebot oder eine E-Mail-Signatur, die nur JPG annimmt. Mit ImgAlchemy hast du in Sekunden ein passendes JPG, ohne extra Software zu installieren.',
    ],
    faq: [
      {
        q: 'Warum hat mein SVG als JPG einen weißen Hintergrund?',
        a: 'JPG kann keine Transparenz speichern, leere Bereiche brauchen also eine Farbe. Standard ist Weiß; wähle in den Einstellungen eine andere Hintergrundfarbe oder wandle in PNG um, um die Transparenz zu behalten.',
      },
      {
        q: 'Wie groß wird das JPG aus meinem SVG?',
        a: 'Die Breite und Höhe, die im SVG stehen. Gibt die Datei keine an, wird sie mit 1024 Pixel Breite und gleichen Proportionen gerendert.',
      },
      {
        q: 'Ist JPG oder PNG besser für ein SVG-Logo?',
        a: 'PNG hält Farbflächen scharf und unterstützt Transparenz, ist für Logos also meist besser. Nimm JPG, wenn die Zielseite nur JPG akzeptiert, und erhöhe die Qualität, damit an den Kanten weniger Artefakte entstehen.',
      },
      {
        q: 'Kann ich mehrere SVG-Icons auf einmal in JPG umwandeln?',
        a: 'Ja. Zieh sie alle oder einen ganzen Ordner auf die Seite und lade die JPGs einzeln oder zusammen als ZIP herunter.',
      },
    ],
    updated: '2026-12-05',
  },
  'gif-to-png': {
    title: 'GIF in PNG umwandeln – kostenlos & privat',
    description:
      'GIF-Bilder im Browser verlustfrei in PNG umwandeln, Transparenz bleibt erhalten. Kostenlos, ohne Anmeldung, ohne Upload, mit ZIP für viele Dateien.',
    answer:
      'Um GIF in PNG umzuwandeln, zieh die GIF-Dateien auf ImgAlchemy und lade die PNGs herunter. Die Umwandlung ist verlustfrei und läuft auf deinem Gerät.',
    explainer: [
      'GIF und PNG sind beide verlustfrei, aber PNG wurde in den 1990er-Jahren genau dafür entwickelt, GIF abzulösen. Es ist nicht auf 256 Farben beschränkt, unterstützt weiche, halbtransparente Kanten, und Bildbearbeitung, Office-Programme und Designtools kommen viel besser damit zurecht.',
      'Beim Umwandeln von GIF in PNG bleibt jedes Pixel genau so, wie es ist: Es geht keine Qualität verloren, und transparente Bereiche bleiben transparent. Das ist der richtige Schritt, wenn du eine alte GIF-Grafik bearbeiten, in ein Dokument einfügen oder als Sticker oder Overlay wiederverwenden willst. Das PNG ist oft sogar etwas kleiner, weil seine Kompression effizienter ist.',
      'Ein animiertes GIF wird zu einem animierten PNG, auch APNG genannt: gleiche Frames, gleiches Tempo, und jeder Browser spielt es ab. Apps, die APNG nicht kennen, zeigen das erste Bild wie ein normales PNG. Willst du bewusst ein Standbild aus einer Animation holen, wandle das GIF in JPG um: Dabei wird nur das erste Bild verwendet.',
      'Alte Website-Buttons, Cliparts und Diagramme im GIF-Format sind typische Kandidaten: Als PNG lassen sie sich überall öffnen und ohne Verlust nachbearbeiten. Auch große Sammlungen wandelst du in einem Rutsch um und lädst sie als ZIP herunter.',
    ],
    faq: [
      {
        q: 'Ist die Umwandlung von GIF in PNG verlustfrei?',
        a: 'Ja. Beide Formate sind verlustfrei, jedes Pixel des Bildes bleibt also exakt erhalten.',
      },
      {
        q: 'Was passiert mit einem animierten GIF, das ich in PNG umwandle?',
        a: 'Es bleibt animiert: Das Ergebnis ist ein APNG mit allen Frames. Apps ohne APNG-Unterstützung zeigen einfach das erste Bild.',
      },
      {
        q: 'Behält das PNG den transparenten Hintergrund meines GIFs?',
        a: 'Ja. Transparente Pixel bleiben transparent, und PNG könnte sogar weichere, halbtransparente Kanten speichern.',
      },
      {
        q: 'Warum ist PNG zum Bearbeiten besser als GIF?',
        a: 'PNG hat keine Grenze von 256 Farben und wird von jedem Bildprogramm unterstützt, du kannst also retuschieren, umfärben und wieder speichern, ohne Qualität zu verlieren.',
      },
    ],
    updated: '2026-12-18',
  },
  'ico-to-png': {
    title: 'ICO in PNG umwandeln – kostenlos & privat',
    description:
      'Im Browser ein PNG-Bild aus einem ICO-Icon oder Favicon holen, Transparenz bleibt erhalten. Kostenlos, ohne Anmeldung, ohne Upload.',
    answer:
      'Um ICO in PNG umzuwandeln, zieh die ICO-Dateien auf ImgAlchemy und lade die PNGs herunter. Die Transparenz bleibt erhalten, und die Umwandlung läuft auf deinem Gerät.',
    explainer: [
      'ICO ist das Icon-Format von Windows und das Format der klassischen favicon.ico-Datei von Websites. Eine ICO-Datei enthält meist dasselbe Icon in mehreren Größen, von 16 bis 256 Pixel, damit jede Stelle, an der es erscheint, die schärfste Version wählen kann. Außerhalb von Icons wird das Format aber kaum unterstützt: Bildbearbeitung, Präsentationsprogramme und Designtools lehnen es oft ab.',
      'Beim Umwandeln von ICO in PNG wird das Icon zu einem normalen Bild, das sich überall öffnen lässt, mit intaktem transparentem Hintergrund. Du bekommst eine der Größen aus der Datei, meist die größte, was die beste Qualität ergibt, wenn du das Bild danach skalierst. PNG ist verlustfrei, das Ergebnis sieht also genau aus wie das Icon.',
      'Das ist praktisch, um das Logo einer Website aus ihrem Favicon zu holen, ein Programm-Icon in eine Dokumentation oder Präsentation einzufügen oder ein Icon zu bearbeiten und aus dem geänderten PNG mit dem PNG-in-ICO-Konverter ein neues ICO zu bauen.',
      'Ein ganzer Ordner mit Icons wird in einem Durchgang umgewandelt und als ZIP heruntergeladen, praktisch, wenn du ein altes Icon-Set in ein modernes Designtool übernimmst.',
    ],
    faq: [
      {
        q: 'Welche Größe bekomme ich beim Umwandeln einer ICO-Datei?',
        a: 'Eine der im Icon gespeicherten Größen, meist die größte. Die Dateikarte zeigt Breite und Höhe des Ergebnisses.',
      },
      {
        q: 'Kann ich das Favicon einer Website als PNG bekommen?',
        a: 'Ja. Speichere die favicon.ico-Datei der Website, zieh sie hierher, und du bekommst ein PNG mit transparentem Hintergrund.',
      },
      {
        q: 'Bleibt bei ICO in PNG die Transparenz erhalten?',
        a: 'Ja. Die transparenten Bereiche des Icons bleiben im PNG transparent.',
      },
      {
        q: 'Wie mache ich aus dem PNG wieder ein Icon?',
        a: 'Nimm den PNG-in-ICO-Konverter: Er erstellt aus deinem PNG eine ICO-Datei mit mehreren Größen.',
      },
    ],
    updated: '2026-12-05',
  },
  'webp-to-avif': {
    title: 'WebP in AVIF umwandeln – kostenlos & privat',
    description:
      'WebP-Bilder im Browser in AVIF umwandeln, das leichtere Format der nächsten Generation. Kostenlos, ohne Anmeldung, ohne Upload.',
    answer:
      'Um WebP in AVIF umzuwandeln, zieh die WebP-Bilder auf ImgAlchemy und lade die AVIF-Dateien herunter. Das ist kostenlos, und die Kodierung läuft auf deinem Gerät.',
    explainer: [
      'WebP und AVIF sind beide moderne Webformate, AVIF ist aber das neuere. Es basiert auf dem Videocodec AV1 und erzeugt bei gleicher sichtbarer Qualität meist 20 bis 30 % kleinere Dateien als WebP, mit weicheren Verläufen und weniger Blockartefakten in Himmel und Schatten. Alle aktuellen Browser zeigen es an.',
      'Der Wechsel von WebP zu AVIF lohnt sich für Websites, die möglichst leichte Bilder wollen: Produktfotos, Banner und Blog-Illustrationen laden schneller, was den Core Web Vitals hilft. Bedenke, dass jede verlustbehaftete Umwandlung etwas Qualität kostet; wenn du das ursprüngliche JPG oder PNG noch hast, ergibt die Umwandlung davon ein etwas besseres Ergebnis.',
      'AVIF zu kodieren ist aufwendiger als WebP: Große Bilder brauchen im Browser jeweils ein paar Sekunden. Die Einstellung Aufwand wägt Geschwindigkeit gegen Dateigröße ab, der Standardwert ist ein guter Kompromiss. Transparenz bleibt erhalten.',
      'Wird ein AVIF größer als sein WebP, was bei schon stark komprimierten Bildern vorkommt, zeigt dir das die Dateikarte, und du behältst einfach das WebP.',
    ],
    faq: [
      {
        q: 'Ist AVIF kleiner als WebP?',
        a: 'Meist um etwa 20 bis 30 % bei gleicher sichtbarer Qualität, vor allem bei Fotos. Sehr kleine oder bereits stark komprimierte WebP-Dateien gewinnen manchmal nichts.',
      },
      {
        q: 'Warum dauert WebP in AVIF länger als andere Umwandlungen?',
        a: 'Die AVIF-Kompression ist komplexer. Ein großes Foto kann ein paar Sekunden dauern; senke den Aufwand in den Einstellungen, damit es schneller geht.',
      },
      {
        q: 'Zeigen alle Browser AVIF-Bilder an?',
        a: 'Aktuelle Versionen von Chrome, Edge, Firefox und Safari schon. Sehr alte Browser nicht, deshalb behalten manche Websites ein WebP oder JPG als Ausweichlösung.',
      },
      {
        q: 'Behält AVIF die Transparenz eines WebP?',
        a: 'Ja. AVIF unterstützt volle Transparenz, auch halbtransparente Kanten.',
      },
    ],
    updated: '2026-12-05',
  },
  'tiff-to-png': {
    title: 'TIFF in PNG umwandeln – kostenlos & privat',
    description:
      'TIFF-Scans und -Grafiken im Browser verlustfrei in PNG umwandeln. Kostenlos, ohne Anmeldung, ohne Upload, Hinweis bei mehreren Seiten, ZIP.',
    answer:
      'Um TIFF in PNG umzuwandeln, zieh die TIFF-Dateien auf ImgAlchemy und lade die PNGs herunter. Das ist verlustfrei, kostenlos und läuft auf deinem Gerät.',
    explainer: [
      'TIFF ist das Format von Scannern, Faxgeräten, Druckereien und professioneller Bildbearbeitung. Es ist zuverlässig und verlustfrei, aber Browser zeigen es nicht an, die meisten Websites lehnen es ab, und viele Handy-Apps können es nicht öffnen.',
      'PNG behält die verlustfreie Qualität von TIFF und lässt sich trotzdem überall öffnen. Damit ist es die richtige Wahl für gescannte Dokumente mit Text, Diagramme, Pläne, Screenshots und alles mit scharfen Kanten, wo die Artefakte von JPG auffallen würden. Eine eventuelle Transparenz im TIFF bleibt ebenfalls erhalten.',
      'PNG-Dateien sind meist kleiner als unkomprimierte TIFFs, aber größer als JPGs. Für Fotos, die du nur teilen willst, ergibt TIFF in JPG leichtere Dateien; für Dokumente und Grafiken, die du weiter bearbeitest, ist PNG das bessere Ziel.',
      'ImgAlchemy wandelt die erste Seite einer TIFF-Datei um. Enthält ein TIFF mehrere Seiten, etwa einen mehrseitigen Scan oder ein Fax, sagt dir das die Dateikarte.',
      'Ein häufiger Fall ist ein Büro, das sein Papierarchiv vor Jahren als TIFF gescannt hat: Als PNG lassen sich die Seiten auf jedem Computer und Handy öffnen, an eine E-Mail hängen oder im Intranet zeigen, und der Text bleibt perfekt lesbar.',
    ],
    faq: [
      {
        q: 'Ist TIFF in PNG verlustfrei?',
        a: 'Ja. PNG speichert jedes Pixel ohne Verlust, das Bild sieht also genau aus wie das TIFF.',
      },
      {
        q: 'Soll ich meine Scans in PNG oder JPG umwandeln?',
        a: 'In PNG für Text, Zeichnungen und Dokumente, die du bearbeiten willst; in JPG für Fotos, die du nur teilen möchtest, weil die Dateien viel kleiner sind.',
      },
      {
        q: 'Und TIFF-Dateien mit mehreren Seiten?',
        a: 'Die erste Seite wird umgewandelt, und die Dateikarte warnt dich, wenn das TIFF weitere Seiten hat.',
      },
      {
        q: 'Warum ist mein PNG kleiner als das TIFF?',
        a: 'Viele TIFF-Dateien sind unkomprimiert gespeichert, PNG komprimiert dagegen immer verlustfrei. Das Bild ist identisch, nur die Art der Speicherung ändert sich.',
      },
    ],
    updated: '2026-12-05',
  },
  'bmp-to-png': {
    title: 'BMP in PNG umwandeln – kostenlos & privat',
    description:
      'Schwere BMP-Bilder im Browser verlustfrei in PNG umwandeln. Kostenlos, unbegrenzt, ohne Upload, mit ZIP-Download für viele Dateien.',
    answer:
      'Um BMP in PNG umzuwandeln, zieh die BMP-Dateien auf ImgAlchemy und lade die PNGs herunter. Es geht nichts verloren, und die Umwandlung läuft auf deinem Gerät.',
    explainer: [
      'BMP ist das alte Bitmap-Format von Windows. Es speichert meist jedes Pixel unverändert und ohne Kompression, deshalb sind die Dateien riesig für das, was sie zeigen. Screenshots alter Systeme, Paint-Zeichnungen und Bilder aus Industrie- oder Laborsoftware liegen oft als BMP vor.',
      'PNG speichert genau dieselben Pixel mit verlustfreier Kompression. Das Bild ist identisch, aber die Datei ist oft um ein Vielfaches kleiner und lässt sich auf jedem Handy, in jedem Browser und auf jeder Website öffnen. Für Screenshots, Diagramme, Pixel-Art und alles mit Text ist PNG besser als JPG, weil die Kanten perfekt scharf bleiben.',
      'Hat ein BMP einen Alphakanal, bleibt die Transparenz im PNG erhalten. Du kannst auch Hunderte Dateien auf einmal umwandeln: Zieh einen ganzen Ordner auf die Seite und lade alles als ZIP herunter.',
      'Ein typischer Fall ist ein Archiv alter Screenshots oder gescannter Formulare im BMP-Format: Als PNG braucht es nur einen Bruchteil des Speicherplatzes und lässt sich ohne spezielle Software teilen. Die Originale musst du dafür nirgendwo hochladen.',
    ],
    faq: [
      {
        q: 'Verliert man beim Umwandeln von BMP in PNG Qualität?',
        a: 'Nein. PNG ist verlustfrei: Jedes Pixel des BMP bleibt exakt erhalten.',
      },
      {
        q: 'Wie viel kleiner ist ein PNG als ein BMP?',
        a: 'Das hängt vom Bild ab, aber Screenshots und Zeichnungen werden oft fünf- bis zehnmal kleiner; Fotos etwas weniger.',
      },
      {
        q: 'PNG oder JPG für BMP-Dateien?',
        a: 'PNG für Screenshots, Zeichnungen und Text, die scharf bleiben müssen; JPG für Fotos, wo es viel kleinere Dateien ergibt.',
      },
      {
        q: 'Kann ich einen ganzen Ordner mit BMP-Dateien in PNG umwandeln?',
        a: 'Ja. Wähle einen Ordner oder zieh ihn auf die Seite: Alle Bilder werden umgewandelt und lassen sich als ZIP herunterladen.',
      },
    ],
    updated: '2026-12-05',
  },
  'jpg-to-ico': {
    title: 'JPG in ICO umwandeln – Favicons gratis',
    description:
      'Aus einem JPG-Logo oder -Foto im Browser ein ICO-Icon oder Favicon mit mehreren Größen erstellen: 16 bis 256 px in einer Datei. Kostenlos.',
    answer:
      'Um JPG in ICO umzuwandeln, zieh ein JPG auf ImgAlchemy und lade die ICO-Datei mit den Größen 16, 32, 48 und 256 Pixel herunter. Das ist kostenlos und läuft in deinem Browser.',
    explainer: [
      'Eine ICO-Datei nutzt Windows für Programm- und Verknüpfungs-Icons, und Browser suchen sie als favicon.ico im Hauptverzeichnis einer Website. Eine ICO-Datei enthält dasselbe Bild in mehreren Größen, sodass der Browser-Tab mit 16 Pixeln genauso eine scharfe Version bekommt wie die Desktop-Verknüpfung mit 256 Pixeln.',
      'ImgAlchemy baut diese Datei aus deinem JPG. Jede Größe wird in ein Quadrat eingepasst, mit transparenten Streifen, wenn das Bild nicht quadratisch ist, und als PNG in der ICO gespeichert, was alle aktuellen Systeme lesen. Standardmäßig bekommst du 16, 32, 48 und 256 Pixel, andere Größen wählst du in den Einstellungen.',
      'JPG hat keine Transparenz, der Hintergrund deines Bildes bleibt im Icon also sichtbar. Für ein sauberes Favicon nimmst du am besten ein einfaches, quadratisches Bild mit kräftiger Form und wenig Details: Bei 16 Pixeln verschwinden dünne Schrift und kleine Elemente. Gibt es dein Logo als PNG mit transparentem Hintergrund, liefert der PNG-in-ICO-Konverter ein schöneres Ergebnis.',
      'Typische Einsätze: das Favicon einer kleinen Website oder eines Blogs, ein Icon für eine Desktop-Verknüpfung oder ein eigenes Ordner-Icon unter Windows.',
    ],
    faq: [
      {
        q: 'Kann ich aus einem JPG-Foto ein Favicon machen?',
        a: 'Ja. Zieh es hierher, und du bekommst eine favicon.ico mit mehreren Größen. Schneide das Foto vorher quadratisch zu, dann wird das Ergebnis am besten.',
      },
      {
        q: 'Hat mein Icon aus einem JPG einen transparenten Hintergrund?',
        a: 'Nein. JPG hat keine Transparenz, der Hintergrund des Bildes bleibt also im Icon. Nimm ein PNG mit transparentem Hintergrund, wenn du einen brauchst.',
      },
      {
        q: 'Welche Icon-Größen enthält die ICO-Datei?',
        a: 'Standardmäßig 16, 32, 48 und 256 Pixel, für Browser-Tabs, Verknüpfungen und hochauflösende Bildschirme. Die Auswahl änderst du in den Einstellungen.',
      },
      {
        q: 'Wie binde ich die favicon.ico in meine Website ein?',
        a: 'Leg die Datei ins Hauptverzeichnis, damit sie unter /favicon.ico erreichbar ist, oder verweise im Seitenkopf mit einem link rel="icon"-Tag darauf.',
      },
    ],
    updated: '2026-12-05',
  },
  'jpg-to-pdf': {
    title: 'JPG in PDF umwandeln — kostenlos, ohne Upload',
    description:
      'JPG-Fotos im Browser in PDF umwandeln, eine Datei pro Foto oder alles in einem Dokument. A4, US Letter oder Bildgröße. Kostenlos, ohne Upload.',
    answer:
      'Um JPG in PDF umzuwandeln, zieh deine Fotos mit ausgewähltem PDF auf ImgAlchemy und lade jedes PDF einzeln oder alle als ein Dokument herunter. Das ist kostenlos, und die Dateien verlassen nie dein Gerät.',
    explainer: [
      'PDF ist das Format, das Formulare, Behörden und Online-Portale verlangen: ein gescannter Ausweis, ein Beleg für die Reisekostenabrechnung, unterschriebene Seiten für einen Antrag oder mehrere Fotos, die als ein einziger Anhang verschickt werden sollen. Ein JPG ist schon ein Bild, aber ein PDF legt die Seitengröße fest, druckt überall gleich und öffnet sich in jedem PDF-Reader, vom Handy bis zum Drucker.',
      'ImgAlchemy legt jedes Foto auf eine Seite und speichert es als hochwertiges JPEG im PDF, sodass das Dokument ungefähr so groß bleibt wie das Original. Die Seite wählst du in den Einstellungen: die Größe des Bilds selbst, A4 oder US Letter, mit einem Rand von bis zu 50 mm. Bei A4 und US Letter bekommt ein Querformat-Foto eine Seite im Querformat, und jedes Bild wird zentriert, ohne vergrößert zu werden.',
      'Ab zwei Fotos bietet die Liste „Als ein PDF herunterladen“ an: Die Seiten folgen der Reihenfolge der Liste, füge die Dateien also in der gewünschten Reihenfolge hinzu. Alles passiert in deinem Browser, was bei Ausweisen und Rechnungen zählt, und das PDF enthält weder Autor noch Datum noch Kameradaten.',
    ],
    faq: [
      {
        q: 'Wie fasse ich mehrere JPGs in einem PDF zusammen?',
        a: 'Zieh alle Fotos auf einmal mit ausgewähltem PDF hinein und klick dann auf „Als ein PDF herunterladen“. Die Seiten folgen der Reihenfolge der Liste.',
      },
      {
        q: 'Kann ich A4- oder US-Letter-Seiten wählen?',
        a: 'Ja. Wähl in den Einstellungen A4 oder US Letter statt der Bildgröße und füg einen Rand hinzu, wenn das Dokument gedruckt wird.',
      },
      {
        q: 'Wird das PDF größer als mein JPG?',
        a: 'Meist etwa gleich groß, weil jedes Foto darin als hochwertiges JPEG gespeichert wird. Aus einem stark komprimierten JPG kann ein etwas größeres PDF werden.',
      },
      {
        q: 'Kann ich Ausweisdokumente hier sicher in PDF umwandeln?',
        a: 'Ja. Die Umwandlung läuft in deinem Browser und nichts wird hochgeladen, Scans von Pässen, Gehaltsabrechnungen oder Rechnungen bleiben also auf deinem Gerät.',
      },
    ],
    updated: '2026-12-05',
  },
  'png-to-pdf': {
    title: 'PNG in PDF umwandeln — kostenlos & privat',
    description:
      'PNG-Screenshots und Grafiken im Browser in PDF umwandeln, einzeln oder zu einem zusammengefasst. Transparenz wird weiß. Kostenlos.',
    answer:
      'Um PNG in PDF umzuwandeln, zieh die PNG-Dateien auf ImgAlchemy, wähl PDF und lade die Dokumente einzeln oder als ein PDF herunter. Das ist kostenlos und läuft komplett in deinem Browser.',
    explainer: [
      'PNG ist das übliche Format von Screenshots, Diagrammen, Seiten aus Scan-Apps und Grafiken aus Designprogrammen. Sie in PDF umzuwandeln lohnt sich, wenn du ein Dokument statt eines Bilds verschicken musst: eine Quittung, eine Folie aus einem Meeting, ein Diagramm für einen Bericht oder mehrere Screenshots, die in einer festen Reihenfolge gelesen werden sollen.',
      'Im PDF bekommt jedes PNG eine eigene Seite. Transparente Bereiche werden weiß gedruckt, weil eine Dokumentseite weiß ist, und Text und Linien eines Screenshots bleiben scharf, denn das Bild behält seine volle Auflösung bei hochwertiger Kompression. Die Seite kann die Größe des Bilds haben, A4 oder US Letter, mit optionalem Rand, und ein sehr breiter Screenshot bekommt eine Seite im Querformat.',
      'Liegen mehrere PNG-Dateien in der Liste, fügt „Als ein PDF herunterladen“ sie in der Reihenfolge der Liste zu einem einzigen Dokument zusammen, bereit für den E-Mail-Anhang oder ein Portal, das nur eine Datei annimmt. Die Dateien werden auf deinem Gerät verarbeitet und nie hochgeladen.',
    ],
    faq: [
      {
        q: 'Was passiert mit dem transparenten Hintergrund meines PNG?',
        a: 'Er wird weiß, wie die Seite eines gedruckten Dokuments. Alles, was nicht transparent ist, behält seine Farben.',
      },
      {
        q: 'Kann ich mehrere Screenshots zu einem PDF zusammenfassen?',
        a: 'Ja. Füg sie in der gewünschten Reihenfolge hinzu, wähl PDF und nutz nach der Umwandlung „Als ein PDF herunterladen“.',
      },
      {
        q: 'Kann ich den Text eines Screenshots im PDF durchsuchen?',
        a: 'Nein. Das PDF enthält das Bild, nicht seinen Text; um Wörter zu markieren oder zu suchen, brauchst du ein separates OCR-Programm.',
      },
      {
        q: 'Verliert ein PNG bei der Umwandlung in PDF an Qualität?',
        a: 'Kaum. Das Bild behält seine volle Auflösung und wird hochwertig komprimiert, Text und Linien bleiben also scharf.',
      },
    ],
    updated: '2026-12-05',
  },
};
