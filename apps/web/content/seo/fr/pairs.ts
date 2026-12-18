import type { SeoContent } from '@/lib/seo/content.ts';

const UPDATED = '2026-11-30';

export const pairs: SeoContent['pairs'] = {
  'heic-to-jpg': {
    title: 'Convertir HEIC en JPG — gratuit et privé',
    description:
      'Convertissez vos photos iPhone HEIC en JPG gratuitement, dans le navigateur, sur Windows, Mac, Android ou iPhone. Sans inscription, sans envoi.',
    answer:
      'Pour convertir un HEIC en JPG, déposez vos photos d’iPhone sur ImgAlchemy et téléchargez les JPG. C’est gratuit, sans inscription, et cela fonctionne dans tous les navigateurs sans envoyer vos photos nulle part.',
    explainer: [
      'Depuis iOS 11 (2017), l’iPhone et l’iPad enregistrent les photos au format HEIC. L’image y est compressée avec le codec vidéo HEVC (H.265) : à qualité égale, elle occupe environ deux fois moins de place qu’un JPEG. Le revers, c’est la compatibilité. Windows réclame une extension pour l’ouvrir, beaucoup de sites la refusent à l’envoi et certains logiciels anciens affichent simplement une erreur.',
      'Le JPG fait le choix inverse. Né en 1992, il compresse moins bien, mais il s’ouvre partout : téléphones, ordinateurs, navigateurs, bornes d’impression, services photo.',
      'Passer du HEIC au JPG est donc la solution sûre pour envoyer des photos à un proche, les déposer sur un formulaire ou une plateforme de petites annonces, ou les ranger dans une photothèque faite pour durer. ImgAlchemy respecte l’orientation de vos clichés, retire par défaut la position GPS et les données de l’appareil, et vous laisse régler la qualité du JPG (82 par défaut, un bon compromis entre poids et détails). Safari lit le HEIC tout seul ; dans Chrome, Edge et Firefox, ImgAlchemy charge son propre décodeur HEIC à la première photo déposée : la conversion se fait toujours sur votre appareil.',
    ],
    faq: [
      {
        q: 'Comment convertir un HEIC en JPG sur Windows ?',
        a: 'Ouvrez cette page dans Chrome, Edge ou Firefox, déposez les fichiers HEIC et récupérez les JPG. Inutile d’installer les extensions HEIF ou HEVC de Windows : le décodage se fait dans le navigateur.',
      },
      {
        q: 'La conversion HEIC vers JPG fait-elle perdre de la qualité ?',
        a: 'Un peu, car le JPG compresse autrement, mais à la qualité 82 par défaut la différence se voit à peine. Augmentez la qualité dans les réglages si vous comptez retoucher ou imprimer les photos.',
      },
      {
        q: 'Est-ce sûr de convertir ses photos HEIC en ligne ?',
        a: 'Oui. Les photos sont converties dans votre navigateur et ne quittent jamais votre appareil : rien n’est envoyé, et la localisation est retirée des JPG par défaut.',
      },
      {
        q: 'Peut-on convertir plusieurs photos HEIC d’un coup ?',
        a: 'Oui. Déposez un dossier entier ou sélectionnez des centaines de photos : elles sont converties à la suite et vous pouvez tout télécharger dans un ZIP.',
      },
      {
        q: 'Pourquoi mes photos d’iPhone sont-elles en HEIC ?',
        a: 'Parce que le format « Haute efficacité » est le réglage par défaut de l’appareil photo. Choisissez « Le plus compatible » dans Réglages > Appareil photo > Formats pour prendre directement des JPG.',
      },
    ],
    updated: UPDATED,
  },
  'heic-to-png': {
    title: 'Convertir HEIC en PNG — gratuit et privé',
    description:
      'Transformez vos photos iPhone HEIC en PNG sans perte dans n’importe quel navigateur, gratuitement et sans inscription. Tout se passe sur votre appareil.',
    answer:
      'Pour convertir un HEIC en PNG, déposez les photos sur ImgAlchemy, gardez PNG comme format de sortie et téléchargez les fichiers. C’est gratuit, et la conversion se fait sur votre appareil dans tous les navigateurs.',
    explainer: [
      'Les photos HEIC viennent de l’iPhone et de l’iPad. Compressées en HEVC, elles restent légères mais s’ouvrent mal hors de l’univers Apple. Le PNG, lui, est un format sans perte : une fois la photo en PNG, vous pouvez la modifier et l’enregistrer autant de fois que nécessaire sans ajouter le moindre artefact de compression.',
      'C’est donc la bonne cible quand la photo est un point de départ plutôt qu’un résultat final : une capture de votre téléphone à annoter, une image à retoucher dans un éditeur, un visuel pour une maquette, ou un détourage qui aura besoin de transparence plus tard. La contrepartie est le poids. Un PNG de photo pèse souvent plusieurs fois plus que le même cliché en JPG, car la compression sans perte ne peut pas éliminer le grain fin que contient toute vraie photo.',
      'Si vous voulez seulement partager ou publier vos photos, le passage du HEIC au JPG est en général plus adapté. Si vous tenez à conserver chaque pixel tel qu’il a été décodé, choisissez le PNG. ImgAlchemy conserve l’orientation, retire les métadonnées de localisation et propose dans les réglages une optimisation OxiPNG qui gagne encore quelques octets sans aucune perte.',
    ],
    faq: [
      {
        q: 'Le PNG est-il meilleur que le JPG pour les photos d’iPhone ?',
        a: 'Le PNG garde chaque pixel mais produit des fichiers bien plus lourds. Pour partager, le JPG suffit ; pour retoucher, faire de la mise en page ou archiver une copie de référence, le PNG est plus sûr.',
      },
      {
        q: 'Pourquoi mon PNG est-il bien plus lourd que le HEIC ?',
        a: 'Le HEIC utilise une compression moderne avec perte, le PNG une compression sans perte. Une photo contient énormément de détails fins que le PNG doit tous conserver, d’où un fichier plus gros.',
      },
      {
        q: 'Peut-on convertir un HEIC en PNG sans rien envoyer ?',
        a: 'Oui. Safari décode le HEIC lui-même et les autres navigateurs utilisent le décodeur intégré d’ImgAlchemy : les photos sont converties sur votre appareil, rien n’est jamais envoyé.',
      },
      {
        q: 'Le PNG conserve-t-il la transparence ?',
        a: 'Une photo prise avec l’appareil n’a pas de zones transparentes, il n’y a donc rien à conserver. Si l’image HEIC possède un canal alpha, le PNG le garde.',
      },
    ],
    updated: UPDATED,
  },
  'webp-to-jpg': {
    title: 'Convertir WebP en JPG — gratuit et privé',
    description:
      'Convertissez vos images WebP en JPG dans le navigateur : gratuit, sans inscription ni envoi. Conversion par lots et téléchargement en ZIP.',
    answer:
      'Pour convertir un WebP en JPG, déposez les images sur ImgAlchemy et téléchargez les JPG. C’est gratuit, sans limite, et vos images ne quittent jamais votre appareil.',
    explainer: [
      'Google a lancé le WebP en 2010 pour alléger les pages web. Tous les grands navigateurs l’affichent aujourd’hui, ce qui explique pourquoi tant d’images enregistrées depuis un site arrivent sous forme de fichiers .webp. Hors du navigateur, c’est une autre histoire : certains logiciels photo, d’anciennes versions d’Office, des services d’impression et des formulaires d’envoi le refusent encore.',
      'Le JPG reste la valeur sûre. Un peu plus lourd que le WebP à qualité égale, il ne pose jamais de question à personne. Convertir un WebP en JPG est le moyen le plus rapide de rendre une image téléchargée utilisable dans un document, en pièce jointe, pour un tirage photo ou sur un site qui n’accepte que le JPG.',
      'Un point à connaître : le JPG ne gère pas la transparence. Si le WebP comporte des zones transparentes, comme souvent les logos et les autocollants, elles sont remplies de blanc par défaut ; vous pouvez choisir une autre couleur de fond dans les réglages. Pour garder la transparence, convertissez plutôt le WebP en PNG. Les WebP animés deviennent un JPG fixe de leur première image.',
    ],
    faq: [
      {
        q: 'Comment enregistrer une image WebP en JPG ?',
        a: 'Enregistrez l’image, déposez le fichier .webp ici et téléchargez le JPG. C’est votre navigateur qui convertit : cela marche sur Windows, Mac, Linux, Android et iPhone.',
      },
      {
        q: 'Pourquoi les sites utilisent-ils le WebP plutôt que le JPG ?',
        a: 'D’après Google, un WebP pèse en général 25 à 35 % de moins qu’un JPG de qualité comparable : les pages se chargent plus vite.',
      },
      {
        q: 'Que deviennent les zones transparentes d’un WebP converti en JPG ?',
        a: 'Le JPG ne sait pas stocker la transparence : ces zones reçoivent une couleur de fond, blanche par défaut, ou celle de votre choix dans les réglages.',
      },
      {
        q: 'La conversion WebP vers JPG réduit-elle la qualité ?',
        a: 'Très légèrement. À la qualité 82 par défaut, aucune différence ne se voit à l’écran ; montez la valeur pour l’impression.',
      },
    ],
    updated: UPDATED,
  },
  'webp-to-png': {
    title: 'Convertir WebP en PNG — gratuit et privé',
    description:
      'Convertissez vos WebP en PNG en gardant la transparence, directement dans le navigateur. Gratuit, sans inscription, aucun envoi, ZIP pour les lots.',
    answer:
      'Pour convertir un WebP en PNG, déposez les images sur ImgAlchemy, choisissez PNG et téléchargez les fichiers. La transparence est conservée, c’est gratuit et rien ne quitte votre appareil.',
    explainer: [
      'Un WebP peut être avec ou sans perte, et les deux variantes gèrent la transparence. Le PNG est le format sans perte historique que comprennent tous les éditeurs, outils de design et systèmes d’exploitation : c’est la cible naturelle quand un WebP doit être retouché.',
      'Cette conversion convient aux logos, icônes, stickers, captures d’écran et visuels aux contours nets ou aux fonds transparents. Un WebP sans perte converti en PNG garde chaque pixel. Un WebP avec perte est figé tel quel : le PNG ne peut pas recréer les détails que la compression a déjà supprimés, mais il n’en retirera pas d’autres, même après de nombreux enregistrements.',
      'Attendez-vous à des fichiers plus gros. La compression PNG est efficace sur les aplats et le texte, beaucoup moins sur les photos : une photo WebP peut peser plusieurs fois plus une fois en PNG. S’il s’agit d’une photo et que vous cherchez seulement la compatibilité, passez plutôt du WebP au JPG, plus léger. Dans les réglages, l’optimisation OxiPNG recompresse le PNG sans perte pour le rendre plus compact.',
    ],
    faq: [
      {
        q: 'La conversion WebP vers PNG garde-t-elle la transparence ?',
        a: 'Oui. Les zones transparentes et semi-transparentes sont conservées à l’identique : c’est même la principale raison de préférer le PNG au JPG.',
      },
      {
        q: 'Pourquoi le PNG est-il plus lourd que le WebP ?',
        a: 'Le WebP compresse mieux, surtout en mode avec perte. Le PNG, sans perte, stocke davantage de données : la même image prend plus de place.',
      },
      {
        q: 'Peut-on convertir un WebP animé en PNG ?',
        a: 'Oui : vous obtenez un PNG animé (APNG), que tous les navigateurs actuels lisent. Certaines applications n’en montrent que la première image : dans le doute, choisissez le GIF.',
      },
      {
        q: 'La conversion se fait-elle sur mon ordinateur ?',
        a: 'Oui. Votre navigateur décode le WebP et écrit le PNG localement ; le fichier n’est jamais envoyé.',
      },
    ],
    updated: '2026-12-18',
  },
  'png-to-jpg': {
    title: 'Convertir PNG en JPG — gratuit et privé',
    description:
      'Allégez vos images PNG en les convertissant en JPG dans le navigateur. Gratuit, illimité, sans envoi. Réglez la qualité et la couleur de fond.',
    answer:
      'Pour convertir un PNG en JPG, déposez vos fichiers PNG sur ImgAlchemy et téléchargez les JPG. C’est gratuit, illimité, et les images ne quittent jamais votre appareil.',
    explainer: [
      'Le PNG stocke les images sans perte : idéal pour les captures d’écran, les schémas et les visuels avec du texte, mais lourd pour les photos. Une photo enregistrée en PNG pèse souvent trois à cinq fois plus que la même en JPG de bonne qualité, et ce poids se paie en pages lentes, boîtes mail saturées et limites de taille dépassées.',
      'Passer du PNG au JPG échange une perte de détail minime, généralement invisible, contre un fichier bien plus léger. C’est pertinent pour les photos, les scans et les captures de photos que vous voulez envoyer par mail, déposer en ligne ou publier. Sur des images faites d’aplats et de texte net, la compression JPG peut créer de légers halos autour des lettres : gardez-les en PNG, ou essayez la conversion PNG vers WebP, à l’aise dans les deux cas.',
      'La transparence est l’autre différence. Le JPG n’en a pas : les pixels transparents sont remplis d’une couleur de fond, blanche par défaut. ImgAlchemy vous laisse choisir cette couleur et la qualité du JPG, et encode par défaut avec MozJPEG en mode progressif, ce qui donne des fichiers plus petits à qualité égale que la plupart des logiciels de retouche.',
    ],
    faq: [
      {
        q: 'De combien un JPG est-il plus léger qu’un PNG ?',
        a: 'Pour une photo, souvent 3 à 5 fois plus léger à la qualité 82. Pour une capture d’écran pleine d’aplats, le gain est plus faible, et le PNG peut même l’emporter.',
      },
      {
        q: 'Que devient le fond transparent ?',
        a: 'Il devient blanc par défaut. Choisissez une autre couleur de fond dans les réglages avant de convertir.',
      },
      {
        q: 'La conversion PNG vers JPG est-elle sans perte ?',
        a: 'Non, le JPG est un format avec perte. À haute qualité, la perte est invisible, mais gardez le PNG si vous avez besoin d’une copie exacte.',
      },
      {
        q: 'Peut-on convertir un PNG en JPG sur son téléphone ?',
        a: 'Oui. Ouvrez cette page sur Android ou iPhone, choisissez les images dans votre galerie et téléchargez les JPG : la conversion tourne sur le téléphone.',
      },
    ],
    updated: UPDATED,
  },
  'jpg-to-png': {
    title: 'Convertir JPG en PNG — gratuit et privé',
    description:
      'Convertissez vos photos JPG en PNG sans perte dans le navigateur, pour la retouche ou le design. Gratuit, sans inscription ni envoi, ZIP par lots.',
    answer:
      'Pour convertir un JPG en PNG, déposez les fichiers JPG sur ImgAlchemy, choisissez PNG et téléchargez le résultat. C’est gratuit et la conversion se fait entièrement sur votre appareil.',
    explainer: [
      'On convertit un JPG en PNG pour deux raisons : un outil ou un modèle n’accepte que le PNG, ou l’image va être modifiée plusieurs fois. À chaque enregistrement, un JPG est recompressé et perd un peu plus de détails ; un PNG peut être retouché et réenregistré à l’infini sans cette dégradation.',
      'Ce que la conversion ne fait pas, c’est rendre de la qualité. Le PNG est la copie exacte du JPG décodé, artefacts de compression compris, et il ne crée pas de transparence tout seul : le fond reste tel qu’il était. Pour obtenir un fond transparent, il faudra détourer le sujet dans un éditeur après la conversion.',
      'Le PNG sera plus lourd que le JPG, parfois beaucoup pour une photo, puisqu’il conserve chaque pixel sans perte. Si votre objectif est un fichier plus léger ou plus moderne plutôt que la retouche, les conversions JPG vers WebP ou JPG vers AVIF vous serviront mieux. Dans les réglages, l’optimisation OxiPNG peut encore réduire un peu la taille du PNG sans toucher à un seul pixel.',
    ],
    faq: [
      {
        q: 'Convertir un JPG en PNG améliore-t-il la qualité ?',
        a: 'Non. Le PNG reproduit le JPG tel quel, artefacts compris. Il évite seulement de nouvelles pertes lors des prochaines retouches.',
      },
      {
        q: 'Le PNG aura-t-il un fond transparent ?',
        a: 'Non. Un JPG n’a pas de transparence, le PNG obtenu garde donc le même fond opaque. Supprimez l’arrière-plan dans un éditeur ensuite si besoin.',
      },
      {
        q: 'Pourquoi mon PNG est-il plus lourd que le JPG ?',
        a: 'La compression PNG est sans perte : elle conserve tout le détail fin de la photo, ce qui prend plus de place que la compression avec perte du JPG.',
      },
      {
        q: 'Comment convertir plusieurs JPG en PNG en même temps ?',
        a: 'Sélectionnez ou déposez tous les fichiers ensemble. Ils sont convertis en parallèle et vous les récupérez dans un seul ZIP.',
      },
    ],
    updated: UPDATED,
  },
  'png-to-webp': {
    title: 'Convertir PNG en WebP — gratuit et privé',
    description:
      'Allégez vos PNG pour le web : conversion en WebP dans le navigateur, transparence comprise. Gratuit, illimité, aucun fichier envoyé.',
    answer:
      'Pour convertir un PNG en WebP, déposez vos PNG sur ImgAlchemy et téléchargez les fichiers WebP. C’est gratuit, la transparence est conservée et tout se passe dans votre navigateur.',
    explainer: [
      'Le WebP a été conçu pour remplacer à la fois le JPG et le PNG sur le web. En mode sans perte, il pèse en général un quart de moins qu’un PNG ; en mode avec perte, il peut rendre une photo PNG bien plus légère tout en gardant la transparence, ce dont le JPG est incapable.',
      'Cette combinaison fait de la conversion PNG vers WebP l’optimisation classique des sites web : photos produits sur fond blanc ou transparent, illustrations, bannières, captures d’écran. Des images plus légères, ce sont des pages plus rapides, de meilleurs Core Web Vitals et moins de bande passante, et tous les navigateurs actuels affichent le WebP.',
      'ImgAlchemy utilise par défaut le WebP avec perte en qualité 80, adapté aux photos et à la plupart des visuels. Pour les logos, le texte et le pixel art, activez le mode sans perte dans les réglages afin de garder chaque pixel, et augmentez l’effort pour gratter quelques octets de plus au prix d’une conversion plus lente. Conservez vos PNG d’origine pour l’impression ou les logiciels qui n’ouvrent toujours pas le WebP.',
    ],
    faq: [
      {
        q: 'Le WebP est-il meilleur que le PNG ?',
        a: 'Pour le web, généralement oui : des fichiers plus légers, avec transparence. Le PNG reste plus compatible avec les anciens logiciels et la chaîne d’impression.',
      },
      {
        q: 'La conversion PNG vers WebP garde-t-elle la transparence ?',
        a: 'Oui, en WebP avec ou sans perte. Les bords semi-transparents sont conservés eux aussi.',
      },
      {
        q: 'Faut-il choisir le WebP avec ou sans perte ?',
        a: 'Avec perte pour les photos et la plupart des images ; sans perte pour les logos, le texte, les captures et le pixel art, où chaque pixel compte.',
      },
      {
        q: 'Tous les navigateurs lisent-ils le WebP ?',
        a: 'Oui : Chrome, Edge, Firefox et Safari (depuis la version 14) affichent tous le WebP.',
      },
    ],
    updated: UPDATED,
  },
  'jpg-to-webp': {
    title: 'Convertir JPG en WebP — gratuit et privé',
    description:
      'Convertissez vos photos JPG en WebP pour un site plus rapide, gratuitement et dans le navigateur. Sans envoi, sans limite, qualité réglable.',
    answer:
      'Pour convertir un JPG en WebP, déposez vos photos sur ImgAlchemy et téléchargez les fichiers WebP. C’est gratuit, sans limite, et vos photos ne quittent jamais votre appareil.',
    explainer: [
      'Selon Google, une image WebP pèse environ 25 à 35 % de moins qu’un JPG de qualité comparable. Sur une page remplie de photos, l’économie est réelle en temps de chargement, en données mobiles et en hébergement : c’est pour cela que des outils de performance comme Lighthouse recommandent de servir les images en WebP.',
      'Convertir un JPG en WebP réencode la photo : partez donc du meilleur JPG disponible, idéalement l’original de l’appareil ou l’export de votre logiciel, plutôt que d’une image déjà compressée plusieurs fois. À la qualité 80 par défaut, la plupart des gens ne distinguent pas le WebP du JPG à l’écran.',
      'Le WebP est fait pour la publication : sites, boutiques en ligne, blogs et applications. Pour envoyer des photos à quelqu’un ou les faire imprimer, le JPG reste plus compatible : gardez les originaux. Si vous optimisez un site dont les visiteurs utilisent des navigateurs récents, comparez aussi avec la conversion JPG vers AVIF, qui descend souvent encore plus bas.',
    ],
    faq: [
      {
        q: 'De combien un WebP est-il plus léger qu’un JPG ?',
        a: 'En général 25 à 35 % à qualité visuelle comparable, selon la photo. Testez quelques niveaux de qualité pour trouver votre équilibre.',
      },
      {
        q: 'La conversion JPG vers WebP fait-elle perdre de la qualité ?',
        a: 'C’est une seconde compression avec perte, mais à la qualité 80 la différence ne se voit pas en usage normal.',
      },
      {
        q: 'Le WebP est-il bon pour le référencement ?',
        a: 'Des images plus légères accélèrent les pages, et la vitesse fait partie de l’expérience de page mesurée par Google. Le format en lui-même n’est pas un critère de classement.',
      },
      {
        q: 'Peut-on convertir des JPG en WebP en masse ?',
        a: 'Oui. Déposez un dossier de photos : elles sont converties en parallèle dans votre navigateur et se téléchargent ensemble dans un ZIP.',
      },
    ],
    updated: UPDATED,
  },
  'avif-to-jpg': {
    title: 'Convertir AVIF en JPG — gratuit et privé',
    description:
      'Ouvrez vos images AVIF partout en les convertissant en JPG. Gratuit, dans le navigateur, sans inscription ni envoi. Téléchargement ZIP par lots.',
    answer:
      'Pour convertir un AVIF en JPG, déposez les fichiers AVIF sur ImgAlchemy et téléchargez les JPG. C’est gratuit et la conversion se fait sur votre appareil, sans envoi.',
    explainer: [
      'L’AVIF est un format d’image récent, basé sur le codec vidéo AV1 et publié par l’Alliance for Open Media en 2019. Remarquablement efficace, souvent plus léger que le WebP à qualité égale, il est affiché par les navigateurs modernes. Voilà pourquoi de plus en plus de sites servent de l’AVIF, et pourquoi une image enregistrée depuis le web se révèle parfois être un fichier .avif.',
      'Le problème survient dès que l’image sort du navigateur. Beaucoup de visionneuses photo, de suites bureautiques, de téléphones anciens, de services d’impression et de formulaires d’envoi ne savent pas encore ouvrir l’AVIF. Le convertir en JPG vous donne un fichier lisible partout, au prix d’un poids plus élevé.',
      'Comme le JPG, l’AVIF est surtout utilisé avec perte : la conversion n’enlève donc pas grand-chose de plus que ce que l’AVIF avait déjà perdu. L’AVIF peut aussi contenir de la transparence, ce que le JPG ne sait pas faire : les zones transparentes sont remplies de blanc par défaut, ou de la couleur choisie dans les réglages. Pour garder la transparence, convertissez plutôt l’AVIF en PNG.',
    ],
    faq: [
      {
        q: 'Pourquoi je n’arrive pas à ouvrir un fichier AVIF ?',
        a: 'Hors navigateur, la prise en charge reste inégale, surtout dans les anciennes applications Windows et les logiciels photo. Une fois en JPG, l’image se lit partout.',
      },
      {
        q: 'L’AVIF est-il meilleur que le JPG ?',
        a: 'En compression, oui : un AVIF pèse souvent moitié moins qu’un JPG de qualité comparable. Le JPG l’emporte sur la compatibilité.',
      },
      {
        q: 'La conversion AVIF vers JPG fonctionne-t-elle sur iPhone ?',
        a: 'Oui. Safari lit l’AVIF depuis iOS 16, et les appareils plus anciens utilisent notre décodeur intégré : la conversion tourne sur le téléphone.',
      },
      {
        q: 'Que devient la transparence d’un AVIF ?',
        a: 'Le JPG n’en a pas : les pixels transparents reçoivent une couleur de fond, blanche par défaut. Passez par la conversion AVIF vers PNG pour la garder.',
      },
    ],
    updated: UPDATED,
  },
  'avif-to-png': {
    title: 'Convertir AVIF en PNG — gratuit et privé',
    description:
      'Convertissez vos AVIF en PNG en gardant la transparence, directement dans le navigateur. Gratuit, sans inscription, aucun envoi, ZIP pour les lots.',
    answer:
      'Pour convertir un AVIF en PNG, déposez les images AVIF sur ImgAlchemy, sélectionnez PNG et téléchargez les fichiers. La transparence est conservée et la conversion reste sur votre appareil.',
    explainer: [
      'L’AVIF sait stocker des images transparentes avec une excellente compression, d’où son succès pour les stickers, les détourages produits et les illustrations des sites modernes. Les outils de retouche et de design, eux, ne suivent pas tous : beaucoup n’ouvrent pas encore l’AVIF, alors que le PNG fonctionne partout.',
      'Convertir un AVIF en PNG vous donne une copie sans perte de l’image décodée, canal alpha compris. Vous pouvez ensuite la retoucher, la superposer et l’enregistrer autant de fois que vous voulez sans ajouter d’artefacts. Les détails déjà écartés par l’encodeur AVIF ne reviendront pas, mais rien d’autre ne sera perdu.',
      'Le PNG sera beaucoup plus lourd que l’AVIF : c’est le coût du stockage sans perte. Pour un fichier destiné seulement à être vu ou partagé, la conversion AVIF vers JPG est plus légère, mais elle supprime la transparence. Notre convertisseur lit l’AVIF avec le décodeur de votre navigateur quand il en a un, et avec un décodeur intégré sinon : il fonctionne donc dans tous les navigateurs.',
    ],
    faq: [
      {
        q: 'La conversion AVIF vers PNG garde-t-elle le fond transparent ?',
        a: 'Oui. Le canal alpha est recopié dans le PNG, y compris les bords adoucis semi-transparents.',
      },
      {
        q: 'Lequel choisir, AVIF ou PNG ?',
        a: 'L’AVIF est bien plus léger, le PNG est sans perte et reconnu partout. AVIF pour publier, PNG pour retoucher.',
      },
      {
        q: 'Peut-on convertir un AVIF en PNG avec Paint sous Windows ?',
        a: 'Seulement après avoir installé des codecs supplémentaires. Cette page convertit dans n’importe quel navigateur, sans rien installer.',
      },
      {
        q: 'Mon image AVIF est-elle envoyée quelque part ?',
        a: 'Non. L’AVIF est décodé et le PNG écrit à l’intérieur de votre navigateur.',
      },
    ],
    updated: UPDATED,
  },
  'jpg-to-avif': {
    title: 'Convertir JPG en AVIF — gratuit et privé',
    description:
      'Compressez vos photos JPG en AVIF pour des images web très légères. Gratuit, dans le navigateur, sans envoi. Qualité et vitesse réglables.',
    answer:
      'Pour convertir un JPG en AVIF, déposez vos photos sur ImgAlchemy, sélectionnez AVIF et téléchargez les fichiers. C’est gratuit et l’encodage tourne sur votre appareil.',
    explainer: [
      'L’AVIF fait partie des formats d’image les plus efficaces du moment. Construit sur le codec AV1, libre de redevances, il produit souvent des fichiers moitié moins lourds qu’un JPG de qualité visuelle comparable, et garde les dégradés et les ciels plus propres que le JPG à faible poids. Chrome, Edge, Firefox et Safari 16 et suivants l’affichent tous.',
      'La conversion JPG vers AVIF est donc une optimisation de choix pour les sites riches en photos, les galeries et les boutiques en ligne. C’est une seconde compression avec perte : partez du JPG de meilleure qualité dont vous disposez. La qualité 60 par défaut, sur notre échelle AVIF, donne un résultat comparable à un bon JPG ; augmentez-la pour les images très détaillées.',
      'L’encodage AVIF est gourmand. Il tourne dans des workers en arrière-plan pour que la page reste fluide, mais les gros lots prennent plus de temps qu’en WebP. Le réglage d’effort arbitre entre vitesse et poids final. Gardez vos JPG d’origine : l’AVIF sert à publier, et les logiciels plus anciens ne l’ouvrent pas.',
    ],
    faq: [
      {
        q: 'De combien un AVIF est-il plus léger qu’un JPG ?',
        a: 'Souvent autour de 50 %, parfois davantage, à qualité visuelle comparable. Le gain exact dépend de la photo et des réglages.',
      },
      {
        q: 'Pourquoi la conversion en AVIF est-elle plus lente qu’en WebP ?',
        a: 'L’encodeur AV1 cherche plus longtemps la solution la plus compacte. Baissez l’effort pour des fichiers un peu plus gros, mais obtenus plus vite.',
      },
      {
        q: 'L’AVIF est-il pris en charge sur iPhone ?',
        a: 'Oui, Safari affiche l’AVIF depuis iOS 16 et macOS Ventura.',
      },
      {
        q: 'AVIF ou WebP pour mon site ?',
        a: 'L’AVIF gagne en général sur le poids, le WebP sur la vitesse d’encodage et la compatibilité avec les vieux navigateurs. Beaucoup de sites servent l’AVIF avec un repli WebP ou JPG.',
      },
    ],
    updated: UPDATED,
  },
  'png-to-avif': {
    title: 'Convertir PNG en AVIF — gratuit et privé',
    description:
      'Convertissez vos PNG en AVIF pour réduire leur poids en gardant la transparence. Gratuit, dans le navigateur, sans inscription ni envoi.',
    answer:
      'Pour convertir un PNG en AVIF, déposez vos fichiers PNG sur ImgAlchemy, sélectionnez AVIF et téléchargez le résultat. La transparence est conservée et les fichiers ne quittent jamais votre appareil.',
    explainer: [
      'Le PNG est sans perte et reconnu partout, mais lourd. L’AVIF gère lui aussi la transparence, avec la compression moderne d’AV1 : une illustration, un détourage produit ou une capture d’écran en PNG peut ainsi ne plus peser qu’une fraction de sa taille, fond transparent compris.',
      'Le gain est le plus spectaculaire sur les PNG photographiques, qui se compressent mal sans perte. Sur des visuels en aplats avec du texte, l’AVIF reste plus léger, mais vérifiez le résultat à la qualité choisie : des réglages très bas peuvent adoucir les traits fins. Pour des logos et icônes qui doivent rester parfaits au pixel près, la conversion PNG vers WebP sans perte est l’optimisation la plus sûre.',
      'L’AVIF vise les sites et les applications ; tous les navigateurs actuels l’affichent, mais beaucoup de logiciels de bureau ne l’ouvrent pas encore : conservez vos PNG d’origine. L’encodeur tourne dans des workers en arrière-plan de votre navigateur, si bien que même les gros lots ne figent pas la page.',
      'Cas typique : un catalogue de boutique, avec des centaines de photos détourées sur fond transparent, que l’AVIF peut rendre plusieurs fois plus légères que les PNG d’origine.',
    ],
    faq: [
      {
        q: 'L’AVIF gère-t-il la transparence comme le PNG ?',
        a: 'Oui. L’AVIF possède un canal alpha complet : les fonds transparents survivent à la conversion.',
      },
      {
        q: 'La conversion PNG vers AVIF est-elle sans perte ?',
        a: 'Non, notre sortie AVIF est avec perte. À la qualité par défaut, la différence se voit difficilement, mais gardez le PNG si vous avez besoin d’une copie exacte.',
      },
      {
        q: 'Comment alléger les images de mon site web ?',
        a: 'Convertissez les PNG et JPG en AVIF ou en WebP, redimensionnez-les à leur taille d’affichage et conservez les originaux pour la retouche.',
      },
      {
        q: 'Les fichiers AVIF s’ouvrent-ils dans Photoshop ?',
        a: 'Seulement dans les versions récentes ou avec un module externe. Gardez le PNG pour retoucher et l’AVIF pour publier.',
      },
    ],
    updated: UPDATED,
  },
  'png-to-ico': {
    title: 'Convertir PNG en ICO — favicons gratuits',
    description:
      'Créez un favicon ICO multi-tailles à partir d’un PNG dans votre navigateur : 16, 32, 48 et 256 px dans un seul fichier. Gratuit, sans envoi.',
    answer:
      'Pour convertir un PNG en ICO, déposez un PNG carré sur ImgAlchemy et téléchargez le fichier ICO, qui contient les tailles 16, 32, 48 et 256 pixels. C’est gratuit et tout se passe dans votre navigateur.',
    explainer: [
      'L’ICO est le format d’icône de Windows et le format traditionnel du fichier favicon.ico que les navigateurs cherchent à la racine d’un site. Sa particularité : un seul fichier contient plusieurs tailles de la même icône, pour que chaque emplacement (onglet, raccourci, barre des tâches) utilise celle qui s’affiche le plus nettement.',
      'ImgAlchemy fabrique ce fichier à partir de votre PNG : il place l’image dans un carré transparent pour chaque taille, puis range chaque taille en PNG à l’intérieur de l’ICO, ce que tous les systèmes modernes comprennent. Par défaut, vous obtenez 16, 32, 48 et 256 pixels ; un jeu de tailles plus réduit est proposé dans les réglages.',
      'Partez d’un PNG carré d’au moins 256×256 sur fond transparent, et gardez un dessin simple : à 16 pixels, le texte fin et les traits déliés disparaissent. Les sites modernes déclarent aussi des icônes PNG et un favicon SVG dans leur HTML, mais un favicon.ico à la racine reste le repli le plus universel.',
    ],
    faq: [
      {
        q: 'Quelle taille doit faire le PNG d’un favicon ?',
        a: 'Partez d’un PNG carré d’au moins 256×256 pixels. Les versions plus petites contenues dans l’ICO sont générées à partir de lui.',
      },
      {
        q: 'Quelles tailles contient le fichier ICO ?',
        a: '16, 32, 48 et 256 pixels par défaut. Les réglages proposent des jeux plus réduits, comme 16, 32 et 48.',
      },
      {
        q: 'L’ICO conserve-t-il la transparence ?',
        a: 'Oui. Chaque taille est stockée en PNG dans l’ICO, canal alpha compris.',
      },
      {
        q: 'Comment ajouter un favicon.ico à mon site ?',
        a: 'Placez le fichier à la racine du site, en /favicon.ico. Les navigateurs le demandent automatiquement ; vous pouvez aussi le déclarer avec une balise link rel="icon".',
      },
    ],
    updated: UPDATED,
  },
  'svg-to-png': {
    title: 'Convertir SVG en PNG — gratuit et privé',
    description:
      'Transformez vos fichiers SVG en PNG avec transparence, en toute sécurité dans le navigateur. Gratuit, sans inscription ni envoi, ZIP par lots.',
    answer:
      'Pour convertir un SVG en PNG, déposez les fichiers SVG sur ImgAlchemy et téléchargez les PNG. La transparence est conservée et la conversion se fait dans votre navigateur.',
    explainer: [
      'Un SVG décrit l’image par des formes et du texte plutôt que par des pixels : il reste net à toutes les tailles. Parfait pour les logos et les icônes sur le web, mais beaucoup d’endroits réclament encore une image matricielle : réseaux sociaux, signatures d’e-mail, logiciels de présentation, boutiques d’applications, éditeurs anciens.',
      'Convertir un SVG en PNG dessine le visuel en pixels à la taille définie dans le SVG, en laissant transparentes les zones transparentes. Le PNG est la bonne cible parce qu’il est sans perte : contours et aplats restent nets, sans les halos que le JPG ajouterait autour.',
      'Par sécurité, le SVG est rendu comme le ferait une balise image : les scripts qu’il contient ne s’exécutent jamais et les images ou polices externes ne sont jamais téléchargées. Conséquence : un SVG qui dépend de polices web chargées ailleurs s’affiche avec une police de remplacement ; vectoriser le texte dans votre logiciel de design évite ce souci. Les fichiers sans taille déclarée sont rendus sur 1024 pixels de large.',
    ],
    faq: [
      {
        q: 'Quelle taille fera le PNG ?',
        a: 'La largeur et la hauteur déclarées dans le SVG. Sans taille déclarée, le rendu fait 1024 pixels de large, proportions respectées.',
      },
      {
        q: 'La conversion SVG vers PNG garde-t-elle le fond transparent ?',
        a: 'Oui. Les zones sans remplissage restent transparentes dans le PNG.',
      },
      {
        q: 'Pourquoi mon texte n’a-t-il pas le même aspect dans le PNG ?',
        a: 'Les polices web externes ne sont pas chargées, par sécurité. Vectorisez le texte dans votre éditeur ou intégrez la police au SVG.',
      },
      {
        q: 'Est-ce sans danger de convertir un fichier SVG ?',
        a: 'Oui. Le SVG est rendu comme une image : aucun script qu’il contient ne s’exécute, et rien n’est envoyé.',
      },
    ],
    updated: UPDATED,
  },
  'gif-to-webp': {
    title: 'Convertir GIF en WebP — gratuit et privé',
    description:
      'Convertissez vos GIF en fichiers WebP plus légers, dans le navigateur. Gratuit, sans inscription ni envoi. Conversion par lots, téléchargement ZIP.',
    answer:
      'Pour convertir un GIF en WebP, déposez les fichiers GIF sur ImgAlchemy et téléchargez les images WebP. C’est gratuit et tout tourne sur votre appareil.',
    explainer: [
      'Le GIF date de 1987. Limité à 256 couleurs par image et peu efficace en compression, il donne des fichiers souvent étonnamment lourds. Le WebP gère des millions de couleurs et la transparence complète, pour un poids généralement bien moindre.',
      'Une animation reste une animation : toutes les images sont converties, avec leur durée et le nombre de boucles de l’original. ImgAlchemy n’enregistre que la partie qui change d’une image à l’autre, et le WebP pèse souvent moitié moins que le GIF. Dans les réglages, vous pouvez changer la vitesse, le nombre de lectures, ou retirer une image sur deux pour alléger encore. Les GIF fixes, comme les vieux logos et boutons, se convertissent tout aussi bien.',
      'Tous les navigateurs actuels affichent le WebP : les images converties peuvent aller directement sur un site. Pour des visuels en aplats avec du texte, activez le mode sans perte dans les réglages pour garder des contours nets.',
      'Les boutons, badges et anciennes bannières en GIF sont de bons candidats : le WebP garde leur aspect, accepte les bords semi-transparents et se charge plus vite sur mobile.',
    ],
    faq: [
      {
        q: 'Le WebP est-il plus léger que le GIF ?',
        a: 'Presque toujours, souvent plusieurs fois plus léger pour une image fixe, avec bien plus de couleurs disponibles.',
      },
      {
        q: 'La conversion GIF vers WebP garde-t-elle l’animation ?',
        a: 'Oui. Toutes les images, leur durée et le nombre de boucles sont conservés, et la carte du fichier indique combien d’images contient le WebP.',
      },
      {
        q: 'Le WebP conserve-t-il la transparence du GIF ?',
        a: 'Oui, et même mieux : le WebP accepte les pixels semi-transparents, quand le GIF ne connaît que la transparence totale.',
      },
      {
        q: 'Puis-je utiliser du WebP à la place du GIF sur mon site ?',
        a: 'Oui, tous les navigateurs actuels affichent le WebP, et des images plus légères accélèrent les pages.',
      },
    ],
    updated: '2026-12-18',
  },
  'webp-to-gif': {
    title: 'Convertir WebP en GIF — gratuit et privé',
    description:
      'Convertissez vos WebP en GIF pour les applis et anciens logiciels qui l’exigent. Gratuit, dans le navigateur, sans envoi. Nombre de couleurs réglable.',
    answer:
      'Pour convertir un WebP en GIF, déposez les fichiers WebP sur ImgAlchemy, sélectionnez GIF et téléchargez le résultat. C’est gratuit et la conversion reste sur votre appareil.',
    explainer: [
      'Le GIF est ancien et limité, mais certains endroits n’acceptent toujours que lui : messageries et forums qui prennent le GIF mais pas le WebP, vieux systèmes de gestion de contenu, newsletters, logiciels antérieurs au WebP. Convertir un WebP en GIF, c’est un choix de compatibilité.',
      'La principale limite est la couleur. Un GIF contient au maximum 256 couleurs : ImgAlchemy construit la meilleure palette possible pour votre image. Les photos peuvent montrer quelques bandes dans les dégradés, tandis que logos, icônes et illustrations en aplats passent sans encombre. Réduisez le nombre de couleurs dans les réglages pour alléger le fichier.',
      'La transparence est conservée, mais le GIF ne connaît que des pixels entièrement transparents ou entièrement opaques : les bords adoucis deviennent nets. Un WebP animé donne un GIF animé, avec les mêmes images et le même rythme, mais en général plus lourd : réduisez les couleurs ou retirez une image sur deux pour l’alléger. Pour des photos à diffuser largement, la conversion WebP vers JPG donne un résultat plus beau et plus léger.',
      'Pour des stickers et des visuels simples à quelques couleurs, le GIF obtenu est souvent léger et identique au WebP.',
    ],
    faq: [
      {
        q: 'Pourquoi mon GIF paraît-il granuleux ?',
        a: 'Le GIF est limité à 256 couleurs. Les photos aux dégradés doux perdent des nuances ; les visuels à peu de couleurs restent identiques.',
      },
      {
        q: 'La conversion WebP vers GIF garde-t-elle l’animation ?',
        a: 'Oui. Un WebP animé donne un GIF animé, avec les mêmes images, le même rythme et le même nombre de boucles.',
      },
      {
        q: 'Comment rendre le GIF plus léger ?',
        a: 'Baissez le nombre de couleurs dans les réglages. 64 ou 128 couleurs suffisent souvent pour des visuels simples.',
      },
      {
        q: 'Le fond transparent est-il conservé ?',
        a: 'Oui, mais le GIF n’a qu’une transparence tout ou rien : les bords semi-transparents deviennent soit pleins, soit transparents.',
      },
    ],
    updated: '2026-12-18',
  },
  'apng-to-gif': {
    title: 'Convertir APNG en GIF — gratuit et privé',
    description:
      'Convertissez vos PNG animés en GIF lisibles partout, avec toutes les images et leur rythme. Gratuit, dans le navigateur, sans envoi, ZIP.',
    answer:
      'Pour convertir un APNG en GIF, déposez les PNG animés sur ImgAlchemy et téléchargez les GIF. Toutes les images sont gardées, c’est gratuit et les fichiers restent sur votre appareil.',
    explainer: [
      'L’APNG est la version animée du PNG. Il affiche des millions de couleurs et une transparence progressive, et tous les navigateurs actuels le lisent. Ailleurs, c’est moins sûr : messageries électroniques, suites bureautiques, anciens téléphones et plusieurs applis de discussion n’en montrent que la première image, figée. Le GIF est l’animation que tout le monde comprend.',
      'ImgAlchemy lit chaque image de l’APNG, avec sa position, sa durée et sa superposition, puis écrit un GIF qui garde le même rythme. Une seule palette de 256 couleurs au plus est choisie pour toute l’animation : les teintes ne scintillent pas d’une image à l’autre, et le tramage suggère les nuances manquantes.',
      'Deux choses changent. Les pixels semi-transparents deviennent transparents ou opaques, car le GIF ne connaît rien entre les deux, et une animation avec des photos ou des dégradés peut s’alourdir. Pour l’alléger, baissez le nombre de couleurs, retirez une image sur deux ou fixez un poids maximum sur la page Optimiser un GIF.',
      'Autocollants animés, captures d’écran enregistrées en APNG, indicateurs de chargement et émojis exportés d’un outil de design sont les cas habituels. Un PNG ordinaire, sans animation, fonctionne aussi et donne un GIF fixe.',
    ],
    faq: [
      {
        q: 'Quelle est la différence entre APNG et GIF ?',
        a: 'L’APNG offre des millions de couleurs et une transparence progressive, le GIF 256 couleurs et une transparence tout ou rien. Mais le GIF est compris par bien plus d’applications.',
      },
      {
        q: 'Comment savoir si mon PNG est animé ?',
        a: 'Ouvrez-le dans un navigateur : un APNG bouge. Après la conversion, la carte du fichier indique aussi le nombre d’images conservées.',
      },
      {
        q: 'Le GIF sera-t-il plus lourd que l’APNG ?',
        a: 'Parfois, surtout avec des photos et des dégradés. Les dessins en aplats, avec peu de couleurs, deviennent souvent plus légers.',
      },
      {
        q: 'La vitesse de l’animation est-elle gardée ?',
        a: 'Oui, image par image. Vous pouvez aussi la ralentir ou l’accélérer, de ×0,5 à ×2, dans les réglages.',
      },
    ],
    updated: '2026-12-18',
  },
  'jfif-to-jpg': {
    title: 'Convertir JFIF en JPG — gratuit et privé',
    description:
      'Transformez vos fichiers .jfif en images .jpg standard, directement dans le navigateur. Gratuit, sans envoi, téléchargement ZIP par lots.',
    answer:
      'Pour convertir un JFIF en JPG, déposez les fichiers .jfif sur ImgAlchemy et téléchargez-les en .jpg. C’est gratuit, instantané, et les images ne quittent jamais votre appareil.',
    explainer: [
      'Un fichier .jfif est un JPEG. Le JFIF, JPEG File Interchange Format, est la manière standard de stocker les images JPEG depuis le début des années 1990 ; l’extension .jfif apparaît surtout quand Windows enregistre une image depuis un navigateur, à cause d’un réglage du registre qui associe ce type d’image à cette extension.',
      'L’image elle-même est intacte, mais certains formulaires d’envoi, applications et services en ligne vérifient l’extension et refusent tout ce qui n’est pas .jpg ou .jpeg. Une conversion rapide de JFIF en JPG suffit alors souvent.',
      'ImgAlchemy lit le fichier d’après son contenu, pas son nom : il le reconnaît comme un JPEG et écrit un .jpg standard. Gardez une qualité élevée dans les réglages pour éviter tout changement visible ; les métadonnées de localisation sont retirées par défaut. Si vous n’avez qu’un fichier et qu’il est fiable, renommer .jfif en .jpg fonctionne aussi.',
      'La conversion fait aussi le ménage : un nom en .jpg propre, l’orientation appliquée aux pixels et aucune métadonnée cachée qui voyage avec la photo.',
    ],
    faq: [
      {
        q: 'Qu’est-ce qu’un fichier JFIF ?',
        a: 'Une image JPEG avec l’extension .jfif. Le JFIF est le format de fichier qui se cache derrière la plupart des images JPEG.',
      },
      {
        q: 'Peut-on simplement renommer .jfif en .jpg ?',
        a: 'En général oui, puisque c’est le même format. La conversion est plus sûre quand vous avez beaucoup de fichiers ou voulez retirer les métadonnées.',
      },
      {
        q: 'Pourquoi Windows enregistre-t-il les images en JFIF ?',
        a: 'Sur certains systèmes, un réglage du registre associe le type JPEG à l’extension .jfif : les navigateurs l’utilisent alors à l’enregistrement.',
      },
      {
        q: 'La conversion JFIF vers JPG baisse-t-elle la qualité ?',
        a: 'L’image est réencodée ; à la qualité 82 par défaut, le changement est invisible, et des réglages plus élevés la gardent encore plus fidèle.',
      },
    ],
    updated: UPDATED,
  },
  'tiff-to-jpg': {
    title: 'Convertir TIFF en JPG — gratuit et privé',
    description:
      'Convertissez vos scans et photos TIFF volumineux en JPG légers dans le navigateur. Gratuit, sans envoi, avis multipage, ZIP pour les lots.',
    answer:
      'Pour convertir un TIFF en JPG, déposez les fichiers TIFF sur ImgAlchemy et téléchargez les JPG. C’est gratuit et la conversion tourne sur votre appareil.',
    explainer: [
      'Le TIFF existe depuis 1986 et reste le format des scanners, de la photo professionnelle et de l’imprimerie. Il peut stocker les images sans perte et en haute profondeur de couleur, ce qui rend les fichiers lourds : une seule page scannée ou une photo peut peser des dizaines de mégaoctets.',
      'Pour partager, envoyer par mail ou publier sur le web, ces fichiers sont peu pratiques, et beaucoup de navigateurs et de téléphones ne savent même pas afficher un TIFF. Le passage en JPG réduit fortement le poids tout en gardant une qualité largement suffisante à l’écran et pour des tirages courants.',
      'ImgAlchemy lit les TIFF non compressés, LZW et Deflate avec son propre décodeur : cela fonctionne dans tous les navigateurs. Un TIFF peut contenir plusieurs pages, comme un scan multipage ; pour l’instant, la première page est convertie et la carte du fichier indique combien de pages il comptait. Conservez vos TIFF d’origine pour l’archivage et l’impression professionnelle.',
      'Exemple typique : une série de documents ou de négatifs scannés. Une fois en JPG, un album entier devient assez léger pour partir par mail ou sur un service photo.',
    ],
    faq: [
      {
        q: 'Pourquoi les fichiers TIFF sont-ils si lourds ?',
        a: 'Ils stockent généralement l’image sans perte, parfois en 16 bits par canal : chaque détail est conservé, au prix d’un poids élevé.',
      },
      {
        q: 'Peut-on convertir un TIFF multipage en JPG ?',
        a: 'Pour l’instant, la première page est convertie, et la carte affiche le nombre de pages du fichier.',
      },
      {
        q: 'Le JPG suffit-il à la place du TIFF ?',
        a: 'Pour l’écran, le mail et la plupart des tirages, oui en haute qualité. Pour l’archivage et l’impression professionnelle, gardez le TIFF.',
      },
      {
        q: 'Faut-il Photoshop pour ouvrir un TIFF ?',
        a: 'Non. Cette page convertit le TIFF dans n’importe quel navigateur, et le JPG s’ouvre partout.',
      },
    ],
    updated: UPDATED,
  },
  'bmp-to-jpg': {
    title: 'Convertir BMP en JPG — gratuit et privé',
    description:
      'Allégez vos images BMP en les convertissant en JPG dans le navigateur. Gratuit, illimité, sans envoi, téléchargement ZIP par lots.',
    answer:
      'Pour convertir un BMP en JPG, déposez les fichiers BMP sur ImgAlchemy et téléchargez les JPG. C’est gratuit, illimité, et tout se passe sur votre appareil.',
    explainer: [
      'Le BMP est le format bitmap de Windows. Il stocke en général chaque pixel sans aucune compression, ce qui explique qu’un BMP pèse souvent dix fois plus que la même image en JPG. De vieux logiciels, des captures d’anciens systèmes et certains outils industriels ou scientifiques produisent encore des BMP.',
      'Les convertir en JPG les rend assez légers pour le mail, l’envoi en ligne et le stockage, et lisibles par n’importe quel téléphone ou site. Pour les photos et les scans, la perte de qualité est invisible aux réglages habituels.',
      'Pour les captures d’écran, les schémas et les images avec du texte, le PNG est souvent une meilleure cible que le JPG : il est sans perte, reste bien plus léger que le BMP et garde les lettres nettes. Les deux conversions se font entièrement dans votre navigateur.',
      'Captures d’anciennes versions de Windows, images exportées par des appareils de mesure, photos des premiers appareils numériques : ce sont des exemples typiques. Le BMP étant très simple, votre navigateur le décode directement ; même les gros lots se convertissent vite, sans envoi, et vous récupérez tous les résultats dans un seul ZIP.',
    ],
    faq: [
      {
        q: 'De combien un JPG est-il plus léger qu’un BMP ?',
        a: 'Souvent 10 à 20 fois plus léger pour une photo, car le BMP n’est généralement pas compressé.',
      },
      {
        q: 'Faut-il convertir un BMP en JPG ou en PNG ?',
        a: 'En JPG pour les photos, en PNG pour les captures, le texte et les visuels qui doivent rester nets.',
      },
      {
        q: 'La conversion BMP vers JPG fait-elle perdre de la qualité ?',
        a: 'Un peu, le JPG étant un format avec perte ; à partir de la qualité 82, cela ne se voit pas à l’écran.',
      },
      {
        q: 'Le BMP est-il encore utilisé ?',
        a: 'Rarement pour les photos, mais il reste courant dans les anciens logiciels Windows, les systèmes embarqués et certains outils scientifiques.',
      },
    ],
    updated: UPDATED,
  },
  'raw-to-jpg': {
    title: 'Convertir RAW en JPG — gratuit',
    description:
      'Convertissez vos fichiers RAW d’appareil photo (NEF, CR2, ARW, DNG…) en JPG gratuitement. Traités sur notre serveur sécurisé, supprimés sous 1 h.',
    answer:
      'Pour convertir un RAW en JPG, déposez vos fichiers d’appareil photo sur ImgAlchemy, acceptez l’utilisation de notre serveur sécurisé et téléchargez les JPG. C’est gratuit, et les fichiers sont supprimés sous une heure.',
    explainer: [
      'Un fichier RAW contient ce que le capteur a enregistré, avant tout traitement : NEF chez Nikon, CR2 et CR3 chez Canon, ARW chez Sony, RAF chez Fujifilm, RW2 chez Panasonic, ORF chez Olympus, et le DNG d’Adobe. Ils renferment bien plus d’informations qu’un JPG, ce qui est précieux pour corriger l’exposition et la balance des blancs, mais ils sont lourds et nécessitent un logiciel dédié.',
      'Les navigateurs ne savent pas lire les RAW : cette conversion se fait donc sur notre serveur avec LibRaw, la bibliothèque open source qui équipe de nombreux outils RAW. Elle applique la balance des blancs choisie par votre appareil et produit une image sRGB standard, que nous enregistrons ensuite en JPG. Le résultat se rapproche de la photo vue sur l’écran de l’appareil, prête à être partagée.',
      'Il s’agit d’un développement rapide, pas d’un remplacement d’un vrai logiciel de développement RAW : pas de réglage manuel de l’exposition ni d’étalonnage. Nous demandons toujours votre accord avant l’envoi ; les fichiers sont supprimés sous une heure, la limite gratuite est de 20 conversions cloud par jour, et chaque fichier peut peser jusqu’à 50 Mo.',
    ],
    faq: [
      {
        q: 'Quels formats RAW puis-je convertir ?',
        a: 'NEF, NRW, CR2, CR3, ARW, DNG, ORF, RAF, RW2 et les autres formats pris en charge par LibRaw.',
      },
      {
        q: 'Pourquoi les fichiers RAW passent-ils par un serveur ?',
        a: 'Les navigateurs ne savent pas décoder les RAW d’appareil photo : nous utilisons LibRaw sur notre serveur sécurisé, et les fichiers sont supprimés sous une heure.',
      },
      {
        q: 'Le JPG ressemblera-t-il au JPG de mon appareil ?',
        a: 'De près, puisque la balance des blancs de l’appareil est utilisée, mais les boîtiers appliquent leurs propres styles d’image, que LibRaw ne reproduit pas à l’identique.',
      },
      {
        q: 'Y a-t-il une limite ?',
        a: 'Jusqu’à 50 Mo par fichier et 20 conversions cloud par jour, gratuitement. Les formats convertis par votre navigateur sont illimités.',
      },
    ],
    updated: UPDATED,
  },
  'nef-to-jpg': {
    title: 'Convertir NEF en JPG — RAW Nikon gratuit',
    description:
      'Convertissez vos photos RAW Nikon NEF en JPG gratuitement. Traitées sur notre serveur sécurisé avec LibRaw, supprimées sous une heure.',
    answer:
      'Pour convertir un NEF en JPG, déposez vos fichiers RAW Nikon sur ImgAlchemy, acceptez l’utilisation de notre serveur sécurisé et téléchargez les JPG. C’est gratuit et les fichiers sont supprimés sous une heure.',
    explainer: [
      'Le NEF, pour Nikon Electronic Format, est le format RAW des appareils Nikon, des reflex d’entrée de gamme aux hybrides de la série Z. Un NEF conserve toutes les données captées par le capteur, généralement sur 12 ou 14 bits par canal, ainsi que les réglages de prise de vue. Cette souplesse est précieuse en retouche, mais les NEF sont lourds et la plupart des téléphones, sites et logiciels de bureautique ne les ouvrent pas.',
      'Convertir un NEF en JPG vous donne une copie légère et universelle, à partager, publier ou envoyer à quelqu’un qui n’a pas de logiciel RAW. Notre serveur développe le fichier avec LibRaw, en reprenant la balance des blancs enregistrée par l’appareil, puis enregistre un JPG sRGB standard.',
      'Comme les navigateurs ne lisent pas le NEF, nous demandons votre accord avant l’envoi ; les fichiers sont supprimés sous une heure. Gardez vos NEF d’origine : ils restent la meilleure base pour une retouche sérieuse dans Nikon NX Studio, Lightroom ou darktable.',
    ],
    faq: [
      {
        q: 'Comment ouvrir un fichier NEF sans logiciel Nikon ?',
        a: 'Convertissez-le en JPG ici, ou utilisez un logiciel RAW comme darktable, RawTherapee ou Lightroom.',
      },
      {
        q: 'La conversion NEF vers JPG fait-elle perdre de la qualité ?',
        a: 'Le JPG contient moins de données que le NEF : gardez l’original pour la retouche. Pour regarder et partager, le JPG convient très bien.',
      },
      {
        q: 'Les NEF des hybrides Nikon Z sont-ils pris en charge ?',
        a: 'Oui, tant que LibRaw connaît le modèle, ce qui couvre les boîtiers Nikon actuels.',
      },
      {
        q: 'Mes fichiers NEF restent-ils sur votre serveur ?',
        a: 'Non. Ils sont convertis tout de suite et supprimés sous une heure ; vous pouvez aussi les effacer immédiatement.',
      },
    ],
    updated: UPDATED,
  },
  'cr2-to-jpg': {
    title: 'Convertir CR2 en JPG — RAW Canon gratuit',
    description:
      'Convertissez vos photos RAW Canon CR2 en JPG gratuitement, sur notre serveur sécurisé avec LibRaw. Fichiers supprimés sous 1 h, sans inscription.',
    answer:
      'Pour convertir un CR2 en JPG, déposez vos fichiers RAW Canon sur ImgAlchemy, acceptez l’utilisation de notre serveur sécurisé et téléchargez les JPG. C’est gratuit et rien n’est conservé plus d’une heure.',
    explainer: [
      'Le CR2 est le format RAW utilisé par Canon pendant plus de dix ans, à peu près de 2004 à 2018, sur des boîtiers EOS comme les 5D, 6D, 7D et la gamme grand public. Les modèles récents enregistrent en CR3. Comme tout RAW, un CR2 contient les données brutes du capteur : une grande marge de retouche, mais un fichier que la plupart des applications courantes n’ouvrent pas.',
      'La conversion CR2 vers JPG produit une photo prête à partager, avec la balance des blancs enregistrée par votre appareil. Le développement est assuré par LibRaw sur notre serveur sécurisé, car aucun navigateur ne sait décoder le CR2. Vous obtenez un JPG sRGB standard, à la qualité de votre choix.',
      'Si vous avez toute une série de CR2, déposez-les d’un coup : ils sont traités les uns après les autres et vous pouvez tout télécharger dans un ZIP. L’usage gratuit comprend 20 conversions cloud par jour et des fichiers jusqu’à 50 Mo. Les fichiers CR3 sont pris en charge de la même façon.',
    ],
    faq: [
      {
        q: 'Quelle différence entre CR2 et CR3 ?',
        a: 'Le CR3 est le format RAW plus récent de Canon, utilisé depuis 2018, avec des fichiers plus compacts. Les deux se convertissent en JPG ici.',
      },
      {
        q: 'Peut-on convertir un CR2 en JPG sur un téléphone ?',
        a: 'Oui. Le téléphone envoie le fichier à notre serveur, qui le développe et renvoie le JPG.',
      },
      {
        q: 'Pourquoi le JPG paraît-il plus terne que sur mon appareil ?',
        a: 'Les boîtiers appliquent des styles d’image à leurs propres JPG. Notre développement est neutre, avec la balance des blancs de l’appareil.',
      },
      {
        q: 'Combien de temps les fichiers CR2 sont-ils conservés ?',
        a: 'Ils sont supprimés sous une heure, et vous pouvez les effacer vous-même dès le téléchargement terminé.',
      },
    ],
    updated: UPDATED,
  },
  'dng-to-jpg': {
    title: 'Convertir DNG en JPG — gratuit et privé',
    description:
      'Convertissez gratuitement vos photos RAW DNG de smartphone ou d’appareil photo en JPG. Traitées sur notre serveur sécurisé, supprimées sous 1 h.',
    answer:
      'Pour convertir un DNG en JPG, déposez les fichiers DNG sur ImgAlchemy, acceptez l’utilisation de notre serveur sécurisé et téléchargez les JPG. C’est gratuit et les fichiers sont supprimés sous une heure.',
    explainer: [
      'Le DNG, ou Digital Negative, est un format RAW ouvert publié par Adobe en 2004. Certains appareils, comme des Leica et des Pentax, l’enregistrent directement, les smartphones l’utilisent pour leurs modes pro ou RAW, y compris Apple ProRAW sur iPhone, et des photographes y convertissent leurs autres RAW pour l’archivage.',
      'Techniquement, un DNG repose sur le TIFF, mais l’image qu’il contient reste une donnée brute du capteur, à développer. C’est pourquoi navigateurs et applications ne l’affichent pas, et pourquoi nous le développons sur notre serveur sécurisé avec LibRaw, en reprenant la balance des blancs de l’appareil, avant d’enregistrer un JPG standard.',
      'Les DNG de téléphone peuvent être lourds, souvent 20 à 40 Mo ; notre limite cloud gratuite est de 50 Mo par fichier et 20 conversions par jour. Nous demandons toujours votre accord avant l’envoi, et les fichiers sont supprimés sous une heure. Gardez le DNG si vous comptez retoucher la photo plus tard.',
      'Le résultat est un JPG sRGB standard, prêt pour n’importe quel téléphone, site ou laboratoire photo.',
    ],
    faq: [
      {
        q: 'Comment ouvrir un fichier DNG ?',
        a: 'Convertissez-le en JPG ici, ou utilisez un logiciel RAW comme Lightroom, darktable ou l’app Photos des Mac récents.',
      },
      {
        q: 'Peut-on convertir un DNG ProRAW d’iPhone en JPG ?',
        a: 'Oui. Déposez le DNG ici : il est développé sur notre serveur sécurisé et vous revient en JPG.',
      },
      {
        q: 'Pourquoi mon fichier DNG est-il si lourd ?',
        a: 'Il contient les données brutes du capteur en haute profondeur, parfois avec des données de traitement en plus : il pèse donc bien plus qu’un JPG.',
      },
      {
        q: 'Convertir un DNG en JPG, est-ce sûr ?',
        a: 'Les fichiers ne sont envoyés qu’avec votre accord, convertis aussitôt et supprimés sous une heure. La localisation est retirée par défaut.',
      },
    ],
    updated: UPDATED,
  },
  'psd-to-png': {
    title: 'Convertir PSD en PNG — gratuit et privé',
    description:
      'Transformez vos fichiers Photoshop PSD en images PNG sans Photoshop. Gratuit, sur notre serveur sécurisé, fichiers supprimés sous une heure.',
    answer:
      'Pour convertir un PSD en PNG, déposez les fichiers PSD sur ImgAlchemy, acceptez l’utilisation de notre serveur sécurisé et téléchargez les PNG. C’est gratuit et les fichiers sont supprimés sous une heure.',
    explainer: [
      'Le PSD est le format de travail d’Adobe Photoshop. Il range séparément les calques, masques, calques de réglage et textes : c’est ce qui le rend modifiable, et c’est aussi pourquoi un navigateur ou la plupart des visionneuses ne peuvent pas l’ouvrir.',
      'Heureusement, Photoshop enregistre dans chaque PSD une image composite aplatie quand l’option « Optimiser la compatibilité » est active, ce qui est le cas par défaut. ImgAlchemy lit ce composite avec ImageMagick sur notre serveur sécurisé et l’enregistre en PNG, transparence comprise. Vous obtenez exactement l’aspect du document lors de son dernier enregistrement.',
      'Les calques ne sont pas exportés séparément, et si un PSD a été enregistré sans l’option de compatibilité, le composite peut manquer ; il suffit de le réenregistrer avec l’option activée. Comme le PSD exige un serveur, nous demandons votre accord avant l’envoi ; les fichiers sont supprimés sous une heure, avec 20 conversions cloud gratuites par jour et jusqu’à 50 Mo par fichier.',
      'Pratique pour montrer une maquette à un client ou à un collègue qui n’utilise pas Photoshop.',
    ],
    faq: [
      {
        q: 'Comment ouvrir un fichier PSD sans Photoshop ?',
        a: 'Convertissez-le en PNG ici pour voir et partager l’image. Pour modifier les calques, utilisez un éditeur comme Photopea, GIMP ou Affinity Photo.',
      },
      {
        q: 'La conversion PSD vers PNG garde-t-elle la transparence ?',
        a: 'Oui. Les zones transparentes du document restent transparentes dans le PNG.',
      },
      {
        q: 'Peut-on exporter chaque calque en PNG ?',
        a: 'Pas ici : nous exportons l’image aplatie. Utilisez un éditeur pour exporter les calques un par un.',
      },
      {
        q: 'Pourquoi mon PSD converti a-t-il un aspect différent ?',
        a: 'Le composite est stocké à l’enregistrement. Si le PSD a été enregistré sans « Optimiser la compatibilité », réenregistrez-le avec cette option.',
      },
    ],
    updated: UPDATED,
  },
  'pdf-to-jpg': {
    title: 'PDF en JPG',
    description:
      'Convertissez les pages du PDF en images JPG dans votre navigateur. Choisissez la résolution et la couleur du fond.',
    answer:
      'Convertissez les pages du PDF en images JPG dans votre navigateur. Choisissez la résolution et la couleur du fond.',
    explainer: [
      'Le JPG convient aux pages de photos et limite leur poids. Laissez le champ vide pour convertir tout le PDF en JPG ou saisissez 1-3,5 pour obtenir les trois premières pages et la cinquième. Le nom de chaque image JPG reprend le numéro de la page dans le document original, même si vous sautez un chapitre.',
      'Commencez à 150 DPI pour lire le fichier JPG sur un écran. Choisissez 72 DPI pour une vignette et 300 DPI pour imprimer des détails fins. Doubler la résolution multiplie par quatre le nombre de pixels. Essayez une page avant de convertir tout un rapport en JPG.',
      'Téléchargez les fichiers JPG séparément ou récupérez le ZIP une fois la conversion terminée. Ouvrez une image à sa taille réelle pour vérifier le fond et la lisibilité des petites lettres avant de partager le reste des images JPG. Votre navigateur crée les images JPG localement. Déverrouillez les PDF protégés au préalable.',
    ],
    faq: [
      {
        q: 'Quelles pages seront converties en JPG ?',
        a: 'Laissez le champ vide pour convertir tout le PDF en JPG ou saisissez 1-3,5 pour obtenir les trois premières pages et la cinquième.',
      },
      {
        q: 'Quelle résolution choisir pour le format JPG ?',
        a: 'Commencez à 150 DPI pour lire le fichier JPG sur un écran.',
      },
      {
        q: 'Comment récupérer plusieurs images JPG ?',
        a: 'Téléchargez les fichiers JPG séparément ou récupérez le ZIP une fois la conversion terminée.',
      },
      {
        q: 'Faut-il envoyer le PDF pour obtenir un JPG ?',
        a: 'Votre navigateur crée les images JPG localement.',
      },
    ],
    updated: '2026-12-18',
  },
  'pdf-to-png': {
    title: 'PDF en PNG',
    description:
      'Convertissez les pages du PDF en images PNG dans votre navigateur. Choisissez la résolution et la couleur du fond.',
    answer:
      'Convertissez les pages du PDF en images PNG dans votre navigateur. Choisissez la résolution et la couleur du fond.',
    explainer: [
      'Le PNG conserve les contours nets des caractères et des dessins. Laissez le champ vide pour convertir tout le PDF en PNG ou saisissez 1-3,5 pour obtenir les trois premières pages et la cinquième. Le nom de chaque image PNG reprend le numéro de la page dans le document original, même si vous sautez un chapitre.',
      'Commencez à 150 DPI pour lire le fichier PNG sur un écran. Choisissez 72 DPI pour une vignette et 300 DPI pour imprimer des détails fins. Doubler la résolution multiplie par quatre le nombre de pixels. Essayez une page avant de convertir tout un rapport en PNG.',
      'Téléchargez les fichiers PNG séparément ou récupérez le ZIP une fois la conversion terminée. Ouvrez une image à sa taille réelle pour vérifier le fond et la lisibilité des petites lettres avant de partager le reste des images PNG. Votre navigateur crée les images PNG localement. Déverrouillez les PDF protégés au préalable.',
    ],
    faq: [
      {
        q: 'Quelles pages seront converties en PNG ?',
        a: 'Laissez le champ vide pour convertir tout le PDF en PNG ou saisissez 1-3,5 pour obtenir les trois premières pages et la cinquième.',
      },
      {
        q: 'Quelle résolution choisir pour le format PNG ?',
        a: 'Commencez à 150 DPI pour lire le fichier PNG sur un écran.',
      },
      {
        q: 'Comment récupérer plusieurs images PNG ?',
        a: 'Téléchargez les fichiers PNG séparément ou récupérez le ZIP une fois la conversion terminée.',
      },
      {
        q: 'Faut-il envoyer le PDF pour obtenir un PNG ?',
        a: 'Votre navigateur crée les images PNG localement.',
      },
    ],
    updated: '2026-12-18',
  },
  'jxl-to-jpg': {
    title: 'Convertir JPEG XL en JPG — gratuit et privé',
    description:
      'Convertissez vos images JPEG XL (.jxl) en JPG dans le navigateur pour les ouvrir partout. Gratuit, sans envoi, téléchargement ZIP par lots.',
    answer:
      'Pour convertir un JXL en JPG, déposez les fichiers .jxl sur ImgAlchemy et téléchargez les JPG. C’est gratuit et le décodage se fait dans votre navigateur.',
    explainer: [
      'Le JPEG XL est un format d’image moderne normalisé en 2022. Très efficace en compression, il gère les larges gamuts, la haute profondeur de couleur et la transparence, et peut même recompresser sans perte des JPEG existants pour les alléger d’environ 20 %. Safari 17 l’affiche, et certains appareils photo et éditeurs l’enregistrent désormais.',
      'Ailleurs, la prise en charge reste maigre : Chrome et Edge n’affichent pas le JPEG XL, et beaucoup d’applications et de formulaires refusent les fichiers .jxl. Le convertir en JPG vous donne un fichier que tout le monde peut ouvrir.',
      'Notre convertisseur utilise le décodeur de votre navigateur s’il en possède un ; sinon, il télécharge une fois un décodeur JPEG XL, lors de votre première conversion d’un fichier .jxl. Il est plus volumineux que nos autres codecs : la première conversion peut prendre un instant sur une connexion lente, mais la conversion elle-même a lieu sur votre appareil. Les zones transparentes sont remplies de blanc, ou de la couleur choisie dans les réglages.',
      'Une fois converti, le JPG se partage, s’imprime ou se dépose partout, et vous gardez l’original en JPEG XL.',
    ],
    faq: [
      {
        q: 'Qu’est-ce qu’un fichier JXL ?',
        a: 'Une image JPEG XL, un format moderne qui compresse mieux que le JPEG et gère le HDR et la transparence.',
      },
      {
        q: 'Pourquoi Chrome n’ouvre-t-il pas les images JXL ?',
        a: 'Chrome a retiré sa prise en charge expérimentale du JPEG XL. Safari l’affiche ; pour les autres navigateurs, convertissez en JPG.',
      },
      {
        q: 'La conversion JXL vers JPG fait-elle perdre de la qualité ?',
        a: 'Le JPG est une copie avec perte, mais à la qualité par défaut la différence ne se voit pas à l’écran.',
      },
      {
        q: 'Le fichier JXL est-il envoyé sur un serveur ?',
        a: 'Non, le JPEG XL est décodé et le JPG écrit dans votre navigateur.',
      },
    ],
    updated: UPDATED,
  },
  'jpg-to-jxl': {
    title: 'Convertir JPG en JPEG XL — gratuit',
    description:
      'Convertissez vos photos JPG en JPEG XL pour des fichiers plus légers et modernes. Gratuit, encodé sur notre serveur sécurisé, supprimé sous 1 h.',
    answer:
      'Pour convertir un JPG en JPEG XL, déposez vos photos sur ImgAlchemy, acceptez l’utilisation de notre serveur sécurisé et téléchargez les fichiers .jxl. C’est gratuit et les fichiers sont supprimés sous une heure.',
    explainer: [
      'Le JPEG XL a été conçu comme le successeur à long terme du JPEG. Il donne des fichiers plus légers à qualité égale, garde davantage de détails dans les hautes lumières et les ombres, et gère le HDR, les larges gamuts et la transparence. Photographes et archivistes l’apprécient pour son efficacité et son absence de redevances.',
      'Encoder du JPEG XL demande de la puissance de calcul et un encodeur volumineux : ImgAlchemy le fait donc sur notre serveur sécurisé plutôt que de le faire télécharger à votre navigateur. Nous demandons votre accord avant l’envoi, encodons la photo avec la qualité et l’effort définis dans les réglages, puis supprimons les fichiers sous une heure.',
      'Avant de publier des images JPEG XL, vérifiez où elles seront vues : Safari les affiche, Chrome et Edge non pour le moment, si bien qu’un site a encore besoin d’un repli JPG, WebP ou AVIF. Pour la performance web aujourd’hui, les conversions JPG vers AVIF ou JPG vers WebP sont plus sûres ; le JPEG XL brille pour l’archivage et les chaînes de travail qui le gèrent.',
      'Vos JPG d’origine restent intacts sur votre appareil ; seules des copies partent vers le serveur.',
    ],
    faq: [
      {
        q: 'Le JPEG XL est-il meilleur que le JPG ?',
        a: 'Oui en compression et en fonctionnalités : fichiers plus légers, HDR et transparence. Le JPG reste gagnant en compatibilité.',
      },
      {
        q: 'Quels navigateurs prennent en charge le JPEG XL ?',
        a: 'Safari 17 et versions suivantes. Chrome et Edge ne l’affichent pas pour le moment.',
      },
      {
        q: 'Pourquoi la conversion JPG vers JXL se fait-elle sur un serveur ?',
        a: 'L’encodeur JPEG XL est trop lourd pour être téléchargé dans chaque navigateur : nous le faisons tourner sur notre serveur sécurisé et supprimons les fichiers sous une heure.',
      },
      {
        q: 'Faut-il convertir ma photothèque en JPEG XL ?',
        a: 'Cela peut faire gagner de la place, mais gardez les JPG d’origine tant que vos logiciels habituels ne lisent pas le JPEG XL.',
      },
    ],
    updated: UPDATED,
  },
  'svg-to-jpg': {
    title: 'Convertir SVG en JPG — gratuit et privé',
    description:
      'Transformez logos et dessins SVG en images JPG dans le navigateur, sur fond blanc ou de la couleur de votre choix. Gratuit, sans inscription.',
    answer:
      'Pour convertir un SVG en JPG, déposez les fichiers SVG sur ImgAlchemy et téléchargez les JPG. Les zones transparentes reçoivent un fond blanc, et rien ne quitte votre navigateur.',
    explainer: [
      'Le SVG est un format vectoriel : il décrit des formes, des traits et du texte plutôt que des pixels, si bien qu’un logo ou un graphique reste net à toutes les tailles. Beaucoup d’endroits le refusent pourtant. Formulaires en ligne, places de marché, imprimeurs, documents bureautiques et messageries n’acceptent souvent que des images classiques, et le JPG est celle qu’ils prennent tous.',
      'Convertir un SVG en JPG dessine l’image en pixels à la taille indiquée dans le fichier, ou sur 1024 pixels de large quand le SVG n’en précise aucune. Le JPG ne gère pas la transparence : les zones transparentes sont remplies d’une couleur de fond, blanche par défaut ou celle que vous choisissez dans les réglages. Pour garder la transparence, convertissez plutôt le SVG en PNG.',
      'Le fichier est dessiné comme le ferait une balise image : les scripts du SVG ne s’exécutent jamais et rien n’est téléchargé depuis Internet. Un texte composé avec une police web chargée ailleurs s’affiche avec une police système ; vectoriser le texte dans votre logiciel de création avant l’export évite la surprise.',
      'Cas typique : un logo d’entreprise livré en SVG qui doit entrer dans une présentation, un devis ou une signature d’e-mail qui n’accepte que le JPG.',
    ],
    faq: [
      {
        q: 'Pourquoi mon SVG a-t-il un fond blanc en JPG ?',
        a: 'Le JPG ne sait pas stocker la transparence, il faut donc une couleur pour les zones vides. Le blanc est utilisé par défaut ; choisissez une autre couleur de fond dans les réglages, ou convertissez en PNG pour garder la transparence.',
      },
      {
        q: 'Quelle résolution aura le JPG ?',
        a: 'La largeur et la hauteur écrites dans le SVG. Si le fichier n’en déclare aucune, il est rendu sur 1024 pixels de large en gardant ses proportions.',
      },
      {
        q: 'JPG ou PNG, lequel choisir pour un logo SVG ?',
        a: 'Le PNG garde les aplats nets et gère la transparence : il convient mieux aux logos. Choisissez le JPG quand le site où vous l’envoyez n’accepte que ce format, et montez la qualité pour limiter les défauts autour des contours.',
      },
      {
        q: 'Puis-je convertir plusieurs icônes SVG en JPG d’un coup ?',
        a: 'Oui. Déposez-les toutes, ou un dossier entier, puis téléchargez les JPG un par un ou ensemble dans un ZIP.',
      },
    ],
    updated: '2026-12-05',
  },
  'gif-to-png': {
    title: 'Convertir GIF en PNG — gratuit et privé',
    description:
      'Convertissez vos images GIF en PNG sans perte dans le navigateur, transparence conservée. Gratuit, sans inscription, sans envoi, ZIP par lots.',
    answer:
      'Pour convertir un GIF en PNG, déposez les fichiers GIF sur ImgAlchemy et téléchargez les PNG. La conversion est sans perte et se fait sur votre appareil.',
    explainer: [
      'Le GIF et le PNG sont tous deux sans perte, mais le PNG a justement été conçu dans les années 1990 pour remplacer le GIF. Il n’est pas limité à 256 couleurs, il gère des contours semi-transparents et les logiciels de retouche, suites bureautiques et outils de création le prennent bien mieux en charge.',
      'Convertir un GIF en PNG conserve chaque pixel tel quel : aucune qualité n’est perdue et les zones transparentes le restent. C’est la bonne solution pour retoucher un vieux visuel GIF, l’insérer dans un document ou le réutiliser comme sticker ou incrustation. Le PNG est souvent un peu plus léger, car sa compression est plus efficace.',
      'Un GIF animé devient un PNG animé, aussi appelé APNG : mêmes images, même rythme, et tous les navigateurs le lisent. Les applications qui ne connaissent pas l’APNG affichent la première image comme un PNG ordinaire. Pour extraire volontairement une image fixe d’une animation, convertissez le GIF en JPG : seule sa première image est utilisée.',
      'Anciens boutons de sites web, cliparts et schémas enregistrés en GIF sont les candidats typiques : en PNG, ils s’ouvrent partout et se retouchent sans rien perdre.',
    ],
    faq: [
      {
        q: 'La conversion de GIF en PNG est-elle sans perte ?',
        a: 'Oui. Les deux formats sont sans perte : chaque pixel de l’image est conservé à l’identique.',
      },
      {
        q: 'Que devient un GIF animé converti en PNG ?',
        a: 'Il reste animé : le résultat est un APNG avec toutes ses images. Les applications sans prise en charge de l’APNG montrent simplement la première.',
      },
      {
        q: 'Le PNG garde-t-il le fond transparent de mon GIF ?',
        a: 'Oui. Les pixels transparents le restent, et le PNG pourrait même stocker des contours semi-transparents plus doux.',
      },
      {
        q: 'Pourquoi le PNG est-il meilleur que le GIF pour la retouche ?',
        a: 'Le PNG n’a pas de limite de 256 couleurs et tous les logiciels le lisent : vous pouvez retoucher, recolorer et réenregistrer l’image sans perte.',
      },
    ],
    updated: '2026-12-18',
  },
  'ico-to-png': {
    title: 'Convertir ICO en PNG — gratuit et privé',
    description:
      'Extrayez une image PNG d’une icône ICO ou d’un favicon dans le navigateur, transparence conservée. Gratuit, sans inscription, sans envoi.',
    answer:
      'Pour convertir un ICO en PNG, déposez les fichiers ICO sur ImgAlchemy et téléchargez les PNG. La transparence est conservée et la conversion se fait sur votre appareil.',
    explainer: [
      'L’ICO est le format d’icône de Windows et celui du fichier favicon.ico des sites web. Un fichier ICO contient en général la même icône en plusieurs tailles, de 16 à 256 pixels, pour que chaque endroit où elle apparaît choisisse la version la plus nette. En dehors des icônes, le format est pourtant mal pris en charge : logiciels de retouche, de présentation et de création le refusent souvent.',
      'Convertir un ICO en PNG transforme l’icône en image ordinaire qui s’ouvre partout, avec son fond transparent intact. Vous obtenez l’une des tailles stockées dans le fichier, en général la plus grande, ce qui donne la meilleure qualité si vous la redimensionnez ensuite. Le PNG est sans perte : le résultat est identique à l’icône.',
      'C’est utile pour récupérer le logo d’un site à partir de son favicon, glisser l’icône d’une application dans une documentation ou une présentation, ou retoucher une icône puis reconstruire un ICO à partir du PNG modifié avec le convertisseur PNG en ICO.',
      'Un dossier entier d’icônes se convertit en une fois et se télécharge en ZIP, pratique pour migrer un ancien jeu d’icônes vers un outil de création moderne.',
    ],
    faq: [
      {
        q: 'Quelle taille obtient-on en convertissant un fichier ICO ?',
        a: 'L’une des tailles stockées dans l’icône, en général la plus grande. La fiche du fichier affiche la largeur et la hauteur du résultat.',
      },
      {
        q: 'Peut-on récupérer le favicon d’un site en PNG ?',
        a: 'Oui. Enregistrez le fichier favicon.ico du site, déposez-le ici et vous obtenez un PNG avec son fond transparent.',
      },
      {
        q: 'La conversion ICO en PNG garde-t-elle la transparence ?',
        a: 'Oui. Les zones transparentes de l’icône restent transparentes dans le PNG.',
      },
      {
        q: 'Comment refaire une icône à partir du PNG ?',
        a: 'Utilisez le convertisseur PNG en ICO : il crée un fichier ICO multi-tailles à partir de votre PNG.',
      },
    ],
    updated: '2026-12-05',
  },
  'webp-to-avif': {
    title: 'Convertir WebP en AVIF — gratuit et privé',
    description:
      'Convertissez vos images WebP en AVIF, le format nouvelle génération plus léger, dans le navigateur. Gratuit, sans inscription, sans envoi.',
    answer:
      'Pour convertir un WebP en AVIF, déposez les images WebP sur ImgAlchemy et téléchargez les fichiers AVIF. C’est gratuit, et l’encodage se fait sur votre appareil.',
    explainer: [
      'Le WebP et l’AVIF sont deux formats web modernes, mais l’AVIF est le plus récent. Basé sur le codec vidéo AV1, il produit en général des fichiers 20 à 30 % plus légers que le WebP à qualité visuelle égale, avec des dégradés plus doux et moins d’effets de blocs dans les ciels et les ombres. Tous les navigateurs actuels l’affichent.',
      'Passer du WebP à l’AVIF a du sens pour les sites qui veulent les images les plus légères possible : photos produits, bannières et illustrations de blog se chargent plus vite, ce qui aide les Core Web Vitals. Chaque conversion avec perte ajoute toutefois un peu de perte ; si vous avez encore le JPG ou le PNG d’origine, partir de lui donne un résultat un peu meilleur.',
      'L’encodage AVIF est plus lourd que le WebP : les grandes images prennent quelques secondes chacune dans le navigateur. Le réglage Effort arbitre entre vitesse et poids, et la valeur par défaut est un bon compromis. La transparence est conservée.',
      'Si un AVIF finit plus lourd que son WebP, ce qui arrive avec des images déjà très compressées, la carte du fichier vous le signale et vous pouvez simplement garder le WebP.',
    ],
    faq: [
      {
        q: 'L’AVIF est-il plus léger que le WebP ?',
        a: 'En général, d’environ 20 à 30 % à qualité visuelle égale, surtout pour les photos. Les WebP très petits ou déjà très compressés ne gagnent parfois rien.',
      },
      {
        q: 'Pourquoi la conversion WebP en AVIF est-elle plus longue ?',
        a: 'La compression AVIF est plus complexe. Une grande photo peut prendre quelques secondes ; baissez l’effort dans les réglages pour aller plus vite.',
      },
      {
        q: 'Tous les navigateurs affichent-ils les images AVIF ?',
        a: 'Les versions actuelles de Chrome, Edge, Firefox et Safari, oui. Les très vieux navigateurs non, c’est pourquoi certains sites gardent un WebP ou un JPG de secours.',
      },
      {
        q: 'L’AVIF garde-t-il la transparence d’un WebP ?',
        a: 'Oui. L’AVIF gère la transparence complète, contours semi-transparents compris.',
      },
    ],
    updated: '2026-12-05',
  },
  'tiff-to-png': {
    title: 'Convertir TIFF en PNG — gratuit et privé',
    description:
      'Convertissez scans et visuels TIFF en PNG sans perte dans le navigateur. Gratuit, sans inscription, sans envoi, alerte multipage, ZIP par lots.',
    answer:
      'Pour convertir un TIFF en PNG, déposez les fichiers TIFF sur ImgAlchemy et téléchargez les PNG. C’est sans perte, gratuit et cela se fait sur votre appareil.',
    explainer: [
      'Le TIFF est le format des scanners, des fax, des imprimeurs et de l’imagerie professionnelle. Il est fiable et sans perte, mais les navigateurs ne l’affichent pas, la plupart des sites le refusent et beaucoup d’applications mobiles ne l’ouvrent pas.',
      'Le PNG garde la qualité sans perte du TIFF tout en se lisant partout. C’est donc le bon choix pour les documents scannés avec du texte, les schémas, les plans, les captures d’écran et tout ce qui a des contours nets, là où les défauts du JPG se verraient. La transparence éventuelle du TIFF est conservée.',
      'Un PNG est en général plus léger qu’un TIFF non compressé, mais plus lourd qu’un JPG. Pour des photos à simplement partager, TIFF en JPG donne des fichiers plus légers ; pour des documents et visuels que vous retoucherez, le PNG est la meilleure cible.',
      'ImgAlchemy convertit la première page d’un fichier TIFF. Quand un TIFF contient plusieurs pages, comme un scan multipage ou un fax, la carte du fichier vous le signale.',
      'Cas fréquent : un cabinet qui a numérisé ses archives papier en TIFF il y a des années. Converties en PNG, les pages s’ouvrent sur n’importe quel ordinateur ou téléphone, se joignent à un e-mail ou s’affichent sur un intranet, avec un texte toujours parfaitement lisible.',
    ],
    faq: [
      {
        q: 'La conversion TIFF en PNG est-elle sans perte ?',
        a: 'Oui. Le PNG stocke chaque pixel sans perte : l’image est identique au TIFF.',
      },
      {
        q: 'Faut-il convertir mes scans en PNG ou en JPG ?',
        a: 'En PNG pour le texte, les dessins et les documents que vous retoucherez ; en JPG pour les photos à simplement partager, car les fichiers sont bien plus légers.',
      },
      {
        q: 'Et les fichiers TIFF de plusieurs pages ?',
        a: 'La première page est convertie, et la carte du fichier vous prévient quand le TIFF en contient d’autres.',
      },
      {
        q: 'Pourquoi mon PNG est-il plus léger que le TIFF ?',
        a: 'Beaucoup de TIFF sont enregistrés sans compression, alors que le PNG compresse toujours sans perte. L’image est identique, seule la façon de la stocker change.',
      },
    ],
    updated: '2026-12-05',
  },
  'bmp-to-png': {
    title: 'Convertir BMP en PNG — gratuit et privé',
    description:
      'Convertissez vos lourdes images BMP en PNG sans perte dans le navigateur. Gratuit, illimité, sans envoi, téléchargement ZIP par lots.',
    answer:
      'Pour convertir un BMP en PNG, déposez les fichiers BMP sur ImgAlchemy et téléchargez les PNG. Rien n’est perdu, et la conversion se fait sur votre appareil.',
    explainer: [
      'Le BMP est l’ancien format bitmap de Windows. Il stocke en général chaque pixel tel quel, sans compression, d’où des fichiers énormes pour ce qu’ils montrent. Captures d’anciens systèmes, dessins Paint et images exportées par des logiciels industriels ou scientifiques sont souvent en BMP.',
      'Le PNG stocke exactement les mêmes pixels avec une compression sans perte. L’image est identique, mais le fichier est souvent plusieurs fois plus léger, et il s’ouvre sur tous les téléphones, navigateurs et sites. Pour les captures d’écran, schémas, pixel art et tout ce qui contient du texte, le PNG vaut mieux que le JPG car les contours restent parfaitement nets.',
      'Si un BMP a un canal alpha, la transparence est conservée dans le PNG. Vous pouvez aussi convertir des centaines de fichiers d’un coup : déposez un dossier entier et téléchargez le tout en ZIP.',
      'Cas typique : une archive de vieilles captures d’écran ou de formulaires scannés en BMP. En PNG, elle occupe une fraction de l’espace disque et se partage sans logiciel particulier.',
    ],
    faq: [
      {
        q: 'Convertir un BMP en PNG fait-il perdre de la qualité ?',
        a: 'Non. Le PNG est sans perte : chaque pixel du BMP est conservé à l’identique.',
      },
      {
        q: 'Un PNG est-il beaucoup plus léger qu’un BMP ?',
        a: 'Cela dépend de l’image, mais les captures et dessins deviennent souvent cinq à dix fois plus légers ; les photos un peu moins.',
      },
      {
        q: 'PNG ou JPG pour des fichiers BMP ?',
        a: 'PNG pour les captures, dessins et textes qui doivent rester nets ; JPG pour les photos, où il donne des fichiers bien plus légers.',
      },
      {
        q: 'Puis-je convertir un dossier de BMP en PNG ?',
        a: 'Oui. Choisissez un dossier ou déposez-le sur la page : toutes les images sont converties et téléchargeables en ZIP.',
      },
    ],
    updated: '2026-12-05',
  },
  'jpg-to-ico': {
    title: 'Convertir JPG en ICO — favicons gratuits',
    description:
      'Transformez un logo ou une photo JPG en icône ICO ou favicon multi-tailles dans le navigateur : de 16 à 256 px dans un fichier. Gratuit.',
    answer:
      'Pour convertir un JPG en ICO, déposez un JPG sur ImgAlchemy et téléchargez le fichier ICO, qui contient les tailles 16, 32, 48 et 256 pixels. C’est gratuit et cela se fait dans votre navigateur.',
    explainer: [
      'Un fichier ICO est ce que Windows utilise pour les icônes d’applications et de raccourcis, et ce que les navigateurs cherchent sous le nom favicon.ico à la racine d’un site. Un ICO contient la même image en plusieurs tailles : l’onglet du navigateur en 16 pixels comme le raccourci de bureau en 256 pixels obtiennent une version nette.',
      'ImgAlchemy crée ce fichier à partir de votre JPG. Chaque taille est placée dans un carré, avec des bandes transparentes si l’image n’est pas carrée, puis stockée en PNG dans l’ICO, ce que tous les systèmes actuels savent lire. Vous obtenez 16, 32, 48 et 256 pixels par défaut et pouvez choisir d’autres tailles dans les réglages.',
      'Le JPG n’a pas de transparence : le fond de votre image reste visible dans l’icône. Pour un favicon propre, partez d’une image simple et carrée, avec une forme marquée et peu de détails : à 16 pixels, les textes fins et les petits éléments disparaissent. Si votre logo existe en PNG sur fond transparent, le convertisseur PNG en ICO donnera un plus beau résultat.',
      'Usages typiques : le favicon d’un petit site ou d’un blog, l’icône d’un raccourci de bureau ou une icône de dossier personnalisée sous Windows.',
    ],
    faq: [
      {
        q: 'Peut-on créer un favicon à partir d’une photo JPG ?',
        a: 'Oui. Déposez-la ici et vous obtenez un favicon.ico en plusieurs tailles. Recadrez d’abord la photo en carré pour un meilleur résultat.',
      },
      {
        q: 'Mon icône créée depuis un JPG aura-t-elle un fond transparent ?',
        a: 'Non. Le JPG n’a pas de transparence, le fond de l’image reste donc dans l’icône. Partez d’un PNG sur fond transparent si vous en avez besoin.',
      },
      {
        q: 'Quelles tailles d’icône le fichier ICO contient-il ?',
        a: 'Par défaut 16, 32, 48 et 256 pixels, pour les onglets, les raccourcis et les écrans haute résolution. Vous pouvez changer la liste dans les réglages.',
      },
      {
        q: 'Comment ajouter le favicon.ico à mon site ?',
        a: 'Placez le fichier à la racine du site pour qu’il soit servi à l’adresse /favicon.ico, ou indiquez-le dans l’en-tête de la page avec une balise link rel="icon".',
      },
    ],
    updated: '2026-12-05',
  },
  'jpg-to-pdf': {
    title: 'Convertir JPG en PDF — Gratuit, sans envoi',
    description:
      'Transformez vos photos JPG en PDF dans le navigateur, un fichier par photo ou un seul document. A4, Lettre US ou taille de l’image. Gratuit.',
    answer:
      'Pour convertir un JPG en PDF, déposez vos photos sur ImgAlchemy avec PDF sélectionné et téléchargez chaque PDF, ou l’ensemble en un seul document. C’est gratuit et vos fichiers ne quittent jamais votre appareil.',
    explainer: [
      'Le PDF est le format que réclament les formulaires, les administrations et les portails en ligne : une pièce d’identité scannée, un justificatif pour une note de frais, des pages signées, ou une série de photos à envoyer en une seule pièce jointe. Un JPG est déjà une image, mais un PDF fixe la taille de la page, s’imprime partout de la même façon et s’ouvre dans n’importe quel lecteur PDF, du téléphone à l’imprimante.',
      'ImgAlchemy place chaque photo sur une page et l’enregistre en JPEG de haute qualité à l’intérieur du PDF : le document reste proche du poids de l’original. Choisissez la page dans les réglages : la taille de l’image elle-même, A4 ou Lettre US (format américain), avec une marge jusqu’à 50 mm. En A4 et en Lettre US, une photo en paysage obtient une page en paysage, et chaque image est centrée sans être agrandie.',
      'À partir de deux photos, la liste propose « Télécharger en un seul PDF » : les pages suivent l’ordre de la liste, ajoutez donc les fichiers dans l’ordre voulu. Tout se passe dans votre navigateur, ce qui compte pour des papiers d’identité ou des factures, et le PDF ne contient ni auteur, ni date, ni informations d’appareil photo.',
    ],
    faq: [
      {
        q: 'Comment regrouper plusieurs JPG dans un seul PDF ?',
        a: 'Déposez toutes les photos d’un coup avec PDF sélectionné, puis cliquez sur « Télécharger en un seul PDF ». Les pages suivent l’ordre de la liste.',
      },
      {
        q: 'Peut-on choisir des pages A4 ou Lettre US ?',
        a: 'Oui. Dans les réglages, choisissez A4 ou Lettre US au lieu de la taille de l’image, et ajoutez une marge si le document doit être imprimé.',
      },
      {
        q: 'Le PDF sera-t-il plus lourd que mon JPG ?',
        a: 'En général à peu près du même poids, car chaque photo y est stockée en JPEG de haute qualité. Un JPG très compressé peut donner un PDF un peu plus lourd.',
      },
      {
        q: 'Peut-on mettre une pièce d’identité en PDF ici en toute sécurité ?',
        a: 'Oui. La conversion se fait dans votre navigateur et rien n’est envoyé : vos scans de passeport, fiches de paie ou factures restent sur votre appareil.',
      },
    ],
    updated: '2026-12-05',
  },
  'png-to-pdf': {
    title: 'Convertir PNG en PDF — Gratuit et privé',
    description:
      'Convertissez captures d’écran et images PNG en PDF dans le navigateur, séparément ou en un seul fichier. Transparence sur fond blanc. Gratuit.',
    answer:
      'Pour convertir un PNG en PDF, déposez les fichiers PNG sur ImgAlchemy, choisissez PDF et téléchargez les documents, séparément ou en un seul PDF. C’est gratuit et tout se passe dans votre navigateur.',
    explainer: [
      'Le PNG est le format habituel des captures d’écran, des schémas, des pages enregistrées par les applis de scan et des visuels exportés depuis un logiciel de création. Les passer en PDF a du sens quand vous devez envoyer un document plutôt qu’une image : un reçu, une diapositive de réunion, un graphique pour un rapport, ou plusieurs captures à lire dans un ordre précis.',
      'Dans le PDF, chaque PNG occupe sa propre page. Les zones transparentes s’impriment sur du blanc, puisqu’une page de document est blanche, et le texte comme les traits d’une capture restent nets : l’image garde sa pleine résolution avec une compression de haute qualité. La page peut prendre la taille de l’image, le format A4 ou Lettre US, avec une marge en option, et une capture très large obtient une page en paysage.',
      'Quand la liste contient plusieurs PNG, « Télécharger en un seul PDF » les réunit dans un document unique, dans l’ordre de la liste, prêt à joindre à un e-mail ou à déposer sur un portail qui n’accepte qu’un fichier. Les fichiers sont traités sur votre appareil et ne sont jamais envoyés.',
    ],
    faq: [
      {
        q: 'Que devient le fond transparent de mon PNG ?',
        a: 'Il devient blanc, comme la page d’un document imprimé. Tout ce qui n’est pas transparent garde ses couleurs.',
      },
      {
        q: 'Peut-on rassembler plusieurs captures d’écran dans un seul PDF ?',
        a: 'Oui. Ajoutez-les dans l’ordre voulu, choisissez PDF, puis utilisez « Télécharger en un seul PDF » une fois la conversion terminée.',
      },
      {
        q: 'Peut-on rechercher le texte d’une capture dans le PDF ?',
        a: 'Non. Le PDF contient l’image, pas son texte ; pour sélectionner ou rechercher les mots, il faut un outil d’OCR à part.',
      },
      {
        q: 'La conversion de PNG en PDF fait-elle perdre de la qualité ?',
        a: 'Très peu. L’image garde sa pleine résolution et une compression de haute qualité : le texte et les traits restent nets.',
      },
    ],
    updated: '2026-12-05',
  },
};
