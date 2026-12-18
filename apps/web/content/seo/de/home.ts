import type { SeoContent } from '@/lib/seo/content.ts';

/** Home page: answer-first paragraph and FAQ, under the converter. Device-only wording (v1). */
export const home: SeoContent['home'] = {
  howTitle: 'So wandelst du ein Bild um',
  answer:
    'Um ein Bild umzuwandeln, zieh es in das Feld oben, wähle das gewünschte Format und lade das Ergebnis herunter. ImgAlchemy wandelt es in deinem Browser um, kostenlos, ohne Anmeldung und ohne Upload.',
  faq: [
    {
      q: 'Ist ImgAlchemy wirklich kostenlos?',
      a: 'Ja. Es gibt kein Konto, kein Wasserzeichen, keine Werbung und kein Bezahlmodell: Du wandelst so viele Bilder um, wie dein Gerät schafft.',
    },
    {
      q: 'Werden meine Bilder irgendwohin hochgeladen?',
      a: 'Nein. Jede Umwandlung, die hier angeboten wird, läuft in deinem Browser auf deinem eigenen Gerät, deine Bilder werden also an niemanden geschickt.',
    },
    {
      q: 'Welche Bildformate kann ich umwandeln?',
      a: 'Du kannst JPG-, PNG-, WebP-, AVIF-, GIF-, BMP-, TIFF-, ICO-, SVG-, JPEG-XL- und HEIC-Dateien öffnen und als JPG, PNG, WebP, AVIF, GIF, ICO oder BMP speichern.',
    },
    {
      q: 'Kann ich viele Bilder auf einmal umwandeln?',
      a: 'Ja. Zieh eine ganze Auswahl oder sogar einen Ordner hinein und lade jede Datei einzeln oder alle zusammen in einer ZIP-Datei herunter.',
    },
    {
      q: 'Funktioniert das auch auf dem Handy?',
      a: 'Ja. ImgAlchemy läuft in jedem aktuellen Browser auf iPhone, Android, Windows, Mac und Linux, ohne dass du etwas installieren musst.',
    },
    {
      q: 'Was passiert mit Standort und Kameradaten meiner Fotos?',
      a: 'Sie werden standardmäßig entfernt, du kannst umgewandelte Dateien also unbesorgter teilen. In den Einstellungen kannst du das Aufnahmedatum behalten oder alle Angaben außer dem Standort, der ein eigenes Kästchen hat.',
    },
  ],
};
