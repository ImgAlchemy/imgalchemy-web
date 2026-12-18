import type { SeoContent } from '@/lib/seo/content.ts';

const UPDATED = '2026-12-05';

export const hubs: SeoContent['hubs'] = {
  jpg: {
    title: 'Convertir en JPG — convertisseur gratuit',
    description:
      'Convertissez HEIC, WebP, PNG, AVIF, RAW, PSD et bien d’autres en JPG, gratuitement. La plupart des conversions se font sur votre appareil, sans envoi.',
    answer:
      'Pour convertir une image en JPG, déposez-la sur ImgAlchemy : HEIC, WebP, PNG, AVIF, TIFF et bien d’autres deviennent des JPG lisibles partout, gratuitement et sans inscription.',
    faq: [
      {
        q: 'Quelle qualité JPG choisir ?',
        a: 'La valeur par défaut, 82, garde des photos nettes pour un poids raisonnable. Montez à 90 ou plus pour l’impression, ou descendez vers 70 pour des images qui doivent surtout charger vite.',
      },
      {
        q: 'Que devient la transparence en JPG ?',
        a: 'Le JPG ne sait pas stocker la transparence : les zones transparentes sont remplies par une couleur de fond, blanche par défaut, que vous pouvez changer dans les réglages.',
      },
      {
        q: 'Qu’est-ce qu’un JPG progressif ?',
        a: 'Un JPG progressif s’affiche d’abord flou puis se précise pendant le chargement, ce qui paraît plus rapide sur une connexion lente. ImgAlchemy enregistre des JPG progressifs par défaut.',
      },
      {
        q: 'Réenregistrer un JPG fait-il perdre de la qualité ?',
        a: 'Oui, un peu à chaque fois, car la compression JPG supprime des détails. Dans la mesure du possible, partez du fichier d’origine plutôt que d’un ancien JPG.',
      },
    ],
    updated: UPDATED,
  },
  png: {
    title: 'Convertir en PNG — convertisseur gratuit',
    description:
      'Convertissez JPG, WebP, AVIF, HEIC, SVG et PSD en PNG sans perte avec transparence, gratuitement. La plupart des conversions restent dans le navigateur.',
    answer:
      'Pour convertir une image en PNG, déposez-la sur ImgAlchemy et téléchargez un PNG sans perte qui garde la transparence, gratuitement et, dans la plupart des cas, sans aucun envoi.',
    faq: [
      {
        q: 'La conversion en PNG est-elle sans perte ?',
        a: 'Le PNG ne supprime jamais de détail : le fichier conserve exactement les pixels de l’image de départ. En revanche, un JPG déjà compressé ne retrouve pas les détails qu’il a perdus.',
      },
      {
        q: 'Pourquoi mon PNG est-il plus lourd que l’original ?',
        a: 'Le PNG compresse sans perte, donc une photo y prend plus de place qu’en JPG, WebP ou AVIF. Pour une photo, le PNG vaut surtout le coup si vous comptez encore la retoucher.',
      },
      {
        q: 'À quoi sert l’option Optimiser avec OxiPNG ?',
        a: 'Elle ajoute une passe qui cherche une façon plus compacte d’enregistrer les mêmes pixels. L’image ne change pas du tout, seul le fichier s’allège, au prix d’une conversion plus lente.',
      },
      {
        q: 'Le PNG garde-t-il les fonds transparents ?',
        a: 'Oui. Les zones transparentes ou semi-transparentes des images WebP, AVIF, SVG ou ICO restent transparentes dans le PNG, contours adoucis compris.',
      },
    ],
    updated: UPDATED,
  },
  webp: {
    title: 'Convertir en WebP — convertisseur gratuit',
    description:
      'Convertissez JPG, PNG et GIF en WebP pour des sites plus rapides, gratuitement et dans le navigateur. Avec ou sans perte, transparence comprise.',
    answer:
      'Pour convertir des images en WebP, déposez vos fichiers JPG, PNG ou GIF sur ImgAlchemy et téléchargez des versions WebP plus légères, créées dans votre navigateur, gratuitement.',
    faq: [
      {
        q: 'WebP avec ou sans perte : que choisir ?',
        a: 'Le WebP avec perte convient aux photos et donne des fichiers bien plus légers. Le sans perte convient aux logos, captures d’écran et aplats de couleur, où chaque pixel doit rester identique.',
      },
      {
        q: 'Quelle qualité WebP pour un site web ?',
        a: 'La valeur par défaut, 80, convient à la plupart des photos. Entre 70 et 85, la différence se voit rarement, alors que les fichiers s’allègent nettement.',
      },
      {
        q: 'Tous les navigateurs affichent-ils le WebP ?',
        a: 'Oui. Tous les navigateurs actuels affichent le WebP, Safari compris depuis 2020 : vous pouvez l’utiliser sur n’importe quel site sans format de secours.',
      },
      {
        q: 'Que change le réglage Effort du WebP ?',
        a: 'L’effort va de 0 à 6 : plus il est élevé, plus la conversion est longue, mais plus le fichier est léger à qualité égale. La valeur par défaut, 4, est un bon compromis.',
      },
    ],
    updated: UPDATED,
  },
  avif: {
    title: 'Convertir en AVIF — convertisseur gratuit',
    description:
      'Convertissez JPG et PNG en AVIF, le format d’image AV1 ultra-efficace, gratuitement et dans le navigateur. Qualité et vitesse réglables.',
    answer:
      'Pour convertir des images en AVIF, déposez vos JPG ou PNG sur ImgAlchemy et téléchargez des versions AVIF souvent deux fois plus légères, encodées gratuitement sur votre appareil.',
    faq: [
      {
        q: 'Pourquoi la conversion en AVIF est-elle plus longue ?',
        a: 'La compression AVIF est exigeante, et c’est votre appareil qui fait tout le travail. Baissez le réglage Effort pour aller plus vite, avec des fichiers un peu plus lourds.',
      },
      {
        q: 'Quelle qualité AVIF choisir ?',
        a: 'L’AVIF reste beau à des valeurs plus basses que le JPG : la valeur par défaut, 60, donne souvent un rendu proche d’un JPG autour de 80, pour un fichier bien plus léger.',
      },
      {
        q: 'Tous les navigateurs affichent-ils l’AVIF ?',
        a: 'Les versions actuelles de Chrome, Edge, Firefox et Safari affichent l’AVIF. Certaines applications ou certains appareils plus anciens n’y arrivent pas encore : gardez une copie en JPG pour eux.',
      },
      {
        q: 'L’AVIF est-il meilleur que le WebP ?',
        a: 'L’AVIF donne en général des fichiers plus légers à qualité visuelle égale, tandis que le WebP s’encode plus vite et s’ouvre dans davantage d’anciens logiciels. Les deux gèrent la transparence.',
      },
    ],
    updated: UPDATED,
  },
  gif: {
    title: 'Convertir en GIF — convertisseur gratuit',
    description:
      'Convertissez vos images WebP, PNG et JPG en GIF pour les applis qui l’exigent. Gratuit, dans le navigateur, nombre de couleurs réglable.',
    answer:
      'Pour convertir une image en GIF, déposez-la sur ImgAlchemy, choisissez le nombre de couleurs à garder et téléchargez le GIF, créé gratuitement dans votre navigateur.',
    faq: [
      {
        q: 'Peut-on créer un GIF animé ici ?',
        a: 'Oui, à partir d’une autre animation : un WebP ou un PNG animé devient un GIF animé, avec les mêmes images et le même rythme. Assembler des photos séparées n’est pas encore possible.',
      },
      {
        q: 'Combien de couleurs un GIF peut-il contenir ?',
        a: '256 au maximum. Vous pouvez en réduire le nombre dans les réglages, jusqu’à 2, pour alléger le fichier, ce qui convient bien aux graphismes simples.',
      },
      {
        q: 'Pourquoi les photos paraissent-elles granuleuses en GIF ?',
        a: 'Avec seulement 256 couleurs, les dégradés se transforment en bandes ou en grain visibles. Pour une photo, le JPG ou le WebP donnent un bien meilleur résultat.',
      },
      {
        q: 'Le GIF gère-t-il la transparence ?',
        a: 'En partie. Un pixel de GIF est soit totalement transparent, soit totalement opaque : les ombres douces et les contours lissés deviennent nets.',
      },
    ],
    updated: '2026-12-18',
  },
  jxl: {
    title: 'Convertir en JPEG XL — convertisseur JXL',
    description:
      'Convertissez JPG et PNG en JPEG XL (.jxl) pour des fichiers modernes plus légers. Gratuit, encodé sur notre serveur sécurisé, supprimé sous une heure.',
    answer:
      'Pour convertir des images en JPEG XL, déposez-les sur ImgAlchemy et acceptez d’utiliser notre serveur sécurisé, qui encode les fichiers .jxl puis supprime tout sous une heure.',
    updated: UPDATED,
  },
  ico: {
    title: 'Convertir en ICO — créateur de favicon',
    description:
      'Créez des favicons ICO en 16, 32, 48 et 256 px à partir d’un PNG, d’un JPG ou d’un SVG, gratuitement et dans votre navigateur.',
    answer:
      'Pour créer une icône ICO, déposez une image carrée sur ImgAlchemy et téléchargez un fichier .ico contenant les tailles 16, 32, 48 et 256 pixels, créé gratuitement dans votre navigateur.',
    faq: [
      {
        q: 'Quelles tailles doit contenir un favicon ?',
        a: '16 et 32 pixels pour les onglets du navigateur, 48 pour les raccourcis Windows et 256 pour les écrans haute résolution. ImgAlchemy inclut les quatre par défaut.',
      },
      {
        q: 'Mon image doit-elle être carrée ?',
        a: 'Non. Une image rectangulaire est centrée dans un carré transparent sans être déformée, mais une image carrée d’au moins 256 pixels donne l’icône la plus nette.',
      },
      {
        q: 'Comment ajouter un favicon à mon site ?',
        a: 'Nommez le fichier favicon.ico et placez-le à la racine du site, là où les navigateurs le cherchent. Vous pouvez aussi le déclarer dans l’en-tête de la page avec une balise link rel="icon".',
      },
      {
        q: 'Un fichier ICO garde-t-il la transparence ?',
        a: 'Oui. Chaque taille est enregistrée en PNG à l’intérieur de l’icône : les zones transparentes le restent et l’icône se fond dans la couleur de n’importe quel onglet.',
      },
    ],
    updated: UPDATED,
  },
};
