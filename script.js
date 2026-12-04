/* ==========================================================================
   ONS BEN AMEUR — INTERACTIVE PORTFOLIO LOGIC
   ========================================================================== */

(() => {
  'use strict';

  // ---------------- 1. HORLOGE TUNIS DANS LA BARRE macOS ----------------
  const clockEl = document.getElementById('tunis-clock');
  function updateClock() {
    if (!clockEl) return;
    try {
      const now = new Date();
      const timeStr = new Intl.DateTimeFormat('fr-FR', {
        timeZone: 'Africa/Tunis',
        hour: '2-digit',
        minute: '2-digit',
      }).format(now);
      clockEl.textContent = `Tunis · ${timeStr}`;
    } catch {
      clockEl.textContent = 'Tunis';
    }
  }
  updateClock();
  setInterval(updateClock, 30000);

  // ---------------- 2. TOAST NOTIFICATION ----------------
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2600);
  }

  // ---------------- 3. CHANGEMENT DE THÈME (Pastel -> Y2K -> Rosé Dark) ----------------
  const THEMES = [
    { id: 'pastel', icon: '🌸', fr: 'Pastel', en: 'Pastel' },
    { id: 'y2k', icon: '🤍', fr: 'Y2K Éditorial', en: 'Y2K Editorial' },
    { id: 'dark', icon: '🌙', fr: 'Rosé Dark', en: 'Rosé Dark' },
  ];
  let themeIndex = 0;
  let currentLang = 'fr';

  const themeBtn = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const themeLabel = document.getElementById('theme-label');

  function applyTheme(index) {
    themeIndex = index % THEMES.length;
    const t = THEMES[themeIndex];
    document.documentElement.setAttribute('data-theme', t.id);
    if (themeIcon) themeIcon.textContent = t.icon;
    if (themeLabel) themeLabel.textContent = t[currentLang];
    try {
      localStorage.setItem('ons_theme', t.id);
    } catch {
      // ignore storage errors
    }
  }

  try {
    const savedTheme = localStorage.getItem('ons_theme');
    const found = THEMES.findIndex((t) => t.id === savedTheme);
    if (found !== -1) themeIndex = found;
  } catch {
    // ignore
  }
  applyTheme(themeIndex);

  themeBtn?.addEventListener('click', () => {
    applyTheme((themeIndex + 1) % THEMES.length);
  });

  // ---------------- 4. TRADUCTIONS FR / EN ----------------
  const I18N = {
    fr: {
      nav_home: 'Accueil',
      nav_profile: 'Profil & Stack',
      nav_projects: 'Projets',
      nav_sql: 'SQL & SI',
      nav_journey: 'Parcours',
      nav_contact: 'Contact',
      hero_status: 'Recherche Stage · Data, Dev & BI',
      hero_eyebrow: 'INFORMATIQUE DE GESTION · BUSINESS COMPUTING',
      hero_lead:
        'Étudiante en 2ᵉ année d’informatique de gestion à l’<strong>ESSECT</strong>, passionnée par le <strong>développement</strong>, les <strong>systèmes d’information</strong>, les <strong>bases de données</strong> et la <strong>Business Intelligence</strong>.',
      hero_cta_projects: 'Découvrir mes projets →',
      hero_cta_sql: 'Terminal SQL & SI',
      metric_school_label: 'Formation',
      metric_cert_label: 'Certifications',
      metric_lang_label: 'Langues',
      sticker_caption: 'Ons · Data & Dev',
      profile_kicker: '01 · À PROPOS & COMPÉTENCES',
      profile_title: 'Double profil <span class="script-accent">Tech &amp; Business</span>',
      about_subtitle: 'Qui suis-je ?',
      about_p1:
        'Actuellement en <strong>2ᵉ année de Licence en Informatique de gestion (Business Computing)</strong> à l’École Supérieure des Sciences Économiques et Commerciales de Tunis (ESSECT), je combine une base technique solide (programmation, SQL, modélisation UML) avec une compréhension claire des enjeux de gestion et d’entreprise.',
      about_p2:
        'Curieuse et créative, j’aime autant concevoir l’architecture d’un système d’information propre que soigner l’expérience visuelle et la communication digitale (design graphique, Canva, montage vidéo).',
      skill_prog: 'Programmation & Web',
      skill_db: 'Bases de données & Systèmes d’Info',
      tag_rdb: 'Bases de données relationnelles',
      tag_si: 'Systèmes d’information',
      skill_erp: 'ERP, Outils & Création',
      tag_design: 'Design graphique',
      lang_heading: 'Langues',
      lang_ar: 'Arabe',
      lang_fr: 'Français',
      lang_en: 'Anglais',
      lang_tr: 'Turc',
      soft_heading: 'Atouts & Savoir-être',
      s_comm: 'Communication',
      s_team: 'Travail en équipe',
      s_org: 'Organisation',
      s_lead: 'Leadership',
      s_init: 'Prise d’initiative',
      s_auto: 'Autonomie',
      s_cur: 'Curiosité & Créativité',
      proj_kicker: '02 · PROJECT BOARD',
      proj_title: 'Projets <span class="script-accent">Académiques &amp; Terrain</span>',
      filter_all: 'Tous',
      filter_dev: 'Développement',
      filter_eb: 'E-Business & SI',
      p1_title: 'Écosystème phygital de Mytek',
      p1_desc:
        'Analyse approfondie du parcours client et de la synergie entre les canaux physiques et digitaux au sein d’un projet universitaire en marketing digital.',
      p1_b1: 'Visite professionnelle et exploration de l’environnement entreprise',
      p1_b2: 'Entretiens avec des responsables métiers',
      p1_b3: 'Cartographie des points de contact phygitaux',
      p2_title: 'Développement d’un Chatbot Web',
      p2_desc:
        'Conception et développement d’une interface conversationnelle web réactive avec logique d’interaction dynamique côté client.',
      p2_b1: 'Interface UI claire et ergonomique en HTML5 & CSS3',
      p2_b2: 'Traitement des messages et réponses dynamiques en JavaScript',
      p2_b3: 'Gestion fluide des états de conversation',
      p3_title: 'Gestion des tâches d’un atelier',
      p3_desc:
        'Application console structurée permettant d’organiser, suivre et manipuler les tâches d’un atelier grâce aux structures de données en C.',
      p3_b1: 'Manipulation avancée de listes et structures en mémoire',
      p3_b2: 'Ajout, tri, mise à jour et suivi des tâches de production',
      p3_b3: 'Architecture modulaire et rigueur algorithmique',
      btn_details: 'Voir la fiche détaillée →',
      sql_kicker: "03 · ESPACE DATA, BDD & SYSTÈMES D'INFO",
      sql_title: 'Explorateur <span class="script-accent">SQL &amp; Architecture</span>',
      sql_hint: 'Clique sur une requête',
      journey_kicker: '04 · PARCOURS & ENGAGEMENTS',
      journey_title: 'Formations, <span class="script-accent">Certifications &amp; Clubs</span>',
      edu_heading: 'Formation académique',
      cert_heading: 'Certifications & Workshops',
      assoc_heading: 'Expériences associatives & Leadership',
      contact_kicker: '05 · DISPONIBLE POUR UN STAGE',
      contact_desc:
        'À la recherche d’un stage en <strong>Informatique de gestion, Data, Développement ou Business Intelligence</strong>. Discutons d’un projet ou d’une opportunité !',
      phone_label: 'Téléphone',
      form_name: 'Votre nom / Entreprise',
      form_subject: 'Sujet',
      form_msg: 'Message',
      form_send: 'Envoyer un message ✉',
      modal_points: 'Points clés & apports',
      modal_stack: 'Outils & compétences mobilisées',
    },
    en: {
      nav_home: 'Home',
      nav_profile: 'Profile & Stack',
      nav_projects: 'Projects',
      nav_sql: 'SQL & IS',
      nav_journey: 'Background',
      nav_contact: 'Contact',
      hero_status: 'Seeking Internship · Data, Dev & BI',
      hero_eyebrow: 'BUSINESS COMPUTING · INFORMATION SYSTEMS',
      hero_lead:
        '2nd-year Business Computing student at <strong>ESSECT Tunis</strong>, passionate about <strong>software development</strong>, <strong>information systems</strong>, <strong>databases</strong>, and <strong>Business Intelligence</strong>.',
      hero_cta_projects: 'Explore projects →',
      hero_cta_sql: 'SQL & IS Terminal',
      metric_school_label: 'University',
      metric_cert_label: 'Certifications',
      metric_lang_label: 'Languages',
      sticker_caption: 'Ons · Data & Dev',
      profile_kicker: '01 · ABOUT & SKILLS',
      profile_title: 'Hybrid <span class="script-accent">Tech &amp; Business</span> Profile',
      about_subtitle: 'Who am I?',
      about_p1:
        'Currently a <strong>2nd-year Business Computing undergraduate</strong> at ESSECT (University of Tunis), I combine solid technical foundations (programming, SQL, UML modeling) with a strong grasp of business processes and management.',
      about_p2:
        'Curious and detail-oriented, I enjoy designing clean information system architectures as much as crafting polished visual experiences and digital communication (graphic design, Canva, video editing).',
      skill_prog: 'Programming & Web',
      skill_db: 'Databases & Information Systems',
      tag_rdb: 'Relational Databases',
      tag_si: 'Information Systems',
      skill_erp: 'ERP, Tools & Creative',
      tag_design: 'Graphic Design',
      lang_heading: 'Languages',
      lang_ar: 'Arabic',
      lang_fr: 'French',
      lang_en: 'English',
      lang_tr: 'Turkish',
      soft_heading: 'Soft Skills',
      s_comm: 'Communication',
      s_team: 'Teamwork',
      s_org: 'Organization',
      s_lead: 'Leadership',
      s_init: 'Initiative',
      s_auto: 'Autonomy',
      s_cur: 'Curiosity & Creativity',
      proj_kicker: '02 · PROJECT BOARD',
      proj_title: 'Academic <span class="script-accent">&amp; Field Projects</span>',
      filter_all: 'All',
      filter_dev: 'Development',
      filter_eb: 'E-Business & IS',
      p1_title: 'Mytek Phygital Ecosystem',
      p1_desc:
        'In-depth field study of customer journeys and the integration between physical stores and digital channels for a digital marketing project.',
      p1_b1: 'On-site company visit and operational exploration',
      p1_b2: 'Interviews with business managers and team leads',
      p1_b3: 'Mapping of phygital customer touchpoints',
      p2_title: 'Interactive Web Chatbot',
      p2_desc:
        'Design and development of a responsive conversational web interface with dynamic client-side JavaScript interaction logic.',
      p2_b1: 'Clean, accessible UI built with HTML5 & CSS3',
      p2_b2: 'Dynamic message parsing and response logic in JavaScript',
      p2_b3: 'Smooth conversation state management',
      p3_title: 'Workshop Task Manager',
      p3_desc:
        'Structured console application built in C to organize, track, and manage workshop tasks using linked lists and data structures.',
      p3_b1: 'Linked lists and dynamic memory structures in C',
      p3_b2: 'Add, sort, update, and track production tasks',
      p3_b3: 'Modular code structure and algorithmic rigor',
      btn_details: 'View project brief →',
      sql_kicker: '03 · DATA, DATABASES & IS LAB',
      sql_title: 'Interactive <span class="script-accent">SQL &amp; Systems</span> Explorer',
      sql_hint: 'Click any query',
      journey_kicker: '04 · BACKGROUND & LEADERSHIP',
      journey_title: 'Education, <span class="script-accent">Certifications &amp; Clubs</span>',
      edu_heading: 'Education',
      cert_heading: 'Certifications & Workshops',
      assoc_heading: 'Volunteering & Leadership',
      contact_kicker: '05 · OPEN FOR INTERNSHIP',
      contact_desc:
        'Looking for an internship in <strong>Business Computing, Data, Development, or Business Intelligence</strong>. Let’s connect!',
      phone_label: 'Phone',
      form_name: 'Your Name / Company',
      form_subject: 'Subject',
      form_msg: 'Message',
      form_send: 'Send message ✉',
      modal_points: 'Key deliverables & takeaways',
      modal_stack: 'Tools & skills applied',
    },
  };

  const langToggle = document.getElementById('lang-toggle');
  const langLabel = document.getElementById('lang-label');

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('data-lang', lang);
    if (langLabel) langLabel.textContent = lang.toUpperCase();
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.innerHTML = dict[key];
      }
    });
    if (themeLabel) themeLabel.textContent = THEMES[themeIndex][lang];
  }

  langToggle?.addEventListener('click', () => {
    applyLanguage(currentLang === 'fr' ? 'en' : 'fr');
  });

  // ---------------- 5. FILTRAGE DES PROJETS ----------------
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const target = btn.getAttribute('data-filter');
      projectCards.forEach((card) => {
        const cat = card.getAttribute('data-category');
        card.classList.toggle('is-hidden', target !== 'all' && cat !== target);
      });
    });
  });

  // ---------------- 6. MODALE PROJETS (<dialog>) ----------------
  const PROJECTS_DATA = {
    mytek: {
      file: 'mytek_phygital_2026.md',
      tag: '2026 · E-Business & Marketing Digital',
      title: {
        fr: 'Étude de terrain — Écosystème phygital de Mytek',
        en: 'Field Study — Mytek Phygital Ecosystem',
      },
      summary: {
        fr: 'Projet universitaire immersif au cœur de Mytek visant à comprendre comment un acteur majeur du e-commerce tunisien unifie ses points de vente physiques et sa plateforme digitale.',
        en: 'Immersive university field study at Mytek analyzing how a leading Tunisian e-commerce retailer unifies physical stores and digital channels.',
      },
      points: {
        fr: [
          'Visite professionnelle sur site et observation des processus opérationnels.',
          'Entretiens directs avec des responsables pour analyser l’organisation interne.',
          'Analyse complète du parcours client omnicanal (retrait en magasin, suivi en ligne, expérience client).',
        ],
        en: [
          'On-site professional visit and observation of operational workflows.',
          'Direct interviews with managers to understand internal processes.',
          'End-to-end omnichannel customer journey analysis.',
        ],
      },
      stack: ['Marketing Digital', 'E-Business', 'Analyse SI', 'Parcours Client', 'Canva'],
    },
    chatbot: {
      file: 'chatbot_web_2026.js',
      tag: '2026 · Développement Web',
      title: {
        fr: 'Développement d’un Chatbot Web Interactif',
        en: 'Interactive Web Chatbot Development',
      },
      summary: {
        fr: 'Conception et réalisation complète d’un assistant conversationnel côté front-end offrant une interface claire, fluide et réactive.',
        en: 'Full front-end design and implementation of a responsive conversational assistant with dynamic client-side logic.',
      },
      points: {
        fr: [
          'Structuration sémantique HTML5 et mise en page soignée en CSS3.',
          'Moteur de réponses dynamiques et gestion d’événements en JavaScript.',
          'Amélioration de l’ergonomie conversationnelle et du feedback utilisateur.',
        ],
        en: [
          'Semantic HTML5 structure and responsive CSS3 layout.',
          'Dynamic response engine and DOM event handling in JavaScript.',
          'Focus on conversational UX and instant user feedback.',
        ],
      },
      stack: ['HTML5', 'CSS3', 'JavaScript', 'UI/UX', 'Git & GitHub'],
    },
    atelier: {
      file: 'atelier_tasks_2025.c',
      tag: '2025 · Langage C & Structures de données',
      title: {
        fr: 'Application de gestion des tâches d’un atelier',
        en: 'Workshop Task Management Application',
      },
      summary: {
        fr: 'Logiciel en langage C conçu pour structurer, planifier et suivre les opérations d’un atelier en exploitant les listes et la gestion mémoire.',
        en: 'C console application built to organize, schedule, and track workshop operations using linked lists and memory management.',
      },
      points: {
        fr: [
          'Modélisation des tâches via des structures (`struct`) et listes chaînées.',
          'Fonctions d’ajout, suppression, recherche et suivi d’état.',
          'Validation rigoureuse de la logique algorithmique et des cas limites.',
        ],
        en: [
          'Task modeling using C structs and linked lists.',
          'CRUD operations: create, search, update, and remove tasks.',
          'Algorithmic rigor and edge-case handling.',
        ],
      },
      stack: ['Langage C', 'Listes chaînées', 'Structures de données', 'Algorithmique'],
    },
  };

  const modal = document.getElementById('project-modal');
  const modalFile = document.getElementById('modal-filename');
  const modalTag = document.getElementById('modal-tag');
  const modalTitle = document.getElementById('modal-title');
  const modalSummary = document.getElementById('modal-summary');
  const modalList = document.getElementById('modal-list');
  const modalStack = document.getElementById('modal-stack');

  document.querySelectorAll('.card-link-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-project');
      const data = PROJECTS_DATA[id];
      if (!data || !modal) return;
      modalFile.textContent = data.file;
      modalTag.textContent = data.tag;
      modalTitle.textContent = data.title[currentLang];
      modalSummary.textContent = data.summary[currentLang];
      modalList.innerHTML = data.points[currentLang].map((p) => `<li>${p}</li>`).join('');
      modalStack.innerHTML = data.stack.map((s) => `<span class="tag">${s}</span>`).join('');
      modal.showModal();
    });
  });

  document.querySelectorAll('.close-modal').forEach((btn) => {
    btn.addEventListener('click', () => modal?.close());
  });

  modal?.addEventListener('click', (e) => {
    if (e.target === modal) modal.close();
  });

  // ---------------- 7. EXPLORATEUR SQL INTERACTIF ----------------
  const SQL_DATASETS = {
    profil: {
      cols: ['attribut', 'valeur'],
      rows: [
        ['Nom complet', 'Ons Ben Ameur'],
        ['Établissement', 'ESSECT Tunis — 2ᵉ année Informatique de gestion'],
        ['Objectif', 'Stage en Data, Développement & Business Intelligence'],
        ['Localisation', 'Aïn Zaghouan, Tunisie'],
      ],
    },
    bdd: {
      cols: ['competence', 'pole', 'outils_associes'],
      rows: [
        ['SQL & Modélisation relationnelle', 'Bases de données', 'Requêtes, jointures, schémas'],
        ['Systèmes d’information & UML', 'Architecture SI', 'Diagrammes, flux métiers'],
        ['Développement logiciel & Web', 'Programmation', 'Java, C, C#, JS, HTML, CSS'],
        ['Gestion de versions', 'Collaboratif', 'Git & GitHub (Certifiée)'],
      ],
    },
    certifs: {
      cols: ['certification_formation', 'organisme_theme', 'annee'],
      rows: [
        ['Hedera Certified Developer Associate (HCDA)', 'Développement Blockchain / Hedera', 'Nov. 2026'],
        ['Hedera Certified Foundation (HCF)', 'Fondamentaux Hedera', 'Nov. 2026'],
        ['Design graphique & Montage vidéo', 'Création numérique (VN, CapCut)', 'Oct–Nov 2026'],
        ['Odoo (ERP) Workshop 3 jours', 'Gestion Stock & Facturation', 'Été 2026'],
        ['Git et GitHub', 'Formation certifiante Versioning', '2025'],
      ],
    },
    erp: {
      cols: ['module_odoo', 'processus_couvert', 'competence_liee'],
      rows: [
        ['Stock / Inventaire', 'Suivi des entrées, sorties et niveaux de stock', 'Gestion des flux SI'],
        ['Facturation', 'Édition, suivi et cycle de vente client', 'Informatique de gestion'],
      ],
    },
  };

  const sqlTable = document.getElementById('sql-table');
  const sqlMeta = document.getElementById('sql-meta');
  const sqlBtns = document.querySelectorAll('.sql-btn');

  function renderSqlQuery(key) {
    const ds = SQL_DATASETS[key];
    if (!ds || !sqlTable) return;
    const thead = sqlTable.querySelector('thead');
    const tbody = sqlTable.querySelector('tbody');
    thead.innerHTML = `<tr>${ds.cols.map((c) => `<th>${c}</th>`).join('')}</tr>`;
    tbody.innerHTML = ds.rows
      .map((r) => `<tr>${r.map((cell) => `<td>${cell}</td>`).join('')}</tr>`)
      .join('');
    if (sqlMeta) {
      sqlMeta.textContent = `${ds.rows.length} lignes retournées · 0.002s`;
    }
  }

  renderSqlQuery('profil');

  sqlBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      sqlBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderSqlQuery(btn.getAttribute('data-query'));
    });
  });

  // ---------------- 8. COPIER EMAIL & FORMULAIRE ----------------
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        showToast(currentLang === 'fr' ? 'Email copié dans le presse-papier !' : 'Email copied to clipboard!');
      } catch {
        showToast(value);
      }
    });
  });

  const contactForm = document.getElementById('contact-form');
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(contactForm);
    const name = String(formData.get('name') || '').trim();
    const subject = String(formData.get('subject') || '').trim();
    const message = String(formData.get('message') || '').trim();

    const mailto = `mailto:onsbenameur23@gmail.com?subject=${encodeURIComponent(
      `[Portfolio] ${subject} — ${name}`
    )}&body=${encodeURIComponent(message)}`;

    showToast(
      currentLang === 'fr'
        ? 'Ouverture de votre messagerie pour contacter Ons…'
        : 'Opening your email app to contact Ons…'
    );
    window.location.href = mailto;
  });

  // ---------------- 9. INTERACTION LUDIQUE SUR LE STICKER PHOTO ----------------
  const stickerImg = document.querySelector('.personal-sticker');
  let stickerAngle = -2;
  stickerImg?.addEventListener('click', () => {
    stickerAngle = stickerAngle === -2 ? 2.5 : -2;
    stickerImg.style.transform = `rotate(${stickerAngle}deg) scale(1.04)`;
    setTimeout(() => {
      stickerImg.style.transform = '';
    }, 350);
  });
})();
