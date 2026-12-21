/* Systèmes construits par Kiriwi.
   Ordre : des plus complets aux plus simples.
   status : prod = en production · real = réalisé · prime = primé (mention ajoutée)
   metric.kind : réel · estimé · objectif (toujours affiché, pour rester honnête) */
window.KZ_STATUS = {
  prod: 'En production', real: 'Réalisé', prime: 'Primé'
};
window.KZ_CATS = {
  ventes: 'Prospects & ventes',
  client: 'Service client & rendez-vous',
  admin: 'Administratif & RH',
  savoir: 'Connaissance & IA appliquée',
  produit: 'Produits sur mesure'
};
window.KZ_PROJECTS = [
  {
    id: 'agent-commercial-whatsapp', name: 'Agent commercial WhatsApp', tier: 'auto', cat: 'ventes', featured: 1, big: true,
    sector: 'Commerce · WhatsApp', status: ['real'], who: 'Sabi',
    title: 'Agent commercial IA sur WhatsApp',
    pitch: 'Un vendeur qui répond à chaque message, de jour comme de nuit : il comprend un texte, un audio ou une photo, trouve le bon produit et propose la suite.',
    problem: "Les demandes produits arrivent sur WhatsApp en texte, en audio ou en image. Les traiter à la main ralentit les réponses et le suivi commercial.",
    solution: [
      "L'agent lit les messages texte, transcrit les audios et analyse les images reçues.",
      'Il cherche la réponse dans le catalogue et la base de connaissances produits.',
      'Il répond avec les détails utiles, envoie une image produit ou un lien de paiement, puis met à jour le CRM.'
    ],
    result: 'Présenter les produits et proposer la suite commerciale directement dans la conversation.',
    metric: { v: '24/7', l: 'réponse à chaque demande entrante', kind: 'objectif' },
    chain: ['WhatsApp', 'Audio · image', '*Agent IA', 'Catalogue', 'CRM'],
    tools: ['n8n', 'WhatsApp Business API', 'Supabase', 'NocoDB', 'GPT-4o mini', 'Gemini', 'Deepgram', 'Cloudinary']
  },
  {
    id: 'qualification-immobilier', name: 'Agent de qualification immobilière', tier: 'auto', cat: 'ventes', featured: 2,
    sector: 'Immobilier · WhatsApp', status: ['real'], who: 'Sabi',
    title: 'Qualification et matching de prospects immobiliers',
    pitch: 'Chaque acheteur ou locataire est qualifié en conversation, puis reçoit les biens qui correspondent à ses critères.',
    problem: "Les acheteurs et locataires écrivent à toute heure. Chaque message traité en retard est un prospect qui contacte une autre agence.",
    solution: [
      "Un agent conversationnel recueille les critères du prospect : budget, zone, type de bien.",
      'Un matching compare ces critères au catalogue de biens.',
      'Les fiches et les photos des biens sont envoyées dans la conversation WhatsApp.'
    ],
    result: 'Répondre au prospect en moins d’une minute, et obtenir plus de visites qualifiées.',
    metric: { v: '< 1 min', l: 'pour répondre au prospect', kind: 'objectif' },
    chain: ['WhatsApp', '*Qualification IA', 'Matching', 'Fiches biens'],
    tools: ['n8n', 'WhatsApp Business API', 'NocoDB', 'Cloudinary', 'OpenAI']
  },
  {
    id: 'relances-make-claude', name: 'Assistant de relance commerciale', tier: 'auto', cat: 'ventes', featured: 3,
    sector: 'Suivi commercial · CRM', status: ['real'], who: 'Paul',
    title: 'Le point du matin : qui relancer, et avec quel message',
    pitch: "Chaque matin, l'IA passe le CRM en revue, dit quels prospects relancer et prépare les messages.",
    problem: "Savoir chaque jour quels prospects relancer demande de relire l'historique de chacun. Sans ce tri, des opportunités refroidissent.",
    solution: [
      'Un scénario Make se lance chaque matin et lit les prospects ouverts dans le CRM.',
      "Claude analyse chaque historique : état du prospect, priorité, message de relance proposé.",
      'Les tâches de relance sont créées dans le CRM et un rapport du jour est envoyé.'
    ],
    result: 'Chaque matin, la liste des prospects à relancer est prête, avec les messages déjà rédigés.',
    metric: null,
    chain: ['Chaque matin', 'CRM', '*Claude', 'Tâches', 'Rapport'],
    tools: ['Make', 'Claude', 'CRM', 'E-mail']
  },
  {
    id: 'base-connaissances-rag', name: 'Assistant des procédures internes', tier: 'auto', cat: 'savoir', featured: 4,
    sector: 'Connaissance interne', status: ['real'], who: 'Sabi',
    title: 'Un assistant qui connaît toutes vos procédures',
    pitch: "Vos documents internes deviennent une base que l'on interroge en langage courant. L'agent répond en citant uniquement vos sources.",
    problem: "Les équipes perdent du temps à chercher une procédure, un document ou une réponse dans des fichiers dispersés. L'arrivée des nouveaux collaborateurs ralentit tout le monde.",
    solution: [
      'Les PDF et documents internes sont importés, découpés et indexés automatiquement.',
      "L'agent répond aux questions en s'appuyant uniquement sur vos documents (procédures, modes opératoires).",
      "Le même agent sert de tuteur pour l'accueil et la formation des nouveaux collaborateurs."
    ],
    result: "Jusqu'à 80 % de temps en moins passé à chercher l'information interne.",
    metric: { v: '−80 %', l: 'de temps de recherche', kind: 'estimé' },
    chain: ['PDF · documents', 'Indexation', '*Agent RAG', 'Réponse sourcée'],
    tools: ['n8n', 'Supabase', 'Pinecone', 'OpenAI', 'Claude']
  },
  {
    id: 'support-slack-linear', name: 'Support client automatisé', tier: 'auto', cat: 'client', featured: 5,
    sector: 'Support client', status: ['real'], who: 'Gaspard',
    title: 'Support client : du message au ticket, sans ressaisie',
    pitch: "Une demande d'aide postée dans Slack devient un ticket clair, résumé et priorisé, sans doublon.",
    problem: "Les demandes d'aide arrivent dans un canal de discussion et se perdent. Les tickets sont créés à la main, en double ou pas du tout.",
    solution: [
      "Le workflow surveille le canal de support et repère les messages signalés comme demandes d'aide.",
      "Il vérifie qu'aucun ticket n'existe déjà pour cette demande.",
      "L'IA rédige le titre, résume la demande et fixe une priorité, puis le ticket est créé."
    ],
    result: 'Chaque demande est suivie, résumée et priorisée dès son arrivée.',
    metric: { v: '0', l: 'ticket en double', kind: 'objectif' },
    chain: ['Slack', '*Résumé IA', 'Anti-doublons', 'Linear'],
    tools: ['n8n', 'Slack', 'Linear', 'OpenAI']
  },
  {
    id: 'tri-emails', name: 'Tri intelligent des e-mails', tier: 'auto', cat: 'admin', featured: 6,
    sector: 'Boîte de réception', status: ['prod'], who: 'Gaspard',
    title: 'Une boîte mail qui se trie et prépare ses réponses',
    pitch: "Chaque e-mail reçu est lu, classé et étiqueté. Un brouillon de réponse attend déjà dans la boîte.",
    problem: 'Trier les e-mails entrants et préparer les réponses occupe une partie de chaque journée.',
    solution: [
      "Chaque e-mail reçu est lu par l'IA et classé : ventes, personnel, bulletins, réseaux sociaux ou divers.",
      "L'étiquette est posée automatiquement et les messages sans action sont marqués comme lus.",
      "Un brouillon de réponse est préparé par l'IA pour les messages qui en demandent une."
    ],
    result: 'Une boîte de réception rangée en continu, et des réponses prêtes à relire.',
    metric: null,
    chain: ['Gmail', '*Classement IA', 'Étiquettes', 'Brouillon'],
    tools: ['n8n', 'Gmail', 'Gemini']
  },
  {
    id: 'recrutement-slack', name: 'Tri automatique des candidatures', tier: 'auto', cat: 'admin', featured: 7,
    sector: 'Recrutement · RH', status: ['real'], who: 'Sabi',
    title: 'Tri des candidatures en un clic',
    pitch: "Chaque candidature arrive dans Slack avec deux boutons : approuver ou refuser. Le suivi se met à jour tout seul.",
    problem: "Les candidatures arrivent par formulaire ou par e-mail, puis sont recopiées, triées et relancées à la main. Les recruteurs perdent des heures en administratif.",
    solution: [
      'Les candidatures reçues par formulaire, ou par e-mail avec CV en pièce jointe, sont enregistrées automatiquement.',
      'Chaque candidature est postée dans Slack avec des boutons Approuver et Refuser.',
      'La décision du recruteur met à jour le tableau de suivi, sans ressaisie.'
    ],
    result: 'Temps de traitement administratif divisé par trois.',
    metric: { v: '÷ 3', l: 'du temps administratif', kind: 'estimé' },
    chain: ['Formulaire · CV', 'Google Sheets', 'Slack', 'Décision'],
    tools: ['n8n', 'Tally', 'Gmail', 'Slack Block Kit', 'Google Sheets']
  },
  {
    id: 'certificats-formation', name: 'Certificats de formation automatiques', tier: 'auto', cat: 'admin', featured: 8,
    sector: 'Formation · événements', status: ['real'], who: 'Paul',
    title: 'Évaluation remplie, certificat envoyé',
    pitch: "Dès qu'un participant remplit l'évaluation de la session, il reçoit son certificat à son nom, en PDF.",
    problem: 'Après une conférence, préparer et envoyer un certificat à chaque participant prend des heures : copier les noms, remplir le modèle, exporter, envoyer un par un.',
    solution: [
      "Le participant remplit le formulaire d'évaluation de la session.",
      'Son certificat est généré à son nom à partir d’un modèle, puis converti en PDF.',
      'Le certificat part par e-mail, sans aucune action manuelle.'
    ],
    result: "Chaque participant reçoit son certificat, et chaque évaluation est collectée : un vrai gain pour les organismes qui suivent la qualité de leurs formations.",
    metric: { v: '100 %', l: 'des évaluations collectées', kind: 'objectif' },
    chain: ['Évaluation', 'Modèle', 'PDF', 'E-mail'],
    tools: ['Zapier', 'Formulaire en ligne', 'Google Docs', 'E-mail']
  },
  {
    id: 'rdv-validation', name: 'Filtre des demandes de rendez-vous', tier: 'auto', cat: 'client', featured: 9,
    sector: 'Prise de rendez-vous', status: ['real'], who: 'Gaspard',
    title: 'Demandes de rendez-vous filtrées et validées',
    pitch: "L'IA vérifie que la demande est recevable, le responsable valide par e-mail, et le rendez-vous s'inscrit dans l'agenda.",
    problem: 'Les demandes de rendez-vous arrivent incomplètes ou hors sujet, et chaque créneau se négocie par plusieurs e-mails.',
    solution: [
      'Un formulaire en plusieurs étapes recueille la demande.',
      "Un classificateur IA vérifie qu'elle est recevable.",
      "Le responsable approuve par e-mail : le rendez-vous est créé dans l'agenda, ou un refus courtois est envoyé."
    ],
    result: 'Seuls les rendez-vous utiles arrivent dans l’agenda, sans échange d’e-mails.',
    metric: null,
    chain: ['Formulaire', '*Tri IA', 'Validation', 'Agenda'],
    tools: ['n8n', 'OpenAI', 'Gmail', 'Google Agenda']
  },
  {
    id: 'assistant-clinique', name: 'Assistant de rendez-vous santé', tier: 'auto', cat: 'client', featured: 10,
    sector: 'Santé · WhatsApp', status: ['real'], who: 'Sabi',
    title: 'Assistant de rendez-vous sur WhatsApp',
    pitch: 'Les patients réservent leur créneau dans la conversation et reçoivent leurs rappels automatiquement.',
    problem: 'Le secrétariat est saturé d’appels et de messages, et les rendez-vous manqués laissent des créneaux vides.',
    solution: [
      "L'assistant prend en charge les demandes de rendez-vous sur WhatsApp.",
      'Il réserve un créneau disponible dans l’agenda.',
      'Il envoie des rappels automatiques avant le rendez-vous.'
    ],
    result: 'Moins de rendez-vous manqués et un secrétariat désengorgé.',
    metric: null,
    chain: ['WhatsApp', '*Assistant', 'Agenda', 'Rappels'],
    tools: ['n8n', 'WhatsApp Business API', 'Google Agenda']
  },
  {
    id: 'qualification-make', name: 'Notation des nouveaux prospects', tier: 'auto', cat: 'ventes', featured: 11,
    sector: 'Qualification de prospects', status: ['real'], who: 'Gaspard',
    title: 'Chaque nouveau prospect noté, puis la bonne séquence',
    pitch: "L'IA attribue un score à chaque prospect et déclenche la séquence d'e-mails adaptée à son niveau d'intérêt.",
    problem: 'Tous les prospects reçoivent le même message, quel que soit leur niveau d’intérêt.',
    solution: [
      "Chaque nouveau prospect ajouté au tableau est analysé par l'IA, qui enregistre un score.",
      "Un routeur envoie la séquence d'e-mails adaptée : prospect prioritaire ou prospect à suivre.",
      'Une variante sur formulaire enregistre, filtre et répond à chaque demande selon sa situation.'
    ],
    result: 'Les prospects prioritaires sont traités en premier, avec un message qui leur correspond.',
    metric: null,
    chain: ['Nouveau prospect', '*Score IA', 'Routeur', 'Séquence'],
    tools: ['Make', 'n8n', 'Google Sheets', 'Gemini', 'Gmail']
  },
  {
    id: 'crm-statut', name: 'CRM qui se met à jour seul', tier: 'auto', cat: 'ventes', featured: 12,
    sector: 'CRM', status: ['real'], who: 'Paul',
    title: 'Un prospect répond, sa fiche se met à jour',
    pitch: 'Le pipeline reste fiable en temps réel : aucune réponse ne passe à travers.',
    problem: "Quand les réponses des prospects arrivent par e-mail, il faut penser à mettre le CRM à jour à la main. Des réponses passent à travers et le pipeline n'est plus fiable.",
    solution: [
      'Le workflow surveille les réponses aux messages de prospection.',
      "Il vérifie que l'expéditeur est bien un prospect et retrouve sa fiche.",
      'Le statut passe à « A répondu », sans saisie.'
    ],
    result: 'Le pipeline reste à jour en temps réel, sans saisie manuelle.',
    metric: null,
    chain: ['Réponse e-mail', 'Filtre', 'Fiche CRM', 'Statut'],
    tools: ['Zapier', 'CRM', 'E-mail']
  },
  {
    id: 'contenu-ia', name: 'Rédaction de contenus par l’IA', tier: 'auto', cat: 'admin', featured: 13,
    sector: 'Marketing', status: ['real'], who: 'Gaspard',
    title: "Des idées au document rédigé, toutes les 15 minutes",
    pitch: "Une idée ajoutée au tableau devient un brouillon rédigé dans Google Docs, et le suivi se met à jour.",
    problem: 'Passer de la liste d’idées au contenu rédigé prend du temps et se fait par à-coups.',
    solution: [
      'Toutes les 15 minutes, le scénario récupère les nouvelles idées du tableau.',
      "L'IA rédige le contenu et crée le document.",
      'La ligne de suivi est mise à jour automatiquement.'
    ],
    result: 'Un flux régulier de brouillons prêts à relire.',
    metric: null,
    chain: ['Idées', '*Rédaction IA', 'Google Docs', 'Suivi'],
    tools: ['Make', 'Google Sheets', 'Gemini', 'Google Docs']
  },

  /* ---- IA appliquée & recherche ---- */
  {
    id: 'doublage-fon-yoruba', name: 'Doublage IA en fon et en yoruba', tier: 'ia', cat: 'savoir', featured: 20,
    sector: 'IA multimodale · parole', status: ['real', 'prime'], who: 'Paul',
    award: '3e prix · Benin Multimodal AI Hackathon 2024',
    title: 'Doublage automatique de vidéos en fon et en yoruba',
    pitch: "Une chaîne d'IA qui double une vidéo dans deux langues parlées au Bénin, pour un public qui comprend d'abord ces langues.",
    problem: "Beaucoup de vidéos n'existent qu'en français ou en anglais, alors qu'une grande partie du public comprend d'abord le fon ou le yoruba.",
    solution: [
      "Préparation et traitement des données vocales d'entraînement.",
      'Entraînement des modèles de traitement de la parole.'
    ],
    result: '3e prix du Benin Multimodal AI Hackathon 2024 (SENIA, ASIN Bénin et lablab.ai).',
    metric: { v: '3e', l: 'prix au hackathon national IA multimodale', kind: 'réel' },
    chain: ['Vidéo', 'Données vocales', '*Modèles de parole', 'Vidéo doublée'],
    tools: ['IA multimodale', 'Traitement de la parole', 'Python']
  },
  {
    id: 'assistant-services-publics', name: 'Assistant des démarches administratives', tier: 'ia', cat: 'savoir', featured: 21,
    sector: 'RAG · services publics', status: ['real'], who: 'Paul',
    title: 'Assistant IA pour les démarches administratives',
    pitch: "L'assistant cherche les passages utiles dans la documentation officielle, puis rédige une réponse à partir de ces sources.",
    problem: "Trouver la bonne information sur une démarche (pièces à fournir, étapes, délais) prend du temps et plusieurs déplacements.",
    solution: [
      'Conception du pipeline de données de l’assistant.',
      'Préparation et indexation des documents publics.',
      'Recherche des passages pertinents, puis réponse rédigée à partir des sources.'
    ],
    result: 'Réalisé lors de l’Africa TechUp Tour (bootcamp data et IA, Cotonou).',
    metric: null,
    chain: ['Documents', 'Indexation', 'Recherche', '*Réponse'],
    tools: ['RAG', 'LLM', 'Pipeline de données']
  },
  {
    id: 'exalab', name: 'ExaLab', tier: 'ia', cat: 'savoir', featured: 22,
    sector: 'EdTech · IA générative', status: ['real'], who: 'Georges',
    title: 'ExaLab : préparation aux examens assistée par l’IA',
    pitch: 'Une application de révision avec un assistant conversationnel en temps réel et un éditeur de formules mathématiques.',
    problem: 'Les étudiants manquent d’un accompagnement disponible au moment où ils révisent.',
    solution: [
      'Application mobile Flutter adossée à Supabase.',
      'Assistant IA (Gemini) avec réponses en continu.',
      'Éditeur LaTeX intégré pour les exercices scientifiques.'
    ],
    result: 'Un assistant de révision disponible à toute heure, y compris pour les exercices scientifiques.',
    metric: null,
    chain: ['Question', '*Gemini', 'Réponse en continu'],
    tools: ['Flutter', 'Gemini', 'Supabase', 'LaTeX']
  },
  {
    id: 'fast-latent-basis', name: 'Fast Latent Basis', tier: 'ia', cat: 'savoir', featured: 23,
    sector: 'Recherche appliquée', status: ['real', 'prime'], who: 'Georges',
    award: 'Finaliste · Falling Walls Lab 2025',
    title: 'Accélérer les modèles de génération d’images',
    pitch: 'Une recherche en mathématiques appliquées pour faire tourner les modèles de diffusion plus vite, sur du matériel limité.',
    problem: 'Les modèles de diffusion demandent beaucoup de calcul, ce qui les rend lents et coûteux sur du matériel modeste.',
    solution: [
      'Compression de la trajectoire de diffusion par décomposition en valeurs singulières (SVD).',
      'Objectif : accélérer la génération sans perdre la qualité d’image.',
      'Travaux menés au sein du Mathematicians Research Lab.'
    ],
    result: 'Finaliste du Falling Walls Lab 2025, compétition internationale de recherche.',
    metric: null,
    chain: ['Modèle de diffusion', 'SVD', 'Génération accélérée'],
    tools: ['Python', 'TensorFlow', 'Algèbre linéaire']
  },
  {
    id: 'maladies-plantes', name: 'Diagnostic des maladies des plantes', tier: 'ia', cat: 'savoir', featured: 24,
    sector: 'Vision par ordinateur', status: ['real'], who: 'Paul',
    title: "Reconnaître une maladie à partir d'une photo",
    pitch: 'Une application mobile qui identifie les maladies des plantes à partir d’une simple photo.',
    problem: "Repérer tôt une maladie demande un œil expert, rarement disponible sur le terrain.",
    solution: [
      'Modèle de détection d’objets YOLO entraîné sur des images annotées.',
      'Application mobile Flutter : une photo, un diagnostic.'
    ],
    result: 'Un diagnostic instantané, directement sur le téléphone.',
    metric: null,
    chain: ['Photo', '*YOLO', 'Diagnostic'],
    tools: ['Flutter', 'YOLO', 'Vision par ordinateur']
  },

  /* ---- Produits sur mesure ---- */
  {
    id: 'yonwa', name: 'Yonwa', tier: 'produit', cat: 'produit', featured: 30, big: true,
    sector: 'Plateforme · tourisme et culture', status: ['real'], who: 'Gaspard et Georges',
    title: 'Yonwa : une plateforme testée par 275 utilisateurs',
    pitch: 'Une plateforme qui met en relation artisans et visiteurs, menée de l’idée au prototype testé avec une équipe de cinq personnes.',
    problem: 'Les savoir-faire et expériences culturelles locales sont difficiles à découvrir et à réserver.',
    solution: [
      'Gestion de projet et coordination d’une équipe de cinq personnes.',
      'Conception et développement de la plateforme (Flutter et web).',
      'Test en conditions réelles avec des artisans et des utilisateurs.'
    ],
    result: '100 artisans testeurs, 275 utilisateurs et 75 réservations pendant la phase de test.',
    metric: { v: '275', l: 'utilisateurs · 75 réservations', kind: 'réel' },
    chain: ['Idée', 'Prototype', 'Test réel', '75 réservations'],
    tools: ['Flutter', 'Web', 'Gestion de projet']
  },
  {
    id: 'evalia', name: 'Evalia', tier: 'produit', cat: 'produit', featured: 31,
    sector: 'Éducation · mobile et desktop', status: ['real'], who: 'Georges',
    title: 'Evalia : évaluation numérique des étudiants',
    pitch: 'Une application d’évaluation disponible sur mobile et sur ordinateur, qui fonctionne même avec une connexion limitée.',
    problem: 'Organiser et corriger des évaluations sur papier prend du temps et se prête mal au suivi.',
    solution: [
      'Application mobile Flutter et application de bureau Electron.',
      'Données synchronisées avec Supabase.'
    ],
    result: 'Des évaluations organisées et suivies sur mobile comme sur ordinateur, même avec une connexion limitée.',
    metric: null,
    chain: ['Mobile', 'Desktop', 'Synchronisation'],
    tools: ['Flutter', 'Electron', 'Supabase']
  }
];

