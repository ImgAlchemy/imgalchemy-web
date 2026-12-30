import type { SeoContent } from '@/lib/seo/content.ts';

const UPDATED = '2026-11-30';

export const formats: SeoContent['formats'] = {
  jpg: {
    title: 'JPG ou JPEG : quelle différence ?',
    description:
      'Ce qu’est un fichier JPG, pourquoi JPG et JPEG sont le même format, comment il compresse les photos et quand le préférer au PNG, au WebP ou à l’AVIF.',
    answer:
      'Le JPG, ou JPEG, est le format d’image le plus répandu, conçu en 1992 pour la photographie. Sa compression avec perte garde des fichiers légers qui s’ouvrent sur tous les appareils.',
    body: [
      'Le JPEG découpe l’image en petits blocs et écarte les détails fins que l’œil remarque le moins. En qualité élevée, le résultat ne se distingue pas de l’original et le fichier est bien plus léger qu’une image non compressée. Trop compressé, il laisse apparaître des blocs et des halos autour des contours nets.',
      'Sa force, c’est l’universalité : appareils photo, téléphones, navigateurs, imprimantes et services photo l’acceptent tous. Ses limites tiennent à son âge : pas de transparence, pas d’animation, 8 bits par canal, et chaque nouvel enregistrement dégrade un peu plus l’image.',
      'Choisissez le JPG pour les photos que vous partagez, envoyez par mail, imprimez ou déposez là où la compatibilité compte. Pour un site web, le WebP ou l’AVIF donnent des fichiers plus légers ; pour les visuels, le texte et les captures, le PNG reste plus net.',
    ],
    support: 'Tous les appareils, navigateurs et logiciels',
    size: 'Léger pour les photos',
    updated: UPDATED,
  },
  png: {
    title: 'PNG : le format d’image sans perte expliqué',
    description:
      'Ce qu’est le PNG, pourquoi il est sans perte, comment il gère la transparence et quand il l’emporte sur le JPG, le WebP ou l’AVIF.',
    answer:
      'Le PNG est un format d’image sans perte créé en 1996. Il conserve chaque pixel à l’identique, gère la transparence et convient parfaitement aux captures d’écran, logos et visuels.',
    body: [
      'Le PNG compresse les images sans rien jeter, avec le même algorithme deflate que les fichiers ZIP. Aplats, texte et contours nets se compressent très bien : c’est pourquoi captures et illustrations sont souvent plus légères en PNG qu’en JPG. Pour les photos, c’est l’inverse : leur grain naturel se compresse mal sans perte, et une photo en PNG pèse lourd.',
      'Le PNG gère la transparence complète avec des bords adoucis, fonctionne dans tous les navigateurs et éditeurs, et ne se dégrade pas d’un enregistrement à l’autre : c’est le format de travail de référence pour le design et la retouche.',
      'Choisissez le PNG pour tout ce qui contient du texte, des traits ou de la transparence, et comme copie maîtresse pendant la retouche. Pour les photos sur le web, le WebP et l’AVIF sont bien plus légers ; pour partager une photo, le JPG pèse moins.',
    ],
    support: 'Tous les appareils, navigateurs et logiciels',
    size: 'Lourd pour les photos, léger pour les visuels',
    updated: UPDATED,
  },
  webp: {
    title: 'WebP : le format d’image web de Google',
    description:
      'Le WebP expliqué : modes avec et sans perte, transparence, animation, prise en charge des navigateurs et comparaison avec le JPG et le PNG.',
    answer:
      'Le WebP est un format d’image lancé par Google en 2010 pour le web. Ses fichiers pèsent environ 25 à 35 % de moins qu’un JPG, et il gère la transparence comme l’animation.',
    body: [
      'Le WebP a deux modes. Le WebP avec perte, issu du codec vidéo VP8, concurrence le JPG avec des fichiers plus légers à qualité similaire. Le WebP sans perte concurrence le PNG, qu’il bat en général d’environ un quart. Les deux modes acceptent la transparence, et le WebP peut aussi contenir des animations pour remplacer le GIF.',
      'Tous les navigateurs actuels affichent le WebP, Safari compris depuis la version 14 : c’est un choix sûr pour un site. Hors navigateur, la prise en charge est bonne sur les systèmes récents mais manque encore dans certains éditeurs anciens, suites bureautiques et formulaires d’envoi.',
      'Utilisez le WebP pour publier des images sur un site ou une application. Pour une compression maximale sur les navigateurs modernes, comparez avec l’AVIF ; pour les fichiers que vous envoyez ou imprimez, gardez une copie en JPG ou en PNG.',
    ],
    support: 'Tous les navigateurs actuels ; la plupart des logiciels récents',
    size: 'Plus léger que le JPG et le PNG',
    updated: UPDATED,
  },
  avif: {
    title: 'AVIF : le format d’image AV1 expliqué',
    description:
      'Ce qu’est l’AVIF, pourquoi ses fichiers sont si légers, quels navigateurs le lisent et quand le préférer au WebP ou au JPG.',
    answer:
      'L’AVIF est un format d’image basé sur le codec vidéo AV1, publié en 2019. Il produit souvent des images deux fois plus légères qu’un JPG à qualité comparable.',
    body: [
      'L’AVIF vient de l’Alliance for Open Media, qui réunit notamment Google, Apple, Microsoft, Mozilla et Netflix, et il est libre de redevances. Il excelle sur les dégradés doux et les faibles débits, gère la transparence, le HDR et la couleur 10 bits, et peut stocker des animations.',
      'Chrome, Edge, Firefox et Safari 16 et suivants affichent l’AVIF. L’encodage est plus lent qu’en JPG ou en WebP, c’est pourquoi les convertisseurs le lancent en arrière-plan, et les logiciels de bureau rattrapent encore leur retard.',
      'Utilisez l’AVIF pour les sites et applications où chaque kilo-octet compte, idéalement avec un repli WebP ou JPG pour les anciens navigateurs. Pour la retouche et le partage, gardez des versions PNG ou JPG.',
    ],
    support: 'Navigateurs actuels ; limité dans les logiciels de bureau',
    size: 'Très léger',
    updated: UPDATED,
  },
  gif: {
    title: 'GIF : le format d’image animée expliqué',
    description:
      'Le GIF expliqué : 256 couleurs, transparence et animation simples, pourquoi ses fichiers sont lourds, et les alternatives modernes comme le WebP.',
    answer:
      'Le GIF est un format d’image de 1987 qui gère une animation et une transparence simples, mais seulement 256 couleurs par image. On le connaît surtout pour ses courtes animations en boucle.',
    body: [
      'Le GIF utilise une palette de 256 couleurs au maximum et une compression LZW sans perte. Cela convient aux logos, icônes et dessins simples, mais les photos perdent leurs nuances et montrent des bandes. La transparence est binaire : un pixel est soit totalement transparent, soit totalement opaque.',
      'Les GIF animés sont partout dans les messageries et sur le web, et pourtant ils sont peu efficaces : quelques secondes d’animation peuvent peser plusieurs mégaoctets. Le WebP animé, l’AVIF et les courtes vidéos sont plus beaux et bien plus légers.',
      'Utilisez le GIF quand une plateforme l’exige. Sinon, convertissez les GIF fixes en PNG ou en WebP, et privilégiez les formats modernes pour les nouvelles animations.',
    ],
    support: 'Tous les navigateurs et logiciels',
    size: 'Souvent lourd',
    updated: UPDATED,
  },
  jxl: {
    title: 'JPEG XL (JXL) : le JPEG nouvelle génération',
    description:
      'Le JPEG XL expliqué : compression, recompression sans perte des JPEG, HDR, transparence, prise en charge actuelle et cas d’usage.',
    answer:
      'Le JPEG XL (.jxl) est un format d’image moderne normalisé en 2022 pour succéder au JPEG. Il offre une meilleure compression, le HDR et la transparence.',
    body: [
      'Le JPEG XL couvre la compression avec et sans perte, les hautes profondeurs de couleur, les larges gamuts, la transparence et l’animation. Particularité unique : la recompression sans perte des JPEG, qui permet de stocker un JPEG existant environ 20 % plus léger et de le restituer bit pour bit.',
      'La prise en charge est inégale. Safari 17 et suivants l’affichent, quelques appareils photo et éditeurs l’enregistrent, mais Chrome et Edge ne l’affichent pas pour le moment : ce n’est pas encore un format web sûr à lui seul.',
      'Utilisez le JPEG XL pour l’archivage et les chaînes de travail dont les logiciels le gèrent. Pour le web aujourd’hui, l’AVIF et le WebP sont les choix pragmatiques, et le JPG reste le repli universel.',
    ],
    support: 'Safari 17+, quelques logiciels',
    size: 'Très léger',
    updated: UPDATED,
  },
  heic: {
    title: 'HEIC / HEIF : le format photo de l’iPhone',
    description:
      'Ce qu’est le HEIC, pourquoi l’iPhone l’utilise, pourquoi Windows peine à l’ouvrir, et comment convertir ses photos HEIC en JPG.',
    answer:
      'Le HEIC est le format photo utilisé par défaut sur iPhone et iPad depuis iOS 11 (2017). Basé sur le codec HEVC, il rend les photos environ deux fois plus légères que des JPG.',
    body: [
      'HEIC est le nom donné par Apple aux images HEIF compressées en HEVC (H.265). Au-delà de la légèreté, ce conteneur peut stocker des cartes de profondeur, des Live Photos et des séquences d’images, et il gère la couleur 10 bits.',
      'Les appareils Apple ouvrent le HEIC nativement, mais ailleurs la prise en charge est lacunaire : Windows réclame une extension, beaucoup de sites refusent les envois en HEIC et les logiciels anciens ne le lisent pas. Le HEVC est en outre couvert par des brevets, ce qui freine son adoption par les navigateurs : seul Safari affiche le HEIC.',
      'Gardez le HEIC sur vos appareils pour économiser de la place, et convertissez en JPG pour partager, publier ou archiver vos photos sur le long terme. Vous pouvez aussi régler l’appareil photo de l’iPhone sur « Le plus compatible » pour prendre directement des JPG.',
    ],
    support: 'Appareils Apple ; limité ailleurs',
    size: 'Léger',
    updated: UPDATED,
  },
  svg: {
    title: 'SVG : le graphisme vectoriel du web',
    description:
      'Le SVG expliqué : pourquoi une image vectorielle reste nette à toutes les tailles, quand l’utiliser et comment transformer un SVG en PNG.',
    answer:
      'Le SVG est un format d’image vectorielle basé sur XML. Il décrit des formes et du texte plutôt que des pixels, et reste donc net à n’importe quelle taille.',
    body: [
      'Un fichier SVG, c’est du texte : tracés, cercles, dégradés et polices décrits en balises, que le navigateur dessine à la taille voulue. Idéal pour les logos, icônes, graphiques et illustrations, qui restent nets sur tous les écrans et pèsent souvent très peu.',
      'Le SVG ne convient pas aux photos, et comme il peut contenir des scripts et des liens vers des ressources externes, beaucoup de plateformes refusent les envois SVG par sécurité. Réseaux sociaux, clients mail et outils bureautiques demandent en général une image matricielle.',
      'Utilisez le SVG pour les éléments graphiques d’interface sur le web. Quand une image matricielle est exigée, convertissez-le en PNG pour garder la transparence et des contours nets.',
    ],
    support: 'Tous les navigateurs ; limité dans les logiciels',
    size: 'Minuscule pour les visuels simples',
    updated: UPDATED,
  },
  bmp: {
    title: 'BMP : le format bitmap de Windows expliqué',
    description:
      'Le BMP expliqué : un format d’image Windows non compressé, pourquoi ses fichiers sont énormes et vers quel format le convertir.',
    answer:
      'Le BMP est le format d’image bitmap de Windows. Il stocke en général les pixels sans compression, d’où des fichiers très lourds.',
    body: [
      'Le BMP est apparu avec les premières versions de Windows. Un BMP classique enregistre chaque pixel en valeurs de couleur brutes : facile à lire, mais lourd. Une capture d’écran Full HD pèse environ 6 Mo en BMP, contre quelques centaines de kilo-octets en PNG.',
      'Il est encore produit par de vieux logiciels, des équipements industriels et des outils scientifiques, et Windows l’ouvre partout, mais c’est un mauvais choix pour le partage ou le web.',
      'Convertissez le BMP en PNG pour les captures et les visuels, ou en JPG pour les photos. Les deux sont bien plus légers et reconnus partout.',
    ],
    support: 'Windows, la plupart des navigateurs',
    size: 'Très lourd',
    updated: UPDATED,
  },
  ico: {
    title: 'Fichier ICO : le favicon.ico expliqué',
    description:
      'Ce qu’est un fichier ICO, pourquoi un favicon.ico contient plusieurs tailles, et comment créer un favicon gratuitement à partir d’un PNG ou d’un JPG.',
    answer:
      'L’ICO est le format d’icône de Windows. Un seul fichier .ico contient plusieurs tailles de la même icône, ce qui en fait le format des favicons de sites web.',
    body: [
      'Un fichier ICO est un petit conteneur d’images, en général de 16, 32, 48 et 256 pixels de côté. Le système ou le navigateur choisit la taille adaptée : onglet, raccourci, barre des tâches. Les ICO modernes stockent chaque taille en PNG, transparence comprise.',
      'Les sites placent un favicon.ico à leur racine depuis la fin des années 1990, et les navigateurs le demandent encore automatiquement. Beaucoup de sites déclarent aujourd’hui aussi des icônes PNG et SVG, mais l’ICO reste le repli le plus universel.',
      'Créez un ICO à partir d’un PNG carré d’au moins 256×256 au dessin simple : les détails fins disparaissent à 16 pixels.',
    ],
    support: 'Windows, tous les navigateurs (favicons)',
    size: 'Léger',
    updated: UPDATED,
  },
  tiff: {
    title: 'TIFF : le format du scan et de l’impression',
    description:
      'Le TIFF expliqué : images sans perte et en haute profondeur pour le scan et l’impression, fichiers multipages, et conversion en JPG.',
    answer:
      'Le TIFF est un format d’image de 1986 utilisé pour le scan, l’impression et la photo professionnelle. Il stocke les images en haute qualité, souvent sans perte, dans des fichiers lourds.',
    body: [
      'Le TIFF est souple : non compressé ou compressé en LZW, Deflate ou JPEG, en 8 ou 16 bits par canal, avec plusieurs pages et des métadonnées riches. Cette souplesse en a fait le format de référence des scanners, des éditeurs et des archives photo.',
      'Les navigateurs et les téléphones n’affichent généralement pas le TIFF, et ses fichiers sont lourds : il se partage mal.',
      'Gardez le TIFF pour l’archivage et l’impression professionnelle, et convertissez en JPG ou en PNG pour partager, envoyer ou publier.',
    ],
    support: 'Logiciels pro et d’impression ; pas les navigateurs',
    size: 'Lourd',
    updated: UPDATED,
  },
  tga: {
    title: 'TGA (Targa) : le format graphique expliqué',
    description:
      'Le TGA expliqué : un format matriciel simple des années 1980, encore utilisé dans le jeu vidéo et la 3D, et comment le convertir.',
    answer:
      'Le TGA, ou Targa, est un format d’image matricielle créé en 1984. Simple et compatible avec la transparence, il sert encore pour les textures de jeux vidéo et le rendu 3D.',
    body: [
      'Le TGA stocke les pixels sans compression ou avec une simple compression RLE, avec un canal alpha facultatif. Cette simplicité l’a rendu populaire auprès des premières cartes graphiques, de la vidéo et des moteurs de jeu, et certains outils 3D et de textures l’utilisent toujours.',
      'Les navigateurs et la plupart des applications photo n’ouvrent pas les fichiers TGA. Une conversion en PNG garde la transparence et rend l’image visible partout.',
      'Convertissez le TGA en PNG pour partager ou publier, et gardez le TGA quand un moteur de jeu ou un outil l’exige.',
    ],
    support: 'Outils de jeu vidéo et 3D',
    size: 'Lourd',
    updated: UPDATED,
  },
  psd: {
    title: 'PSD : les documents Photoshop expliqués',
    description:
      'Ce que contient un fichier PSD, pourquoi il faut Photoshop ou un éditeur compatible pour l’ouvrir, et comment en tirer un PNG.',
    answer:
      'Le PSD est le format natif d’Adobe Photoshop. Il stocke calques, masques, textes et effets pour que le document reste modifiable.',
    body: [
      'Un PSD conserve séparément chaque élément d’un document Photoshop, d’où des fichiers lourds et propres aux éditeurs d’images. Photoshop y enregistre aussi un aperçu aplati de l’image entière quand l’option « Maximiser la compatibilité » est active.',
      'Visionneuses et navigateurs n’affichent pas le PSD ; des éditeurs comme Photopea, GIMP ou Affinity Photo en ouvrent beaucoup.',
      'Pour partager une maquette, convertissez le PSD en PNG, qui garde la transparence, ou en JPG pour les photos.',
    ],
    support: 'Photoshop et éditeurs compatibles',
    size: 'Lourd',
    updated: UPDATED,
  },
  raw: {
    title: 'Fichiers RAW (NEF, CR2, ARW, DNG) expliqués',
    description:
      'Ce que sont les fichiers RAW, pourquoi les photographes shootent en RAW, et comment convertir un NEF, CR2, ARW ou DNG en JPG.',
    answer:
      'Un fichier RAW contient les données brutes du capteur d’un appareil photo. Chaque marque a son format RAW : NEF chez Nikon, CR2 et CR3 chez Canon, ARW chez Sony, DNG chez Adobe.',
    body: [
      'Un RAW conserve tout ce que le capteur a enregistré, en général sur 12 ou 14 bits par canal, avant balance des blancs, accentuation et compression. Cette latitude permet de récupérer hautes lumières et ombres et de régler les couleurs avec précision dans un logiciel RAW.',
      'Le prix à payer : le poids et la compatibilité. Les RAW sont lourds, leurs formats surtout propriétaires, et téléphones, navigateurs et sites ne les affichent pas. Il faut d’abord les développer en image classique.',
      'Gardez vos RAW comme originaux, et convertissez-les en JPG pour partager, publier ou imprimer rapidement.',
    ],
    support: 'Logiciels RAW uniquement',
    size: 'Très lourd',
    updated: UPDATED,
  },
  pdf: {
    title: 'Pages PDF en images : l’essentiel',
    description:
      'Le lien entre documents PDF et images, quand transformer une page PDF en JPG ou en PNG, et quelle résolution attendre.',
    answer:
      'Le PDF est un format de document créé par Adobe en 1993 et normalisé sous le nom ISO 32000. Une page peut mêler texte, graphiques vectoriels et images, et peut être rendue sous forme d’image.',
    body: [
      'Un PDF décrit précisément ses pages pour qu’elles s’affichent partout à l’identique, polices et images intégrées. Texte et dessins vectoriels restent nets à tous les niveaux de zoom, contrairement à une image.',
      'Parfois, c’est pourtant une image de la page qu’il vous faut : une publication sur les réseaux sociaux, une diapositive, une miniature ou un formulaire qui n’accepte que des images. Rendre la page à une résolution donnée produit cette image.',
      'Convertissez une page PDF en PNG pour le texte et les schémas, ou en JPG quand la page est surtout composée de photos.',
    ],
    support: 'Tous les appareils (en tant que documents)',
    size: 'Variable',
    updated: UPDATED,
  },
};
