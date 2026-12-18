import type { SeoContent } from '@/lib/seo/content.ts';

const UPDATED = '2026-12-05';

export const hubs: SeoContent['hubs'] = {
  jpg: {
    title: 'In JPG umwandeln – kostenloser Konverter',
    description:
      'HEIC, WebP, PNG, AVIF, RAW, PSD und mehr kostenlos in JPG umwandeln. Die meisten Umwandlungen laufen auf deinem Gerät, ganz ohne Upload.',
    answer:
      'Um ein Bild in JPG umzuwandeln, zieh es auf ImgAlchemy: HEIC, WebP, PNG, AVIF, TIFF und viele weitere Formate werden zu JPGs, die sich überall öffnen lassen – kostenlos und ohne Anmeldung.',
    faq: [
      {
        q: 'Welche JPG-Qualität soll ich wählen?',
        a: 'Der Standardwert 82 hält Fotos scharf bei vernünftiger Dateigröße. Für den Druck geh auf 90 oder mehr, für Bilder, die vor allem schnell laden sollen, auf etwa 70 herunter.',
      },
      {
        q: 'Was passiert mit Transparenz beim Umwandeln in JPG?',
        a: 'JPG kann keine Transparenz speichern, deshalb werden transparente Bereiche mit einer Hintergrundfarbe gefüllt: standardmäßig Weiß, in den Einstellungen kannst du eine andere wählen.',
      },
      {
        q: 'Was ist ein progressives JPG?',
        a: 'Ein progressives JPG erscheint zuerst unscharf und wird beim Laden immer schärfer, was sich bei langsamen Verbindungen schneller anfühlt. ImgAlchemy speichert standardmäßig progressive JPGs.',
      },
      {
        q: 'Verliert ein JPG beim erneuten Speichern an Qualität?',
        a: 'Ja, jedes Mal ein wenig, weil die JPG-Kompression Details verwirft. Wandle wenn möglich immer aus der Originaldatei um statt aus einem früheren JPG.',
      },
    ],
    updated: UPDATED,
  },
  png: {
    title: 'In PNG umwandeln – kostenloser Konverter',
    description:
      'JPG, WebP, AVIF, HEIC, SVG und PSD kostenlos in verlustfreies PNG mit Transparenz umwandeln. Die meisten Umwandlungen bleiben im Browser.',
    answer:
      'Um ein Bild in PNG umzuwandeln, zieh es auf ImgAlchemy und lade ein verlustfreies PNG mit erhaltener Transparenz herunter – kostenlos und in den meisten Fällen ganz ohne Upload.',
    faq: [
      {
        q: 'Ist die Umwandlung in PNG verlustfrei?',
        a: 'PNG verwirft nie Details, die Datei enthält also genau die Pixel des Ausgangsbilds. Ein bereits komprimiertes JPG bekommt seine verlorenen Details dadurch aber nicht zurück.',
      },
      {
        q: 'Warum ist mein PNG größer als das Original?',
        a: 'PNG komprimiert verlustfrei, deshalb braucht ein Foto mehr Platz als in JPG, WebP oder AVIF. Für Fotos lohnt sich PNG vor allem, wenn du sie noch weiterbearbeiten willst.',
      },
      {
        q: 'Was bewirkt „Mit OxiPNG optimieren“?',
        a: 'Es fügt einen zusätzlichen Durchgang hinzu, der eine kompaktere Speicherung derselben Pixel findet. Das Bild ändert sich überhaupt nicht, nur die Datei wird kleiner, dafür dauert die Umwandlung länger.',
      },
      {
        q: 'Behält PNG transparente Hintergründe?',
        a: 'Ja. Transparente und halbtransparente Bereiche aus WebP-, AVIF-, SVG- oder ICO-Bildern bleiben im PNG transparent, weiche Kanten eingeschlossen.',
      },
    ],
    updated: UPDATED,
  },
  webp: {
    title: 'In WebP umwandeln – kostenloser Konverter',
    description:
      'JPG, PNG und GIF für schnellere Websites in WebP umwandeln, kostenlos und im Browser. Verlustbehaftet oder verlustfrei, mit Transparenz.',
    answer:
      'Um Bilder in WebP umzuwandeln, zieh deine JPG-, PNG- oder GIF-Dateien auf ImgAlchemy und lade kleinere WebP-Versionen herunter, kostenlos in deinem Browser erstellt.',
    faq: [
      {
        q: 'Verlustbehaftetes oder verlustfreies WebP?',
        a: 'Verlustbehaftetes WebP passt zu Fotos und liefert viel kleinere Dateien. Verlustfreies WebP passt zu Logos, Screenshots und Grafiken mit Farbflächen, bei denen jedes Pixel gleich bleiben muss.',
      },
      {
        q: 'Welche WebP-Qualität ist für eine Website am besten?',
        a: 'Der Standardwert 80 passt für die meisten Fotos. Zwischen 70 und 85 sieht man den Unterschied kaum, die Dateien werden aber deutlich leichter.',
      },
      {
        q: 'Zeigen alle Browser WebP an?',
        a: 'Ja. Alle aktuellen Browser zeigen WebP an, Safari seit 2020 eingeschlossen, du kannst es also auf jeder Website ohne Ausweichformat verwenden.',
      },
      {
        q: 'Was ändert die Einstellung „Aufwand“ bei WebP?',
        a: 'Der Aufwand reicht von 0 bis 6: Höhere Werte dauern länger, finden aber bei gleicher Qualität eine kleinere Datei. Der Standardwert 4 ist ein guter Kompromiss.',
      },
    ],
    updated: UPDATED,
  },
  avif: {
    title: 'In AVIF umwandeln – kostenloser Konverter',
    description:
      'JPG und PNG in AVIF umwandeln, das sehr effiziente AV1-Bildformat, kostenlos und im Browser. Mit Einstellungen für Qualität und Tempo.',
    answer:
      'Um Bilder in AVIF umzuwandeln, zieh deine JPG- oder PNG-Dateien auf ImgAlchemy und lade AVIF-Versionen herunter, die oft nur halb so groß sind – kostenlos auf deinem Gerät kodiert.',
    faq: [
      {
        q: 'Warum dauert die Umwandlung in AVIF länger?',
        a: 'Die AVIF-Kompression ist rechenintensiv, und dein eigenes Gerät erledigt die ganze Arbeit. Senke den Aufwand, um schneller fertig zu sein, die Dateien werden dann etwas größer.',
      },
      {
        q: 'Welche AVIF-Qualität soll ich nehmen?',
        a: 'AVIF sieht schon bei niedrigeren Werten gut aus als JPG: Der Standardwert 60 wirkt oft so gut wie ein JPG um 80, bei einer viel kleineren Datei.',
      },
      {
        q: 'Können alle Browser AVIF-Bilder anzeigen?',
        a: 'Alle aktuellen Versionen von Chrome, Edge, Firefox und Safari zeigen AVIF an. Manche älteren Apps und Geräte können es noch nicht, behalte für sie also eine JPG-Kopie.',
      },
      {
        q: 'Ist AVIF besser als WebP?',
        a: 'AVIF liefert meist kleinere Dateien bei gleicher sichtbarer Qualität, WebP kodiert dagegen schneller und öffnet sich in mehr älterer Software. Beide behalten Transparenz.',
      },
    ],
    updated: UPDATED,
  },
  gif: {
    title: 'In GIF umwandeln – kostenloser Konverter',
    description:
      'WebP-, PNG- und JPG-Bilder für Apps, die GIF verlangen, in GIF umwandeln. Kostenlos, im Browser, mit einstellbarer Farbanzahl.',
    answer:
      'Um ein Bild in GIF umzuwandeln, zieh es auf ImgAlchemy, wähle, wie viele Farben erhalten bleiben sollen, und lade das GIF herunter – kostenlos in deinem Browser erstellt.',
    faq: [
      {
        q: 'Kann ich hier ein animiertes GIF erstellen?',
        a: 'Ja, aus einer anderen Animation: Ein animiertes WebP oder PNG wird zu einem animierten GIF mit denselben Frames und demselben Tempo. Einzelne Fotos zu einer Animation zu verbinden ist noch nicht möglich.',
      },
      {
        q: 'Wie viele Farben kann ein GIF haben?',
        a: 'Höchstens 256. In den Einstellungen kannst du die Zahl bis auf 2 senken, um die Datei kleiner zu machen, was bei einfachen Grafiken gut funktioniert.',
      },
      {
        q: 'Warum wirken Fotos als GIF körnig?',
        a: 'Mit nur 256 Farben werden weiche Verläufe zu sichtbaren Streifen oder Körnung. Für Fotos liefern JPG oder WebP ein viel besseres Ergebnis.',
      },
      {
        q: 'Unterstützt GIF Transparenz?',
        a: 'Teilweise. Ein GIF-Pixel ist entweder ganz transparent oder ganz deckend, weiche Schatten und geglättete Kanten werden also hart.',
      },
    ],
    updated: '2026-12-18',
  },
  jxl: {
    title: 'In JPEG XL umwandeln – JXL-Konverter',
    description:
      'JPG und PNG in JPEG XL (.jxl) umwandeln und kleinere, moderne Dateien erhalten. Kostenlos, kodiert auf unserem sicheren Server, nach 1 Stunde gelöscht.',
    answer:
      'Um Bilder in JPEG XL umzuwandeln, zieh sie auf ImgAlchemy und stimm der Nutzung unseres sicheren Servers zu, der die .jxl-Dateien kodiert und alles innerhalb einer Stunde löscht.',
    updated: UPDATED,
  },
  ico: {
    title: 'In ICO umwandeln – Favicon-Generator',
    description:
      'ICO-Favicons mit 16, 32, 48 und 256 px aus PNG, JPG oder SVG erstellen, kostenlos und in deinem Browser.',
    answer:
      'Um ein ICO-Icon zu erstellen, zieh ein quadratisches Bild auf ImgAlchemy und lade eine .ico-Datei mit 16, 32, 48 und 256 Pixeln herunter, kostenlos in deinem Browser erstellt.',
    faq: [
      {
        q: 'Welche Größen sollte ein Favicon enthalten?',
        a: '16 und 32 Pixel für Browser-Tabs, 48 für Windows-Verknüpfungen und 256 für hochauflösende Bildschirme. ImgAlchemy fügt standardmäßig alle vier ein.',
      },
      {
        q: 'Muss mein Bild quadratisch sein?',
        a: 'Nein. Ein rechteckiges Bild wird ohne Verzerrung in einem transparenten Quadrat zentriert, ein quadratisches Bild mit mindestens 256 Pixeln ergibt aber das schärfste Icon.',
      },
      {
        q: 'Wie füge ich ein Favicon zu meiner Website hinzu?',
        a: 'Nenne die Datei favicon.ico und leg sie ins Stammverzeichnis der Website, wo Browser danach suchen. Du kannst sie auch im Kopf der Seite mit einem link rel="icon"-Tag einbinden.',
      },
      {
        q: 'Behält eine ICO-Datei Transparenz?',
        a: 'Ja. Jede Größe wird als PNG im Icon gespeichert, transparente Bereiche bleiben also transparent und das Icon passt zu jeder Tab-Farbe.',
      },
    ],
    updated: UPDATED,
  },
};
