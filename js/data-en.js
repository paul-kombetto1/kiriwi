/* Systems built by Kiziwa (English version of data.js — keep both files in step).
   Order: most complete first.
   status: prod = in production · real = built · prime = award-winning (extra label)
   metric.kind: actual · estimated · target (always shown, to stay honest) */
window.KZ_STATUS = {
  prod: 'In production', real: 'Built', prime: 'Award-winning'
};
window.KZ_CATS = {
  ventes: 'Leads & sales',
  client: 'Customer service & bookings',
  admin: 'Admin & HR',
  savoir: 'Knowledge & applied AI',
  produit: 'Custom products'
};
window.KZ_PROJECTS = [
  {
    id: 'agent-commercial-whatsapp', name: 'WhatsApp sales agent', tier: 'auto', cat: 'ventes', featured: 1, big: true,
    sector: 'Retail · WhatsApp', status: ['real'], who: 'Sabi',
    title: 'AI sales agent on WhatsApp',
    pitch: 'A salesperson who answers every message, day and night: it understands text, voice notes and photos, finds the right product and suggests the next step.',
    problem: 'Product enquiries arrive on WhatsApp as text, voice notes or images. Handling them by hand slows down replies and sales follow-up.',
    solution: [
      'The agent reads text messages, transcribes voice notes and analyses incoming images.',
      'It looks for the answer in the catalogue and the product knowledge base.',
      'It replies with the useful details, sends a product image or a payment link, then updates the CRM.'
    ],
    result: 'Products are presented and the next sales step is offered right inside the conversation.',
    metric: { v: '24/7', l: 'reply to every incoming request', kind: 'target' },
    chain: ['WhatsApp', 'Voice · image', '*AI agent', 'Catalogue', 'CRM'],
    tools: ['n8n', 'WhatsApp Business API', 'Supabase', 'NocoDB', 'GPT-4o mini', 'Gemini', 'Deepgram', 'Cloudinary']
  },
  {
    id: 'qualification-immobilier', name: 'Real estate qualification agent', tier: 'auto', cat: 'ventes', featured: 2,
    sector: 'Real estate · WhatsApp', status: ['real'], who: 'Sabi',
    title: 'Qualifying and matching real estate leads',
    pitch: 'Every buyer or tenant is qualified in conversation, then receives the properties that match their criteria.',
    problem: 'Buyers and tenants write at all hours. Every message answered late is a lead who contacts another agency.',
    solution: [
      'A conversational agent collects the lead’s criteria: budget, area, type of property.',
      'A matching step compares these criteria with the property catalogue.',
      'Property sheets and photos are sent in the WhatsApp conversation.'
    ],
    result: 'Reply to the lead in under a minute, and get more qualified viewings.',
    metric: { v: '< 1 min', l: 'to reply to the lead', kind: 'target' },
    chain: ['WhatsApp', '*AI qualification', 'Matching', 'Property sheets'],
    tools: ['n8n', 'WhatsApp Business API', 'NocoDB', 'Cloudinary', 'OpenAI']
  },
  {
    id: 'relances-make-claude', name: 'Sales follow-up assistant', tier: 'auto', cat: 'ventes', featured: 3,
    sector: 'Sales follow-up · CRM', status: ['real'], who: 'Paul',
    title: 'The morning briefing: who to follow up, and with what message',
    pitch: 'Every morning, AI reviews the CRM, says which leads to follow up and drafts the messages.',
    problem: 'Knowing which leads to follow up each day means rereading every history. Without that triage, opportunities go cold.',
    solution: [
      'A Make scenario runs every morning and reads the open leads in the CRM.',
      'Claude analyses each history: lead status, priority, suggested follow-up message.',
      'Follow-up tasks are created in the CRM and a daily report is sent.'
    ],
    result: 'Every morning, the list of leads to follow up is ready, with the messages already written.',
    metric: null,
    chain: ['Every morning', 'CRM', '*Claude', 'Tasks', 'Report'],
    tools: ['Make', 'Claude', 'CRM', 'Email']
  },
  {
    id: 'base-connaissances-rag', name: 'Internal procedures assistant', tier: 'auto', cat: 'savoir', featured: 4,
    sector: 'Internal knowledge', status: ['real'], who: 'Sabi',
    title: 'An assistant that knows all your procedures',
    pitch: 'Your internal documents become a knowledge base you can question in plain language. The agent answers citing only your sources.',
    problem: 'Teams waste time looking for a procedure, a document or an answer in scattered files. Onboarding new staff slows everyone down.',
    solution: [
      'PDFs and internal documents are imported, split and indexed automatically.',
      'The agent answers questions using only your documents (procedures, operating guides).',
      'The same agent acts as a tutor to onboard and train new staff.'
    ],
    result: 'Up to 80% less time spent looking for internal information.',
    metric: { v: '−80%', l: 'search time', kind: 'estimated' },
    chain: ['PDFs · documents', 'Indexing', '*RAG agent', 'Sourced answer'],
    tools: ['n8n', 'Supabase', 'Pinecone', 'OpenAI', 'Claude']
  },
  {
    id: 'support-slack-linear', name: 'Automated customer support', tier: 'auto', cat: 'client', featured: 5,
    sector: 'Customer support', status: ['real'], who: 'Gaspard',
    title: 'Customer support: from message to ticket, without retyping',
    pitch: 'A help request posted in Slack becomes a clear, summarised and prioritised ticket, with no duplicates.',
    problem: 'Help requests arrive in a chat channel and get lost. Tickets are created by hand, twice or not at all.',
    solution: [
      'The workflow watches the support channel and spots messages flagged as help requests.',
      'It checks that no ticket already exists for the request.',
      'AI writes the title, summarises the request and sets a priority, then the ticket is created.'
    ],
    result: 'Every request is tracked, summarised and prioritised as soon as it arrives.',
    metric: { v: '0', l: 'duplicate tickets', kind: 'target' },
    chain: ['Slack', '*AI summary', 'De-duplication', 'Linear'],
    tools: ['n8n', 'Slack', 'Linear', 'OpenAI']
  },
  {
    id: 'tri-emails', name: 'Smart email sorting', tier: 'auto', cat: 'admin', featured: 6,
    sector: 'Inbox', status: ['prod'], who: 'Gaspard',
    title: 'An inbox that sorts itself and drafts its replies',
    pitch: 'Every incoming email is read, sorted and labelled. A draft reply is already waiting in the inbox.',
    problem: 'Sorting incoming email and preparing replies takes up part of every day.',
    solution: [
      'Every incoming email is read by AI and sorted: sales, personal, newsletters, social media or other.',
      'The label is applied automatically and messages needing no action are marked as read.',
      'AI prepares a draft reply for the messages that need one.'
    ],
    result: 'An inbox that stays tidy, and replies ready to review.',
    metric: null,
    chain: ['Gmail', '*AI sorting', 'Labels', 'Draft'],
    tools: ['n8n', 'Gmail', 'Gemini']
  },
  {
    id: 'recrutement-slack', name: 'Automatic applicant screening', tier: 'auto', cat: 'admin', featured: 7,
    sector: 'Recruitment · HR', status: ['real'], who: 'Sabi',
    title: 'Applicant screening in one click',
    pitch: 'Each application arrives in Slack with two buttons: approve or reject. The tracker updates itself.',
    problem: 'Applications arrive by form or email, then are copied, sorted and chased by hand. Recruiters lose hours on admin.',
    solution: [
      'Applications received by form, or by email with a CV attached, are recorded automatically.',
      'Each application is posted in Slack with Approve and Reject buttons.',
      'The recruiter’s decision updates the tracking sheet, without retyping.'
    ],
    result: 'Admin time cut by two thirds.',
    metric: { v: '÷ 3', l: 'admin time', kind: 'estimated' },
    chain: ['Form · CV', 'Google Sheets', 'Slack', 'Decision'],
    tools: ['n8n', 'Tally', 'Gmail', 'Slack Block Kit', 'Google Sheets']
  },
  {
    id: 'certificats-formation', name: 'Automatic training certificates', tier: 'auto', cat: 'admin', featured: 8,
    sector: 'Training · events', status: ['real'], who: 'Paul',
    title: 'Evaluation submitted, certificate sent',
    pitch: 'As soon as a participant fills in the session evaluation, they receive their certificate in their name, as a PDF.',
    problem: 'After a conference, preparing and sending a certificate to every participant takes hours: copying names, filling the template, exporting, sending one by one.',
    solution: [
      'The participant fills in the session evaluation form.',
      'Their certificate is generated in their name from a template, then converted to PDF.',
      'The certificate goes out by email, with no manual action.'
    ],
    result: 'Every participant gets their certificate, and every evaluation is collected: a real gain for training providers who track quality.',
    metric: { v: '100%', l: 'of evaluations collected', kind: 'target' },
    chain: ['Evaluation', 'Template', 'PDF', 'Email'],
    tools: ['Zapier', 'Online form', 'Google Docs', 'Email']
  },
  {
    id: 'rdv-validation', name: 'Meeting request filter', tier: 'auto', cat: 'client', featured: 9,
    sector: 'Bookings', status: ['real'], who: 'Gaspard',
    title: 'Meeting requests filtered and approved',
    pitch: 'AI checks that the request is relevant, the manager approves by email, and the meeting lands in the calendar.',
    problem: 'Meeting requests arrive incomplete or off-topic, and every slot is negotiated over several emails.',
    solution: [
      'A multi-step form collects the request.',
      'An AI classifier checks that it is relevant.',
      'The manager approves by email: the meeting is created in the calendar, or a polite refusal is sent.'
    ],
    result: 'Only useful meetings reach the calendar, with no back-and-forth emails.',
    metric: null,
    chain: ['Form', '*AI triage', 'Approval', 'Calendar'],
    tools: ['n8n', 'OpenAI', 'Gmail', 'Google Calendar']
  },
  {
    id: 'assistant-clinique', name: 'Healthcare appointment assistant', tier: 'auto', cat: 'client', featured: 10,
    sector: 'Health · WhatsApp', status: ['real'], who: 'Sabi',
    title: 'Appointment assistant on WhatsApp',
    pitch: 'Patients book their slot in the conversation and receive their reminders automatically.',
    problem: 'Reception is overwhelmed with calls and messages, and missed appointments leave empty slots.',
    solution: [
      'The assistant handles appointment requests on WhatsApp.',
      'It books an available slot in the calendar.',
      'It sends automatic reminders before the appointment.'
    ],
    result: 'Fewer missed appointments and a less overloaded front desk.',
    metric: null,
    chain: ['WhatsApp', '*Assistant', 'Calendar', 'Reminders'],
    tools: ['n8n', 'WhatsApp Business API', 'Google Calendar']
  },
  {
    id: 'qualification-make', name: 'New lead scoring', tier: 'auto', cat: 'ventes', featured: 11,
    sector: 'Lead qualification', status: ['real'], who: 'Gaspard',
    title: 'Every new lead scored, then the right sequence',
    pitch: 'AI gives each lead a score and triggers the email sequence that fits their level of interest.',
    problem: 'Every lead receives the same message, whatever their level of interest.',
    solution: [
      'Each new lead added to the sheet is analysed by AI, which records a score.',
      'A router sends the right email sequence: priority lead or lead to nurture.',
      'A form-based variant records, filters and answers each request according to its situation.'
    ],
    result: 'Priority leads are handled first, with a message that fits them.',
    metric: null,
    chain: ['New lead', '*AI score', 'Router', 'Sequence'],
    tools: ['Make', 'n8n', 'Google Sheets', 'Gemini', 'Gmail']
  },
  {
    id: 'crm-statut', name: 'Self-updating CRM', tier: 'auto', cat: 'ventes', featured: 12,
    sector: 'CRM', status: ['real'], who: 'Paul',
    title: 'A lead replies, their record updates',
    pitch: 'The pipeline stays accurate in real time: no reply slips through.',
    problem: 'When leads reply by email, someone has to remember to update the CRM by hand. Replies slip through and the pipeline can no longer be trusted.',
    solution: [
      'The workflow watches replies to outreach messages.',
      'It checks that the sender is a lead and finds their record.',
      'The status changes to “Replied”, with no typing.'
    ],
    result: 'The pipeline stays up to date in real time, with no manual entry.',
    metric: null,
    chain: ['Email reply', 'Filter', 'CRM record', 'Status'],
    tools: ['Zapier', 'CRM', 'Email']
  },
  {
    id: 'contenu-ia', name: 'AI content drafting', tier: 'auto', cat: 'admin', featured: 13,
    sector: 'Marketing', status: ['real'], who: 'Gaspard',
    title: 'From ideas to written documents, every 15 minutes',
    pitch: 'An idea added to the sheet becomes a written draft in Google Docs, and the tracker updates.',
    problem: 'Going from a list of ideas to written content takes time and happens in fits and starts.',
    solution: [
      'Every 15 minutes, the scenario picks up new ideas from the sheet.',
      'AI writes the content and creates the document.',
      'The tracking row is updated automatically.'
    ],
    result: 'A steady flow of drafts ready to review.',
    metric: null,
    chain: ['Ideas', '*AI drafting', 'Google Docs', 'Tracking'],
    tools: ['Make', 'Google Sheets', 'Gemini', 'Google Docs']
  },

  /* ---- Applied AI & research ---- */
  {
    id: 'doublage-fon-yoruba', name: 'AI dubbing in Fon and Yoruba', tier: 'ia', cat: 'savoir', featured: 20,
    sector: 'Multimodal AI · speech', status: ['real', 'prime'], who: 'Paul',
    award: '3rd prize · Benin Multimodal AI Hackathon 2024',
    title: 'Automatic video dubbing in Fon and Yoruba',
    pitch: 'An AI pipeline that dubs a video into two languages spoken in Benin, for audiences who understand these languages first.',
    problem: 'Many videos exist only in French or English, while a large part of the audience understands Fon or Yoruba first.',
    solution: [
      'Preparation and processing of voice training data.',
      'Training of the speech processing models.'
    ],
    result: '3rd prize at the Benin Multimodal AI Hackathon 2024 (SENIA, ASIN Benin and lablab.ai).',
    metric: { v: '3rd', l: 'prize at the national multimodal AI hackathon', kind: 'actual' },
    chain: ['Video', 'Voice data', '*Speech models', 'Dubbed video'],
    tools: ['Multimodal AI', 'Speech processing', 'Python']
  },
  {
    id: 'assistant-services-publics', name: 'Public services assistant', tier: 'ia', cat: 'savoir', featured: 21,
    sector: 'RAG · public services', status: ['real'], who: 'Paul',
    title: 'AI assistant for administrative procedures',
    pitch: 'The assistant finds the relevant passages in official documentation, then writes an answer from these sources.',
    problem: 'Finding the right information about a procedure (documents required, steps, deadlines) takes time and several trips.',
    solution: [
      'Design of the assistant’s data pipeline.',
      'Preparation and indexing of public documents.',
      'Retrieval of relevant passages, then an answer written from the sources.'
    ],
    result: 'Built during the Africa TechUp Tour (data and AI bootcamp, Cotonou).',
    metric: null,
    chain: ['Documents', 'Indexing', 'Retrieval', '*Answer'],
    tools: ['RAG', 'LLM', 'Data pipeline']
  },
  {
    id: 'exalab', name: 'ExaLab', tier: 'ia', cat: 'savoir', featured: 22,
    sector: 'EdTech · generative AI', status: ['real'], who: 'Georges',
    title: 'ExaLab: AI-assisted exam preparation',
    pitch: 'A revision app with a real-time conversational assistant and a maths formula editor.',
    problem: 'Students lack support at the moment they are revising.',
    solution: [
      'Flutter mobile app backed by Supabase.',
      'AI assistant (Gemini) with streamed answers.',
      'Built-in LaTeX editor for science exercises.'
    ],
    result: 'A revision assistant available at any time, including for science exercises.',
    metric: null,
    chain: ['Question', '*Gemini', 'Streamed answer'],
    tools: ['Flutter', 'Gemini', 'Supabase', 'LaTeX']
  },
  {
    id: 'fast-latent-basis', name: 'Fast Latent Basis', tier: 'ia', cat: 'savoir', featured: 23,
    sector: 'Applied research', status: ['real', 'prime'], who: 'Georges',
    award: 'Finalist · Falling Walls Lab 2025',
    title: 'Speeding up image generation models',
    pitch: 'Applied mathematics research to run diffusion models faster, on limited hardware.',
    problem: 'Diffusion models need a lot of computing power, which makes them slow and costly on modest hardware.',
    solution: [
      'Compressing the diffusion trajectory with singular value decomposition (SVD).',
      'Goal: faster generation without losing image quality.',
      'Work carried out within the Mathematicians Research Lab.'
    ],
    result: 'Finalist at Falling Walls Lab 2025, an international research competition.',
    metric: null,
    chain: ['Diffusion model', 'SVD', 'Faster generation'],
    tools: ['Python', 'TensorFlow', 'Linear algebra']
  },
  {
    id: 'maladies-plantes', name: 'Plant disease diagnosis', tier: 'ia', cat: 'savoir', featured: 24,
    sector: 'Computer vision', status: ['real'], who: 'Paul',
    title: 'Recognising a disease from a photo',
    pitch: 'A mobile app that identifies plant diseases from a single photo.',
    problem: 'Spotting a disease early takes an expert eye, which is rarely available in the field.',
    solution: [
      'YOLO object detection model trained on annotated images.',
      'Flutter mobile app: one photo, one diagnosis.'
    ],
    result: 'An instant diagnosis, right on the phone.',
    metric: null,
    chain: ['Photo', '*YOLO', 'Diagnosis'],
    tools: ['Flutter', 'YOLO', 'Computer vision']
  },

  /* ---- Custom products ---- */
  {
    id: 'yonwa', name: 'Yonwa', tier: 'produit', cat: 'produit', featured: 30, big: true,
    sector: 'Platform · tourism and culture', status: ['real'], who: 'Gaspard and Georges',
    title: 'Yonwa: a platform tested by 275 users',
    pitch: 'A platform connecting artisans and visitors, taken from idea to tested prototype with a team of five.',
    problem: 'Local know-how and cultural experiences are hard to discover and book.',
    solution: [
      'Project management and coordination of a team of five.',
      'Design and development of the platform (Flutter and web).',
      'Real-world testing with artisans and users.'
    ],
    result: '100 artisan testers, 275 users and 75 bookings during the test phase.',
    metric: { v: '275', l: 'users · 75 bookings', kind: 'actual' },
    chain: ['Idea', 'Prototype', 'Real test', '75 bookings'],
    tools: ['Flutter', 'Web', 'Project management']
  },
  {
    id: 'evalia', name: 'Evalia', tier: 'produit', cat: 'produit', featured: 31,
    sector: 'Education · mobile and desktop', status: ['real'], who: 'Georges',
    title: 'Evalia: digital student assessment',
    pitch: 'An assessment app for mobile and desktop that works even with a limited connection.',
    problem: 'Organising and marking paper assessments takes time and is hard to track.',
    solution: [
      'Flutter mobile app and Electron desktop app.',
      'Data synchronised with Supabase.'
    ],
    result: 'Assessments organised and tracked on mobile and desktop, even with a limited connection.',
    metric: null,
    chain: ['Mobile', 'Desktop', 'Sync'],
    tools: ['Flutter', 'Electron', 'Supabase']
  }
];

