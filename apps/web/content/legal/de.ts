import type { LegalContent } from './types.ts';

const de: LegalContent = {
  privacy: {
    title: 'Datenschutzerklärung',
    description:
      'Was mit deinen Bildern passiert: Umwandlung auf deinem Gerät, sicherer Server, Löschung nach spätestens 1 Stunde, Analyse-Cookies nur mit Zustimmung.',
    intro:
      'ImgAlchemy hat keine Konten, fragt nach keiner E-Mail-Adresse und verkauft nichts. Hier steht genau, was mit deinen Bildern geschieht und welche wenigen Daten der Dienst zum Funktionieren braucht. ImgAlchemy ist ein privates, nicht kommerzielles Open-Source-Projekt; der Code ist öffentlich unter {repo}.',
    sections: [
      {
        heading: 'Deine Bilder',
        body: [
          'Die meisten Umwandlungen laufen vollständig in deinem Browser: Die Datei wird auf deinem Gerät gelesen und umgewandelt und nie an uns gesendet. Der Konverter zeigt bei jeder Datei an, ob sie auf deinem Gerät bleibt oder unseren sicheren Server braucht.',
          'Manche Formate lassen sich im Browser nicht umwandeln (Kamera-RAW, PSD, PDF, JPEG-XL-Ausgabe …). Dafür fragen wir dich, bevor etwas gesendet wird. Stimmst du zu, gelangt die Datei über eine verschlüsselte Verbindung auf unseren Server, wird sofort umgewandelt, und:',
          {
            list: [
              'die Originaldatei wird gelöscht, sobald die Umwandlung abgeschlossen ist;',
              'die umgewandelte Datei wird spätestens nach {ttl} Minuten gelöscht, und du kannst sie mit der Löschen-Schaltfläche auf ihrer Karte sofort entfernen;',
              'Dateien werden unter zufälligen Namen gespeichert, nie unter ihrem ursprünglichen Namen, und niemand sieht sie sich an;',
              'Standort, Kameradaten und andere Metadaten werden aus der umgewandelten Datei entfernt.',
            ],
          },
          'Wenn du ein Bild über einen Link hinzufügst, lädt dein Browser es direkt von der Website, auf der es liegt. Diese Website sieht die Anfrage mit deiner IP-Adresse, als hättest du das Bild dort geöffnet; wir senden ihr kein Cookie und teilen ihr nicht mit, von welcher Seite du kommst. Weder der Link noch das Bild erreichen uns.',
          'Wir beanspruchen keinerlei Rechte an deinen Bildern und nutzen sie für nichts anderes als die gewünschte Umwandlung: keine Auswertung, kein Training, keine Weitergabe.',
        ],
      },
      {
        heading: 'Daten, die der Dienst braucht',
        body: [
          'Zum Schutz des Servers vor Missbrauch wird deine IP-Adresse eine Minute lang im Arbeitsspeicher verwendet, um die Anzahl der Anfragen zu begrenzen. Das kostenlose Tageslimit von {quota} Server-Umwandlungen wird über einen Hashwert deiner IP-Adresse gezählt, der mit einem täglich wechselnden Geheimnis gebildet wird. So lässt er sich weder auf dich zurückführen noch von einem Tag zum nächsten verknüpfen.',
          'Unsere Server-Logs erfassen Fehler und technische Ereignisse. Sie enthalten nie deine Dateien, deren Namen, Download-Links oder deine IP-Adresse.',
        ],
      },
      {
        heading: 'Cookies und Speicher in deinem Browser',
        body: [
          'ImgAlchemy setzt ein Funktions-Cookie, NEXT_LOCALE, nur wenn du über die Sprachauswahl eine Sprache wählst; es merkt sich diese Wahl ein Jahr lang. Cookies von Google Analytics (_ga und _ga_…) werden nur gesetzt, wenn du sie im Hinweis bei deinem ersten Besuch akzeptierst, und gelten höchstens 13 Monate. Ablehnen ist genauso einfach wie Akzeptieren und ändert nichts am Konverter. Deine Antwort wird sechs Monate lang in deinem Browser gespeichert, und du kannst sie jederzeit über „Cookie-Einstellungen“ unten auf jeder Seite ändern. Es gibt keine Werbe-Cookies.',
          'Dein Browser speichert außerdem, nur auf deinem Gerät, deine Umwandlungseinstellungen, das zuletzt gewählte Format, dein helles oder dunkles Design, Text und Logo des Wasserzeichen-Werkzeugs, falls du es nutzt, und für die laufende Sitzung deine Zustimmung zur Nutzung des sicheren Servers. Du kannst diese Daten jederzeit in den Browsereinstellungen löschen.',
        ],
      },
      {
        heading: 'Reichweitenmessung und Fehlerberichte',
        body: [
          'Wir zählen Besuche mit Cloudflare Web Analytics, ohne Cookies, ohne Speicherung von IP-Adressen und nur mit zusammengefassten Zahlen. Wenn du zustimmst, misst Google Analytics außerdem, wie die Website genutzt wird: besuchte Seiten, Herkunft der Besucher und einige Ereignisse: hinzugefügte Dateien und Umwandlungen (mit den Formaten, der Dauer und der eingesparten Größe), Fehler (mit ihrem Code), Downloads und Sprachwechsel. Google-Signale und personalisierte Werbung sind deaktiviert, die Daten werden 14 Monate aufbewahrt, und Google kann sie im Rahmen des EU-US Data Privacy Framework in den USA verarbeiten. Deine Bilder, ihre Namen und alles, was dich identifizieren könnte, werden nie übertragen.',
          'Tritt auf der Website oder dem Server ein Fehler auf, kann ein technischer Bericht (der Fehler, die Seite, die Browserversion) an unseren Dienst zur Fehlerüberwachung gesendet werden, damit wir ihn beheben können. Diese Berichte enthalten keine Dateien, keine Dateinamen und keine IP-Adressen.',
        ],
      },
      {
        heading: 'Dienstleister',
        body: [
          'Diese Unternehmen verarbeiten Daten in unserem Auftrag, ausschließlich um den Dienst bereitzustellen. Die Tabelle zeigt sie zusammen mit dem Land, in dem die Daten verarbeitet werden.',
        ],
        processors: true,
      },
      {
        heading: 'Rechtsgrundlage und deine Rechte',
        body: [
          'Nach der DSGVO beruht die Umwandlung auf unserem Server auf deiner Anfrage (du startest sie und stimmst ihr zu), Google Analytics auf deiner Einwilligung, die du jederzeit widerrufen kannst; Missbrauchsschutz, Besuchszählung und Fehlerberichte beruhen auf unserem berechtigten Interesse an einem zuverlässigen Dienst.',
          'Da wir weder Konten noch Profile speichern, haben wir in der Regel keine Daten, die dich identifizieren. Du hast dennoch das Recht auf Auskunft, Berichtigung, Löschung und Widerspruch: Schreib an {email}. Außerdem kannst du dich bei einer Datenschutzaufsichtsbehörde beschweren (in Frankreich bei der CNIL).',
        ],
      },
      {
        heading: 'Änderungen',
        body: [
          'Ändert sich diese Erklärung, wird die neue Fassung hier mit Datum veröffentlicht. Zuletzt aktualisiert: {updated}.',
        ],
      },
    ],
  },
  terms: {
    title: 'Nutzungsbedingungen',
    description:
      'Die Regeln für ImgAlchemy: ein kostenloser Bildkonverter ohne Konto, deine Rechte an deinen Dateien, faire Nutzung des Servers und unsere Grenzen.',
    intro:
      'ImgAlchemy ist ein kostenloser Bildkonverter ohne Konto und ohne Abo. Wenn du ihn nutzt, akzeptierst du diese bewusst einfach gehaltenen Bedingungen.',
    sections: [
      {
        heading: 'Der Dienst',
        body: [
          'ImgAlchemy wandelt Bilder zwischen Formaten um, wenn möglich in deinem Browser, sonst auf unserem sicheren Server. Der Dienst ist kostenlos, ohne Registrierung, ohne Werbung und ohne kostenpflichtige Optionen.',
          'Umwandlungen auf dem Server sind auf Dateien bis {maxMb} MB und {quota} Umwandlungen pro Tag und Verbindung begrenzt. Umwandlungen in deinem Browser sind unbegrenzt.',
        ],
      },
      {
        heading: 'Deine Dateien',
        body: [
          'Alle Rechte an den Dateien, die du umwandelst, bleiben bei dir; wir beanspruchen keine. Du bist dafür verantwortlich, sie nutzen zu dürfen. Dateien auf unserem Server werden wie in der Datenschutzerklärung beschrieben gelöscht, spätestens nach {ttl} Minuten: Behalte deine eigenen Kopien.',
        ],
      },
      {
        heading: 'Faire Nutzung',
        body: [
          'Bitte nicht:',
          {
            list: [
              'rechtswidrige Inhalte oder Inhalte umwandeln, die Rechte anderer verletzen;',
              'die Grenzen umgehen, den Server überlasten oder Anfragen in großem Umfang automatisieren;',
              'den Dienst, seine Sicherheit oder die Dateien anderer angreifen.',
            ],
          },
          'Wir können den Zugang einer Verbindung, die gegen diese Regeln verstößt, ohne Vorankündigung sperren.',
        ],
      },
      {
        heading: 'Keine Gewähr',
        body: [
          'Wir geben unser Bestes für zuverlässige und originalgetreue Umwandlungen, der Dienst wird aber so bereitgestellt, wie er ist, ohne Gewähr für Verfügbarkeit oder Ergebnis. Manche Dateien lassen sich vielleicht nicht umwandeln, und eine Umwandlung kann das Aussehen eines Bildes verändern (verlustbehaftete Formate, Farben, Metadaten).',
          'Soweit gesetzlich zulässig, haften wir nicht für mittelbare Schäden, Datenverlust oder entgangenen Gewinn durch die Nutzung des Dienstes. Deine Rechte als Verbraucher werden durch diese Bedingungen nicht eingeschränkt.',
        ],
      },
      {
        heading: 'Open Source',
        body: [
          'ImgAlchemy ist ein privates, nicht kommerzielles Open-Source-Projekt einer Privatperson, keines Unternehmens. Der Quellcode ist unter der MIT-Lizenz unter {repo} veröffentlicht: Jeder kann nachvollziehen, wie es funktioniert. Name und Logo von ImgAlchemy fallen nicht unter diese Lizenz.',
        ],
      },
      {
        heading: 'Änderungen und anwendbares Recht',
        body: [
          'Diese Bedingungen können sich ändern; die hier veröffentlichte Fassung gilt ab ihrem Datum. Zuletzt aktualisiert: {updated}. Es gilt französisches Recht. Bei Fragen schreib an {email}.',
        ],
      },
    ],
  },
  local: {
    privacy: {
      0: [
        'Jede Umwandlung läuft vollständig in deinem Browser: Die Datei wird auf deinem Gerät gelesen und umgewandelt und nie an uns gesendet. Es gibt keinen Upload, also auch nichts, was wir speichern, ansehen oder löschen müssten.',
        'Standort, Kameradaten und andere Metadaten werden standardmäßig aus der umgewandelten Datei entfernt. In den Einstellungen kannst du das Aufnahmedatum behalten oder alle Angaben außer dem Standort; dieser bleibt nur erhalten, wenn du ein eigenes Kästchen ankreuzt. Auch das geschieht auf deinem Gerät.',
        'Wenn du ein Bild über einen Link hinzufügst, lädt dein Browser es direkt von der Website, auf der es liegt. Diese Website sieht die Anfrage mit deiner IP-Adresse, als hättest du das Bild dort geöffnet; wir senden ihr kein Cookie und teilen ihr nicht mit, von welcher Seite du kommst. Weder der Link noch das Bild erreichen uns.',
        'Manche Formate brauchen mehr, als ein Browser kann (Kamera-RAW, PSD, PDF, JPEG-XL-Ausgabe). Sie sind als „demnächst“ angekündigt, und bis dahin wird nirgendwohin etwas gesendet.',
      ],
      1: [
        'ImgAlchemy hat keinen Server, der deine Dateien empfängt. Wie bei jeder Website werden die Seiten von unserem Hoster und seinem Netzwerk ausgeliefert, die technische Daten wie deine IP-Adresse nur verarbeiten, um die Seiten bereitzustellen und vor Angriffen zu schützen.',
      ],
      2: [
        'ImgAlchemy setzt ein Funktions-Cookie, NEXT_LOCALE, nur wenn du über die Sprachauswahl eine Sprache wählst; es merkt sich diese Wahl ein Jahr lang. Cookies von Google Analytics (_ga und _ga_…) werden nur gesetzt, wenn du sie im Hinweis bei deinem ersten Besuch akzeptierst, und gelten höchstens 13 Monate. Ablehnen ist genauso einfach wie Akzeptieren und ändert nichts am Konverter. Deine Antwort wird sechs Monate lang in deinem Browser gespeichert, und du kannst sie jederzeit über „Cookie-Einstellungen“ unten auf jeder Seite ändern. Es gibt keine Werbe-Cookies.',
        'Dein Browser speichert außerdem, nur auf deinem Gerät, deine Umwandlungseinstellungen, das zuletzt gewählte Format und dein helles oder dunkles Design. Du kannst diese Daten jederzeit in den Browsereinstellungen löschen.',
      ],
      5: [
        'Nach der DSGVO beruht Google Analytics auf deiner Einwilligung, die du jederzeit über „Cookie-Einstellungen“ widerrufen kannst; Besuchszählung und Fehlerberichte beruhen auf unserem berechtigten Interesse an einem zuverlässigen Dienst. Deine Bilder verarbeiten wir nie.',
        'Da wir weder Konten noch Profile speichern, haben wir keine Daten, die dich identifizieren. Du hast dennoch das Recht auf Auskunft, Berichtigung, Löschung und Widerspruch: Schreib an {email}. Außerdem kannst du dich bei einer Datenschutzaufsichtsbehörde beschweren (in Frankreich bei der CNIL).',
      ],
    },
    terms: {
      0: [
        'ImgAlchemy wandelt Bilder in deinem Browser zwischen Formaten um. Der Dienst ist kostenlos, ohne Registrierung, ohne Werbung, ohne kostenpflichtige Optionen und ohne Limit.',
        'Einige Formate, die einen Server brauchen (Kamera-RAW, PSD, PDF, JPEG-XL-Ausgabe …), folgen bald.',
      ],
      1: [
        'Alle Rechte an den Dateien, die du umwandelst, bleiben bei dir; wir beanspruchen keine. Du bist dafür verantwortlich, sie nutzen zu dürfen. Deine Dateien bleiben auf deinem Gerät: Wir erhalten sie nie.',
      ],
    },
  },
};

export default de;
