import type { SeoContent } from '@/lib/seo/content.ts';

/** Home page: answer-first paragraph and FAQ, under the converter. Device-only wording (v1). */
export const home: SeoContent['home'] = {
  howTitle: 'Comment convertir une image',
  answer:
    'Pour convertir une image, déposez-la dans la zone ci-dessus, choisissez le format voulu et téléchargez le résultat. ImgAlchemy la convertit dans votre navigateur, gratuitement, sans inscription et sans envoi.',
  faq: [
    {
      q: 'ImgAlchemy est-il vraiment gratuit ?',
      a: 'Oui. Pas de compte, pas de filigrane, pas de publicité ni d’offre payante : vous convertissez autant d’images que votre appareil peut en traiter.',
    },
    {
      q: 'Mes images sont-elles envoyées quelque part ?',
      a: 'Non. Chaque conversion proposée ici se fait dans votre navigateur, sur votre propre appareil : vos images ne sont envoyées à personne.',
    },
    {
      q: 'Quels formats d’image puis-je convertir ?',
      a: 'Vous pouvez ouvrir des fichiers JPG, PNG, WebP, AVIF, GIF, BMP, TIFF, ICO, SVG, JPEG XL et HEIC, et les enregistrer en JPG, PNG, WebP, AVIF, GIF, ICO ou BMP.',
    },
    {
      q: 'Peut-on convertir plusieurs images d’un coup ?',
      a: 'Oui. Déposez toute une sélection, voire un dossier entier, puis téléchargez chaque fichier séparément ou l’ensemble dans un seul ZIP.',
    },
    {
      q: 'Est-ce que ça marche sur un téléphone ?',
      a: 'Oui. ImgAlchemy fonctionne dans tout navigateur récent sur iPhone, Android, Windows, Mac et Linux, sans rien installer.',
    },
    {
      q: 'Que deviennent la localisation et les infos d’appareil de mes photos ?',
      a: 'Elles sont supprimées par défaut : vous pouvez partager les fichiers convertis plus sereinement. Dans les réglages, vous pouvez garder la date de prise de vue, ou toutes les informations sauf la position, qui a sa propre case à cocher.',
    },
  ],
};
