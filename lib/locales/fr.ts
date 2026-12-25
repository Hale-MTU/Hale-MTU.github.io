import type { Messages } from '../messages'

const fr: Messages = {
  meta: {
    title: 'OpenVitals - Tableau de bord santé Android, en local',
    description:
      "OpenVitals est une application Android qui fonctionne en local pour consulter, noter, importer et comprendre vos données Santé Connect, sans compte, sans publicité ni analyse d'usage.",
    ogDescription:
      "Un tableau de bord santé Android qui fonctionne en local, alimenté par Santé Connect, sans compte, sans publicité ni analyse d'usage.",
    twitterDescription:
      "Des outils santé Android qui fonctionnent en local avec vos données Santé Connect, sans compte, sans publicité ni analyse d'usage."
  },
  hale: {
    eyebrow: 'Des applis santé gratuites et hors ligne pour Android',
    title: 'Vos données de santé, sur votre téléphone et nulle part ailleurs.',
    text: 'Hale MTÜ est l\'association à but non lucratif derrière OpenVitals, OpenWatch et OpenBridge. Les applis n\'ont ni compte, ni publicité, ni analytique, ni cloud.',
    appsLabel: 'Les applis',
    apps: {
      openvitals: { text: 'Le tableau de bord. Lit vos enregistrements Health Connect et en fait une vue quotidienne ; importe, enregistre et consigne, tout sur le téléphone.', link: 'À propos d\'OpenVitals' },
      openwatch: { text: 'Les appareils. Appaire les montres Garmin, Wear OS et Huawei, une balance Xiaomi, des tensiomètres Omron et des appareils de santé Bluetooth standard et copie leurs enregistrements dans Santé Connect.', link: 'À propos d\'OpenWatch' },
      openbridge: { text: 'La sortie. Une appli facultative qui transmet les données partagées par OpenVitals à des services en ligne. Elle télécharge aussi des cartes hors ligne pour OpenVitals. À un stade précoce.', link: 'À propos d\'OpenBridge' }
    },
    metaTitle: 'Hale - Des applis santé gratuites et hors ligne pour Android',
    metaDescription: 'Hale MTÜ est l\'association à but non lucratif derrière OpenVitals, OpenWatch et OpenBridge : des applis santé libres et gratuites pour Android, sans compte, sans publicité et sans cloud.',
    principlesTitle: 'Ce que les trois applis ont en commun',
    principles: [
      { title: 'Pas de compte, pas de cloud Hale', text: 'Rien à créer et aucun serveur Hale. Vos données restent dans Health Connect sur Android, sauf si vous choisissez de les transmettre.' },
      { title: 'Ni publicité ni analytique dans les applis', text: 'Aucun SDK de suivi dans aucune appli, et aucun commerce fondé sur vos données.' },
      { title: 'Libres et open source', text: 'Chaque appli est un logiciel libre sous licence AGPL-3.0-or-later, avec son code source sur GitHub.' },
      { title: 'Portées par une association', text: 'Hale MTÜ est une association à but non lucratif. Ses revenus servent uniquement ses objectifs et ne sont jamais distribués.' }
    ],
    aboutTitle: 'À propos de Hale',
    aboutText: 'Hale est un vieux mot anglais qui signifie en bonne santé, comme dans « hale and hearty ». L\'association publie les applis et prend soin de leur code et de leur communauté. Écrivez à hello@hale.ngo.'
  },
  openwatch: {
    metaTitle: 'OpenWatch - Des montres et une balance pour Health Connect',
    metaDescription: 'OpenWatch appaire les montres Garmin, Wear OS et Huawei, une balance Xiaomi et des tensiomètres Omron en Bluetooth et copie leurs enregistrements dans Health Connect. Sans compte, sans serveur, sans autorisation d\'accès à internet.',
    eyebrow: 'Des montres et une balance pour Health Connect',
    lede: 'OpenWatch appaire votre montre et votre balance en Bluetooth, copie leurs enregistrements dans Health Connect et les gère. Sans compte, sans serveur, sans autorisation d\'accès à internet.',
    devicesTitle: 'Les appareils pris en charge',
    devices: [
      { title: 'Montres Garmin', text: 'Activités, sommeil et bien-être synchronisés avec le protocole Bluetooth de Garmin, plus les notifications, le contrôle de la musique, la météo, l\'agenda, les alarmes et la recherche de la montre.' },
      { title: 'Montres Wear OS', text: 'L\'appli OpenWatch pour la montre enregistre la fréquence cardiaque, les pas et les étages, les entraînements avec GPS, objectif, zones de fréquence cardiaque et mesure de la récupération cardiaque, la natation en piscine et, la nuit, la variabilité de la fréquence cardiaque et, sur une montre Samsung, la SpO2 et la température cutanée. À partir de ses capteurs de mouvement, elle calcule la dynamique d\'une course, les longueurs et les mouvements de bras d\'une séance de natation, ainsi que les séries et les répétitions d\'une séance de musculation. Saisissez au poignet l\'eau bue, le poids ou la tension artérielle, mesurez ponctuellement le pouls ou la VFC et synchronisez le tout d\'une touche ou selon un horaire, avec chaque nuit une estimation du sommeil.' },
      { title: 'Bracelets Huawei et Honor', text: 'Via le protocole Bluetooth propre à Huawei, sans app ni compte Huawei : pas, fréquence cardiaque, oxygène sanguin, sommeil avec ses phases, VFC et entraînements avec leur itinéraire synchronisés avec Santé Connect, ainsi que les notifications et appels du téléphone, les commandes musicales, la météo, l\'agenda, les alarmes, les cadrans, un déclencheur photo et le GPS du téléphone pour les entraînements. Testé avec un HUAWEI Band 11. Nouveau dans OpenWatch 0.10.0.' },
      { title: 'Balance Xiaomi S400', text: 'Chaque pesée est enregistrée dans Health Connect aussitôt, appli ouverte ou fermée. La masse grasse, la masse maigre et l\'eau corporelle sont estimées sur le téléphone.' },
      { title: 'Tensiomètres Omron', text: 'Le X2+ Connect et le M2+ Connect, lus par le protocole propre à Omron. Chaque mesure est enregistrée dans Santé Connect avec son pouls peu après la prise, appli ouverte ou fermée. Nouveau dans OpenWatch 0.9.0.' },
      { title: 'Appareils Bluetooth standard', text: 'Ceintures cardio, balances, tensiomètres et glucomètres compatibles avec les profils santé standard du Bluetooth : leurs mesures vont dans Santé Connect. Depuis OpenWatch 0.12.0, aussi les capteurs de vitesse, de cadence et de puissance d\'un vélo et les capteurs de foulée, pour un entraînement enregistré dans OpenVitals.' },
      { title: 'AirPods et Beats, via LibrePods', text: 'La fréquence cardiaque que mesurent des AirPods Pro 3 et que LibrePods écrit dans Santé Connect, relue comme fréquence cardiaque en direct pour un entraînement que vous enregistrez dans OpenVitals. OpenWatch ne se connecte pas aux écouteurs et n\'écrit rien. Nouveau dans OpenWatch 0.11.0.' }
    ],
    privacyTitle: 'Où vont vos données',
    privacy: [
      { title: 'Pas d\'accès à internet', text: 'L\'appli du téléphone ne peut pas accéder à internet. Tout passe en Bluetooth entre l\'appareil et le téléphone.' },
      { title: 'Vers Health Connect', text: 'Ce qu\'un appareil enregistre arrive dans le stockage santé d\'Android, où OpenVitals et toute appli que vous autorisez peuvent le lire.' },
      { title: 'Le reste reste sur le téléphone', text: 'Les mesures que Health Connect ne sait pas stocker, comme le stress ou Body Battery, restent dans la base de données propre à OpenWatch.' }
    ],
    pairText: 'OpenWatch fait entrer les données ; OpenVitals vous les montre.'
  },
  openbridge: {
    metaTitle: 'OpenBridge - Transmettre les données OpenVitals à des services en ligne',
    metaDescription: 'OpenBridge est une appli Android facultative qui lit les données partagées par OpenVitals, peut les transmettre à des services en ligne et télécharge des cartes hors ligne pour OpenVitals. À un stade précoce.',
    eyebrow: 'Facultative, à un stade précoce',
    lede: 'OpenVitals ne se connecte jamais à internet. OpenBridge est l\'appli séparée qui le peut : elle ne lit que ce que vous laissez OpenVitals partager et peut le transmettre à des services en ligne. Elle télécharge aussi des cartes hors ligne pour OpenVitals.',
    maps: {
      title: 'Des cartes hors ligne pour OpenVitals',
      text: 'OpenVitals trace vos itinéraires sur des cartes hors ligne, mais ne peut pas les télécharger. OpenBridge les télécharge sur le téléphone et les remet à OpenVitals.',
      cards: [
        { title: 'Choisissez une région', text: 'Choisissez un continent, puis un pays ou une partie de celui-ci, et voyez la taille de la carte et sa date de création. Téléchargez-la et envoyez-la à OpenVitals, qui l\'importe en arrière-plan.' },
        { title: 'Avec les tuiles d\'altitude', text: 'Les tuiles d\'altitude de la région peuvent accompagner la carte. OpenVitals s\'en sert pour corriger l\'altitude de vos itinéraires. Les très grandes régions n\'en ont pas.' },
        { title: 'Grandes cartes et mises à jour', text: 'Les grands pays sont aussi découpés en régions, et OpenBridge indique le temps que prend une grande carte. Le téléchargement se fait en arrière-plan et reprend là où il s\'est arrêté. Quand une carte plus récente existe, OpenBridge la propose.' }
      ]
    },
    satellites: {
      title: 'Des données satellites pour les montres Huawei',
      text: 'Une montre Huawei avec GPS trouve sa position en quelques secondes quand le téléphone lui donne les orbites des satellites. OpenWatch n\'a pas accès à internet et les demande donc à OpenBridge. C\'est expérimental, désactivé tant que vous ne l\'activez pas et demande OpenBridge 0.3.0 et OpenWatch 0.12.0 ou une version ultérieure.',
      cards: [
        { title: 'Orbites actuelles, de données publiques', text: 'Établies à partir de ce que diffusent les satellites GPS, GLONASS, Galileo et BeiDou, publié par le BKG, l\'agence fédérale allemande de cartographie et de géodésie. Téléchargées seulement quand la montre les demande, au plus toutes les 15 minutes.' },
        { title: 'Orbites prévues, de Huawei', text: 'Un second interrupteur ajoute les orbites des prochains jours, que la montre demande aussi et que seul Huawei produit. Elles viennent des serveurs de Huawei, sans compte Huawei.' },
        { title: 'Vérifiées avant l\'envoi', text: 'Des données satellites erronées ont déjà endommagé des montres, donc chaque satellite est vérifié. Celui qui n\'est pas à sa place est écarté et, en cas de doute, la montre ne reçoit rien.' }
      ]
    },
    stepsTitle: 'Comment elle obtient les données',
    steps: [
      'Dans les réglages d\'OpenVitals, activez le partage avec d\'autres applis. Il est désactivé au départ.',
      'Dans OpenBridge, demandez les groupes que vous voulez partager. Android pose la question une fois pour chacun des onze groupes, et vous pouvez changer la réponse plus tard dans ses réglages.',
      'Lisez un groupe ou tous : les totaux quotidiens de la dernière semaine, les mesures du dernier jour, les séances et parcours du dernier mois.'
    ],
    privacyTitle: 'Où vont vos données',
    privacy: [
      { title: 'Rien ne part tout seul', text: 'Les données de santé ne quittent votre téléphone que si vous connectez un service et touchez Envoyer. Aucun service n\'est encore connecté.' },
      { title: 'Des téléchargements sans données de santé', text: 'Les serveurs voient quel fichier votre téléphone télécharge, son adresse IP et la version de l\'appli. Aucune donnée de santé ni aucun itinéraire ne leur est envoyé.' },
      { title: 'Sans compte, sans serveur Hale', text: 'Les cartes viennent d\'un miroir public des cartes Mapsforge, et les données satellites du BKG et, seulement si vous l\'activez, de Huawei.' }
    ],
    statusTitle: 'Où elle en est',
    statusText: 'Aucun service en ligne n\'est encore connecté. La lecture des données partagées demande OpenVitals 2.18.0 ou une version ultérieure, et les cartes la 2.22.3 ou une version ultérieure. Les données satellites sont expérimentales et demandent OpenBridge 0.3.0 et OpenWatch 0.12.0 ou une version ultérieure. Suivez le travail sur GitHub.'
  },
  websitePrivacy: {
    metaDescription: 'Ce que hale.ngo collecte lors de votre visite : statistiques sans cookies, cookie de langue et journaux d\'hébergement.',
    title: 'Confidentialité du site web',
    intro: 'Cette page concerne le site hale.ngo, pas les applis. Les applis ne contiennent aucun outil d\'analytique.',
    appsIntro: 'Chaque appli a sa propre politique de confidentialité :',
    sections: [
      {
        title: 'Qui est responsable',
        text: [
          'Mittetulundusühing Hale (Hale MTÜ), association à but non lucratif enregistrée en Estonie sous le numéro 80677610. Contact : hello@hale.ngo.'
        ]
      },
      {
        title: 'Statistiques du site',
        text: [
          'Pour mesurer les visites, nous utilisons Plausible Analytics, qui traite ces données pour notre compte. Plausible enregistre la page consultée, le site ou la campagne d\'où vous venez, votre navigateur, votre système d\'exploitation et le type d\'appareil, votre position approximative (pays, région et ville), l\'heure de la visite, jusqu\'où vous faites défiler la page et combien de temps vous restez. Les clics sur les liens vers d\'autres sites et les téléchargements de fichiers sont aussi enregistrés.',
          'Plausible n\'utilise pas de cookies et n\'enregistre rien sur votre appareil. Votre adresse IP et les informations de votre navigateur (User-Agent) servent à déterminer votre position et le type d\'appareil, et à créer un identifiant qui distingue les visites. Cet identifiant repose sur une valeur aléatoire supprimée toutes les 24 heures. Plausible ne conserve ni votre adresse IP ni le User-Agent complet.',
          'Certaines adresses, comme hale.ngo/, vous redirigent vers une autre page du site. L\'adresse de la page d\'où vous venez, sans ses paramètres de recherche, est alors brièvement ajoutée au lien pour mesurer la provenance des visites. La nouvelle page la retire de la barre d\'adresse.'
        ]
      },
      {
        title: 'Pourquoi nous utilisons des statistiques',
        text: [
          'Elles nous aident à comprendre comment le site est trouvé et utilisé, et à l\'améliorer. La base légale est notre intérêt légitime à le faire (article 6, paragraphe 1, point f, du RGPD).'
        ]
      },
      {
        title: 'Où et combien de temps les statistiques sont conservées',
        text: [
          'Plausible stocke les données des visiteurs dans l\'UE. Nous conservons les statistiques tant que nous utilisons Plausible, sauf si nous les supprimons plus tôt.'
        ],
        link: { hrefKey: 'plausible', label: 'Politique de données de Plausible' }
      },
      {
        title: 'Cookie de langue',
        text: [
          'Quand vous ouvrez une page, le site enregistre sa langue dans le cookie NEXT_LOCALE pendant un an au maximum, afin que hale.ngo/ s\'ouvre dans cette langue la prochaine fois. Il ne sert pas aux statistiques et vous pouvez le supprimer dans votre navigateur.'
        ]
      },
      {
        title: 'Hébergement et bouton de don',
        text: [
          'Le site est hébergé sur GitHub Pages. GitHub enregistre les adresses IP des visiteurs pour des raisons de sécurité et peut les traiter en dehors de l\'UE. La base légale est notre intérêt légitime à disposer d\'un site sûr et fonctionnel (article 6, paragraphe 1, point f, du RGPD).',
          'L\'image du bouton de don de la page OpenVitals est chargée depuis liberapay.com. Liberapay reçoit donc votre adresse IP à ce moment-là.'
        ],
        link: { hrefKey: 'github', label: 'Déclaration de confidentialité de GitHub' }
      },
      {
        title: 'Vos droits',
        text: [
          'Vous pouvez nous demander d\'accéder à vos données personnelles, de les rectifier, de les effacer ou d\'en limiter le traitement. Vous pouvez aussi vous opposer à leur traitement. Écrivez à hello@hale.ngo. Il est possible que nous ne puissions pas identifier les statistiques qui vous concernent, car Plausible ne crée pas d\'identifiant durable.',
          'Vous pouvez aussi déposer une plainte auprès de votre autorité de protection des données. En Estonie, il s\'agit de l\'Inspection de la protection des données.'
        ],
        link: { hrefKey: 'authority', label: 'Inspection estonienne de la protection des données' }
      }
    ],
    updated: 'Dernière mise à jour :'
  },
  banner: {
    text: 'Les applis de santé Hale sont gratuites pour tout le monde.',
    link: 'Faites un don pour soutenir des applis de santé gratuites.'
  },
  donate: {
    metaDescription: 'Pourquoi Hale demande des dons et ce que le vôtre soutiendrait.',
    title: 'Pourquoi nous demandons des dons',
    why: [
      'Si nous étions à la même table que vous, nous commencerions ainsi : les applis Hale sont gratuites et nous voulons qu\'elles le restent pour tout le monde. Elles ne contiennent pas de publicité et nous ne gagnons pas d\'argent avec vos données.',
      'Faire vivre l\'association a tout de même un coût. Dans les comptes publiés jusqu\'ici, toutes les recettes proviennent de dons. En septembre et octobre 2026, nous avons dépensé plus que nous n\'avons reçu.',
      'Vous n\'aurez jamais à faire un don pour utiliser les applis. Mais si elles vous aident et que vous pouvez donner 5 €, vous nous aiderez à payer la prochaine facture. Merci.'
    ],
    button: 'Faire un don avec Liberapay',
    supportTitle: 'Ce que votre don soutiendrait',
    supportText: 'Tous les dons vont dans un pot commun, quel que soit leur montant. Ils aident à payer ce dont nous avons besoin pour faire vivre Hale, comme l\'e-mail, le stockage de fichiers et les frais des boutiques d\'applis.',
    plansIntro: 'À mesure que les dons augmenteront, nous voulons aussi :',
    plans: [
      'mettre en place notre propre infrastructure de CI, le système automatique qui compile et teste nos applis',
      'acheter des appareils iOS pour le développement et les tests, afin de publier l\'appli dans l\'écosystème Apple',
      'récompenser les personnes qui contribuent au projet',
      'payer le dépôt d\'une marque'
    ],
    accountsText: 'Sur Liberapay, vous choisissez le montant. Chaque mois, nous publions dans nos comptes publics ce que nous recevons et dépensons.',
    reports: 'Voir les rapports mensuels et les données'
  },
  nav: {
    primary: 'Navigation principale',
    docs: 'Documentation',
    blog: 'Blog',
    donate: 'Pour les donateurs',
    menu: 'Menu',
    closeMenu: 'Fermer le menu',
    install: 'Installer',
    home: 'Accueil Hale',
    language: 'Langue'
  },
  hero: {
    eyebrow: 'Des outils santé en local pour Android',
    lede:
      "Un tableau de bord Santé Connect (Health Connect) privé pour consulter, noter, importer et comprendre vos données de santé, sans compte, sans publicité, sans analyse d'usage et sans cloud OpenVitals.",
    install: 'Installer sur Android',
    docs: 'Lire la documentation',
    actionsLabel: 'Actions OpenVitals'
  },
  proof: {
    label: 'Garanties de confidentialité OpenVitals',
    points: [
      'Aucun compte cloud OpenVitals',
      "Aucune autorisation Internet dans l'application",
      "Aucune publicité, aucun SDK d'analyse d'usage",
      'Santé Connect reste la source de référence'
    ]
  },
  intro: {
    eyebrow: 'Pensé pour des personnes, pas pour des profils',
    title: "Vos données de santé doivent vous être utiles, pas finir dans la base de données de quelqu'un d'autre.",
    text:
      "OpenVitals lit les enregistrements Santé Connect pris en charge, les transforme en vues quotidiennes claires et en écrans détaillés, et garde le contrôle sur l'appareil. C'est vous qui choisissez les autorisations à accorder et le moment où quelque chose est écrit."
  },
  privacy: {
    eyebrow: 'Notre approche de la confidentialité',
    title: "Pas de compte. Pas de fil d'actualité. Pas de commerce de données en coulisse.",
    text:
      "L'application Android repose sur des actions locales et explicites. Elle lit Santé Connect, stocke ses préférences sur l'appareil et n'écrit des données de santé qu'après une sauvegarde, une importation, un enregistrement d'activité, une modification ou une suppression.",
    link: 'Voir les détails sur la confidentialité',
    detailsLabel: 'Détails sur la confidentialité',
    items: [
      {
        title: 'En local par défaut',
        text: "Le tableau de bord de l'application ne nécessite aucun serveur OpenVitals."
      },
      {
        title: "C'est vous qui accordez l'accès",
        text: 'Les autorisations Santé Connect restent visibles et sont accordées en connaissance de cause.'
      },
      {
        title: 'Open source',
        text: "L'application Android et sa documentation sont disponibles sur GitHub."
      }
    ]
  },
  devices: {
    eyebrow: 'Objets connectés',
    title: 'Fonctionne avec votre montre.',
    text:
      "Associez les montres Garmin, Wear OS et Huawei et la balance Xiaomi dans OpenWatch, du même projet, ou n'importe quel autre objet connecté via Gadgetbridge ou l'application officielle de son fabricant. Tout arrive dans Santé Connect, et OpenVitals rassemble le tout dans un seul tableau de bord privé.",
    link: 'Comment fonctionne la synchronisation avec Santé Connect',
    listLabel: 'Montres et capteurs compatibles',
    points: [
      {
        title: 'Tout objet connecté qui écrit dans Santé Connect',
        text: "Qu'il passe par OpenWatch, Gadgetbridge ou l'application officielle du fabricant, si l'application compagnon synchronise ses données avec Santé Connect, OpenVitals les voit. Avec OpenWatch sur le téléphone, les deux applications partagent un même profil corporel et le tableau de bord affiche votre montre avec sa batterie et un bouton de synchronisation."
      },
      {
        title: 'Sommeil, fréquence cardiaque, pas et entraînements',
        text: "Toutes les mesures de votre objet connecté arrivent dans Santé Connect : phases de sommeil, fréquence cardiaque, VFC, pas et entraînements s'affichent dans un tableau de bord clair."
      },
      {
        title: 'Les capteurs en direct passent par OpenWatch',
        text: "Les ceintures cardiaques, les capteurs de vitesse, de cadence et de puissance d'un vélo et les capteurs de foulée s'associent dans OpenWatch et donnent des données en direct à OpenVitals pendant l'enregistrement d'un entraînement, tout comme la fréquence cardiaque de votre montre."
      }
    ]
  },
  features: {
    eyebrow: 'Ce que fait OpenVitals',
    title: 'Consulter, importer, enregistrer, noter et comprendre. Le tout sur votre téléphone.',
    cards: [
      {
        title: 'Toutes vos mesures au même endroit',
        text: "Activité, sommeil, cœur, corps, hydratation, nutrition, cycle et médicaments sur un seul tableau de bord quotidien. Tendances, statistiques et écrans détaillés s'ouvrent d'un simple appui quand vous voulez savoir ce qui a changé. Chaque tuile se règle de petite à grande, et les pas, les boissons et le sommeil affichent un graphique quand ils ont la place.",
        accent: '#0f766e'
      },
      {
        title: 'Importez ce que vous avez déjà',
        text: "Importez vos exports Apple Santé et vos fichiers FIT, GPX, KML/KMZ, TCX et CSV, un par un ou par dossiers entiers. Un CSV peut contenir les pesées d'une balance, les nuits d'une appli de sommeil, un relevé de tension, un tableau de vos repas, une liste d'aliments ou les entraînements que vous avez exportés. L'historique que vous avez construit ailleurs vous suit.",
        accent: '#2f6f9f'
      },
      {
        title: 'Enregistrez activités et entraînements',
        text: "Itinéraires GPS tracés sur des cartes hors ligne qui pivotent et vous suivent, guidage CoMaps étape par étape en direct avec l'itinéraire prévu sur la carte, capteurs BLE de fréquence cardiaque, de cadence et de puissance, annonces vocales, tours et comptage des répétitions. Une marche, une course ou une sortie à vélo avec GPS peut se mettre en pause et reprendre toute seule. Un enregistrement peut viser un objectif : une durée, une distance, une allure, des intervalles, une zone de fréquence cardiaque ou une dépense d'énergie. Des plans d'entraînement créés une fois puis suivis en séances guidées, avec séries, charge et repos pour chaque exercice, répétitions comptées par le téléphone et temps de repos avec compte à rebours. Les itinéraires importés et enregistrés voient leur altitude corrigée grâce aux tuiles d'altitude stockées sur le téléphone. Tout entraînement s'exporte sans son itinéraire en TCX, FIT ou CSV. Rien n'est écrit dans Santé Connect tant que vous n'avez pas sauvegardé.",
        accent: '#d95c3f'
      },
      {
        title: 'Fonctionne avec votre montre',
        text: "Les montres Garmin et Wear OS et la balance Xiaomi se synchronisent via OpenWatch, du même projet ; tout autre objet connecté via Gadgetbridge ou l'application du fabricant. Tout arrive dans Santé Connect et dans un seul tableau de bord. Avec OpenWatch sur le téléphone, les deux applications partagent un même profil corporel et l'objectif d'eau quotidien, le tableau de bord affiche la batterie de votre montre avec un bouton de synchronisation, un enregistrement peut utiliser la fréquence cardiaque de la montre, et une course enregistrée sur une montre Wear OS affiche sa dynamique de course.",
        accent: '#a07b00'
      },
      {
        title: "Notez les chiffres que personne d'autre ne connaît",
        text: "La pesée complète d'une balance impédancemètre, du poids et de la masse grasse à l'eau corporelle, taille, tension artérielle avec son contexte de mesure, les matins comparés aux soirs et ses catégories selon les recommandations de votre choix (ACC/AHA, ESH, ESC ou ISH), VFC, glycémie, VO2 max, repas, boissons, aliments définis une fois avec leurs nutriments puis notés par portion, totaux quotidiens de n'importe quel nutriment saisis directement, une nuit de sommeil ou une sieste, et minutes de pleine conscience. Saisie manuelle rapide, avec rappels et widgets pour l'écran d'accueil.",
        accent: '#1f9d55'
      },
      {
        title: 'Un rapport à remettre à votre médecin',
        text: "Choisissez des mesures et une période, et l'application crée un PDF sur votre téléphone : graphiques, statistiques et sections cliniques pour la tension artérielle, la glycémie, les entraînements, le sommeil, le suivi du cycle et les médicaments. Chaque nutriment que vous saisissez, des fibres au sélénium, peut avoir son propre graphique. Partagez-le ou enregistrez-le ; rien n'est mis en ligne.",
        accent: '#4f5d9e'
      },
      {
        title: 'Un suivi du cycle qui reste le vôtre',
        text: "Un journal du jour pour noter, un élément à la fois, saignements, douleur, humeur, énergie, symptômes, notes et tests. Les fourchettes des prochaines règles viennent de votre propre historique, un schéma de pilule contraceptive vous rappelle les jours de prise, et Santé Connect conserve ses enregistrements tandis que le journal reste sur votre téléphone, protégé par sa propre autorisation.",
        accent: '#b03a5b'
      },
      {
        title: 'Vos médicaments, selon votre calendrier',
        text: "Un calendrier quotidien, certains jours de la semaine, tous les quelques jours ou si besoin. Le rappel de chaque prise vous permet de noter la dose comme prise, de l'ignorer ou de la repousser de 10 minutes, et le journal des prises affiche des totaux et un graphique. L'appli peut compter ce qu'il vous reste à la maison, et le rappel vous dit quand en racheter. Pour une vitamine ou un complément alimentaire, vous pouvez indiquer ce que contient un comprimé, et chaque prise l'ajoute à votre nutrition. Les noms de médicaments sont proposés à partir de registres publics pendant la saisie et, à partir d'Android 14, un médicament figure aussi dans vos dossiers médicaux.",
        accent: '#a3459a'
      },
      {
        title: 'Des indicateurs calculés sur votre téléphone',
        text: "Scores de sommeil, Énergie corporelle et Forme du jour sont calculés sur l'appareil, par rapport à vos propres références. L'Énergie corporelle tient compte de la qualité de votre sommeil, pas seulement de sa durée : efficacité, temps éveillé, sommeil profond et sommeil paradoxal (REM). Aucun cloud ne lit vos données pour vous dire comment vous avez dormi.",
        accent: '#6b5dd3'
      },
      {
        title: 'Une copie locale de Santé Connect',
        text: "OpenVitals garde une copie des enregistrements Santé Connect qu'il peut lire, et ses écrans lisent cette copie au lieu d'attendre Santé Connect : ils s'ouvrent vite et la limite de requêtes ne les vide plus. Ce que vous enregistrez ou importez arrive aussitôt dans la copie et rejoint Santé Connect aussi vite qu'il l'accepte, si bien qu'un gros export Apple Santé va jusqu'au bout. La copie reste sur votre téléphone, et Réglages, Sauvegarde enregistre tout dans un seul fichier chiffré par mot de passe que vous conservez.",
        accent: '#52606d'
      }
    ]
  },
  screens: {
    label: "Captures d'écran d'OpenVitals",
    eyebrow: "Aperçu de l'application",
    title: "Pensé pour voir la journée d'un coup d'œil, puis entrer dans le détail quand c'est important.",
    items: [
      {
        src: '/images/screens/fr/heart-rate-day.png',
        alt: 'OpenVitals: Fréquence cardiaque',
        label: 'Fréquence cardiaque'
      },
      {
        src: '/images/screens/fr/log-metrics.png',
        alt: 'OpenVitals: Ajouter une entrée',
        label: 'Ajouter une entrée'
      },
      {
        src: '/images/screens/fr/imports.png',
        alt: 'OpenVitals: Import & export',
        label: 'Import & export'
      },
      {
        src: '/images/screens/fr/health-report.png',
        alt: 'OpenVitals: Rapport de santé',
        label: 'Rapport de santé'
      }
    ]
  },
  reviews: {
    label: 'Avis Google Play',
    eyebrow: 'Sur Google Play',
    title: "Ce qu'en disent les personnes qui l'utilisent au quotidien.",
    text: "Avis publics de la fiche Google Play, cités mot pour mot dans leur langue d'origine.",
    link: 'Lire tous les avis sur Google Play',
    trackLabel: 'Carrousel des avis, faites défiler horizontalement pour en voir plus',
    ratingLabel: '{rating} étoiles sur 5',
    translatedNote: 'Traduit par Google',
    // Verbatim from the Google Play listing, newest first.
    items: [
      {
        author: 'Peter',
        rating: 5,
        date: '2026-08-31',
        text: 'fantastic app, no account no cloud and much better features than google health. And the vest part: it is open source.'
      },
      {
        author: 'James Wiles',
        rating: 5,
        date: '2026-08-27',
        text: "It's like the Fitbit app from back when the Fitbit app was good. Fantastic work!"
      },
      {
        author: 'Vlastní Cestou',
        rating: 5,
        date: '2026-08-25',
        text: "Refreshing to find a health app that actually respects privacy - no account, no ads, no tracking, and it reads Health Connect data more reliably than Google's own Fit app. Daily Readiness and Body Energy insights are genuinely useful, and the dev is quick to respond to feedback. Open source too - impressive work for a solo project!"
      },
      {
        author: 'Przemyslaw Kusiak',
        rating: 5,
        date: '2026-08-23',
        text: 'Great app! I use it to import FIT and TCX workouts to Google Health'
      },
      {
        author: 'José Papaianni',
        rating: 5,
        date: '2026-08-10',
        text: 'Finally! A transparent health tracking app'
      },
      {
        author: 'Ezequiel Aciar',
        rating: 5,
        date: '2026-08-10',
        text: 'everything I was looking for!'
      },
      {
        author: 'aniket kadam',
        rating: 5,
        date: '2026-07-06',
        text: "great app! The developer deserves big praise. He's great with feedback and resolution. Thank you!"
      },
      {
        author: 'Joshua King',
        rating: 5,
        date: '2026-07-04',
        text: 'Exactly what I wanted from the Google Health app but better! Great work man! 👏'
      },
      {
        author: 'Karan Dhillon',
        rating: 5,
        date: '2026-06-13',
        text: "as an android engineer, i am really disappointed how google's own google health app cannot correct query their own health connect repo. Yet this app does that job flawlessly!"
      },
      {
        author: 'Rob Pitt',
        rating: 5,
        date: '2026-06-05',
        text: "Cool little tool that displays health data with no forced data collection, in fact according to Gemini, it currently doesn't even have system level permission to access the Internet."
      }
    ]
  },
  install: {
    eyebrow: 'Obtenir OpenVitals',
    title: 'Installez OpenVitals sur Android.',
    text: "Choisissez la source Android qui correspond à votre façon de mettre à jour vos applications. OpenVitals est aussi proposé en versions signées pour qui préfère télécharger directement depuis le projet.",
    moreLabel: "Plus de ressources d'installation",
    guide: "Guide d'installation",
    haleFdroid: 'Dépôt F-Droid de Hale',
    cards: [
      {
        title: 'Google Play',
        text: "Passez par la voie standard d'installation et de mise à jour d'Android.",
        hrefKey: 'playStore',
        badge: '/images/google-play-badge.png',
        alt: 'Disponible sur Google Play'
      },
      {
        title: 'F-Droid',
        text: "Installez-la depuis le catalogue d'applications Android libres et open source.",
        hrefKey: 'fdroid',
        badge: '/images/fdroid-badge.svg',
        alt: 'Disponible sur F-Droid'
      },
      {
        title: 'Versions sur GitHub',
        text: 'Téléchargez les APK signés directement depuis le projet.',
        hrefKey: 'releases',
        badge: '/images/github-releases-badge.svg',
        alt: 'Disponible sur GitHub'
      }
    ]
  },
  support: {
    eyebrow: 'Soutenir le projet',
    title: 'Aidez OpenVitals à grandir.',
    text: "Laissez un avis positif sur Google Play, traduisez l'application Android pour toucher plus de monde, ou financez le travail continu de développement, de tests, de documentation, de publication et de maintenance de ce projet libre et open source.",
    actionsLabel: 'Soutenir OpenVitals',
    review: 'Donner un avis sur Google Play',
    translate: 'Traduire OpenVitals',
    liberapayAlt: 'Soutenir OpenVitals sur Liberapay',
    more: "D'autres façons de soutenir le projet"
  },
  footer: {
    publisher: 'Publié par Hale MTÜ, association à but non lucratif.',
    nav: 'Navigation du pied de page',
    documentation: 'Documentation',
    privacy: 'Confidentialité',
    source: 'Code source',
    translate: 'Traduire',
    support: 'Soutenir'
  }
}

export default fr
