import type { SeoContent } from '@/lib/seo/content.ts';

/** The resize and compress tool pages (spec Phase 2). */
export const tools: SeoContent['tools'] = {
  compress: {
    title: 'Compresser une image à une taille précise',
    description:
      'Compressez vos images JPG, PNG et WebP à 100 Ko, 200 Ko ou la taille de votre choix, dans le navigateur. Gratuit, sans envoi, ZIP pour les lots.',
    h1: 'Compresser des images à une taille précise',
    answer:
      'Pour compresser une image, choisissez une taille visée, par exemple 200 Ko, déposez vos images et téléchargez-les : ImgAlchemy trouve la meilleure qualité qui tient dans cette taille. C’est gratuit et tout se passe dans votre navigateur, sans envoi.',
    explainer: [
      'Les formulaires en ligne, les sites de candidature, les démarches administratives et les messageries refusent souvent les images au-delà d’une limite : 100 Ko pour une photo d’identité, 500 Ko pour une photo de profil, 2 Mo pour une pièce jointe. Trouver la bonne qualité à la main demande plusieurs essais, et la plupart des compresseurs livrent un fichier plus léger sans dire s’il sera accepté.',
      'ImgAlchemy fait l’inverse. Vous choisissez la taille que chaque image ne doit pas dépasser, et le convertisseur essaie les qualités pour vous, environ six encodages par image, en gardant la plus haute qui tient. Le résultat est enregistré en JPG par défaut, le format que tous les sites acceptent ; le WebP et l’AVIF atteignent la même taille avec plus de détails quand le site les accepte. Le PNG et les autres formats sans perte n’ont pas de qualité à baisser et ne servent donc pas à viser une taille ; pour un GIF, c’est le nombre de couleurs qui diminue.',
      'Quand même la qualité la plus basse reste trop lourde, la fiche du fichier le signale. Cela arrive avec de très grandes photos et des tailles visées très petites : redimensionnez d’abord l’image avec l’outil Redimensionner, car moins de pixels allègent bien plus le fichier que la qualité. Vos images sont compressées sur votre appareil, jamais envoyées, et la localisation est retirée.',
    ],
    faq: [
      {
        q: 'Comment compresser une photo à 100 Ko ?',
        a: 'Choisissez 100 Ko comme taille visée, déposez la photo et téléchargez le JPG. Si la fiche indique que la taille n’est pas atteinte, redimensionnez d’abord la photo, par exemple à 1 200 pixels de large.',
      },
      {
        q: 'Quel format compresse le mieux ?',
        a: 'L’AVIF donne en général le fichier le plus léger pour un même rendu, puis le WebP, puis le JPG. Le JPG reste le choix le plus sûr quand vous ne savez pas ce que le site accepte.',
      },
      {
        q: 'La compression change-t-elle les dimensions de l’image ?',
        a: 'Non. Seule la qualité baisse ; la largeur et la hauteur restent les mêmes, sauf si vous redimensionnez aussi l’image.',
      },
      {
        q: 'Peut-on compresser des fichiers PNG ?',
        a: 'Oui, en les enregistrant en JPG, WebP ou AVIF, qui peuvent viser une taille. Les zones transparentes deviennent blanches en JPG ; le WebP et l’AVIF les conservent.',
      },
      {
        q: 'Mes images sont-elles envoyées pour être compressées ?',
        a: 'Non. La compression se fait dans votre navigateur : les images restent sur votre appareil.',
      },
    ],
    updated: '2026-12-06',
  },
  resize: {
    title: 'Redimensionner une image en ligne — Gratuit',
    description:
      'Redimensionnez vos photos pour Instagram, en Full HD, en 4K ou à la taille voulue, dans le navigateur. Recadrage ou ajustement, ZIP. Gratuit, sans envoi.',
    h1: 'Redimensionner des images',
    answer:
      'Pour redimensionner une image, choisissez un préréglage comme « Post Instagram » ou saisissez une largeur et une hauteur, puis déposez vos images et téléchargez-les. C’est gratuit, les proportions sont gardées sauf si vous choisissez d’étirer, et tout se passe dans votre navigateur.',
    explainer: [
      'Un téléphone prend des photos de 12 à 50 mégapixels, bien plus qu’un site web, un réseau social ou un e-mail n’en demande. Des dimensions plus petites donnent des fichiers beaucoup plus légers, des envois et des pages plus rapides, et vous évitent qu’une plateforme redimensionne mal votre image à sa façon. Redimensionner sert aussi à obtenir la forme exacte qu’un format réclame, comme un carré pour une boutique ou une image en hauteur pour une story.',
      'Les préréglages couvrent les cas courants : post Instagram (1080 × 1080) et story (1080 × 1920), photo produit (1000 × 1000), Full HD (1920 × 1080) et 4K (3840 × 2160). « Tenir dans le cadre » garde toute l’image dans les dimensions choisies ; « Recadrer pour remplir » couvre le cadre en rognant les bords autour du centre ; « Étirer » impose la taille exacte. Laissez la largeur ou la hauteur vide pour ne fixer qu’un côté, et gardez « Ne pas agrandir » coché pour que les petites images ne deviennent pas floues.',
      'Chaque image est redimensionnée avec un lissage de haute qualité puis enregistrée dans le format choisi : vous redimensionnez et convertissez en WebP ou en JPG en une seule étape. Un dossier entier peut être traité d’un coup et téléchargé en ZIP, et rien ne quitte votre appareil.',
    ],
    faq: [
      {
        q: 'Quelle taille pour un post Instagram ?',
        a: '1080 × 1080 pixels pour un post carré, ce que produit le préréglage « Post Instagram » en recadrant autour du centre. Les posts en portrait font 1080 × 1350.',
      },
      {
        q: 'Comment redimensionner sans recadrer ?',
        a: 'Choisissez « Tenir dans le cadre » : toute l’image tient dans la largeur et la hauteur choisies, et un côté peut être plus petit pour garder les proportions.',
      },
      {
        q: 'Peut-on redimensionner plusieurs photos d’un coup ?',
        a: 'Oui. Déposez une sélection ou un dossier : toutes les images reçoivent la même taille, et vous pouvez tout télécharger dans un seul ZIP.',
      },
      {
        q: 'Redimensionner fait-il perdre de la qualité ?',
        a: 'Une image réduite reste nette à sa nouvelle taille. Agrandir n’ajoute aucun détail, c’est pourquoi « Ne pas agrandir » est coché par défaut.',
      },
    ],
    updated: '2026-12-06',
  },
  'optimize-gif': {
    title: 'Optimiser un GIF en ligne — gratuit',
    description:
      'Allégez vos GIF animés : moins de couleurs, largeur réduite, moins d’images ou poids maximum, par exemple 1 Mo. Gratuit, sans envoi.',
    h1: 'Optimiser des GIF animés',
    answer:
      'Pour alléger un GIF, déposez-le ici et choisissez un poids maximum, une largeur ou un nombre de couleurs : l’animation est réécrite, plus légère, et vous la téléchargez. C’est gratuit et tout se passe dans votre navigateur.',
    explainer: [
      'Le GIF est un vieux format, et quelques secondes de capture d’écran peuvent peser 10 Mo. Les forums, les messageries et les services d’e-mail refusent souvent de tels fichiers, ou les lisent mal sur téléphone. Une bonne partie de ce poids peut disparaître sans que personne ne le remarque.',
      'Trois éléments font le poids d’un GIF : ses dimensions, son nombre d’images et son nombre de couleurs. Diviser la largeur par deux divise les pixels par quatre : c’est le réglage le plus efficace. Retirer une image sur deux réduit presque le fichier de moitié, et la durée totale ne change pas. Passer de 256 à 64 couleurs se voit à peine sur des dessins et des captures d’écran. Sans tramage, les aplats se compressent mieux ; avec, les photos sont plus belles.',
      'Si vous fixez un poids maximum, ImgAlchemy fait les essais à votre place : il baisse le nombre de couleurs par étapes, puis retire des images, et s’arrête dès que le fichier tient. Seule la partie qui change est enregistrée dans chaque image, et les images identiques sont fusionnées. Si l’objectif est hors d’atteinte, la carte du fichier le dit : choisissez une largeur plus petite. Les WebP et PNG animés sont aussi acceptés.',
    ],
    faq: [
      {
        q: 'Comment passer un GIF sous 1 Mo ?',
        a: 'Choisissez 1 Mo comme poids maximum et déposez le fichier. Si la carte signale que l’objectif n’est pas atteint, prenez une largeur plus petite, comme 320 pixels.',
      },
      {
        q: 'L’optimisation change-t-elle la vitesse ?',
        a: 'Non, sauf si vous le demandez. Même avec moins d’images, chacune reste affichée plus longtemps et l’animation dure autant qu’avant.',
      },
      {
        q: 'Combien de couleurs faut-il garder ?',
        a: 'Essayez 64 pour les dessins et les captures d’écran, 128 ou plus pour les photos et les extraits de films.',
      },
      {
        q: 'Un autre format serait-il plus léger ?',
        a: 'Oui, un WebP animé pèse souvent moitié moins, avec de meilleures couleurs. Utilisez-le quand le site de destination l’accepte.',
      },
    ],
    updated: '2026-12-18',
  },
};
