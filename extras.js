/* EXTRAS — CV cliquable, projets universitaires/personnels, GitHub, interactions */
(() => {
  'use strict';
  const GH_USER = 'onsbenameur23-dotcom';
  const GH_URL = 'https://github.com/onsbenameur23-dotcom/onsbenameur23-dotcom.github.io';
  const GH_PROFILE = 'https://github.com/' + GH_USER;
  const CV = 'assets/CV_Ons_Ben_Ameur.pdf';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const lang = () => document.documentElement.lang === 'en' ? 'en' : 'fr';

  /* ---- Textes FR / EN (modifie librement) ---- */
  const T = {
    fr: {
      cv: 'Mon CV', cvOpen: 'Consulter le CV', cvDl: 'Télécharger (PDF)', cvKick: 'CV INTERACTIF',
      cvTitle: 'Mon CV, <span class="script-accent">en un clic</span>',
      cvDesc: 'Aperçu intégré : fais défiler, agrandis ou télécharge le PDF.',
      cvFull: 'Plein écran', ghKick: 'GITHUB', ghTitle: 'Mon <span class="script-accent">GitHub</span>',
      ghDesc: 'Mes dépôts publics, chargés en direct depuis GitHub.', ghBtn: 'Voir mon profil GitHub ↗',
      ghLoad: 'Chargement des dépôts…', ghErr: 'Impossible de charger les dépôts. Ouvre directement le profil GitHub.',
      all: 'Tous', uni: 'Universitaires', perso: 'Personnels',
      uniTag: 'Universitaire', persoTag: 'Personnel', details: 'Voir la fiche détaillée →',
      key: 'Points clés & apports', stack: 'Outils & compétences mobilisées', code: 'Voir le code ↗',
      nCv: 'CV', nGh: 'GitHub', repos: 'dépôts publics', upd: 'MàJ'
    },
    en: {
      cv: 'My CV', cvOpen: 'View CV', cvDl: 'Download (PDF)', cvKick: 'INTERACTIVE CV',
      cvTitle: 'My CV, <span class="script-accent">one click away</span>',
      cvDesc: 'Embedded preview: scroll, zoom or download the PDF.',
      cvFull: 'Full screen', ghKick: 'GITHUB', ghTitle: 'My <span class="script-accent">GitHub</span>',
      ghDesc: 'My public repositories, loaded live from GitHub.', ghBtn: 'Open my GitHub profile ↗',
      ghLoad: 'Loading repositories…', ghErr: 'Could not load repositories. Open the GitHub profile directly.',
      all: 'All', uni: 'University', perso: 'Personal',
      uniTag: 'University', persoTag: 'Personal', details: 'View project brief →',
      key: 'Key deliverables & takeaways', stack: 'Tools & skills applied', code: 'View code ↗',
      nCv: 'CV', nGh: 'GitHub', repos: 'public repos', upd: 'Updated'
    }
  };

  /* ---- Nouveaux projets personnels (à adapter avec tes vrais détails) ---- */
  const PERSONAL = [
    {
      id: 'autisme', file: 'autism_support_2026.html', cat: 'dev',
      tags: ['HTML / CSS', 'JavaScript'],
      title: { fr: 'Site d’aide aux enfants autistes', en: 'Support website for autistic children' },
      desc: {
        fr: 'Site web pensé pour accompagner les enfants autistes avec des activités simples, visuelles et rassurantes.',
        en: 'Website designed to support autistic children with simple, visual and reassuring activities.'
      },
      points: {
        fr: ['Interface calme, couleurs douces et navigation très simple.', 'Activités visuelles interactives adaptées aux enfants.', 'Conception centrée sur l’accessibilité et le confort de l’utilisateur.'],
        en: ['Calm interface, soft colors and very simple navigation.', 'Interactive visual activities suited to children.', 'Accessibility-first design focused on user comfort.']
      },
      stack: ['HTML5', 'CSS3', 'JavaScript', 'UI/UX', 'Accessibilité'],
      link: GH_URL
    },
    {
      id: 'histoires', file: 'story_reader_2026.html', cat: 'dev',
      tags: ['JavaScript', 'Web Speech API'],
      title: { fr: 'Site de lecture d’histoires pour enfants', en: 'Story-reading website for children' },
      desc: {
        fr: 'Site qui lit des histoires à voix haute aux enfants, avec une interface ludique et facile à utiliser.',
        en: 'Website that reads stories aloud to children with a playful, easy-to-use interface.'
      },
      points: {
        fr: ['Lecture vocale des histoires (synthèse vocale du navigateur).', 'Boutons simples : lecture, pause, reprise.', 'Interface colorée et adaptée au jeune public.'],
        en: ['Voice narration of stories (browser speech synthesis).', 'Simple controls: play, pause, resume.', 'Colorful interface designed for young audiences.']
      },
      stack: ['HTML5', 'CSS3', 'JavaScript', 'Web Speech API', 'UI/UX'],
      link: GH_URL
    }
  ];

  /* ============ 1. PROJETS : filtre Universitaires / Personnels ============ */
  const grid = $('.projects-grid');
  const pills = $('.filter-pills');
  if (grid && pills) {
    $$('.project-card', grid).forEach((c) => (c.dataset.scope = 'uni'));
    PERSONAL.forEach((p) => {
      const a = document.createElement('article');
      a.className = 'os-card project-card';
      a.dataset.scope = 'perso';
      a.dataset.pid = p.id;
      grid.appendChild(a);
    });
    const renderCards = () => {
      const L = lang();
      PERSONAL.forEach((p) => {
        const a = $(`[data-pid="${p.id}"]`, grid);
        a.innerHTML = `<div class="card-bar"><span class="mini-dots"><i></i><i></i><i></i></span><span class="card-filename">2026 · ${T[L].persoTag}</span></div>
          <div class="card-body"><div class="project-badge-row"><span class="pill-tag rose">${T[L].persoTag}</span>${p.tags.map((t) => `<span class="pill-tag">${t}</span>`).join('')}</div>
          <h3>${p.title[L]}</h3><p>${p.desc[L]}</p>
          <ul class="project-highlights">${p.points[L].map((x) => `<li>${x}</li>`).join('')}</ul>
          <button type="button" class="card-link-btn" data-extra="${p.id}">${T[L].details}</button></div>`;
      });
      $$('.project-card[data-scope="uni"] .card-bar .card-filename', grid).forEach((f) => {
        if (!f.dataset.base) f.dataset.base = f.textContent;
        f.textContent = `${f.dataset.base} · ${T[L].uniTag}`;
      });
      $$('[data-extra]', grid).forEach((b) => b.addEventListener('click', () => openProject(b.dataset.extra)));
      pills.innerHTML = ['all', 'uni', 'perso'].map((k, i) => `<button type="button" class="filter-btn${i === 0 ? ' is-active' : ''}" data-scope-filter="${k}">${T[L][k]}</button>`).join('');
      $$('.filter-btn', pills).forEach((b) => b.addEventListener('click', () => {
        $$('.filter-btn', pills).forEach((x) => x.classList.remove('is-active'));
        b.classList.add('is-active');
        const k = b.dataset.scopeFilter;
        $$('.project-card', grid).forEach((c) => c.classList.toggle('is-hidden', k !== 'all' && c.dataset.scope !== k));
      }));
    };
    renderCards();
    new MutationObserver(renderCards).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }

  function openProject(id) {
    const p = PERSONAL.find((x) => x.id === id), L = lang(), m = $('#project-modal');
    if (!p || !m) return;
    $('#modal-filename').textContent = p.file;
    $('#modal-tag').textContent = T[L].persoTag;
    $('#modal-title').textContent = p.title[L];
    $('#modal-summary').textContent = p.desc[L];
    $('#modal-list').innerHTML = p.points[L].map((x) => `<li>${x}</li>`).join('');
    $('#modal-stack').innerHTML = p.stack.map((s) => `<span class="tag">${s}</span>`).join('') +
      `<a class="tag tag-rose" href="${p.link}" target="_blank" rel="noopener noreferrer">${T[L].code}</a>`;
    m.showModal();
  }

  /* ============ 2. SECTIONS CV + GITHUB ============ */
  const contact = $('#contact');
  const mk = (html, id) => { const s = document.createElement('section'); s.id = id; s.className = 'section-block'; s.innerHTML = html; contact?.before(s); return s; };

  const cvSec = mk('', 'cv');
  const ghSec = mk('', 'github');

  const renderSections = () => {
    const L = lang();
    cvSec.innerHTML = `<div class="section-header"><span class="section-kicker">${T[L].cvKick}</span><h2 class="section-title">${T[L].cvTitle}</h2></div>
      <div class="os-window cv-window"><div class="window-chrome"><div class="traffic-lights" aria-hidden="true"><span class="dot red"></span><span class="dot yellow"></span><span class="dot green"></span></div>
      <div class="window-address">CV_Ons_Ben_Ameur.pdf</div>
      <div class="cv-actions"><button type="button" class="btn btn-soft cv-fs">${T[L].cvFull}</button><a class="btn btn-primary" href="${CV}" download>${T[L].cvDl}</a></div></div>
      <p class="cv-desc">${T[L].cvDesc}</p>
      <object class="cv-frame" data="${CV}#view=FitH" type="application/pdf"><p class="cv-fallback"><a class="btn btn-primary" href="${CV}" target="_blank" rel="noopener">${T[L].cvOpen}</a></p></object></div>`;
    ghSec.innerHTML = `<div class="section-header"><span class="section-kicker">${T[L].ghKick}</span><h2 class="section-title">${T[L].ghTitle}</h2></div>
      <div class="os-card gh-card"><div class="card-bar"><span class="mini-dots"><i></i><i></i><i></i></span><span class="card-filename">@${GH_USER}</span></div>
      <div class="card-body"><p>${T[L].ghDesc}</p><div class="gh-list" id="gh-list"><p class="gh-state">${T[L].ghLoad}</p></div>
      <a class="btn btn-primary" href="${GH_PROFILE}" target="_blank" rel="noopener noreferrer">${T[L].ghBtn}</a></div></div>`;
    $('.cv-fs', cvSec)?.addEventListener('click', openCv);
    loadRepos();
  };

  let repos = null;
  async function loadRepos() {
    const L = lang(), box = $('#gh-list');
    if (!box) return;
    try {
      if (!repos) {
        const r = await fetch(`https://api.github.com/users/${GH_USER}/repos?sort=updated&per_page=6`);
        if (!r.ok) throw new Error(r.status);
        repos = await r.json();
      }
      box.innerHTML = repos.length ? repos.map((r) => `<a class="gh-repo" href="${r.html_url}" target="_blank" rel="noopener noreferrer">
        <strong>${r.name}</strong><span>${r.description ? r.description.replace(/</g, '&lt;') : ''}</span>
        <em>${r.language || '—'} · ${T[L].upd} ${new Date(r.updated_at).toLocaleDateString(L === 'fr' ? 'fr-FR' : 'en-GB')}</em></a>`).join('') : `<p class="gh-state">0 ${T[L].repos}</p>`;
    } catch { box.innerHTML = `<p class="gh-state">${T[L].ghErr}</p>`; }
  }

  /* Visionneuse CV plein écran (<dialog>) */
  const cvDlg = document.createElement('dialog');
  cvDlg.className = 'os-dialog cv-dialog';
  cvDlg.innerHTML = `<div class="window-chrome"><div class="window-address">CV_Ons_Ben_Ameur.pdf</div><button type="button" class="modal-close-text" aria-label="Fermer">✕</button></div><iframe src="" title="CV" class="cv-iframe"></iframe>`;
  document.body.appendChild(cvDlg);
  function openCv() { $('iframe', cvDlg).src = CV; cvDlg.showModal(); }
  $('button', cvDlg).addEventListener('click', () => cvDlg.close());
  cvDlg.addEventListener('click', (e) => { if (e.target === cvDlg) cvDlg.close(); });

  renderSections();
  new MutationObserver(renderSections).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  /* ============ 3. Accès rapides : héros, menu, dock, contact ============ */
  $('.hero-actions')?.insertAdjacentHTML('beforeend',
    `<button type="button" class="btn btn-soft" id="hero-cv">📄 ${T.fr.cv}</button><a class="btn btn-outline" href="${GH_PROFILE}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>`);
  $('#hero-cv')?.addEventListener('click', openCv);
  $('.menubar-nav a[href="#contact"]')?.insertAdjacentHTML('beforebegin', '<a href="#cv">CV</a><a href="#github">GitHub</a>');
  $('.dock-divider')?.insertAdjacentHTML('beforebegin',
    `<a href="#cv" class="dock-item" data-tooltip="CV"><span class="dock-icon" aria-hidden="true">📄</span></a><a href="${GH_PROFILE}" target="_blank" rel="noopener noreferrer" class="dock-item" data-tooltip="GitHub"><span class="dock-icon dock-in" aria-hidden="true">GH</span></a>`);
  $('.contact-cards')?.insertAdjacentHTML('beforeend',
    `<div class="contact-chip"><span class="chip-label">GitHub</span><a href="${GH_PROFILE}" target="_blank" rel="noopener noreferrer">github.com/${GH_USER} ↗</a></div>`);

  /* ============ 4. Interactivité ============ */
  // Barre de progression de lecture
  const bar = document.createElement('div');
  bar.className = 'read-progress';
  document.body.appendChild(bar);
  addEventListener('scroll', () => {
    const h = document.documentElement;
    bar.style.width = (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)) * 100 + '%';
  }, { passive: true });

  // Menu : section active
  const links = $$('.menubar-nav a');
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) links.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach((s) => io.observe(s));

  // Inclinaison douce des cartes (souris uniquement, hors mouvement réduit)
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && matchMedia('(hover: hover)').matches) {
    document.addEventListener('mousemove', (e) => {
      const c = e.target.closest?.('.project-card, .gh-repo');
      $$('.is-tilt').forEach((x) => { if (x !== c) { x.style.transform = ''; x.classList.remove('is-tilt'); } });
      if (!c) return;
      const r = c.getBoundingClientRect();
      c.classList.add('is-tilt');
      c.style.transform = `perspective(700px) rotateX(${(0.5 - (e.clientY - r.top) / r.height) * 5}deg) rotateY(${((e.clientX - r.left) / r.width - 0.5) * 5}deg) translateY(-3px)`;
    });
  }

  // Raccourcis clavier : "c" ouvre le CV, "Échap" ferme
  addEventListener('keydown', (e) => {
    if (e.target.matches('input, textarea') || e.ctrlKey || e.metaKey) return;
    if (e.key.toLowerCase() === 'c' && !cvDlg.open) openCv();
  });
})();
