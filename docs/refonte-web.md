# ImgAlchemy · Refonte web du 18 décembre 2026

## Diagnostic et ordre des interventions

1. **Entrée dans le convertisseur.** La promesse « n’importe quelle image, dans n’importe quel format » dépassait les capacités locales. La confidentialité apparaissait deux fois. Les textes des six langues nomment maintenant l’outil et décrivent le traitement par lot. La mention locale ou distante reste près du sélecteur. L’illustration reprend le paysage du logo.
2. **Traitement par lot.** La zone de dépôt conservait toute sa hauteur après sélection, repoussant la file et ses commandes. Elle se réduit dès que le magasin Zustand contient un fichier. Le sélecteur, le dossier, le collage et le dépôt restent disponibles. La zone reprend sa taille initiale quand la file est vide. Les paramètres, rejets, états de conversion, téléchargements et chemins de traitement restent gérés par les composants existants.
3. **Navigation.** Les trois outils étaient derrière un menu à toutes les largeurs. Les liens directs apparaissent à partir du seuil lg. Le menu natif reste disponible sur les écrans étroits. La première version des liens français occupait deux lignes, d’où les verbes courts. Le tableau des formats garde le nom visible lors du défilement horizontal et souligne les liens vers les guides.
4. **Lecture.** Sur l’accueil français, 29 liens se disputaient la même priorité. Huit restent immédiatement visibles dans l’ordre du registre, sans données de fréquentation pour les reclasser. Les autres sont accessibles en une action. Les listes de formats et les FAQ utilisent des volets HTML natifs. Cela réduit le défilement mais ajoute une action pour consulter une réponse. Vérifier ce compromis avec des utilisateurs.
5. **Rendu.** Conserver l’export Next.js, les codecs WebAssembly en workers, la file différée et les polices locales. Le nouveau dessin SVG est produit par un composant serveur passé à DropZone. Il ne nécessite ni téléchargement d’image séparé ni bibliothèque graphique. La police des données techniques ne concurrence plus le titre au préchargement.

## Repères et règles de conception

[Squoosh](https://squoosh.app/) met le dépôt, le collage et le traitement local au premier plan. [iLoveIMG](https://www.iloveimg.com/) organise ses accès par tâche. ImgAlchemy combine une entrée immédiate dans le convertisseur et des raccourcis vers la compression et le redimensionnement. Cette comparaison porte sur les interfaces publiques, sans mesure de leurs taux de conversion.

Les jetons Tailwind de globals.css pilotent le violet, les rayons et les polices. La surface pointillée identifie la cible de dépôt. Le dégradé du bouton principal a été assombri pour le texte blanc. L’animation de dépôt respecte la réduction des mouvements. Les grilles passent de deux à quatre colonnes. Les styles logiques prennent en charge le sens de lecture arabe. Le dessin décoratif est masqué aux lecteurs d’écran.

## Recherche et assistants

Le HTML statique conserve les réponses, les liens et les correspondances FAQPage. Les liens vers les outils sont localisés. Les pages existantes conservent leurs URL, variantes linguistiques, métadonnées, données structurées et règles d’indexation. Aucun changement de politique pour les robots de recherche ou d’entraînement. Le fichier llms.txt existant reste un index complémentaire. Il ne garantit aucune citation. Voir le [guide Google sur les résultats génératifs](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).

## Reproduire les contrôles

Depuis la racine, lancer pnpm lint puis pnpm test. Dans apps/web, lancer pnpm i18n:check, pnpm build, pnpm js-budget puis E2E_PORT=3218 pnpm test:e2e. Le test de non-indexation attend un export de développement. Pour Lighthouse, reconstruire avec NEXT_PUBLIC_ENV=production et démarrer un nouveau serveur après compilation. Le serveur lit les en-têtes au démarrage. En déploiement, renseigner NEXT_PUBLIC_SITE_URL avec le domaine public pour les liens absolus.

## Limites

Les tests Chromium avec émulation mobile et axe couvrent une partie des critères WCAG. Compléter par lecteurs d’écran, zoom, Safari iOS et Android physiques. Mesurer le taux de première conversion, les abandons et les erreurs sans collecter de noms de fichiers ni leur contenu. Aucun suivi ajouté. Les mesures de laboratoire ne donnent ni l’INP réel ni les percentiles terrain. Les pages juridiques et les contrôles avancés héritent des styles communs, sans réécriture individuelle. Aucun changement d’API, de règles de conversion ou de consentement.

## Mesures locales

| Mesure                                                        | Export présent au début |     Export final |
| ------------------------------------------------------------- | ----------------------: | ---------------: |
| JavaScript initial compressé, sept routes de référence        |                212,3 Ko | 212,4 Ko sur 220 |
| Bord inférieur de la zone de dépôt, accueil français à 390 px |                  557 px |           552 px |
| Même mesure à 768 et 1 440 px                                 |                  661 px |           579 px |

Mesures Chromium sur une fenêtre de 900 px de haut, avant défilement. Après sélection d’un PNG, la hauteur intérieure de la nouvelle zone passe de 320 à 162 px sur mobile et de 344 à 124 px sur ordinateur. Les captures en français clair et arabe sombre à 390, 768 et 1 440 px ne montrent aucun débordement horizontal de la page.

Lighthouse mobile sur /fr, export local de production, un passage par variante. La première refonte avec illustration externe a obtenu 77 en performance et un LCP de 6,2 s. Après intégration du SVG et retrait du préchargement de JetBrains Mono, le score atteint 100, avec FCP et LCP à 1,5 s, CLS de 0 et TBT de 40 ms contre 20 ms précédemment. Accessibilité, bonnes pratiques et SEO obtiennent 100. Les conditions de charge de la machine peuvent varier. Ce comparatif porte sur deux itérations du nouveau design. Aucun score Lighthouse de référence du site initial n’est disponible.

Les builds produisent 447 pages statiques. ESLint exclut les traces JavaScript générées dans apps/web/test-results pour permettre le lint pendant Playwright. Le contrôle linguistique couvre 243 clés dans six langues. Les 493 tests Vitest passent. Le nouveau scénario Playwright vérifie l’ouverture des formats au clavier et la disponibilité du sélecteur après ajout.

Sur le dernier export, Playwright a validé 207 scénarios au premier passage avec six processus. Le scénario d’annulation AVIF sur ordinateur a dépassé 30 secondes, puis a réussi deux fois en série en 4,9 et 4,7 secondes sans modification du délai. Les 14 cas cloud sont désactivés. Surveiller ce scénario en CI. La cause du dépassement reste à confirmer.
