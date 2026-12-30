import type { SiteContent } from './types'

const content: SiteContent = {
  meta: {
    home: {
      title: 'IndexOne — notes de réunion IA privées sur votre Mac',
      description: 'Enregistrez sur votre Mac sans bot, transcrivez sur votre Mac, interrogez Ivy et vérifiez vos notes avec l’enregistrement. Pour enregistrer vos interlocuteurs, activez la capture du son système et accordez l’autorisation macOS. Gratuit sur Mac ; vos espaces cloud s’ouvrent dans n’importe quel navigateur.',
    },
    features: {
      breadcrumb: 'Fonctionnalités',
      title: 'Fonctions — transcription de réunions, Ivy et notes sur Mac',
      description: 'Transcription double flux sur votre Mac (avec la capture du son système activée et l’autorisation macOS accordée), Ivy en appel, questions sur toutes vos réunions, preuves, projets, plugins, serveurs d’IA locaux et export Markdown.',
    },
    privacy: {
      breadcrumb: 'Confidentialité',
      title: 'Confidentialité IndexOne — IA locale et ce qui quitte le Mac',
      description: 'Transcription et IA sur l’appareil, notes et transcriptions chiffrées, dossiers verrouillés par Touch ID, filtre de masquage. Voyez ce que chaque IA envoie.',
    },
    pricing: {
      breadcrumb: 'Tarifs',
      title: 'Tarifs IndexOne — Free, Personal et Team',
      description: 'IndexOne est gratuit sur Mac. Offres cloud : Personal 49 PLN par mois, Team 75 PLN HT par place, toutes deux avec transcription cloud soumise à des limites. Les offres cloud sont en vente dans l’app web.',
    },
    changelog: {
      breadcrumb: 'Nouveautés',
      title: 'Nouveautés IndexOne — notes de version de l’app Mac',
      description: 'Les notes de chaque version d’IndexOne pour Mac, de la plus récente à la plus ancienne : nouveautés pour Ivy, organisations et confidentialité, correctifs.',
    },
    meetingBot: {
      breadcrumb: "Bot de réunion",
      title: "Bot de réunion IndexOne — informations pour les participants",
      description: "Le bot IndexOne enregistre une réunion à laquelle vous participez. Qui est responsable, ce qui est enregistré et pourquoi, la durée de conservation et comment exercer vos droits.",
    },
    ogImageAlt: 'IndexOne — notes de réunion IA privées sur votre Mac',
  },
  common: {
    skipToContent: 'Aller au contenu',
    homeAria: 'Accueil IndexOne',
    primaryNav: 'Navigation principale',
    footerNav: 'Pied de page',
    language: 'Langue',
  },
  nav: {
    features: 'Fonctionnalités',
    privacy: 'Confidentialité',
    pricing: 'Tarifs',
    faq: 'FAQ',
    docs: 'Documentation',
    github: 'GitHub',
    changelog: 'Nouveautés',
    download: 'Télécharger',
    login: 'Se connecter',
  },
  theme: {
    label: 'Thème',
    modesGroup: 'Mode',
    modes: { light: 'Clair', dark: 'Sombre', system: 'Système' },
  },
  hero: {
    githubAria: 'IndexOne sur GitHub',
    title: 'Des notes de réunion que l’on peut rembobiner.',
    sub: 'IndexOne enregistre, transcrit et prend des notes sur votre Mac sans qu’un bot rejoigne l’appel.',
    download: 'Télécharger pour Mac — gratuit',
    note: 'Apple Silicon (M1 ou plus récent) · macOS 13.4+ · aucun compte nécessaire sur Mac',
  },
  home: {
    demo: {
      label: 'Démonstration d’IndexOne',
      alt: 'Un appel est enregistré avec des sous-titres en direct, Ivy répond à une question, puis une note terminée s’ouvre et l’une de ses lignes mène à son origine possible dans la transcription.',
      steps: ['Enregistrer', 'Demander à Ivy', 'Lire la note', 'Vérifier l’origine'],
    },
    motion: { pause: 'Mettre en pause', play: 'Lire', replay: 'Relire' },
    receipts: {
      title: 'Quand a-t-on dit ça ?',
      sub: 'Choisissez une ligne de cette note d’exemple pour voir de quel moment de l’enregistrement elle peut provenir.',
      written: 'Dans la note',
      possible: 'Origine possible',
      timeline: 'Enregistrement d’exemple, 47 minutes',
      me: 'Moi',
      others: 'Autres',
      rows: [
        {
          claim: 'Atlas passe en GA le 30 mai.',
          said: 'Alors notons-le comme décision. Atlas passe en GA le 30 mai.',
        },
        {
          claim: 'Limiter la refonte à l’onboarding, à la recherche et au détail des notes.',
          said: 'Sur la refonte, je veux réduire le périmètre. L’onboarding, la recherche et la vue de détail des notes. Tout le reste attendra.',
        },
        {
          claim: 'Deux partenaires de conception pour le pilote Sales Engine.',
          said: 'Pour le pilote Sales Engine, nous avons deux partenaires de conception en vue.',
        },
      ],
      open: {
        claim: 'Les changements de tarifs sont reportés au T3.',
        said: 'Aucun passage correspondant trouvé. Vérifiez ce point avec l’enregistrement.',
      },
      link: 'Comment fonctionnent les preuves',
    },
    ivy: {
      title: 'Posez vos questions pendant l’appel.',
      body: 'Un nom ou une date vous a échappé ? Demandez à Ivy. L’enregistrement continue, et la réponse indique les réunions et les notes dont elle provient.',
      question: 'Qu’avons-nous décidé pour la refonte mobile ?',
      answer: 'Limiter la refonte aux trois parcours principaux : onboarding, recherche et détail de la note.',
      sources: 'Sources',
      meetings: ['Appel client – Acme Corp', 'Planification de la roadmap T2'],
      link: 'Ce qu’Ivy sait faire',
    },
    privacy: {
      title: 'Choisissez où vivent vos réunions.',
      optional: 'Facultatif',
      local: {
        title: 'Sur ce Mac',
        points: [
          'La transcription et Ivy sur ce Mac peuvent fonctionner sans réseau une fois les modèles téléchargés.',
          'Les notes, transcriptions et l’index de recherche sont stockés chiffrés.',
          'Les dossiers verrouillés ne s’ouvrent qu’avec Touch ID ou le mot de passe de votre Mac.',
        ],
      },
      cloud: {
        title: 'Dans le cloud',
        points: [
          'Les espaces Personnel et d’organisation s’ouvrent dans n’importe quel navigateur.',
          'Les serveurs d’IndexOne sont hébergés dans l’UE (AWS, Suède).',
          'Ivy dans le cloud envoie le texte nécessaire à une tâche à Anthropic, qui peut le traiter en dehors de l’EEE.',
        ],
      },
      note: 'Claude Code et Codex restent désactivés tant que vous n’avez pas donné votre accord une fois, et les e-mails, les numéros ressemblant à des numéros de carte, les numéros de téléphone et les numéros de compte bancaire sont supprimés avant tout envoi.',
      more: 'Lire le modèle de confidentialité',
    },
    pricing: { title: 'Commencez gratuitement sur votre Mac.' },
    schema: [
      'Interroger Ivy pendant une réunion',
      'Transcription des appels sur votre Mac',
      'Des preuves qui renvoient au moment probable de l’enregistrement',
      'Bibliothèque chiffrée sur votre Mac',
      'Dossiers verrouillés avec Touch ID',
      'Export Markdown et serveur MCP local',
    ],
  },
  privacy: {
    hosting: {
      title: 'Serveurs et base de données',
      body: 'Nous hébergeons les serveurs et la base de données d’IndexOne dans l’Union européenne (AWS, Suède). Dans le mode par défaut d’Ivy dans le cloud, le texte nécessaire à la tâche est envoyé à Anthropic, qui peut le traiter en dehors de l’EEE. Pour Study notes et pour les questions sur des images, les images ou images de vidéo sélectionnées y sont aussi envoyées. Les détails figurent dans la politique de confidentialité.',
      policyLink: 'Politique de confidentialité (en anglais)',
    },
    lifecycle: {
      "title": "Cycle de vie des données · offres cloud",
      "items": [
        {
          "title": "Combien de temps les données sont-elles conservées ?",
          "body": "L’audio dans le cloud est conservé 30 jours par défaut ; Free peut choisir 7, 14 ou 30 jours, Personal et Team aussi 90. Les notes, transcriptions et fichiers ordinaires restent jusqu’à leur suppression par leur propriétaire, dans la limite du stockage."
        },
        {
          "title": "Que se passe-t-il après un changement vers un plan inférieur ?",
          "body": "L’annulation prend effet à la fin de la période payée. Lecture, export et suppression restent disponibles avec les droits d’accès."
        },
        {
          "title": "Qui garde les données si je quitte l’organisation ?",
          "body": "Le contenu de l’organisation reste dans l’organisation. Un départ ou un retrait d’accès empêche sa lecture et son export."
        }
      ]
    },
    title: 'Qu’est-ce qui quitte votre Mac ?',
    leadHtml: 'Dans l’espace « Sur ce Mac », la transcription, la recherche et Ivy sur ce Mac peuvent fonctionner <b>sans aucun réseau</b> une fois les modèles vocaux téléchargés. Les rares éléments qu’IndexOne envoie de lui-même ne contiennent aucun contenu de réunion, et chacun est listé ci-dessous. Si vous choisissez Claude Code ou Codex, un consentement et un filtre de masquage se placent devant cette sortie.',
    requirement: 'L’app IndexOne pour macOS nécessite un Mac avec Apple Silicon (M1 ou plus récent).',
    cards: {
      'offline': {
        title: 'Vos réunions restent sur l’appareil',
        body: 'Avec Ivy sur ce Mac et des modèles téléchargés une fois, votre audio et vos transcriptions ne touchent jamais le réseau. Le raisonnement se fait sur votre Mac.',
      },
      'at-rest': {
        title: 'Deux couches de chiffrement au repos',
        body: 'Les notes, les transcriptions et l’index de recherche sont chiffrés avec SQLCipher. Par-dessus, un verrou <b>AES-256-GCM</b> par dossier scelle aussi l’audio, les vidéos et les fichiers, avec des clés de contenu enveloppées par une clé maîtresse que seuls <b>Touch ID</b> ou le mot de passe de votre Mac libèrent.',
      },
      'gated': {
        title: 'Chaque lecture est contrôlée',
        body: 'Un dossier scellé et verrouillé ne laisse rien fuiter — ni dans l’app, ni dans la recherche, le graphe, MCP, ni même dans le chemin audio. Les réunions verrouillées apparaissent simplement comme <b>Locked</b>.',
      },
      'seals': {
        title: 'Les sceaux vérifient avant d’effacer',
        body: 'IndexOne vérifie que le texte chiffré se déchiffre correctement <b>avant</b> d’effacer le texte en clair — le contenu n’est jamais perdu, et le verrouillage est entièrement réversible.',
      },
      'screen-share': {
        title: 'Attentif au partage d’écran',
        body: 'Un observateur peut reverrouiller automatiquement les dossiers scellés et effacer la clé en cache dès qu’un partage d’écran est détecté — un écran partagé ne peut donc pas dévoiler vos notes privées.',
      },
      'firewall': {
        title: 'Filtre de masquage',
        body: 'Si vous activez un jour un résumeur cloud, les e-mails et les numéros de téléphone, de carte et de compte bancaire sont d’abord supprimés, et rien n’est envoyé tant que vous n’avez pas donné <b>votre accord une fois</b>. Les noms des personnes ne sont pas supprimés : pour une réunion dont les noms doivent rester sur votre Mac, utilisez Ivy sur ce Mac.',
      },
      'update-check': {
        title: 'Ce qu’IndexOne envoie sans que vous le demandiez',
        body: 'Au lancement, IndexOne demande à GitHub s’il existe une version plus récente ; la requête indique la version que vous utilisez, et rien d’autre. Tant que la vérification des mises à jour est activée (c’est le cas par défaut), ou si un compte s’est déjà connecté sur ce Mac, il demande aussi au serveur IndexOne, au lancement puis toutes les heures, si votre version est toujours prise en charge, sans aucun contenu. Une fois par jour, il envoie un petit message d’usage : un identifiant d’installation aléatoire, les versions de l’app et de macOS, l’architecture du processeur, ainsi que la langue et la région du système — pas de réunions, de notes, d’enregistrements ni de noms. Il est envoyé sans votre compte. La première fois que vous transcrivez, il télécharge depuis Hugging Face deux petits modèles vocaux, pour la détection de la voix et la séparation des intervenants. Désactivez la vérification des mises à jour dans <b>Réglages › Mises à jour › Plus</b> et le message d’usage dans <b>Réglages › Signaler un problème</b>. Sans la vérification des mises à jour, la question sur la version s’arrête aussi, sauf si un compte s’est déjà connecté sur ce Mac. Ce sont les seules choses sur cette page qui se produisent sans que vous le demandiez, et c’est justement pour cela qu’elles y figurent.',
      },
    },
    tableCaption: 'Où tourne chaque fournisseur d’IA, et si le texte des réunions quitte votre Mac',
    tableHeaders: ['Ivy / fournisseur', 'Où il tourne', 'Le texte des réunions quitte-t-il votre Mac ?'],
    providers: {
      'on-device': { name: 'Ivy sur ce Mac', note: 'Bielik / Qwen', where: 'Entièrement local' },
      'ivy-web': { name: 'Ivy sur le web', note: 'Personnel et organisations', where: 'Cloud IndexOne, avec les modèles Claude d’Anthropic', leaves: 'Oui — l’espace lui-même est sur le web' },
      'claude-code': { name: 'Claude Code', where: 'CLI locale → cloud' },
      'codex': { name: 'Codex', note: 'la CLI d’OpenAI, exécutée sans outils', where: 'CLI locale → cloud' },
      'local-server': { name: 'Serveur d’IA local', note: 'Ollama, LM Studio, oMLX et autres', where: 'Votre Mac ou votre réseau', leaves: 'Non avec un serveur sur ce Mac. Vers un serveur ailleurs sur votre réseau seulement après confirmation de son adresse ; les e-mails, numéros de carte, de téléphone et de compte bancaire sont d’abord supprimés, les noms non' },
    },
    leavesYes: 'Seulement après consentement, après le filtre de masquage',
    leavesNo: 'Non',
    shotAlt: 'La page Protection des réglages IndexOne : le verrouillage de l’app, le moment où elle se reverrouille et les dossiers que vous pouvez protéger',
    footnote: 'IndexOne vous dit, en langage clair, exactement ce qui quitte votre Mac — et chaque appel à une IA cloud effectué depuis votre Mac est journalisé et vous est présenté. Chaque espace a un seul choix d’IA : Ivy sur ce Mac, Ivy sur le web, Claude Code, Codex ou votre propre serveur d’IA local. Dans l’espace « Sur ce Mac », les réunions restent sur votre Mac, sauf si vous choisissez Claude Code, Codex ou un serveur d’IA local ailleurs sur votre réseau.',
  },
  features: {
    title: 'De l’appel à une note vérifiable.',
    lead: 'Ce que fait IndexOne pendant une réunion, après, et avec tout ce que vous avez enregistré et écrit depuis.',
    items: {
      'workspaces': {
        title: 'Des espaces et des dossiers, à votre façon',
        body: 'Donnez à chaque client ou projet son propre espace et créez-y des dossiers. Les réunions, les notes et les projets sont réunis, et ce qui n’a pas de dossier attend dans la <b>Boîte de réception</b>.',
        points: [
          'Faites glisser un élément pour le classer, ou utilisez le menu Déplacer',
          'Décrivez l’ordre voulu et Ivy prépare un plan ; rien ne bouge sans votre confirmation, et vous pouvez annuler',
          'Protégez un espace ou un dossier avec Touch ID ou le mot de passe de votre Mac',
          'Sur votre Mac, la Corbeille garde les éléments supprimés 30 jours, ou la durée de votre choix, jusqu’à 90 jours',
        ],
        alt: 'Un dossier dans IndexOne avec ses réunions et ses notes, à côté de la barre latérale avec la Boîte de réception et la liste des espaces',
      },
      'dashboards': {
        title: 'Une page pour un sujet',
        body: 'Un projet rassemble les enregistrements, notes et documents d’un même sujet, sans les sortir de leurs dossiers. Les projets fonctionnent dans l’app Mac, dans l’espace « Sur ce Mac ».',
        points: [
          'Ajoutez des blocs Personnes, Promesses faites en réunion et Rappels, qui se remplissent seuls',
          'Gardez sur la page une question pour Ivy, avec sa réponse et sa date ; actualisez-la quand vous le souhaitez',
          'Interrogez Ivy sur les sources du projet',
        ],
        alt: 'La page d’un projet dans IndexOne : une question pour Ivy avec sa réponse, une liste de promesses, une réunion et un document',
      },
      'imports': {
        title: 'Apportez vos notes existantes',
        body: 'Réglages › Importer des données lit un <b>export Notion</b>, un <b>coffre Obsidian</b>, <b>Apple Notes</b> ou un dossier de <b>fichiers Markdown</b> sur votre Mac. IndexOne analyse d’abord la source et montre ce qui est nouveau et ce qui serait mis à jour.',
        points: [
          'Importez la transcription d’une autre app : VTT, SRT, DOCX ou TXT',
          'Chargez un enregistrement MP4, MOV ou M4V et obtenez-en une réunion',
          'Restaurez une sauvegarde IndexOne de la même façon',
        ],
        alt: 'La page Importer des données des réglages IndexOne, avec Notion comme source et le bouton qui analyse un export',
      },
      'ivy': {
        title: 'Interrogez Ivy pendant la réunion',
        body: 'Saisissez une question pendant l’enregistrement. Ivy répond à partir de la conversation et de ce que vous avez enregistré et écrit auparavant, et liste les réunions utilisées. L’enregistrement continue.',
        points: [
          'Ajoutez la réponse à votre note en un clic',
          'Activez une alerte quand des propos contredisent vos notes',
          'Ivy sur ce Mac utilise des modèles Qwen ou Bielik que vous téléchargez une fois ; les questions et les réponses restent sur votre Mac',
          'Un assistant vocal avec phrase d’activation est aussi disponible, désactivé par défaut',
        ],
        alt: 'Ivy répond à une question pendant un enregistrement, avec les deux réunions dont vient la réponse',
      },
      'ask': {
        title: 'Interrogez des mois de réunions',
        body: 'Posez une question sur tout le contenu d’un espace, ou choisissez les réunions, notes, documents ou le projet qu’Ivy doit lire. Chaque réponse liste ses sources : vous pouvez les ouvrir et vérifier.',
        points: [
          'Les dossiers verrouillés restent hors des réponses tant que vous ne les déverrouillez pas',
          'Retrouvez vos conversations précédentes dans l’Historique',
          'Transformez une réponse en rappel ou en tâche',
          'Utilisez Ivy sur ce Mac, Ivy sur le web, Claude Code, Codex ou votre propre serveur d’IA local',
        ],
        alt: 'Une réponse d’Ivy sur un projet, avec ses quatre sources listées en dessous',
      },
      'transcription': {
        title: 'Enregistrez et transcrivez sur votre Mac',
        body: 'Autorisez l’audio du système dans macOS : IndexOne enregistre votre micro et les autres participants en deux flux. Dans l’espace « Sur ce Mac », Whisper transcrit les deux sur votre Mac et les étiquette Moi et Autres.',
        points: [
          'Sous-titres en direct, vos propres notes et des repères pendant l’enregistrement',
          'Une petite barre d’enregistrement par-dessus toutes les apps (⌘⇧R)',
          'Des modèles Whisper adaptés à différents Mac, jusqu’à large-v3',
          'Enregistrez aussi l’écran avec le plugin gratuit Enregistrement de l’écran (macOS 14 ou ultérieur)',
        ],
        alt: 'La page d’une réunion avec le lecteur et un résumé à gauche et, à droite, la transcription étiquetée Moi et Autres',
      },
      'memory': {
        title: 'Les personnes et les projets, reliés pour vous',
        body: 'IndexOne reconnaît les personnes et les projets de vos réunions et les relie sur une carte. Ouvrez une personne pour voir ses engagements en cours et les réunions qui la mentionnent.',
        points: [
          'Acceptez, modifiez ou rejetez ce qu’Ivy propose de retenir sur ce Mac',
          'Des rappels et des briefs réguliers à partir de vos réunions récentes',
          'Une revue qui recherche les contradictions et les notes obsolètes',
          'Les dossiers verrouillés n’apparaissent pas sur la carte',
        ],
        alt: 'La carte des réunions, notes, documents et personnes dans IndexOne, avec des traits entre les éléments liés',
      },
      'receipts': {
        title: 'Vérifiez une ligne dans l’enregistrement',
        body: 'Pour les réunions de l’espace « Sur ce Mac », IndexOne associe des lignes de la note au moment dont elles proviennent le plus probablement. Choisissez <b>Détails, étiquettes et langues</b> dans le menu ⋯ de la réunion, puis sélectionnez une preuve : le lecteur se place à ce moment et la transcription surligne le passage.',
        points: [
          'Chaque preuve montre l’affirmation, qui l’a dite et à quelle heure',
          'Une preuve montre la source probable ; elle ne prouve pas l’affirmation',
          'Les lignes sans correspondance n’ont pas de preuve : vous savez quoi vérifier vous-même',
        ],
        alt: 'La carte Preuves sous une note de réunion : trois affirmations, chacune avec l’étiquette de l’intervenant et une heure dans l’enregistrement',
      },
      'markdown': {
        title: 'Vos notes en fichiers Markdown',
        body: 'Enregistrez une réunion en Markdown ou en PDF, ou copiez toute la bibliothèque de l’espace « Sur ce Mac » dans un dossier de fichiers <code>.md</code> qui s’ouvrent dans tout éditeur de texte.',
        points: [
          'Un serveur MCP en lecture seule sur votre Mac permet à Claude, Codex, Cursor et d’autres apps de chercher dans vos notes ; il est arrêté tant que vous ne le démarrez pas',
          'Les espaces Personnel et d’organisation ont un serveur MCP distant, accessible avec un jeton que vous pouvez révoquer',
          'Exportez le son ou la vidéo d’une réunion dans un fichier',
        ],
        alt: 'Une note de réunion dans IndexOne avec son résumé, ses décisions et ses tâches',
      },
      'notes': {
        title: 'Une place pour vos autres notes',
        body: 'Écrivez dans les mêmes espaces que vos réunions. Sélectionnez du texte et appuyez sur <b>⌘J</b> : Ivy peut le raccourcir, l’affiner ou le traduire, vérifier des faits ou suivre votre propre consigne. Vous voyez le résultat avant que quoi que ce soit ne soit remplacé.',
        points: [
          'Liez des notes avec [[ et voyez ce qui renvoie vers elles',
          'Des modèles et des styles pour les notes qu’Ivy rédige à partir des réunions',
          'Des compétences qui changent la façon dont Ivy écrit : celles d’IndexOne, les vôtres ou celles de la communauté',
          'Le plugin Notes d’étude transforme un cours enregistré en une note avec chapitres et questions',
        ],
        alt: 'Une note ouverte dans l’éditeur avec un passage sélectionné et le menu d’Ivy : Raccourcir, Affiner, Traduire et Plus',
      },
    },
  },
  offer: {
    web: "Ouvrir le web",
    trialTitle: "Gratuit chaque mois",
    trial: "Chaque compte gratuit reçoit chaque mois civil (UTC) 200 000 unités Ivy et 2 heures de transcription cloud, sans carte. Les fonctions locales sur Mac n’ont pas de limite d’offre.",
    meterTitle: "Transcription cloud dans les offres payantes",
    meter: "Personal et Team comprennent la transcription cloud. En cas d’usage intensif, les nouveaux enregistrements peuvent passer dans une file d’attente plus lente. Les limites et les règles d’utilisation raisonnable figurent dans les Conditions d’utilisation. La transcription effectuée sur votre Mac n’est pas soumise aux quotas de l’offre.",
    fairUse: "Personal et Team comprennent la transcription cloud. En cas d’usage intensif, les nouveaux enregistrements peuvent passer dans une file d’attente plus lente. Les limites et les règles d’utilisation raisonnable figurent dans les Conditions d’utilisation. La transcription effectuée sur votre Mac n’est pas soumise aux quotas de l’offre.",
    fairUseLink: "Lire les Conditions d’utilisation (en anglais)",
    privacyTitle: "Local et cloud",
    privacy: "Le traitement local Mac reste sur le Mac. Le cloud standard stocke et traite les contenus sur des serveurs lisibles par l’opérateur, sans chiffrement de bout en bout. Le masquage de motifs n’est pas une anonymisation complète. Un abonnement ne donne pas accès aux espaces privés.",
    detailsTitle: "Détails des offres",
    details: "Le quota Free se renouvelle au début de chaque mois civil (UTC). Les quotas Personal et Team se renouvellent au début de chaque période de facturation. Les enregistrements qui ne tiennent pas dans le quota rapide restant peuvent passer dans la file économique, plus lente. Quand un enregistrement ne tient pas dans le quota économique restant, le service ne l’accepte pas en transcription. Vous pouvez l’envoyer à nouveau après le renouvellement du quota. Les Conditions d’utilisation précisent le mode de décompte et la taille des quotas. Le cloud standard du compte n’est pas chiffré de bout en bout : l’opérateur peut lire le contenu stocké et traité. Le masquage de motifs n’est pas une anonymisation complète. Le traitement local sur votre Mac reste sur votre Mac. Une offre payante ne donne jamais accès aux espaces privés.",
    more: "Plus de détails sur la facturation",
    after: "Free comprend les notes de base, l’édition, la recherche ordinaire, la synchronisation, la lecture et l’export dans la limite de 1 Go, ainsi que le quota cloud mensuel. Les offres payantes ajoutent plus d’IA, de transcription et de stockage cloud.",
    team: "Personal et chaque organisation ont des abonnements et soldes distincts. Team : 2,25 millions d’unités Ivy interactives et 250 000 d’automatisation par place, ces dernières dans un pool commun. Stockage partagé par l’organisation. Une place ne change pas les droits. Jusqu’à 2 organisations gratuites de 5 membres partagent le stockage du compte fondateur.",
    lifecycle: "Audio cloud : 30 jours par défaut ; Free 7/14/30, payant aussi 90. Corbeille cloud : 30 jours, l’app affiche les jours restants. Résilier ne supprime pas les contenus ; droits payants jusqu’à la fin de période. Exportez l’audio avant expiration.",
    docs: "Offre et facturation",
    comparison: "Comparer les offres",
    feature: "Fonction de l’offre",
    local: "Outils Mac locaux",
    basics: "Notes cloud et synchronisation dans le navigateur",
    ivy: "Unités Ivy cloud / mois",
    asr: "Transcription cloud",
    asrBasic: "{hours} / mois",
    asrPaid: "{hours} en mode rapide, puis file économique (utilisation raisonnable)",
    hours: { one: "{count} heure", many: "{count} d’heures", other: "{count} heures" },
    days: { one: "{count} jour", many: "{count} de jours", other: "{count} jours" },
    screen: "Enregistrements d’écran dans le cloud",
    retention: "Conservation de l’audio cloud",
    storage: "Stockage cloud",
    gb: "Go",
    meetBot: "Bot Google Meet",
    included: "Inclus",
    notIncluded: "Non inclus",
    seat: "par place",
    unit: "Les unités Ivy sont un budget de traitement, pas des tokens bruts ni un nombre garanti de réponses. GB = un milliard d’octets.",
  },
  pricing: {
    title: "Commencez gratuitement. Voyez plus grand ensuite.",
    lead: "Les outils locaux sur Mac sont gratuits. Choisissez une offre cloud quand il vous en faut plus.",
    recommended: "Recommandé",
    currencyLabel: "Devise",
    note: "Personal inclut la TVA. Team à partir de {seats} places : {total} HT par mois au total. Les taxes et le prix final s’affichent dans l’app web avant l’achat.",
    billing: "Facturation en PLN ({personal} Personal, {team} HT par place Team) ; les prix en EUR et en USD sont approximatifs.",
    compareLink: "Comparer tous les détails",
    peek: { benefit: "Plus de transcription cloud", link: "Voir le plan Personal" },
    plans: {
      free: {
        name: "Free",
        audience: "Vos premières notes de réunion.",
        period: "par mois",
        points: [
          "Outils locaux sur Mac",
          "Notes dans le cloud et synchronisation",
          "{asr} de transcription cloud par mois",
          "{ivy} unités Ivy par mois",
          "{storage} Go de stockage cloud",
        ],
        cta: "Télécharger gratuitement",
        trust: "Sans carte bancaire",
      },
      personal: {
        name: "Personal",
        audience: "Plus d’espace pour votre travail.",
        period: "par mois, TVA incluse",
        points: [
          "Tout ce qu’offre Free",
          "{asr} de transcription cloud rapide, puis une file économique (utilisation raisonnable)",
          "{ivy} unités Ivy par mois",
          "{storage} Go de stockage cloud",
          "Enregistrements d’écran dans le cloud",
        ],
        cta: "Choisir Personal",
        trust: "Résiliable à tout moment",
      },
      team: {
        name: "Team",
        audience: "Un espace partagé pour votre équipe.",
        period: "HT par place et par mois, dès {seats} places",
        points: [
          "Notes et espace d’équipe partagés",
          "{asr} de transcription rapide par place, puis une file économique (utilisation raisonnable)",
          "{ivy} unités Ivy par place et par mois",
          "{storage} Go de stockage cloud par place",
          "Enregistrements d’écran dans le cloud",
          "Bot Google Meet",
        ],
        cta: "Choisir Team",
        trust: "Gérez votre offre dans l’app web",
      },
    },
  },
  faq: {
    title: 'Les questions qu’on nous pose en premier.',
    leadHtml: 'Des réponses courtes ici ; la <a href="/fr/docs/">documentation</a> donne tous les détails.',
    items: [
      {
        question: 'Que comprend Free ?',
        answer: 'Sur Mac, tout : enregistrement, transcription, notes, Ivy sur ce Mac et exports, sans compte et sans limite d’offre. Un compte gratuit ajoute les notes cloud, l’édition, la recherche, la synchronisation, la lecture et l’export dans le navigateur dans la limite de 1 GB, ainsi qu’un quota mensuel d’unités Ivy et de transcription cloud. Les offres payantes ajoutent plus de transcription cloud, plus d’unités Ivy et plus de stockage. En cas d’usage intensif, les nouveaux enregistrements peuvent passer dans une file d’attente plus lente ; les limites et les règles d’utilisation raisonnable figurent dans les Conditions d’utilisation.',
      },
      {
        question: 'Mon audio part-il dans le cloud ?',
        answer: 'Pas dans l’espace « Sur ce Mac » : la transcription s’y fait sur votre Mac avec Whisper, et votre audio reste sur le Mac. Du texte peut sortir : après masquage, vers Claude Code ou Codex une fois votre accord donné, ou avec les e-mails, numéros de carte, de téléphone et de compte bancaire supprimés, vers un serveur d’IA local de votre réseau une fois son adresse confirmée. Les images et les images de vidéo ne sortent que si vous l’autorisez : les images des notes peuvent aller vers Claude Code, et les images d’une vidéo importée vers Claude Code ou Codex. Les espaces Personnel et d’organisation vivent sur IndexOne sur le web : leurs enregistrements y sont donc stockés ; pour Study notes et les questions sur des images, Ivy sur le web envoie aussi les images ou images de vidéo sélectionnées à son fournisseur de modèles d’IA.',
      },
      {
        question: 'Qu’est-ce qu’Ivy ?',
        answer: 'Ivy est l’IA intégrée à IndexOne. Interrogez-la pendant une réunion sans arrêter l’enregistrement, ou plus tard, sur tout ce que vous avez enregistré et écrit. Chaque réponse cite les réunions et les notes dont elle provient. Chaque espace choisit une IA : Ivy sur ce Mac, Ivy sur le web pour Personnel et les organisations, votre propre serveur d’IA local, ou Claude Code ou Codex après consentement explicite.',
      },
      {
        question: 'Ai-je besoin d’une connexion internet ?',
        answer: 'Une fois, pour télécharger les modèles vocaux. Ensuite, l’enregistrement, la transcription, la recherche et Ivy sur ce Mac fonctionnent hors ligne. Les espaces Personnel et d’organisation s’ouvrent hors ligne depuis leur copie chiffrée et envoient vos modifications dès que vous êtes de nouveau en ligne. Ivy sur le web, Claude Code, Codex et les connecteurs nécessitent une connexion.',
      },
      {
        question: 'Ai-je besoin de Claude Code ?',
        answer: 'Non. Chaque espace a un seul choix d’IA : Ivy sur ce Mac, Ivy sur le web (Personnel et organisations), Claude Code, Codex ou votre propre serveur d’IA local, comme Ollama, LM Studio, oMLX ou llama.cpp.',
      },
      {
        question: 'Quelles langues sont prises en charge ?',
        answer: 'Whisper transcrit de nombreuses langues. Pour l’IA sur l’appareil, vous pouvez choisir les modèles multilingues Qwen3 ou les modèles Bielik, nativement polonais. Le plugin Languages rédige chaque note dans la langue de votre choix, peut ajouter une deuxième langue, traduit les réunions après coup et tient un glossaire des noms et des termes.',
      },
      {
        question: 'Pourquoi macOS demande-t-il l’autorisation Enregistrement de l’écran et de l’audio système ?',
        answer: 'C’est par cette autorisation que macOS permet à une app d’entendre l’audio des autres apps — les autres participants à l’appel. IndexOne n’enregistre que leur audio, sauf si vous activez le plugin Screen recording et choisissez Voice + screen.',
      },
      {
        question: 'Est-ce que ça marche avec un casque et sur les Mac Intel ?',
        answer: 'Avec un casque, oui : quand la capture du son système est activée et l’autorisation macOS accordée, l’audio de l’autre côté est capté depuis le système, pas depuis vos haut-parleurs. Sur les Mac Intel, non : l’app Mac nécessite Apple Silicon (M1 ou plus récent). Sur tout autre ordinateur, utilisez IndexOne dans le navigateur.',
      },
      {
        question: 'Existe-t-il une app pour iPhone ou Windows ?',
        answer: 'Une app iPhone arrive bientôt sur l’App Store. Sous Windows, Linux ou sur un Mac Intel, ouvrez IndexOne dans le navigateur à l’adresse app.index-one.io ; les enregistrements faits là sont transcrits dans le cloud et sont décomptés de votre offre.',
      },
      {
        question: 'Comment supprimer mon compte ?',
        answer: 'Connectez-vous à IndexOne sur le web, ouvrez Réglages › Compte et choisissez Supprimer le compte. Cela supprime définitivement votre compte IndexOne et votre espace Personnel avec tout son contenu. Ce que vous gardez dans l’espace « Sur ce Mac » reste sur votre Mac. Si vous ne pouvez pas vous connecter, écrivez à l’adresse d’assistance en bas de cette page.',
      },
      {
        question: 'IndexOne est-il open source ?',
        answer: 'Non. L’app est gratuite à télécharger et à utiliser, mais son code source n’est pas public. Les versions 2.8.0 et antérieures ont été publiées à l’origine sous licence GNU AGPL-3.0, à l’époque où leur code source était public.',
      },
    ],
  },
  changelog: {
    title: 'Nouveautés d\'IndexOne',
    lead: 'Chaque version de l\'app macOS, de la plus récente à la plus ancienne. Téléchargez la dernière version ou consultez toutes les versions et sommes de contrôle sur GitHub.',
    download: 'Télécharger la dernière',
    github: 'Toutes les versions sur GitHub',
    latest: 'Dernière',
    englishNote: 'Les notes de version sont publiées en anglais.',
    versions: 'Versions',
    filterLabel: 'Afficher les versions',
    filters: { all: 'Toutes', features: 'Nouveautés', fixes: 'Correctifs' },
    kinds: { major: 'Version majeure', minor: 'Nouveautés', patch: 'Correctifs' },
    count: { one: '{count} version', other: '{count} versions' },
    showOlder: 'Voir les versions précédentes',
    empty: 'Aucune version de ce type.',
  },
  meetingBot: {
    title: "Le bot IndexOne enregistre votre réunion.",
    lead: "Vous êtes ici parce que le bot de prise de notes IndexOne a rejoint un appel Google Meet auquel vous participez. Cette page explique qui enregistre la réunion, ce que devient l’enregistrement et ce que vous pouvez faire.",
    noticeLabel: "Le message que le bot publie dans le chat de la réunion",
    noticeNote: "Le bot publie ce message en anglais dès qu’il est admis dans l’appel. Il n’enregistre rien avant de l’avoir publié.",
    cards: {
      bot: { title: "Ce qu’est le bot", body: "Un preneur de notes qui rejoint Google Meet comme participant : il apparaît donc dans la liste des personnes de l’appel. Son nom est celui choisi par l’organisation qui l’a envoyé, en général le nom de cette organisation, suivi de « · IndexOne », par exemple « Northwind · IndexOne »." },
      controller: { title: "Qui est responsable de vos données", body: "L’organisation qui a envoyé le bot, celle qui figure dans son nom. Elle est responsable du traitement de vos données personnelles : elle décide d’enregistrer la réunion, dans quel but et ce que devient l’enregistrement ensuite." },
      processor: { title: "Ce que fait IndexOne", body: "IndexOne est sous-traitant. Il enregistre, transcrit et conserve la réunion pour le compte de cette organisation et uniquement sur ses instructions. Le fournisseur d’IndexOne est indiqué dans la politique de confidentialité d’IndexOne." },
      recorded: { title: "Ce qui est enregistré", body: "Le son de la réunion et une transcription écrite réalisée à partir de celui-ci. Tout ce que vous dites pendant que le bot est dans l’appel se retrouve dans l’enregistrement et dans la transcription." },
      purpose: { title: "Dans quel but", body: "Pour que l’organisation dispose de notes et de résumés de sa réunion. L’enregistrement est conservé dans l’espace de travail IndexOne de cette organisation, où les personnes qu’elle autorise peuvent l’ouvrir." },
      storage: { title: "Durée de conservation", body: "L’organisation décide combien de temps elle garde l’enregistrement dans son espace de travail. La durée pendant laquelle IndexOne conserve les données est indiquée dans la politique de confidentialité d’IndexOne." },
    },
    policyLink: "Politique de confidentialité d’IndexOne (en anglais)",
    rights: {
      title: "Vous pouvez vous opposer, consulter vos données et demander leur effacement.",
      lead: "Ces droits vous viennent du RGPD. Exercez-les d’abord auprès de l’organisation qui a envoyé le bot, car c’est elle qui décide de l’enregistrement.",
      items: {
        object: { title: "Opposition", body: "Vous pouvez vous opposer à l’enregistrement. Pendant l’appel, demandez à l’organisateur de retirer le bot, ou quittez l’appel. Ensuite, dites à l’organisation que vous vous opposez à l’utilisation de l’enregistrement." },
        access: { title: "Accès", body: "Vous pouvez demander à l’organisation si elle détient un enregistrement ou une transcription où vous apparaissez, et en obtenir une copie." },
        erasure: { title: "Effacement", body: "Vous pouvez demander à l’organisation d’effacer l’enregistrement ou les parties de la transcription qui vous concernent." },
        complaint: { title: "Réclamation", body: "Vous pouvez introduire une réclamation auprès d’une autorité de contrôle de la protection des données, par exemple dans le pays de l’UE où vous vivez ou travaillez. En Pologne, il s’agit du Président de l’Office de protection des données personnelles (UODO)." },
      },
    },
    steps: {
      title: "Comment exercer vos droits",
      items: [
        { title: "Pendant la réunion", body: "Demandez à l’organisateur de retirer le bot, ou quittez l’appel. Vous n’avez pas à vous justifier." },
        { title: "Après la réunion", body: "Écrivez à la personne qui a organisé la réunion ou à l’organisation indiquée dans le nom du bot. C’est elle qui doit répondre à votre demande." },
        { title: "Si vous ne parvenez pas à les joindre", body: "Écrivez à IndexOne via les coordonnées de la politique de confidentialité d’IndexOne en précisant de quelle réunion il s’agit. IndexOne transmettra votre demande à l’organisation." },
      ],
    },
    note: "Cette page décrit le bot IndexOne de manière générale. L’organisation qui l’a envoyé peut avoir sa propre notice de confidentialité, plus détaillée ; demandez-la-lui.",
  },
  cta: {
    title: 'Essayez-le lors de votre prochain appel.',
    compare: 'Comparer les offres',
    brew: 'Vous préférez Homebrew ?',
    brewCopy: 'Copier la commande',
    signup: 'Créer un compte gratuit',
    legacyHtml: 'Vous utilisez la version 2.8.0 ou antérieure ? Sa vérification des mises à jour ne peut plus nous joindre. Téléchargez une fois la <a href="{download}">dernière version</a> et faites-la glisser dans Applications pour remplacer l’ancienne copie ; votre bibliothèque, vos enregistrements et vos réglages restent en place. À partir de la 2.9.0, l’app trouve elle-même les nouvelles versions.',
  },
  footer: {
    product: 'Produit',
    resources: 'Ressources',
    legalHtml: '© {year} <a href="{authors}">MonoOne</a> · texte <a href="{license}">CC BY 4.0</a>',
    legalNav: 'Informations légales',
    terms: 'Conditions d’utilisation (EN)',
    privacyPolicy: 'Politique de confidentialité (EN)',
    withdrawal: 'Droit de rétractation (EN)',
    dpa: 'Accord de traitement des données (EN)',
    meetingBot: 'Bot de réunion : informations pour les participants',
    contact: 'Contacter MonoOne',
    support: 'Assistance IndexOne',
    community: 'Questions et réponses',
  },
}

// The FAQ ends with the offer details shown on the pricing page.
content.faq.items.push(
  { question: content.offer.trialTitle, answer: content.offer.trial },
  { question: content.offer.meterTitle, answer: content.offer.meter },
  { question: content.offer.privacyTitle, answer: content.offer.privacy },
  { question: "Qui paie Team ?", answer: content.offer.team },
  ...content.privacy.lifecycle.items.map(item => ({ question: item.title, answer: item.body })),
)

export default content
