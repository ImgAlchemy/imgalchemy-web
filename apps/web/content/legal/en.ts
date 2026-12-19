import type { LegalContent } from './types.ts';

const en: LegalContent = {
  privacy: {
    title: 'Privacy policy',
    description:
      'How ImgAlchemy handles your images and data: conversion on your device, the secure server, deletion within an hour, analytics cookies only if you accept.',
    intro:
      'ImgAlchemy has no accounts, asks for no email address and sells nothing. This page explains exactly what happens to your images and the little data our service needs to run. ImgAlchemy is a personal, non-commercial open-source project; its code is public at {repo}.',
    sections: [
      {
        heading: 'Your images',
        body: [
          'Most conversions run entirely in your browser: the file is read and converted on your device and never sent to us. The converter shows, for each file, whether it stays on your device or needs our secure server.',
          'Some formats cannot be converted in a browser (camera RAW, PSD, PDF, JPEG XL output…). For those, we ask before anything is sent. If you agree, the file travels over an encrypted connection to our server, is converted right away, and:',
          {
            list: [
              'the original file is deleted as soon as the conversion ends;',
              'the converted file is deleted after {ttl} minutes at most, and you can delete it at once with the delete button on its card;',
              'files are stored under random names, never with their original name, and nobody looks at them;',
              'location, camera details and other metadata are removed from the converted file.',
            ],
          },
          'If you add an image from a link, your browser downloads it directly from the site that hosts it. That site sees the request, with your IP address, as if you had opened the image there; we send it no cookie and don’t tell it which page you came from. The link and the image never reach us.',
          'We claim no rights over your images and never use them for anything other than the conversion you asked for: no analysis, no training, no sharing.',
        ],
      },
      {
        heading: 'Data needed to run the service',
        body: [
          'To protect the server against abuse, your IP address is used in memory for one minute to limit the number of requests. The free daily limit of {quota} server conversions is counted with a hash of your IP address mixed with a secret that changes every day, so it cannot be traced back to you or linked from one day to the next.',
          'Our server logs record errors and technical events. They never contain your files, their names, download links or your IP address.',
        ],
      },
      {
        heading: 'Cookies and storage in your browser',
        body: [
          'ImgAlchemy sets one functional cookie, NEXT_LOCALE, only if you choose a language with the language button; it remembers that choice for one year. Google Analytics cookies (_ga and _ga_…) are set only if you accept them in the banner shown on your first visit, and last 13 months at most. Refusing is as easy as accepting and changes nothing in the converter. Your answer is kept in your browser for six months, and you can change it at any time with “Cookie settings” at the bottom of every page. There are no advertising cookies.',
          'Your browser also keeps, on your device only, your conversion settings, the last format you chose, your light or dark theme, the text and logo of the watermark tool if you use it, and, for the current session, your agreement to use the secure server. You can clear them at any time from your browser settings.',
        ],
      },
      {
        heading: 'Audience measurement and error reports',
        body: [
          'We count visits with Cloudflare Web Analytics, which uses no cookies, keeps no IP address and gives us only aggregated numbers. If you accept, Google Analytics also measures how the site is used: pages visited, where visitors come from, and a few events: files added and conversions (with the formats, the duration and the size saved), errors (with their code), downloads and language changes. Google signals and ad personalization are off, the data is kept for 14 months, and Google may process it in the United States under the EU–US Data Privacy Framework. Your images, their names and anything that could identify you are never sent.',
          'When the site or the server hits an error, a technical report (the error, the page, the browser version) may be sent to our error monitoring service so we can fix it. These reports contain no files, no file names and no IP address.',
        ],
      },
      {
        heading: 'Service providers',
        body: [
          'These companies process data on our behalf, only to provide the service. The table below lists them with the country where the data is processed.',
        ],
        processors: true,
      },
      {
        heading: 'Legal basis and your rights',
        body: [
          'Under the GDPR, the conversion on our server is based on your request (you start it and agree to it), Google Analytics on your consent, which you can withdraw at any time, and abuse protection, visit counts and error reports on our legitimate interest in running a reliable service.',
          'Since we keep no account and no personal profile, we usually hold nothing that identifies you. You still have the right to access, correct or erase your data, and to object to its processing: write to {email}. You can also lodge a complaint with your data protection authority (in France, the CNIL).',
        ],
      },
      {
        heading: 'Changes',
        body: [
          'If this policy changes, the new version is published here with its date. Last update: {updated}.',
        ],
      },
    ],
  },
  terms: {
    title: 'Terms of use',
    description:
      'The rules for using ImgAlchemy: a free image converter with no account, your rights over your files, fair use of the secure server and our limits.',
    intro:
      'ImgAlchemy is a free image converter, without account or subscription. By using it, you accept these simple terms.',
    sections: [
      {
        heading: 'The service',
        body: [
          'ImgAlchemy converts images between formats, in your browser when possible and on our secure server otherwise. It is offered free of charge, without registration, advertising or paid options.',
          'Server conversions are limited to files of {maxMb} MB and {quota} conversions per day per connection. Conversions done in your browser have no limit.',
        ],
      },
      {
        heading: 'Your files',
        body: [
          'You keep every right over the files you convert, and we claim none. You are responsible for having the right to use them. Files sent to our server are deleted as described in the privacy policy, within {ttl} minutes at most: keep your own copies.',
        ],
      },
      {
        heading: 'Fair use',
        body: [
          'Please do not:',
          {
            list: [
              'convert content that is illegal or infringes someone else’s rights;',
              'try to get around the limits, overload the server or automate requests at scale;',
              'attack the service, its security or other people’s files.',
            ],
          },
          'We may block access from a connection that breaks these rules, without notice.',
        ],
      },
      {
        heading: 'No warranty',
        body: [
          'We do our best to give accurate and reliable conversions, but the service is provided as it is, without any warranty of availability or results. Some files may not convert, and a conversion may change how an image looks (lossy formats, colors, metadata).',
          'To the extent permitted by law, we cannot be held liable for indirect damage, loss of data or loss of profit resulting from the use of the service. Nothing in these terms limits the rights you have as a consumer.',
        ],
      },
      {
        heading: 'Open source',
        body: [
          'ImgAlchemy is a personal, non-commercial open-source project, run by a private individual rather than a company. Its source code is published under the MIT license at {repo}: anyone can read how it works. The name and logo of ImgAlchemy are not covered by that license.',
        ],
      },
      {
        heading: 'Changes and applicable law',
        body: [
          'These terms may change; the version published here applies from its date. Last update: {updated}. They are governed by French law. For any question, write to {email}.',
        ],
      },
    ],
  },
  local: {
    privacy: {
      0: [
        'Every conversion runs entirely in your browser: the file is read and converted on your device and never sent to us. There is no upload, so there is nothing for us to store, look at or delete.',
        'Location, camera details and other metadata are removed from the converted file by default. In Settings you can choose to keep the capture date, or every detail except the location; the location is kept only if you tick a separate box. This also happens on your device.',
        'If you add an image from a link, your browser downloads it directly from the site that hosts it. That site sees the request, with your IP address, as if you had opened the image there; we send it no cookie and don’t tell it which page you came from. The link and the image never reach us.',
        'Some formats need more than a browser can do (camera RAW, PSD, PDF, JPEG XL output). They are announced as coming soon, and nothing is sent anywhere in the meantime.',
      ],
      1: [
        'ImgAlchemy has no server that receives your files. Like any website, the pages are delivered by our host and its network, which process technical data such as your IP address only to serve the pages and protect them against attacks.',
      ],
      2: [
        'ImgAlchemy sets one functional cookie, NEXT_LOCALE, only if you choose a language with the language button; it remembers that choice for one year. Google Analytics cookies (_ga and _ga_…) are set only if you accept them in the banner shown on your first visit, and last 13 months at most. Refusing is as easy as accepting and changes nothing in the converter. Your answer is kept in your browser for six months, and you can change it at any time with “Cookie settings” at the bottom of every page. There are no advertising cookies.',
        'Your browser also keeps, on your device only, your conversion settings, the last format you chose and your light or dark theme. You can clear them at any time from your browser settings.',
      ],
      5: [
        'Under the GDPR, Google Analytics is based on your consent, which you can withdraw at any time with “Cookie settings”; visit counts and error reports are based on our legitimate interest in running a reliable service. Your images are never processed by us.',
        'Since we keep no account and no personal profile, we hold nothing that identifies you. You still have the right to access, correct or erase your data, and to object to its processing: write to {email}. You can also lodge a complaint with your data protection authority (in France, the CNIL).',
      ],
    },
    terms: {
      0: [
        'ImgAlchemy converts images between formats, in your browser. It is offered free of charge, without registration, advertising or paid options, and without limits.',
        'Some formats that need a server (camera RAW, PSD, PDF, JPEG XL output…) are coming soon.',
      ],
      1: [
        'You keep every right over the files you convert, and we claim none. You are responsible for having the right to use them. Your files stay on your device: we never receive them.',
      ],
    },
  },
};

export default en;
