/* Kiziwa — petit assistant de l'accueil.
   Il ne génère rien : il choisit la réponse la plus proche dans une liste écrite par l'équipe,
   et dit franchement quand il ne sait pas. Aucun message n'est envoyé à un serveur. */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var box = $('#askChat'); if (!box) return;
  var log = $('.chat-log', box), form = $('.ask-form', box), sugg = $('.ask-sugg', box);
  var EN = document.documentElement.lang === 'en';
  var SHOT = document.documentElement.classList.contains('shot');
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var norm = function (s) { return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9€+ ]/g, ' ').replace(/\s+/g, ' ').trim(); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* k : mots-clés (sans accents) · a : réponse · l : lien facultatif [texte, adresse] */
  var KB = EN ? [
    { k: ['hello', 'hi', 'hey', 'good morning', 'good afternoon'], a: 'Hello! Ask me about our services, prices, timelines or how we handle your data.' },
    { k: ['thank', 'thanks', 'great', 'perfect'], a: 'You are welcome. If you want to go further, the free assessment takes 30 minutes.', l: ['Book a free assessment', 'diagnostic.html'] },
    { k: ['price', 'prices', 'cost', 'costs', 'how much', 'pricing', 'budget', 'expensive', 'pay', 'fee', 'fees', 'quote'], a: 'The 30-minute assessment is free. The audit starts at €490, deducted from what follows if you continue. A 30-day automation pilot starts at €1,500, a custom agent is quoted after the audit, and FlowCare starts at €250 a month.' },
    { k: ['how long', 'timeline', 'fast', 'quick', 'weeks', 'when', 'delay', 'duration'], a: 'The audit takes one week. An automation pilot runs for 30 days with a written goal. A custom agent starts with a prototype tested on your data, then goes live once it has proven itself.' },
    { k: ['data', 'privacy', 'confidential', 'security', 'secure', 'gdpr', 'hosting', 'hosted', 'server', 'servers', 'cloud', 'private'], a: 'Access is limited to what is strictly needed and we sign a data processing agreement. If your data must not leave your company, we build a custom agent hosted on your servers or in the cloud region you choose, with an open model if needed.' },
    { k: ['tool', 'tools', 'crm', 'hubspot', 'google', 'microsoft', 'slack', 'whatsapp', 'change', 'integrate', 'integration', 'n8n', 'make', 'zapier', 'software'], a: 'You keep your tools. We connect what you already use: your CRM, Google Workspace or Microsoft 365, your forms, Slack, WhatsApp Business. If a tool is really missing, we tell you during the audit.' },
    { k: ['agent', 'agents', 'difference', 'choose', 'which one', 'automation or', 'custom'], a: 'Automation suits work that always follows the same path between your current tools, and it is quick to set up. A custom agent suits sensitive data, hosting on your own servers, or tasks that need business context. The audit decides, with figures.' },
    { k: ['service', 'services', 'offer', 'offers', 'leadflow', 'clientflow', 'adminflow', 'supportflow', 'orderflow', 'what do you do', 'do you do'], a: 'Two areas of expertise. 1. Process automation: LeadFlow (leads), ClientFlow (client onboarding), AdminFlow (documents and invoices), SupportFlow (customer service) and OrderFlow (orders). 2. Custom AI agents built on your own data. FlowCare keeps everything running.', l: ['See our services', '#offres'] },
    { k: ['guarantee', 'guaranteed', 'refund', 'result', 'results', 'fail', 'goal', 'risk'], a: 'For an automation, if the goal set together is not reached at the end of the 30 days, we keep working at no cost until it is. For a custom agent, nothing goes live until the prototype has proven itself on your own data.' },
    { k: ['maintenance', 'breaks', 'break', 'broken', 'bug', 'down', 'support', 'flowcare', 'monitor', 'monitoring'], a: 'With FlowCare we monitor your systems, get an alert if something fails, fix it within the agreed time and send you a clear monthly report.' },
    { k: ['country', 'countries', 'where', 'language', 'languages', 'english', 'french', 'remote', 'time zone', 'timezone', 'international', 'abroad'], a: 'We work remotely with companies all over the world, in French or English, on your time zone.' },
    { k: ['sector', 'industry', 'industries', 'recruitment', 'training', 'real estate', 'health', 'clinic', 'retail', 'ecommerce', 'e commerce', 'shop', 'accounting', 'law', 'consulting'], a: 'We work with recruitment, training, consulting, legal and accounting firms, real estate, health and retail. Other sectors are welcome: we start from your processes, not from a template.', l: ['Explore your industry', '#metiers'] },
    { k: ['assessment', 'diagnostic', 'meeting', 'call', 'book', 'appointment', 'contact', 'talk', 'speak', 'email'], a: 'The free assessment takes 30 minutes by video call. Fill in six fields and we reply within one business day with time slots.', l: ['Book a free assessment', 'diagnostic.html'] },
    { k: ['own', 'owner', 'ownership', 'code', 'belongs', 'license', 'licence', 'lock'], a: 'Everything belongs to you: your workflows, accounts, data and, for a custom agent, the source code. Everything is documented and handed over.' },
    { k: ['human', 'control', 'validate', 'approval', 'customers', 'talk to my clients', 'replace'], a: 'AI sorts, prepares and drafts. Commitments, quotes and sensitive messages follow rules you approve, and a person can always take over.' },
    { k: ['example', 'examples', 'project', 'projects', 'references', 'case study', 'built', 'portfolio'], a: 'We have built more than 20 systems: sales agents on WhatsApp, internal knowledge assistants, automated support, applicant screening and more.', l: ['See what we have built', 'systemes.html'] },
    { k: ['small', 'size', 'startup', 'sme', 'big', 'large', 'employees', 'team'], a: 'We work with companies of every size. The audit adjusts the scope to your volume, so a small team can start with a single process.' },
    { k: ['who are you', 'kiziwa', 'agency', 'your company', 'about you'], a: 'Kiziwa is an agency for process automation and custom AI agents. We design, deploy and run the systems, then keep improving them.' }
  ] : [
    { k: ['bonjour', 'salut', 'hello', 'bonsoir', 'coucou'], a: 'Bonjour ! Posez-moi une question sur nos offres, nos prix, nos délais ou la façon dont nous traitons vos données.' },
    { k: ['merci', 'parfait', 'super', 'top'], a: 'Avec plaisir. Pour aller plus loin, le diagnostic gratuit dure 30 minutes.', l: ['Réserver un diagnostic', 'diagnostic.html'] },
    { k: ['prix', 'tarif', 'tarifs', 'cout', 'couts', 'combien', 'budget', 'cher', 'payer', 'devis', 'facture'], a: 'Le diagnostic de 30 minutes est offert. L’audit commence à 490 €, déduits de la suite si vous continuez. Un pilote d’automatisation de 30 jours commence à 1 500 €, un agent sur mesure fait l’objet d’un devis après l’audit, et FlowCare commence à 250 € par mois.' },
    { k: ['delai', 'delais', 'combien de temps', 'temps', 'rapide', 'semaines', 'quand', 'duree'], a: 'L’audit dure une semaine. Un pilote d’automatisation dure 30 jours, avec un objectif écrit. Un agent sur mesure commence par un prototype testé sur vos données, puis il est déployé une fois qu’il a fait ses preuves.' },
    { k: ['donnee', 'donnees', 'confidentialite', 'confidentiel', 'securite', 'rgpd', 'hebergement', 'heberge', 'serveur', 'serveurs', 'cloud', 'prive'], a: 'Nous limitons chaque accès au strict nécessaire et signons un accord de traitement des données. Si vos données ne doivent pas sortir de chez vous, nous construisons un agent sur mesure hébergé sur vos serveurs ou dans la région cloud de votre choix, avec un modèle ouvert si nécessaire.' },
    { k: ['outil', 'outils', 'crm', 'hubspot', 'google', 'microsoft', 'slack', 'whatsapp', 'changer', 'integrer', 'integration', 'n8n', 'make', 'zapier', 'logiciel'], a: 'Vous gardez vos outils. Nous nous branchons sur ce que vous utilisez déjà : votre CRM, Google Workspace ou Microsoft 365, vos formulaires, Slack, WhatsApp Business. Si un outil manque vraiment, nous le disons dès l’audit.' },
    { k: ['agent', 'agents', 'difference', 'choisir', 'lequel', 'laquelle', 'sur mesure'], a: 'L’automatisation convient au travail qui suit toujours le même chemin entre vos outils, et se met en place vite. L’agent sur mesure convient quand vos données sont sensibles, quand vous voulez tout héberger chez vous ou quand la tâche demande du contexte métier. L’audit tranche, chiffres à l’appui.' },
    { k: ['offre', 'offres', 'service', 'services', 'leadflow', 'clientflow', 'adminflow', 'supportflow', 'orderflow', 'proposez', 'faites'], a: 'Deux expertises. 1. L’automatisation de vos processus : LeadFlow (prospects), ClientFlow (accueil client), AdminFlow (documents et factures), SupportFlow (service client) et OrderFlow (commandes). 2. Les agents IA sur mesure, sur vos propres données. FlowCare fait tourner le tout.', l: ['Voir nos offres', '#offres'] },
    { k: ['garantie', 'garanti', 'rembourse', 'remboursement', 'resultat', 'resultats', 'echec', 'objectif', 'risque'], a: 'Pour une automatisation, si l’objectif fixé ensemble n’est pas atteint à la fin des 30 jours, nous continuons sans frais jusqu’à ce qu’il le soit. Pour un agent sur mesure, rien n’est déployé tant que le prototype n’a pas fait ses preuves sur vos propres données.' },
    { k: ['panne', 'pannes', 'bug', 'maintenance', 'suivi', 'flowcare', 'surveillance', 'casse', 'incident'], a: 'Avec FlowCare, nous surveillons vos systèmes, recevons une alerte en cas d’incident, corrigeons dans les délais prévus et vous envoyons chaque mois un rapport clair.' },
    { k: ['pays', 'ou etes', 'langue', 'langues', 'anglais', 'francais', 'distance', 'fuseau', 'international', 'etranger', 'monde'], a: 'Nous travaillons à distance avec des entreprises partout dans le monde, en français ou en anglais, sur votre fuseau horaire.' },
    { k: ['secteur', 'secteurs', 'metier', 'metiers', 'recrutement', 'formation', 'immobilier', 'sante', 'clinique', 'commerce', 'ecommerce', 'e commerce', 'boutique', 'comptable', 'juridique', 'avocat', 'conseil'], a: 'Nous travaillons avec le recrutement, la formation, les cabinets de conseil, juridiques et comptables, l’immobilier, la santé et le commerce. Les autres secteurs sont les bienvenus : nous partons de vos processus, pas d’un modèle tout fait.', l: ['Explorer votre métier', '#metiers'] },
    { k: ['diagnostic', 'rendez vous', 'rdv', 'appel', 'reserver', 'contact', 'contacter', 'parler', 'echanger', 'mail', 'email'], a: 'Le diagnostic gratuit dure 30 minutes en visio. Remplissez six champs et nous vous répondons sous 24 h ouvrées avec des créneaux.', l: ['Réserver un diagnostic', 'diagnostic.html'] },
    { k: ['proprietaire', 'propriete', 'appartient', 'code', 'licence', 'dependant', 'dependance'], a: 'Tout vous appartient : vos workflows, vos comptes, vos données et, pour un agent sur mesure, le code source. Tout est documenté et vous est transmis.' },
    { k: ['humain', 'controle', 'valider', 'validation', 'a ma place', 'clients', 'remplacer'], a: 'L’IA trie, prépare et rédige. Les engagements, les devis et les messages sensibles suivent des règles que vous validez, et un humain peut toujours reprendre la main.' },
    { k: ['exemple', 'exemples', 'projet', 'projets', 'reference', 'references', 'construit', 'portfolio', 'realise'], a: 'Nous avons construit plus de 20 systèmes : agents commerciaux sur WhatsApp, assistants sur les procédures internes, support client automatisé, tri des candidatures, et bien d’autres.', l: ['Voir ce que nous avons construit', 'systemes.html'] },
    { k: ['petite', 'petit', 'taille', 'startup', 'pme', 'tpe', 'grande', 'grand groupe', 'salaries', 'employes', 'equipe'], a: 'Nous travaillons avec des entreprises de toutes tailles. L’audit ajuste le périmètre à vos volumes : une petite équipe peut commencer par un seul processus.' },
    { k: ['qui etes vous', 'kiziwa', 'agence', 'votre societe', 'votre entreprise'], a: 'Kiziwa est une agence d’automatisation des processus et d’agents IA sur mesure. Nous concevons, déployons et faisons tourner les systèmes, puis nous les améliorons.' }
  ];
  var FALLBACK = EN
    ? ['I do not have a reliable answer to that one. The simplest is to ask it during the free assessment, or to write to us at contact@kiziwa.com.', ['Book a free assessment', 'diagnostic.html']]
    : ['Je n’ai pas de réponse sûre à cette question. Le plus simple : posez-la pendant le diagnostic gratuit, ou écrivez-nous à contact@kiziwa.com.', ['Réserver un diagnostic', 'diagnostic.html']];

  var find = function (q) {
    var t = ' ' + norm(q) + ' ', best = null, score = 0;
    KB.forEach(function (e) {
      var s = 0;
      e.k.forEach(function (k) { if (t.indexOf(' ' + k + ' ') > -1 || (k.length > 5 && t.indexOf(k) > -1)) s += k.indexOf(' ') > -1 ? 2 : 1; });
      if (s > score) { score = s; best = e; }
    });
    return best;
  };
  var bubble = function (html, who) {
    var b = document.createElement('div'); b.className = 'msg ' + who; b.innerHTML = html;
    log.appendChild(b); log.scrollTop = log.scrollHeight; return b;
  };
  var reply = function (e) {
    var a = e ? e.a : FALLBACK[0], l = e ? e.l : FALLBACK[1];
    var html = esc(a) + (l ? '<a class="ask-link" href="' + l[1] + '">' + esc(l[0]) + ' →</a>' : '');
    if (SHOT || reduce) { bubble(html, 'bot'); return; }
    var t = bubble('<span class="dots"><i></i><i></i><i></i></span>', 'bot typing');
    setTimeout(function () { t.remove(); bubble(html, 'bot'); }, 450 + Math.min(600, a.length * 4));
  };
  var ask = function (q) {
    q = String(q).trim(); if (!q) return;
    bubble(esc(q), 'me'); reply(find(q));
  };
  form.addEventListener('submit', function (e) { e.preventDefault(); var i = form.elements.q; ask(i.value); i.value = ''; });
  sugg.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) ask(b.textContent); });
  log.addEventListener('click', function (e) {
    var a = e.target.closest('.ask-link'); if (!a) return;
    var h = a.getAttribute('href'); if (h.charAt(0) === '#') { e.preventDefault(); var t = document.querySelector(h); if (t) t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); }
  });
  bubble(esc(EN ? 'Hello! I answer from Kiziwa’s own information: services, prices, timelines, data. Ask your question or pick one below.' : 'Bonjour ! Je réponds à partir des informations de Kiziwa : offres, prix, délais, données. Posez votre question ou choisissez-en une ci-dessous.'), 'bot');
  if (/[?&]ask/.test(location.search)) ask(EN ? 'What about our data?' : 'Et nos données ?');
})();
