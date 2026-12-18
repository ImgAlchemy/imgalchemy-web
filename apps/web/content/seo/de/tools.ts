import type { SeoContent } from '@/lib/seo/content.ts';

/** The resize and compress tool pages (spec Phase 2). */
export const tools: SeoContent['tools'] = {
  compress: {
    title: 'Bilder auf eine Zielgröße komprimieren',
    description:
      'JPG-, PNG- und WebP-Bilder im Browser auf 100 KB, 200 KB oder jede gewünschte Größe komprimieren. Kostenlos, ohne Upload, mit ZIP-Download.',
    h1: 'Bilder auf eine Zielgröße komprimieren',
    answer:
      'Um ein Bild zu komprimieren, wähl eine Zielgröße wie 200 KB, zieh deine Bilder hinein und lade sie herunter: ImgAlchemy findet die beste Qualität, die hineinpasst. Das ist kostenlos und läuft in deinem Browser, ohne Upload.',
    explainer: [
      'Online-Formulare, Bewerbungsportale, Visumanträge und E-Mail-Dienste lehnen Bilder oft ab, wenn sie eine Grenze überschreiten: 100 KB für ein Passfoto, 500 KB für ein Profilbild, 2 MB für einen Anhang. Die passende Qualität von Hand zu finden kostet mehrere Versuche, und die meisten Kompressoren liefern eine kleinere Datei, ohne zu sagen, ob sie angenommen wird.',
      'ImgAlchemy geht andersherum vor. Du wählst die Größe, unter der jedes Bild bleiben muss, und der Konverter probiert die Qualitätsstufen für dich durch, etwa sechs Kodierungen pro Bild, und behält die höchste, die passt. Das Ergebnis wird standardmäßig als JPG gespeichert, das Format, das jede Website annimmt; WebP und AVIF erreichen dieselbe Größe mit mehr Details, wenn die Website sie unterstützt. PNG und andere verlustfreie Formate haben keine Qualität zum Senken und eignen sich daher nicht für eine Zielgröße; bei GIF werden stattdessen die Farben reduziert.',
      'Ist selbst die niedrigste Qualität noch zu groß, zeigt die Dateikarte das an. Das passiert bei sehr großen Fotos und kleinen Zielgrößen: Verkleinere das Bild zuerst mit dem Werkzeug „Bildgröße ändern“, denn weniger Pixel machen die Datei viel kleiner als eine niedrigere Qualität. Deine Bilder werden auf deinem Gerät komprimiert, nie hochgeladen, und Standortdaten werden entfernt.',
    ],
    faq: [
      {
        q: 'Wie komprimiere ich ein Foto auf 100 KB?',
        a: 'Wähl 100 KB als Zielgröße, zieh das Foto hinein und lade das JPG herunter. Meldet die Karte, dass die Größe nicht erreicht wurde, verkleinere das Foto vorher, zum Beispiel auf 1200 Pixel Breite.',
      },
      {
        q: 'Welches Format komprimiert am besten?',
        a: 'AVIF liefert meist die kleinste Datei bei gleichem Aussehen, dann WebP, dann JPG. JPG bleibt die sicherste Wahl, wenn du nicht weißt, was die Website annimmt.',
      },
      {
        q: 'Ändert die Komprimierung die Abmessungen des Bilds?',
        a: 'Nein. Nur die Qualität sinkt; Breite und Höhe bleiben gleich, außer du änderst zusätzlich die Bildgröße.',
      },
      {
        q: 'Kann ich PNG-Dateien komprimieren?',
        a: 'Ja, indem du sie als JPG, WebP oder AVIF speicherst, die eine Zielgröße erreichen können. Transparente Bereiche werden im JPG weiß; WebP und AVIF behalten sie.',
      },
      {
        q: 'Werden meine Bilder zum Komprimieren hochgeladen?',
        a: 'Nein. Die Komprimierung läuft in deinem Browser, die Bilder bleiben also auf deinem Gerät.',
      },
    ],
    updated: '2026-12-06',
  },
  resize: {
    title: 'Bildgröße online ändern — kostenlos',
    description:
      'Fotos im Browser für Instagram, Full HD, 4K oder jede Breite und Höhe verkleinern. Zuschneiden oder einpassen, ZIP-Download. Kostenlos, ohne Upload.',
    h1: 'Bildgröße ändern',
    answer:
      'Um die Größe eines Bilds zu ändern, wähl eine Vorlage wie „Instagram-Post“ oder gib Breite und Höhe ein, zieh dann deine Bilder hinein und lade sie herunter. Das ist kostenlos, behält die Proportionen, außer du wählst Strecken, und läuft in deinem Browser.',
    explainer: [
      'Handys machen Fotos mit 12 bis 50 Megapixeln, viel mehr, als eine Website, ein soziales Netzwerk oder eine E-Mail braucht. Kleinere Abmessungen bedeuten viel leichtere Dateien, schnellere Uploads und Seiten, und keine Überraschung, wenn eine Plattform dein Bild auf eigene Faust schlecht verkleinert. Mit der Größenänderung bekommst du auch genau die Form, die ein Format verlangt, etwa ein Quadrat für einen Shop oder ein Hochformat für eine Story.',
      'Die Vorlagen decken die häufigen Fälle ab: Instagram-Post (1080 × 1080) und Story (1080 × 1920), Produktfoto (1000 × 1000), Full HD (1920 × 1080) und 4K (3840 × 2160). „Einpassen“ hält das ganze Bild innerhalb des Rahmens; „Zuschneiden und füllen“ deckt den Rahmen ab und schneidet die Ränder um die Mitte ab; „Strecken“ erzwingt die exakte Größe. Lass Breite oder Höhe leer, um nur nach einer Seite zu skalieren, und lass „Nicht vergrößern“ an, damit kleine Bilder nicht unscharf aufgeblasen werden.',
      'Jedes Bild wird mit hochwertiger Glättung verkleinert und im gewählten Format gespeichert, du änderst also die Größe und wandelst in einem Schritt in WebP oder JPG um. Ein ganzer Ordner lässt sich auf einmal verarbeiten und als ZIP herunterladen, und nichts verlässt dein Gerät.',
    ],
    faq: [
      {
        q: 'Welche Größe hat ein Instagram-Post?',
        a: '1080 × 1080 Pixel für einen quadratischen Post, den die Vorlage „Instagram-Post“ durch Zuschneiden um die Mitte erzeugt. Hochformat-Posts haben 1080 × 1350.',
      },
      {
        q: 'Wie ändere ich die Größe ohne Zuschneiden?',
        a: 'Wähl „Einpassen“: Das ganze Bild passt in die angegebene Breite und Höhe, und eine Seite kann kleiner ausfallen, damit die Proportionen erhalten bleiben.',
      },
      {
        q: 'Kann ich viele Fotos auf einmal verkleinern?',
        a: 'Ja. Zieh eine Auswahl oder einen Ordner hinein; alle Bilder bekommen dieselbe Größe, und du kannst sie zusammen als ZIP herunterladen.',
      },
      {
        q: 'Verringert eine Größenänderung die Qualität?',
        a: 'Ein verkleinertes Bild bleibt in seiner neuen Größe scharf. Vergrößern fügt keine Details hinzu, deshalb ist „Nicht vergrößern“ standardmäßig an.',
      },
    ],
    updated: '2026-12-06',
  },
  'optimize-gif': {
    title: 'GIF optimieren – kostenlos, ohne Upload',
    description:
      'Animierte GIFs verkleinern: weniger Farben, kleinere Breite, weniger Frames oder eine Höchstgröße wie 1 MB. Kostenlos und im Browser.',
    h1: 'Animierte GIFs optimieren',
    answer:
      'Um ein GIF zu verkleinern, zieh es hierher und wähle eine maximale Dateigröße, eine Breite oder eine Farbanzahl: Die Animation wird neu und kleiner geschrieben, und du lädst sie herunter. Das ist kostenlos und läuft in deinem Browser.',
    explainer: [
      'GIF ist ein altes Format, und wenige Sekunden Bildschirmaufnahme können 10 MB groß sein. Foren, Messenger und E-Mail-Dienste lehnen solche Dateien oft ab oder spielen sie auf dem Handy schlecht ab. Ein großer Teil davon lässt sich einsparen, ohne dass es jemand bemerkt.',
      'Drei Dinge bestimmen die Größe eines GIFs: die Abmessungen, die Zahl der Frames und die Zahl der Farben. Halbe Breite bedeutet ein Viertel der Pixel und bringt am meisten. Ohne jeden zweiten Frame wird die Datei fast halb so groß, und die Gesamtdauer bleibt gleich. Der Schritt von 256 auf 64 Farben fällt bei Zeichnungen und Bildschirmaufnahmen kaum auf. Ohne Dithering lassen sich Flächen besser komprimieren, mit Dithering sehen Fotos schöner aus.',
      'Gibst du eine maximale Dateigröße an, probiert ImgAlchemy für dich: Zuerst sinkt die Farbanzahl Schritt für Schritt, dann fallen Frames weg, und sobald die Datei passt, ist Schluss. In jedem Frame wird nur der veränderte Teil gespeichert, und gleiche Frames werden zusammengefasst. Ist das Ziel nicht erreichbar, steht das auf der Dateikarte: Wähle dann eine kleinere Breite. Animierte WebP- und PNG-Dateien werden ebenfalls angenommen.',
    ],
    faq: [
      {
        q: 'Wie bekomme ich ein GIF unter 1 MB?',
        a: 'Wähle 1 MB als maximale Dateigröße und zieh die Datei hierher. Meldet die Karte, dass das Ziel verfehlt wurde, nimm eine kleinere Breite wie 320 Pixel.',
      },
      {
        q: 'Ändert das Optimieren die Geschwindigkeit?',
        a: 'Nein, außer du möchtest es. Auch bei weniger Frames bleibt jeder länger stehen, sodass die Animation so lange dauert wie zuvor.',
      },
      {
        q: 'Wie viele Farben sollte ich behalten?',
        a: 'Probiere 64 für Zeichnungen und Bildschirmaufnahmen und 128 oder mehr für Fotos und Filmszenen.',
      },
      {
        q: 'Wäre ein anderes Format kleiner?',
        a: 'Ja, ein animiertes WebP ist oft nur halb so groß und hat bessere Farben. Nimm es, wenn die Zielseite WebP akzeptiert.',
      },
    ],
    updated: '2026-12-18',
  },
};