/* Votre métier : trois flux types par métier, présentés dans l'explorateur de l'accueil.
   proof = système construit par l'équipe qui s'en approche (ouvre sa fiche). */
window.KZ_METIERS = [
  {
    id: 'recrutement', label: 'Recrutement',
    flows: [
      {
        offer: 'AdminFlow', name: 'Le tri des candidatures',
        title: 'Chaque CV lu, résumé et noté avant que vous ne l’ouvriez.',
        chain: ['CV reçu', '*Lecture IA', 'Score du profil', 'Slack', 'Réponse'],
        before: 'Chaque CV est ouvert, lu, recopié dans un tableau, puis le candidat attend sa réponse.',
        after: 'Le recruteur reçoit un résumé et un score. Il approuve ou refuse d’un clic, le candidat est prévenu.',
        proof: 'recrutement-slack'
      },
      {
        offer: 'LeadFlow', name: 'Les demandes des entreprises',
        title: 'Une entreprise cherche un profil : elle a votre réponse en une minute.',
        chain: ['Demande client', '*Qualification', 'CRM', 'Réponse', 'Rendez-vous'],
        before: 'La demande attend dans la boîte générale jusqu’au lendemain, parfois plus.',
        after: 'Le besoin est qualifié, la fiche créée et une réponse personnalisée part avec un lien de rendez-vous.',
        proof: 'qualification-immobilier'
      },
      {
        offer: 'ClientFlow', name: 'L’intégration du candidat placé',
        title: 'Contrat signé : pièces, rappels et dossier se gèrent seuls.',
        chain: ['Contrat signé', 'Bienvenue', 'Pièces', 'Dossier', 'Rappels'],
        before: 'Les pièces du candidat et du client se réclament en une dizaine d’e-mails.',
        after: 'Chacun reçoit la liste de ses pièces, les relances partent seules et le dossier se complète.',
        proof: null
      }
    ]
  },
  {
    id: 'formation', label: 'Formation',
    flows: [
      {
        offer: 'AdminFlow', name: 'Évaluations et certificats',
        title: 'Fin de session : évaluations collectées, certificats envoyés.',
        chain: ['Fin de session', 'Évaluation', 'Certificat PDF', 'E-mail', 'Suivi qualité'],
        before: 'Les certificats se remplissent un par un et les évaluations se relancent sans fin.',
        after: 'Chaque participant qui répond reçoit son certificat, et ses réponses alimentent vos indicateurs qualité.',
        proof: 'certificats-formation'
      },
      {
        offer: 'LeadFlow', name: 'Les demandes de devis',
        title: 'Une demande de formation reçue le soir, traitée avant le matin.',
        chain: ['Demande de devis', '*Qualification', 'CRM', 'Réponse', 'Rendez-vous'],
        before: 'Le devis part trois jours plus tard, quand le responsable trouve le temps.',
        after: 'Une première réponse part en une minute et le responsable reçoit un résumé prêt à chiffrer.',
        proof: 'qualification-make'
      },
      {
        offer: 'ClientFlow', name: 'Les inscriptions',
        title: 'Chaque inscrit reçoit sa convocation, ses documents et un rappel.',
        chain: ['Inscription', 'Dossier', 'Convocation', 'Rappel J-1', 'Présence'],
        before: 'Chaque convocation se prépare et s’envoie à la main, participant par participant.',
        after: 'Convocation et documents partent dès l’inscription, puis un rappel la veille de la session.',
        proof: null
      }
    ]
  },
  {
    id: 'cabinets', label: 'Conseil, juridique et comptable',
    flows: [
      {
        offer: 'LeadFlow', name: 'Les nouveaux prospects',
        title: 'Chaque prospect qualifié et recontacté dans la minute, même le soir.',
        chain: ['Formulaire', '*Qualification', 'CRM', 'Réponse', 'Rendez-vous'],
        before: 'Les demandes arrivent par trois canaux et on y répond quand on peut.',
        after: 'Tout arrive au même endroit, chaque prospect reçoit une réponse adaptée et le bon associé est prévenu.',
        proof: 'relances-make-claude'
      },
      {
        offer: 'ClientFlow', name: 'La collecte des pièces',
        title: 'Les pièces de vos clients arrivent complètes, sans relance de votre part.',
        chain: ['Échéance', 'Liste des pièces', 'Dépôt client', '*Contrôle IA', 'Dossier complet'],
        before: 'Chaque mois, on réclame les mêmes justificatifs par e-mail, puis on vérifie ce qui manque.',
        after: 'Chaque client reçoit sa liste, dépose ses pièces, et l’IA signale ce qui manque avant que vous n’ouvriez le dossier.',
        proof: 'tri-emails'
      },
      {
        offer: 'Kiriwi Agents', name: 'Un agent sur vos dossiers',
        title: 'Vos équipes interrogent vos dossiers et vos modèles, sans que rien ne sorte.',
        chain: ['Question', 'Vos documents', '*Agent privé', 'Réponse sourcée'],
        before: 'Retrouver une clause, un précédent ou une procédure prend une demi-heure de recherche.',
        after: 'L’agent répond en citant vos propres documents. Il est hébergé chez vous ou dans la région de votre choix.',
        proof: 'base-connaissances-rag'
      }
    ]
  },
  {
    id: 'immobilier', label: 'Immobilier',
    flows: [
      {
        offer: 'LeadFlow', name: 'Acheteurs et locataires',
        title: 'Chaque contact qualifié en conversation, puis les bons biens envoyés.',
        chain: ['WhatsApp', '*Qualification', 'Matching', 'Fiches biens', 'Visite'],
        before: 'Les messages arrivent le soir et le week-end, et l’on rappelle quand l’agence rouvre.',
        after: 'Budget, zone et type de bien sont recueillis en direct, et le prospect reçoit les biens qui lui correspondent.',
        proof: 'qualification-immobilier'
      },
      {
        offer: 'AdminFlow', name: 'Les dossiers de location',
        title: 'Des dossiers de candidature complets et vérifiés, prêts à présenter.',
        chain: ['Candidature', 'Pièces', '*Contrôle IA', 'Dossier', 'Propriétaire'],
        before: 'Les pièces arrivent dans le désordre et chaque dossier se vérifie ligne par ligne.',
        after: 'Le candidat dépose ses pièces, l’IA vérifie qu’elles sont complètes et le dossier part au propriétaire.',
        proof: null
      },
      {
        offer: 'SupportFlow', name: 'Les demandes des locataires',
        title: 'Une fuite signalée le soir, un artisan prévenu le matin.',
        chain: ['Message', '*Tri IA', 'Ticket', 'Artisan', 'Suivi'],
        before: 'Les demandes d’intervention se perdent entre appels, SMS et e-mails.',
        after: 'Chaque demande devient un ticket classé par urgence, l’artisan est prévenu et le locataire suit l’avancement.',
        proof: 'support-slack-linear'
      }
    ]
  },
  {
    id: 'sante', label: 'Santé et cliniques',
    flows: [
      {
        offer: 'SupportFlow', name: 'Les rendez-vous',
        title: 'Les patients réservent sur WhatsApp, les rappels partent seuls.',
        chain: ['WhatsApp', '*Assistant', 'Agenda', 'Rappel', 'Présence'],
        before: 'Le secrétariat passe ses journées au téléphone et les rendez-vous manqués laissent des trous.',
        after: 'Le patient choisit son créneau dans la conversation et reçoit un rappel la veille.',
        proof: 'assistant-clinique'
      },
      {
        offer: 'ClientFlow', name: 'Le suivi après consultation',
        title: 'Après chaque visite, les consignes et le suivi partent au bon moment.',
        chain: ['Consultation', 'Consignes', 'Questionnaire', 'Alerte', 'Rappel'],
        before: 'Les consignes se donnent à l’oral et les patients reviennent rarement au bon moment.',
        after: 'Le patient reçoit ses consignes, un questionnaire de suivi, et l’équipe est alertée si une réponse l’exige.',
        proof: null
      },
      {
        offer: 'Kiriwi Agents', name: 'Un assistant sur vos protocoles',
        title: 'Vos protocoles interrogés en langage courant, sur vos serveurs.',
        chain: ['Question', 'Protocoles', '*Agent privé', 'Réponse sourcée'],
        before: 'Retrouver le bon protocole ou la bonne procédure interne demande de fouiller plusieurs dossiers.',
        after: 'L’agent répond en citant vos documents. Les données de santé ne quittent pas votre infrastructure.',
        proof: 'base-connaissances-rag'
      }
    ]
  },
  {
    id: 'commerce', label: 'Commerce et e-commerce',
    flows: [
      {
        offer: 'OrderFlow', name: 'Commandes et livraisons',
        title: 'Une commande passée, le stock vérifié, le client informé à chaque étape.',
        chain: ['Commande', 'Stock', 'Confirmation', 'Livraison', 'Facture'],
        before: 'Les commandes se recopient d’un outil à l’autre et le client demande où en est son colis.',
        after: 'Le stock est vérifié, la confirmation part, le suivi de livraison est envoyé et la facture se crée seule.',
        proof: null
      },
      {
        offer: 'SupportFlow', name: 'Les questions des clients',
        title: 'Chaque question produit reçoit sa réponse, de jour comme de nuit.',
        chain: ['WhatsApp', 'Audio · photo', '*Agent IA', 'Catalogue', 'Réponse'],
        before: 'Les mêmes questions arrivent cent fois par jour, et les ventes du soir attendent le lendemain.',
        after: 'L’agent comprend le texte, l’audio ou la photo, trouve le produit et propose la suite, lien de paiement compris.',
        proof: 'agent-commercial-whatsapp'
      },
      {
        offer: 'LeadFlow', name: 'Les paniers abandonnés',
        title: 'Un panier laissé en route, une relance personnalisée au bon moment.',
        chain: ['Panier', 'Délai', '*Message IA', 'Relance', 'Vente'],
        before: 'Les paniers abandonnés restent abandonnés : personne n’a le temps de les relancer.',
        after: 'Chaque panier déclenche un message adapté à ce que le client regardait, au bon moment et sur le bon canal.',
        proof: 'qualification-make'
      }
    ]
  }
];