/* Your industry: three typical flows per industry, shown in the home page explorer.
   proof = a system built by the team that comes close (opens its sheet). */
window.KZ_METIERS = [
  {
    id: 'recrutement', label: 'Recruitment',
    flows: [
      {
        offer: 'AdminFlow', name: 'Applicant screening',
        title: 'Every CV read, summarised and scored before you open it.',
        chain: ['CV received', '*AI reading', 'Profile score', 'Slack', 'Reply'],
        before: 'Each CV is opened, read, copied into a spreadsheet, and the candidate waits for an answer.',
        after: 'The recruiter gets a summary and a score, approves or rejects in one click, and the candidate is notified.',
        proof: 'recrutement-slack'
      },
      {
        offer: 'LeadFlow', name: 'Client requests',
        title: 'A company is looking for a profile: it has your reply within a minute.',
        chain: ['Client request', '*Qualification', 'CRM', 'Reply', 'Meeting'],
        before: 'The request waits in the shared inbox until the next day, sometimes longer.',
        after: 'The need is qualified, the record created, and a personalised reply goes out with a booking link.',
        proof: 'qualification-immobilier'
      },
      {
        offer: 'ClientFlow', name: 'Onboarding a placed candidate',
        title: 'Contract signed: documents, reminders and file handle themselves.',
        chain: ['Contract signed', 'Welcome', 'Documents', 'File', 'Reminders'],
        before: 'Candidate and client documents are chased over a dozen emails.',
        after: 'Everyone receives their list of documents, reminders go out on their own and the file completes itself.',
        proof: null
      }
    ]
  },
  {
    id: 'formation', label: 'Training',
    flows: [
      {
        offer: 'AdminFlow', name: 'Evaluations and certificates',
        title: 'End of session: evaluations collected, certificates sent.',
        chain: ['End of session', 'Evaluation', 'PDF certificate', 'Email', 'Quality tracking'],
        before: 'Certificates are filled in one by one and evaluations are chased endlessly.',
        after: 'Every participant who responds gets their certificate, and their answers feed your quality indicators.',
        proof: 'certificats-formation'
      },
      {
        offer: 'LeadFlow', name: 'Quote requests',
        title: 'A training request received in the evening, handled before morning.',
        chain: ['Quote request', '*Qualification', 'CRM', 'Reply', 'Meeting'],
        before: 'The quote goes out three days later, when the manager finds the time.',
        after: 'A first reply goes out within a minute and the manager receives a summary ready to price.',
        proof: 'qualification-make'
      },
      {
        offer: 'ClientFlow', name: 'Enrolments',
        title: 'Every learner receives their joining instructions, documents and a reminder.',
        chain: ['Enrolment', 'File', 'Joining instructions', 'Reminder D-1', 'Attendance'],
        before: 'Each set of joining instructions is prepared and sent by hand, one participant at a time.',
        after: 'Instructions and documents go out on enrolment, then a reminder the day before the session.',
        proof: null
      }
    ]
  },
  {
    id: 'cabinets', label: 'Consulting, legal and accounting',
    flows: [
      {
        offer: 'LeadFlow', name: 'New leads',
        title: 'Every lead qualified and contacted within a minute, even in the evening.',
        chain: ['Form', '*Qualification', 'CRM', 'Reply', 'Meeting'],
        before: 'Requests arrive through three channels and get answered when someone has time.',
        after: 'Everything lands in one place, every lead gets a tailored reply and the right partner is notified.',
        proof: 'relances-make-claude'
      },
      {
        offer: 'ClientFlow', name: 'Collecting client documents',
        title: 'Your clients’ documents arrive complete, without you chasing them.',
        chain: ['Deadline', 'Document list', 'Client upload', '*AI check', 'Complete file'],
        before: 'Every month, the same documents are requested by email, then checked for gaps.',
        after: 'Each client receives their list and uploads their documents, and AI flags what is missing before you open the file.',
        proof: 'tri-emails'
      },
      {
        offer: 'Kiziwa Agents', name: 'An agent on your files',
        title: 'Your teams query your files and templates, and nothing leaves.',
        chain: ['Question', 'Your documents', '*Private agent', 'Sourced answer'],
        before: 'Finding a clause, a precedent or a procedure takes half an hour of searching.',
        after: 'The agent answers citing your own documents. It is hosted on your servers or in the region you choose.',
        proof: 'base-connaissances-rag'
      }
    ]
  },
  {
    id: 'immobilier', label: 'Real estate',
    flows: [
      {
        offer: 'LeadFlow', name: 'Buyers and tenants',
        title: 'Every contact qualified in conversation, then sent the right properties.',
        chain: ['WhatsApp', '*Qualification', 'Matching', 'Property sheets', 'Viewing'],
        before: 'Messages arrive in the evening and at weekends, and get answered when the agency reopens.',
        after: 'Budget, area and property type are collected live, and the lead receives the properties that match.',
        proof: 'qualification-immobilier'
      },
      {
        offer: 'AdminFlow', name: 'Rental applications',
        title: 'Complete, checked application files, ready to present.',
        chain: ['Application', 'Documents', '*AI check', 'File', 'Landlord'],
        before: 'Documents arrive in no particular order and each file is checked line by line.',
        after: 'The applicant uploads their documents, AI checks they are complete and the file goes to the landlord.',
        proof: null
      },
      {
        offer: 'SupportFlow', name: 'Tenant requests',
        title: 'A leak reported in the evening, a tradesperson notified in the morning.',
        chain: ['Message', '*AI triage', 'Ticket', 'Tradesperson', 'Follow-up'],
        before: 'Maintenance requests get lost between calls, texts and emails.',
        after: 'Each request becomes a ticket ranked by urgency, the tradesperson is notified and the tenant can follow progress.',
        proof: 'support-slack-linear'
      }
    ]
  },
  {
    id: 'sante', label: 'Health and clinics',
    flows: [
      {
        offer: 'SupportFlow', name: 'Appointments',
        title: 'Patients book on WhatsApp, reminders go out on their own.',
        chain: ['WhatsApp', '*Assistant', 'Calendar', 'Reminder', 'Attendance'],
        before: 'Reception spends the day on the phone and missed appointments leave gaps.',
        after: 'The patient picks a slot in the conversation and gets a reminder the day before.',
        proof: 'assistant-clinique'
      },
      {
        offer: 'ClientFlow', name: 'Follow-up after a visit',
        title: 'After each visit, instructions and follow-up go out at the right time.',
        chain: ['Visit', 'Instructions', 'Questionnaire', 'Alert', 'Reminder'],
        before: 'Instructions are given verbally and patients rarely come back at the right time.',
        after: 'The patient receives their instructions and a follow-up questionnaire, and the team is alerted if an answer calls for it.',
        proof: null
      },
      {
        offer: 'Kiziwa Agents', name: 'An assistant on your protocols',
        title: 'Your protocols queried in plain language, on your servers.',
        chain: ['Question', 'Protocols', '*Private agent', 'Sourced answer'],
        before: 'Finding the right protocol or internal procedure means digging through several folders.',
        after: 'The agent answers citing your documents. Health data never leaves your infrastructure.',
        proof: 'base-connaissances-rag'
      }
    ]
  },
  {
    id: 'commerce', label: 'Retail and e-commerce',
    flows: [
      {
        offer: 'OrderFlow', name: 'Orders and deliveries',
        title: 'An order placed, stock checked, the customer informed at every step.',
        chain: ['Order', 'Stock', 'Confirmation', 'Delivery', 'Invoice'],
        before: 'Orders are copied from one tool to another and customers ask where their parcel is.',
        after: 'Stock is checked, the confirmation goes out, delivery tracking is sent and the invoice creates itself.',
        proof: null
      },
      {
        offer: 'SupportFlow', name: 'Customer questions',
        title: 'Every product question gets its answer, day and night.',
        chain: ['WhatsApp', 'Voice · photo', '*AI agent', 'Catalogue', 'Reply'],
        before: 'The same questions arrive a hundred times a day, and evening sales wait until tomorrow.',
        after: 'The agent understands text, voice notes and photos, finds the product and suggests the next step, payment link included.',
        proof: 'agent-commercial-whatsapp'
      },
      {
        offer: 'LeadFlow', name: 'Abandoned carts',
        title: 'A cart left behind, a personalised reminder at the right moment.',
        chain: ['Cart', 'Delay', '*AI message', 'Reminder', 'Sale'],
        before: 'Abandoned carts stay abandoned: nobody has time to follow them up.',
        after: 'Each cart triggers a message that fits what the customer was looking at, at the right time and on the right channel.',
        proof: 'qualification-make'
      }
    ]
  }
];
