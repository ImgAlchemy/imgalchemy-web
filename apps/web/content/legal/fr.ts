import type { LegalContent } from './types.ts';

const fr: LegalContent = {
  privacy: {
    title: 'Politique de confidentialité',
    description:
      'Ce que deviennent vos images : conversion sur votre appareil, serveur sécurisé, suppression sous une heure, cookies de mesure seulement avec votre accord.',
    intro:
      'ImgAlchemy n’a pas de comptes, ne demande aucune adresse e-mail et ne vend rien. Cette page explique précisément ce que deviennent vos images et le peu de données dont le service a besoin pour fonctionner. ImgAlchemy est un projet open source personnel, sans activité commerciale ; son code est public sur {repo}.',
    sections: [
      {
        heading: 'Vos images',
        body: [
          'La plupart des conversions se font entièrement dans votre navigateur : le fichier est lu et converti sur votre appareil, et ne nous est jamais envoyé. Pour chaque fichier, le convertisseur indique s’il reste sur votre appareil ou s’il a besoin de notre serveur sécurisé.',
          'Certains formats ne peuvent pas être convertis dans un navigateur (RAW d’appareil photo, PSD, PDF, sortie JPEG XL…). Dans ce cas, nous vous demandons votre accord avant tout envoi. Si vous acceptez, le fichier part par une connexion chiffrée vers notre serveur, il est converti aussitôt, puis :',
          {
            list: [
              'le fichier d’origine est supprimé dès la fin de la conversion ;',
              'le fichier converti est supprimé au plus tard au bout de {ttl} minutes, et vous pouvez l’effacer tout de suite avec le bouton de suppression de sa carte ;',
              'les fichiers sont stockés sous des noms aléatoires, jamais sous leur nom d’origine, et personne ne les regarde ;',
              'la localisation, les informations de l’appareil photo et les autres métadonnées sont retirées du fichier converti.',
            ],
          },
          'Si vous ajoutez une image depuis un lien, votre navigateur la télécharge directement depuis le site qui l’héberge. Ce site voit la requête, avec votre adresse IP, comme si vous y aviez ouvert l’image ; nous ne lui envoyons aucun cookie et ne lui indiquons pas la page d’où vous venez. Ni le lien ni l’image ne nous parviennent.',
          'Nous ne revendiquons aucun droit sur vos images et ne les utilisons jamais à autre chose que la conversion demandée : ni analyse, ni entraînement, ni partage.',
        ],
      },
      {
        heading: 'Les données nécessaires au service',
        body: [
          'Pour protéger le serveur contre les abus, votre adresse IP est utilisée en mémoire pendant une minute afin de limiter le nombre de requêtes. La limite gratuite de {quota} conversions serveur par jour est comptée à partir d’une empreinte de votre adresse IP mélangée à un secret qui change chaque jour : elle ne permet ni de remonter jusqu’à vous, ni de relier vos visites d’un jour à l’autre.',
          'Les journaux de notre serveur enregistrent les erreurs et les événements techniques. Ils ne contiennent jamais vos fichiers, leurs noms, les liens de téléchargement ni votre adresse IP.',
        ],
      },
      {
        heading: 'Cookies et stockage dans votre navigateur',
        body: [
          'ImgAlchemy dépose un cookie fonctionnel, NEXT_LOCALE, uniquement si vous choisissez une langue avec le bouton prévu à cet effet ; il mémorise ce choix pendant un an. Les cookies de Google Analytics (_ga et _ga_…) ne sont déposés que si vous les acceptez dans le bandeau affiché à votre première visite, et durent 13 mois au plus. Refuser est aussi simple qu’accepter et ne change rien au convertisseur. Votre choix est conservé dans votre navigateur pendant six mois, et vous pouvez le modifier à tout moment avec « Gestion des cookies » en bas de chaque page. Aucun cookie publicitaire.',
          'Votre navigateur conserve aussi, sur votre appareil uniquement, vos réglages de conversion, le dernier format choisi, votre thème clair ou sombre, le texte et le logo de l’outil de filigrane si vous l’utilisez et, le temps de la session, votre accord pour utiliser le serveur sécurisé. Vous pouvez les effacer à tout moment depuis les réglages de votre navigateur.',
        ],
      },
      {
        heading: 'Mesure d’audience et rapports d’erreurs',
        body: [
          'Nous comptons les visites avec Cloudflare Web Analytics, sans cookie, sans conserver les adresses IP et avec des chiffres agrégés uniquement. Si vous l’acceptez, Google Analytics mesure aussi l’utilisation du site : pages vues, provenance des visiteurs et quelques événements : fichiers ajoutés et conversions (avec les formats, la durée et le poids gagné), erreurs (avec leur code), téléchargements et changements de langue. Les signaux Google et la personnalisation publicitaire sont désactivés, les données sont conservées 14 mois, et Google peut les traiter aux États-Unis dans le cadre du Data Privacy Framework UE–États-Unis. Vos images, leurs noms et tout ce qui pourrait vous identifier ne sont jamais envoyés.',
          'Quand le site ou le serveur rencontre une erreur, un rapport technique (l’erreur, la page, la version du navigateur) peut être envoyé à notre service de suivi des erreurs pour que nous puissions la corriger. Ces rapports ne contiennent ni fichier, ni nom de fichier, ni adresse IP.',
        ],
      },
      {
        heading: 'Prestataires',
        body: [
          'Ces entreprises traitent des données pour notre compte, uniquement pour faire fonctionner le service. Le tableau ci-dessous les présente avec le pays où les données sont traitées.',
        ],
        processors: true,
      },
      {
        heading: 'Base légale et vos droits',
        body: [
          'Au sens du RGPD, la conversion sur notre serveur repose sur votre demande (vous la lancez et l’acceptez), Google Analytics sur votre consentement, que vous pouvez retirer à tout moment, et la protection contre les abus, le comptage des visites et les rapports d’erreurs sur notre intérêt légitime à faire fonctionner un service fiable.',
          'Comme nous ne gardons ni compte ni profil, nous ne détenons en général aucune donnée qui vous identifie. Vous disposez néanmoins d’un droit d’accès, de rectification, d’effacement et d’opposition : écrivez à {email}. Vous pouvez aussi adresser une réclamation à la CNIL.',
        ],
      },
      {
        heading: 'Modifications',
        body: [
          'Si cette politique évolue, la nouvelle version est publiée ici avec sa date. Dernière mise à jour : {updated}.',
        ],
      },
    ],
  },
  terms: {
    title: 'Conditions d’utilisation',
    description:
      'Les règles d’ImgAlchemy : un convertisseur d’images gratuit et sans compte, vos droits sur vos fichiers, un usage loyal du serveur et nos limites.',
    intro:
      'ImgAlchemy est un convertisseur d’images gratuit, sans compte ni abonnement. En l’utilisant, vous acceptez ces conditions, volontairement simples.',
    sections: [
      {
        heading: 'Le service',
        body: [
          'ImgAlchemy convertit des images d’un format à un autre, dans votre navigateur quand c’est possible et sur notre serveur sécurisé sinon. Il est proposé gratuitement, sans inscription, sans publicité et sans option payante.',
          'Les conversions sur le serveur sont limitées à des fichiers de {maxMb} Mo et à {quota} conversions par jour et par connexion. Les conversions faites dans votre navigateur ne sont pas limitées.',
        ],
      },
      {
        heading: 'Vos fichiers',
        body: [
          'Vous conservez tous vos droits sur les fichiers que vous convertissez ; nous n’en revendiquons aucun. Il vous appartient d’avoir le droit de les utiliser. Les fichiers envoyés à notre serveur sont supprimés comme le décrit la politique de confidentialité, au plus tard au bout de {ttl} minutes : gardez vos propres copies.',
        ],
      },
      {
        heading: 'Usage loyal',
        body: [
          'Merci de ne pas :',
          {
            list: [
              'convertir des contenus illicites ou qui portent atteinte aux droits d’autrui ;',
              'contourner les limites, surcharger le serveur ou automatiser des requêtes à grande échelle ;',
              'attaquer le service, sa sécurité ou les fichiers d’autres personnes.',
            ],
          },
          'Nous pouvons bloquer sans préavis l’accès d’une connexion qui ne respecte pas ces règles.',
        ],
      },
      {
        heading: 'Absence de garantie',
        body: [
          'Nous faisons de notre mieux pour fournir des conversions fiables et fidèles, mais le service est fourni en l’état, sans garantie de disponibilité ni de résultat. Certains fichiers peuvent ne pas se convertir, et une conversion peut modifier l’aspect d’une image (formats avec perte, couleurs, métadonnées).',
          'Dans les limites prévues par la loi, nous ne pouvons être tenus responsables des dommages indirects, pertes de données ou manques à gagner liés à l’utilisation du service. Rien dans ces conditions ne limite les droits dont vous disposez en tant que consommateur.',
        ],
      },
      {
        heading: 'Code source ouvert',
        body: [
          'ImgAlchemy est un projet open source personnel, sans activité commerciale, mené par un particulier et non par une entreprise. Son code source est publié sous licence MIT sur {repo} : chacun peut vérifier son fonctionnement. Le nom et le logo d’ImgAlchemy ne sont pas couverts par cette licence.',
        ],
      },
      {
        heading: 'Modifications et droit applicable',
        body: [
          'Ces conditions peuvent évoluer ; la version publiée ici s’applique à partir de sa date. Dernière mise à jour : {updated}. Elles sont régies par le droit français. Pour toute question, écrivez à {email}.',
        ],
      },
    ],
  },
  local: {
    privacy: {
      0: [
        'Toutes les conversions se font entièrement dans votre navigateur : le fichier est lu et converti sur votre appareil, et ne nous est jamais envoyé. Il n’y a aucun envoi, donc rien à stocker, à regarder ni à supprimer de notre côté.',
        'La localisation, les informations de l’appareil photo et les autres métadonnées sont retirées du fichier converti par défaut. Dans les réglages, vous pouvez choisir de garder la date de prise de vue, ou toutes les informations sauf la localisation ; celle-ci n’est gardée que si vous cochez une case à part. Cela se passe aussi sur votre appareil.',
        'Si vous ajoutez une image depuis un lien, votre navigateur la télécharge directement depuis le site qui l’héberge. Ce site voit la requête, avec votre adresse IP, comme si vous y aviez ouvert l’image ; nous ne lui envoyons aucun cookie et ne lui indiquons pas la page d’où vous venez. Ni le lien ni l’image ne nous parviennent.',
        'Certains formats demandent plus que ce qu’un navigateur sait faire (RAW d’appareil photo, PSD, PDF, sortie JPEG XL). Ils sont annoncés comme bientôt disponibles, et rien n’est envoyé nulle part en attendant.',
      ],
      1: [
        'ImgAlchemy n’a pas de serveur qui reçoit vos fichiers. Comme pour tout site web, les pages sont distribuées par notre hébergeur et son réseau, qui traitent des données techniques comme votre adresse IP uniquement pour afficher les pages et les protéger contre les attaques.',
      ],
      2: [
        'ImgAlchemy dépose un cookie fonctionnel, NEXT_LOCALE, uniquement si vous choisissez une langue avec le bouton prévu à cet effet ; il mémorise ce choix pendant un an. Les cookies de Google Analytics (_ga et _ga_…) ne sont déposés que si vous les acceptez dans le bandeau affiché à votre première visite, et durent 13 mois au plus. Refuser est aussi simple qu’accepter et ne change rien au convertisseur. Votre choix est conservé dans votre navigateur pendant six mois, et vous pouvez le modifier à tout moment avec « Gestion des cookies » en bas de chaque page. Aucun cookie publicitaire.',
        'Votre navigateur conserve aussi, sur votre appareil uniquement, vos réglages de conversion, le dernier format choisi et votre thème clair ou sombre. Vous pouvez les effacer à tout moment depuis les réglages de votre navigateur.',
      ],
      5: [
        'Au sens du RGPD, Google Analytics repose sur votre consentement, que vous pouvez retirer à tout moment avec « Gestion des cookies » ; le comptage des visites et les rapports d’erreurs reposent sur notre intérêt légitime à faire fonctionner un service fiable. Vos images ne sont jamais traitées par nous.',
        'Comme nous ne gardons ni compte ni profil, nous ne détenons aucune donnée qui vous identifie. Vous disposez néanmoins d’un droit d’accès, de rectification, d’effacement et d’opposition : écrivez à {email}. Vous pouvez aussi adresser une réclamation à la CNIL.',
      ],
    },
    terms: {
      0: [
        'ImgAlchemy convertit des images d’un format à un autre, dans votre navigateur. Il est proposé gratuitement, sans inscription, sans publicité, sans option payante et sans limite.',
        'Certains formats qui demandent un serveur (RAW d’appareil photo, PSD, PDF, sortie JPEG XL…) arrivent bientôt.',
      ],
      1: [
        'Vous conservez tous vos droits sur les fichiers que vous convertissez ; nous n’en revendiquons aucun. Il vous appartient d’avoir le droit de les utiliser. Vos fichiers restent sur votre appareil : nous ne les recevons jamais.',
      ],
    },
  },
};

export default fr;
