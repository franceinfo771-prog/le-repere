'use strict';

(() => {
  const TODAY = '2026-12-09';
  const STORAGE_KEY = 'le-repere-espace-v1';
  const GITHUB = 'https://github.com/franceinfo771-prog/tableau_de_bord2/commits/main/';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[ch]));
  const icon = (name, cls = '') => `<svg class="icon ${cls}" aria-hidden="true"><use href="#i-${name}"/></svg>`;
  const excerpt = (value, max = 160) => { const text = String(value || '').replace(/\s+/g, ' ').trim(); return text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text; };
  const makeId = prefix => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  const dateObj = iso => new Date(`${iso}T12:00:00`);
  const isoDate = date => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  const addDays = (iso, n) => { const d = dateObj(iso); d.setDate(d.getDate() + n); return isoDate(d); };
  const startOfWeek = iso => { const d = dateObj(iso); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return isoDate(d); };
  const fmt = (iso, options) => dateObj(iso).toLocaleDateString('fr-FR', options);
  const capitalize = text => text.charAt(0).toUpperCase() + text.slice(1);
  const fold = value => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const validDate = value => /^\d{4}-\d{2}-\d{2}$/.test(String(value)) && !Number.isNaN(dateObj(value).getTime()) && isoDate(dateObj(value)) === value;

  const initialState = {
    schema: 1,
    projects: [
      {
        id: 'freebox', title: 'Anti-pub Freebox Pop', category: 'Numérique', status: 'active', progress: 80, icon: 'screen', tone: 'sage',
        description: 'Un outil anti-pub pour la Freebox, à éprouver sur le Player.',
        next: 'Renseigner l’IP du Player, puis tester 16 ↔ 14.',
        facts: ['ADB et le pont 127.0.0.1:8765 opérationnels.', 'Version V5.3 conservée sur Drive.', 'Détection de la Freebox écrite ; le test sur le Player n’a pas encore été fait.'],
        source: 'Dernier point connu : suivi Notion lu le 9 décembre 2026. Les essais ne sont pas confirmés par cet aperçu.'
      },
      {
        id: 'jord', title: 'Jord · roue dentée', category: 'Atelier', status: 'active', progress: 55, icon: 'tool', tone: 'warm',
        description: 'Du relevé des cotes à la pièce prête à monter.',
        next: 'Relever les 3 cotes du moteur.',
        facts: ['Les 6 vis M5 sur un diamètre de 150 mm sont mesurées.', 'Support Ø170 × 6 plané.', 'Roue de 28 dents planée ; support et entretoises restant à définir.'],
        source: 'Dernier point connu : suivi Notion lu le 9 décembre 2026. Le pourcentage est un repère manuel.'
      },
      {
        id: 'repere', title: 'Le site des projets', category: 'Site & idées', status: 'active', progress: null, icon: 'grid', tone: 'sage',
        description: 'Un repère en construction, au fil des idées.',
        next: 'Organiser l’accueil autour des idées, des projets et de l’agenda.',
        facts: ['Notion est le carnet où l’on décide.', 'Le repère est le carnet qui mène aux sites créés, pas un tableau de tâches.', 'GitHub garde la trace des versions publiées.', 'L’agenda sert à choisir une date, pas à imposer des échéances.'],
        source: 'Rôle précisé dans cette conversation le 9 décembre 2026. Cet accueil est un aperçu : il n’a pas été publié sur GitHub.'
      },
      {
        id: 'sites', title: 'Les sites créés', category: 'Site & idées', status: 'active', progress: null, icon: 'grid', tone: 'warm',
        description: 'Le catalogue : chaque site, son adresse réelle, son état. C’est ici que le repère mène quelque part.',
        next: 'Vérifier l’adresse du site Hachkaba, puis dire lesquels publier en premier.',
        facts: [
          'Guéoula — en ligne : https://splendorous-dusk-bb1f86.netlify.app/#intro',
          'L’actualité avec recul — en ligne : https://actualite-avec-recul.franceinfo771.workers.dev/',
          'Hachkaba séfarade — terminé, archive sur Drive',
          'Mes voyages à bon prix — prêt, jamais publié'
        ],
        links: [
          {label: 'Guéoula — ouvrir le site', url: 'https://splendorous-dusk-bb1f86.netlify.app/#intro'},
          {label: 'L’actualité avec recul — ouvrir le site', url: 'https://actualite-avec-recul.franceinfo771.workers.dev/'},
          {label: 'Hachkaba — l’archive sur Drive', url: 'https://drive.google.com/file/d/17BW1A5wv6YoMEFphPAOPnhgbkNrbYioC/view?usp=drivesdk'},
          {label: 'Mes voyages — le dossier Drive', url: 'https://drive.google.com/drive/folders/1-WHh-pIABwMZpUZ3xZJOGtkfu41ycgOQ'},
          {label: 'Index complet des sites', url: 'https://drive.google.com/file/d/1Yjpo9Xzjtqepu_FHHmOhrsbyxUR-bZHO/view?usp=drivesdk'}
        ],
        source: 'Liste lue dans « index-des-sites-crees.html » (Drive, 18 octobre 2026), restauré de la corbeille le 9 décembre 2026. Les deux adresses en ligne ont été recopiées telles quelles, sans être visitées.'
      },
      {
        id: 'notes', title: 'Notes de recherche', category: 'Recherche', status: 'done', progress: 100, icon: 'book', tone: 'lilac',
        description: 'Une note unique, des sources datées et des questions qui restent ouvertes.',
        next: 'La conserver ; la reprendre seulement lorsqu’un élément nouveau le justifie.',
        facts: ['Les trois notes ont été réunies en une seule.', 'La version de lecture et la version texte existent.', 'La note est conservée en privé ; aucun contenu privé n’est affiché ici.'],
        source: 'Projet indiqué terminé dans le dernier suivi connu. Une recherche peut être reprise sans effacer son état précédent.'
      }
    ],
    ideas: [
      {id: 'ia-fil', title: 'Une IA qui garde le fil', category: 'IA & outils', notes: 'Toujours au courant du site, pour le construire et surtout l’entretenir.\n\nCommencer par vérifier les capacités réelles des deux ordinateurs, sans conclure trop vite.', stage: 'À explorer', projectId: 'repere', convertedTo: null},
      {id: 'application', title: 'Une application à transmettre', category: 'Application', notes: 'Le recueil dans la poche, sans réseau et sans compte.\n\nLe paquet Android existe déjà. Il reste à vérifier l’installation sur un téléphone réel et à garder une deuxième copie.', stage: 'En réflexion', projectId: '', convertedTo: null}
    ],
    tasks: [
      {id: 'step-jord', title: 'Relever les 3 cotes du moteur', projectId: 'jord', date: null, time: '', notes: '', done: false},
      {id: 'step-freebox', title: 'Renseigner l’IP du Player', projectId: 'freebox', date: null, time: '', notes: 'Puis effectuer le test 16 ↔ 14.', done: false}
    ]
  };

  let storageAvailable = true;
  let state = loadState();
  let currentView = 'overview';
  let overviewFilter = 'active';
  let projectFilter = 'active';
  let ideaFilter = 'all';
  let selectedDate = TODAY;
  let calendarMonth = TODAY.slice(0, 7);
  let toastTimer;
  const dialog = $('#app-dialog');

  function normalizeState(data) {
    if (!data || data.schema !== 1 || !Array.isArray(data.projects) || !Array.isArray(data.ideas) || !Array.isArray(data.tasks)) throw new Error('Format de sauvegarde non reconnu.');
    const text = (value, max = 6000) => typeof value === 'string' ? value.slice(0, max) : '';
    const id = value => typeof value === 'string' && /^[a-zA-Z0-9_-]{1,100}$/.test(value) ? value : makeId('item');
    const icons = ['screen', 'tool', 'grid', 'book', 'bike', 'phone', 'folder', 'sprout', 'bulb'];
    const projects = data.projects.slice(0, 300).filter(p => p && typeof p === 'object' && text(p.title).trim()).map(p => ({
      id: id(p.id), title: text(p.title, 140), category: text(p.category, 80), status: p.status === 'done' ? 'done' : 'active',
      progress: p.progress === null ? null : Math.max(0, Math.min(100, Number(p.progress) || 0)),
      icon: icons.includes(p.icon) ? p.icon : 'folder', tone: ['warm', 'sage', 'lilac'].includes(p.tone) ? p.tone : 'sage',
      description: text(p.description), next: text(p.next), facts: Array.isArray(p.facts) ? p.facts.slice(0, 30).map(f => text(f, 1000)) : [], source: text(p.source)
    }));
    const projectIds = new Set(projects.map(p => p.id));
    const ideas = data.ideas.slice(0, 500).filter(i => i && typeof i === 'object' && text(i.title).trim()).map(i => ({
      id: id(i.id), title: text(i.title, 140), category: text(i.category, 80), notes: text(i.notes),
      stage: ['À explorer', 'En réflexion', 'En projet'].includes(i.stage) ? i.stage : 'À explorer',
      projectId: projectIds.has(i.projectId) ? i.projectId : '', convertedTo: projectIds.has(i.convertedTo) ? i.convertedTo : null
    }));
    const tasks = data.tasks.slice(0, 1000).filter(t => t && typeof t === 'object' && text(t.title).trim()).map(t => ({
      id: id(t.id), title: text(t.title, 240), projectId: projectIds.has(t.projectId) ? t.projectId : '',
      date: validDate(t.date) ? t.date : null, time: /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(t.time) ? t.time : '', notes: text(t.notes), done: t.done === true
    }));
    projects.forEach(proj => {
      proj.links = Array.isArray(proj.links)
        ? proj.links.filter(l => l && typeof l.url === 'string' && /^https:\/\//.test(l.url)).slice(0, 12)
            .map(l => ({label: String(l.label || 'Ouvrir').slice(0, 90), url: l.url.slice(0, 500)}))
        : [];
    });
    return {schema: 1, projects, ideas, tasks};
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? normalizeState(JSON.parse(raw)) : structuredClone(initialState);
    } catch (err) {
      storageAvailable = false;
      return structuredClone(initialState);
    }
  }

  function bumpApercuCount() {
    try {
      const n = Number(localStorage.getItem('le-repere-modifs')) || 0;
      localStorage.setItem('le-repere-modifs', String(n + 1));
      showApercuCount();
    } catch (err) { /* stockage absent : on n'affiche rien */ }
  }

  function showApercuCount() {
    const el = document.getElementById('apercu-count');
    if (!el) return;
    let n = 0;
    try { n = Number(localStorage.getItem('le-repere-modifs')) || 0; } catch (err) { return; }
    el.textContent = n === 0
      ? 'Aucune modification pour l’instant sur cet appareil.'
      : `${n} modification${n > 1 ? 's' : ''} enregistrée${n > 1 ? 's' : ''} sur cet appareil — et nulle part ailleurs.`;
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      storageAvailable = true;
      bumpApercuCount();
    } catch (err) {
      storageAvailable = false;
      toast('Le navigateur ne permet pas la sauvegarde. Exportez avant de fermer.', false);
    }
  }

  function toast(message, check = true) {
    const el = $('#toast');
    el.innerHTML = `${icon(check ? 'check' : 'help')}<span>${esc(message)}</span>`;
    el.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('visible'), 4400);
  }

  function commit(message) {
    saveState();
    render();
    if (storageAvailable && message) toast(message);
  }

  function render() {
    const activeProjects = state.projects.filter(p => p.status === 'active');
    $('#nav-project-count').textContent = activeProjects.length;
    $('#nav-idea-count').textContent = state.ideas.length;
    const headings = {
      overview: {crumb: 'Vue d’ensemble', eyebrow: 'MERCREDI 9 DÉCEMBRE 2026', title: 'Les idées prennent forme', subtitle: 'Le point de départ de chaque site que vous créez. Notion décide, le repère oriente, GitHub garde la trace.'},
      projects: {crumb: 'Mes curiosités', eyebrow: 'CE QUI M’AMUSE EN CE MOMENT', title: 'Où chaque projet s’est arrêté', subtitle: 'Ce qui est fait, ce qui est ouvert, et l’endroit où vous avez laissé les choses.'},
      ideas: {crumb: 'Carnet d’idées', eyebrow: 'LE DROIT DE NE PAS SAVOIR ENCORE', title: 'Laisser une place aux idées', subtitle: 'Des pistes à noter, à laisser mûrir, puis à transformer en projets.'},
      agenda: {crumb: 'Mon agenda', eyebrow: 'UN PEU DE PLACE POUR LA SUITE', title: 'Avancer, à votre rythme', subtitle: 'Les dates que vous choisissez. Les prochaines étapes, même sans date.'}
    };
    const h = headings[currentView];
    $('#breadcrumb-current').textContent = h.crumb;
    $('#page-eyebrow').innerHTML = `<span class="tiny-spark">✳</span> ${esc(h.eyebrow)}`;
    $('#page-title').innerHTML = `${esc(h.title)}<span class="title-period">.</span>`;
    $('#page-subtitle').textContent = h.subtitle;
    $('.intro-doodle').style.display = currentView === 'overview' ? '' : 'none';
    $$('.main-nav [data-view]').forEach(button => {
      const active = button.dataset.view === currentView;
      button.classList.toggle('active', active);
      if (active) button.setAttribute('aria-current', 'page'); else button.removeAttribute('aria-current');
    });
    const stats = $('#overview-stats');
    stats.hidden = currentView !== 'overview';
    stats.style.display = currentView === 'overview' ? '' : 'none';
    if (currentView === 'overview') {
      const pending = state.tasks.filter(t => !t.done && !t.date).length;
      stats.innerHTML = [
        {count: activeProjects.length, label: 'curiosités ouvertes', icon: 'folder', cls: '', action: 'projects'},
        {count: state.ideas.length, label: 'idées dans le carnet', icon: 'bulb', cls: 'stat-ideas', action: 'ideas'},
        {count: pending, label: 'étapes que vous n’avez pas datées', icon: 'calendar', cls: 'stat-agenda', action: 'agenda'}
      ].map(s => `<button class="stat-card ${s.cls}" data-view="${s.action}"><span class="stat-icon">${icon(s.icon)}</span><span><span class="stat-number" style="display:block">${String(s.count).padStart(2, '0')}</span><span class="stat-label">${s.label}</span></span></button>`).join('');
    }
    const content = $('#view-content');
    if (currentView === 'overview') content.innerHTML = renderOverview();
    if (currentView === 'projects') content.innerHTML = renderProjects();
    if (currentView === 'ideas') content.innerHTML = renderIdeas();
    if (currentView === 'agenda') content.innerHTML = renderAgenda();
    document.title = `${h.crumb} — Le repère`;
  }

  function switchView(view) {
    if (!['overview', 'projects', 'ideas', 'agenda'].includes(view)) return;
    currentView = view;
    $('#global-search').value = '';
    closeSearch();
    closeMobile();
    render();
    window.scrollTo({top: 0, behavior: 'instant'});
  }

  function projectTabs(context) {
    const selected = context === 'overview' ? overviewFilter : projectFilter;
    const active = state.projects.filter(p => p.status === 'active').length;
    const done = state.projects.filter(p => p.status === 'done').length;
    return `<div class="filter-tabs" role="tablist" aria-label="État des projets">
      <button class="filter-tab ${selected === 'active' ? 'active' : ''}" role="tab" aria-selected="${selected === 'active'}" data-project-filter="active" data-context="${context}">En cours <span class="tab-count">${active}</span></button>
      <button class="filter-tab ${selected === 'done' ? 'active' : ''}" role="tab" aria-selected="${selected === 'done'}" data-project-filter="done" data-context="${context}">Finis <span class="tab-count">${done}</span></button>
      ${context === 'projects' ? `<button class="filter-tab ${selected === 'all' ? 'active' : ''}" role="tab" aria-selected="${selected === 'all'}" data-project-filter="all" data-context="projects">Tous</button>` : ''}
    </div>`;
  }

  function projectCard(project, compact = false) {
    const p = project;
    const done = p.status === 'done';
    const status = done ? 'Fini' : p.progress === null ? 'Ouvert' : 'Ouvert';
    if (compact) return `<article class="project-card compact ${esc(p.tone)}">
      <span class="project-icon">${icon(p.icon)}</span>
      <div><h3><button class="card-main-button" data-open-project="${esc(p.id)}">${esc(p.title)}</button></h3><p class="project-description">${esc(excerpt(p.description, 155))}</p></div>
      <span class="project-status">Au fil des idées</span>${icon('arrow', 'compact-arrow')}
    </article>`;
    return `<article class="project-card ${esc(p.tone)}">
      <div class="card-topline"><span class="project-icon">${icon(p.icon)}</span><span class="project-status ${done ? 'done' : ''}"><span class="status-dot"></span>${status}</span></div>
      <h3><button class="card-main-button" data-open-project="${esc(p.id)}">${esc(p.title)}</button></h3>
      <p class="project-description">${esc(excerpt(p.description, 155))}</p>
      ${p.progress !== null ? `<div class="progress-label"><span>Là où j’en suis</span><span class="progress-number">${p.progress} %</span></div><div class="progress-track" role="meter" aria-label="Avancement de ${esc(p.title)}" aria-valuenow="${p.progress}" aria-valuemin="0" aria-valuemax="100"><span class="progress-fill" style="--progress:${p.progress}%"></span></div>` : `<div class="progress-label"><span>${p.id === 'repere' ? 'Un site vivant' : 'Avancement libre'}</span><span class="progress-number">Sans pourcentage</span></div><div class="progress-track"><span class="progress-fill" style="--progress:100%;opacity:.35"></span></div>`}
      <div class="next-step">${icon(done ? 'check' : 'arrow')}<span>${esc(excerpt(p.next || 'Le prochain petit pas reste à choisir.', 120))}</span></div>
    </article>`;
  }

  function ideaCard(idea) {
    return `<article class="idea-card">
      <div class="idea-category">${icon(idea.category === 'Application' ? 'phone' : 'bulb')}${esc(idea.category || 'À explorer')}</div>
      <h3><button class="idea-open" data-open-idea="${esc(idea.id)}">${esc(idea.title)}</button></h3>
      <p class="idea-description">${esc(excerpt((idea.notes || 'Une piste à développer, sans avoir à tout décider maintenant.').split('\n')[0], 160))}</p>
      <div class="idea-card-footer"><span>${esc(idea.stage)}</span>${icon('up-right')}</div>
    </article>`;
  }

  function emptyState(type, title, description) {
    return `<div class="empty-state">${icon(type)}<h3>${esc(title)}</h3><p>${esc(description)}</p></div>`;
  }

  function renderOverview() {
    const projects = state.projects.filter(p => p.status === overviewFilter);
    return `<div class="overview-grid">
      <div class="overview-left">
        <section aria-labelledby="projects-heading">
          <div class="section-header"><h2 id="projects-heading">Les projets en mouvement</h2><button class="text-button" data-view="projects">Tout voir ${icon('arrow')}</button></div>
          ${projectTabs('overview')}
          <div class="projects-grid">${projects.length ? projects.slice(0, 3).map(p => projectCard(p, p.id === 'repere' && overviewFilter === 'active')).join('') : emptyState('sprout', 'De la place pour la suite', 'Les projets prendront forme ici, un petit pas après l’autre.')}</div>
          ${projects.length > 3 ? `<button class="text-button" data-view="projects" style="margin-top:12px">Voir les ${projects.length} projets ${icon('arrow')}</button>` : ''}
        </section>
        <section class="idea-section" aria-labelledby="ideas-heading">
          <div class="section-header"><h2 id="ideas-heading">Le carnet d’idées</h2><button class="text-button" data-view="ideas">Ouvrir le carnet ${icon('arrow')}</button></div>
          <div class="ideas-grid">${state.ideas.length ? state.ideas.slice(0, 2).map(ideaCard).join('') : `<button class="add-idea-card" data-action="new-idea">${icon('plus')}<strong>Une idée en tête ?</strong><p>Quelques mots suffisent pour lui faire une place.</p></button>`}</div>
        </section>
      </div>
      <aside class="overview-right" aria-label="Agenda et mémoire du projet">
        ${renderAgendaPanel(true)}
        ${memoryCard()}
      </aside>
    </div>`;
  }

  function renderProjects() {
    const projects = state.projects.filter(p => projectFilter === 'all' || p.status === projectFilter);
    return `<div class="view-toolbar">${projectTabs('projects')}<button class="button button-outline" data-action="new-project">${icon('plus')}Un projet</button></div>
      <section class="projects-grid full-projects-grid" aria-label="Liste des projets">${projects.length ? projects.map(p => projectCard(p)).join('') : emptyState('folder', 'Rien à ranger ici pour l’instant', 'Chaque projet trouvera sa place, sans avoir à remplir le tableau.')}</section>`;
  }

  function renderIdeas() {
    const ideas = state.ideas.filter(i => ideaFilter === 'all' || i.stage === ideaFilter);
    const filters = [{id:'all', label:'Toutes'}, {id:'À explorer', label:'À explorer'}, {id:'En réflexion', label:'En réflexion'}];
    if (state.ideas.some(i => i.convertedTo)) filters.push({id:'En projet', label:'En projet'});
    return `<div class="view-toolbar"><div class="filter-tabs" role="tablist" aria-label="Maturité des idées">${filters.map(f => `<button class="filter-tab ${ideaFilter === f.id ? 'active' : ''}" role="tab" aria-selected="${ideaFilter === f.id}" data-idea-filter="${esc(f.id)}">${f.label}</button>`).join('')}</div><span class="day-badge">${state.ideas.length} idée${state.ideas.length > 1 ? 's' : ''}</span></div>
      <section class="ideas-grid full-ideas-grid" aria-label="Les idées à développer">${ideas.map(ideaCard).join('')}<button class="add-idea-card" data-action="new-idea">${icon('plus')}<strong>Une idée en tête ?</strong><p>Pas besoin d’un plan.<br>Quelques mots pour commencer.</p></button></section>`;
  }

  function memoryCard() {
    return `<section class="memory-card"><div class="memory-eyebrow">${icon('github')}LA MÉMOIRE DU PROJET</div><h3>GitHub garde la trace.</h3><p>Les versions publiées y restent.<br>Ici, on fait avancer les idées.</p><a href="${GITHUB}" target="_blank" rel="noopener noreferrer">Ouvrir l’historique ${icon('up-right')}</a></section>`;
  }

  function taskRow(task) {
    const project = state.projects.find(p => p.id === task.projectId);
    const dateText = task.date ? (task.time || 'Dans la journée') : 'sans date';
    return `<div class="task-row ${task.done ? 'is-done' : ''}">
      <button class="task-check ${task.done ? 'checked' : ''}" role="checkbox" aria-checked="${task.done}" aria-label="${task.done ? 'Rouvrir' : 'Terminer'} : ${esc(task.title)}" data-toggle-task="${esc(task.id)}">${icon('check')}</button>
      <div class="task-text"><button class="task-title" data-edit-task="${esc(task.id)}" style="padding:0;text-align:left">${esc(task.title)}</button><div class="task-project">${esc(project?.title || 'Mon agenda')} · ${esc(dateText)}</div></div>
      <button class="icon-button task-schedule" data-edit-task="${esc(task.id)}" aria-label="${task.date ? 'Modifier la date de' : 'Planifier'} : ${esc(task.title)}">${icon(task.date ? 'edit' : 'calendar')}</button>
    </div>`;
  }

  function renderAgendaPanel(mini) {
    const start = startOfWeek(selectedDate);
    const dayEvents = state.tasks.filter(t => t.date === selectedDate).sort((a,b) => (a.time || '99').localeCompare(b.time || '99'));
    const undated = state.tasks.filter(t => !t.date && !t.done);
    const weekDays = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
    return `<section class="agenda-panel" aria-label="Agenda de la journée">
      <div class="agenda-title"><h2>${icon('calendar')}${mini ? 'Mon agenda' : capitalize(fmt(selectedDate, {weekday:'long', day:'numeric'}))}</h2>${mini ? `<button class="text-button" data-view="agenda">Ouvrir ${icon('up-right')}</button>` : `<span class="day-badge">${fmt(selectedDate, {month:'short'})}</span>`}</div>
      ${mini ? `<div class="week-month"><span>${capitalize(fmt(selectedDate, {month:'long',year:'numeric'}))}</span><div class="week-controls"><button class="icon-button previous" data-week-shift="-1" aria-label="Semaine précédente">${icon('chevron')}</button><button class="icon-button" data-week-shift="1" aria-label="Semaine suivante">${icon('chevron')}</button></div></div>
      <div class="week-days" aria-label="Choisir un jour">${Array.from({length:7}, (_,i) => {
        const d = addDays(start, i); const hasEvents = state.tasks.some(t => t.date === d);
        return `<button class="week-day ${selectedDate === d ? 'selected' : ''} ${hasEvents ? 'day-has-events' : ''}" data-select-date="${d}" aria-pressed="${selectedDate === d}" aria-label="${esc(fmt(d,{weekday:'long',day:'numeric',month:'long'}))}"><span>${weekDays[i]}</span><strong>${String(dateObj(d).getDate()).padStart(2,'0')}</strong></button>`;
      }).join('')}</div>` : ''}
      <div class="day-summary"><div class="day-summary-heading">${mini ? capitalize(fmt(selectedDate, {weekday:'long',day:'numeric'})) : 'Les étapes de la journée'}</div>
        ${dayEvents.length ? `<div class="agenda-day-events">${dayEvents.map(taskRow).join('')}</div>` : `<div class="empty-day">${icon('sprout')}<span>Rien de prévu. De la place pour<br>choisir ce qui compte.</span></div>`}
      </div>
      <div class="upcoming-header">CE QUE VOUS AVEZ POSÉ <span>sans date</span></div>
      ${undated.length ? undated.slice(0, mini ? 2 : 8).map(taskRow).join('') : `<p class="empty-day" style="margin-bottom:16px">Aucune étape en attente. Vous pouvez simplement laisser de la place.</p>`}
      <button class="button schedule-button" data-action="new-task">${icon('plus')}Planifier une étape</button>
      <div class="agenda-caption">Aucune échéance ajoutée sans vous.</div>
    </section>`;
  }

  function renderAgenda() {
    const first = `${calendarMonth}-01`;
    const monthStart = dateObj(first);
    const start = startOfWeek(first);
    const lastDay = new Date(monthStart.getFullYear(), monthStart.getMonth() + 1, 0).getDate();
    const padding = (monthStart.getDay() + 6) % 7;
    const cells = Math.ceil((padding + lastDay) / 7) * 7;
    return `<div class="agenda-full-layout">
      <section class="calendar" aria-label="Calendrier du mois">
        <header class="calendar-header"><h2>${capitalize(fmt(first, {month:'long',year:'numeric'}))}</h2><div class="week-controls"><button class="button button-subtle" data-action="today">Aujourd’hui</button><button class="icon-button previous" data-month-shift="-1" aria-label="Mois précédent">${icon('chevron')}</button><button class="icon-button" data-month-shift="1" aria-label="Mois suivant">${icon('chevron')}</button></div></header>
        <div class="calendar-weekdays">${['LUN','MAR','MER','JEU','VEN','SAM','DIM'].map(d=>`<span>${d}</span>`).join('')}</div>
        <div class="calendar-days">${Array.from({length:cells}, (_,i) => {
          const d = addDays(start,i); const events = state.tasks.filter(t=>t.date === d);
          return `<button class="calendar-day ${d.slice(0,7) !== calendarMonth ? 'is-outside' : ''} ${d === selectedDate ? 'is-selected' : ''} ${d === TODAY ? 'is-today' : ''}" data-select-date="${d}" aria-pressed="${d === selectedDate}" aria-label="${esc(fmt(d,{weekday:'long',day:'numeric',month:'long'}))}, ${events.length} étape${events.length>1?'s':''}"><span class="day-number">${dateObj(d).getDate()}</span>${events.slice(0,1).map(t=>`<span class="calendar-event ${t.done?'event-done':''}">${esc(t.title)}</span>`).join('')}${events.length>1?`<span class="event-count">+ ${events.length-1} autre${events.length>2?'s':''}</span>`:''}</button>`;
        }).join('')}</div>
      </section>
      <aside>${renderAgendaPanel(false)}<p class="agenda-context-note"><strong>Un agenda, pas une contrainte.</strong><br>Les étapes sans date restent visibles. Choisir quand avancer vous appartient.</p></aside>
    </div>`;
  }

  function openDialog(content) {
    if (dialog.open) dialog.close();
    $('#dialog-content').innerHTML = content;
    dialog.showModal();
    dialog.scrollTop = 0;
  }

  function dialogHeading(eyebrow, title, subtitle = '') {
    return `<div class="dialog-heading"><div><div class="dialog-eyebrow">${esc(eyebrow)}</div><h2 id="dialog-title">${esc(title)}</h2>${subtitle ? `<p>${esc(subtitle)}</p>` : ''}</div><button class="icon-button" data-action="close-dialog" aria-label="Fermer">${icon('close')}</button></div>`;
  }

  function storageNote() {
    return `<p class="dialog-storage-note">${icon('book')}Conservé dans ce navigateur. Aucune publication sur GitHub.</p>`;
  }

  function openProject(id) {
    const p = state.projects.find(p=>p.id === id); if (!p) return;
    openDialog(`${dialogHeading(p.category || 'Mon projet', p.title)}<div class="dialog-body">
      <p class="detail-intro">${esc(p.description)}</p>
      ${p.progress !== null ? `<div class="detail-progress"><div class="progress-label"><span>Avancement · repère manuel</span><span class="progress-number">${p.progress} %</span></div><div class="progress-track"><span class="progress-fill" style="--progress:${p.progress}%"></span></div></div>` : `<span class="day-badge">${p.id === 'repere' ? 'Un site toujours en construction' : 'Un projet qui avance sans pourcentage'}</span>`}
      ${p.links && p.links.length ? `<div class="detail-block"><h3>OÙ ÇA MÈNE</h3><div class="link-list">${p.links.map(l=>`<a class="link-item" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${icon('up-right')}<span>${esc(l.label)}</span></a>`).join('')}</div></div>` : ''}
      ${p.facts.length ? `<div class="detail-block"><h3>CE QUI EST DÉJÀ LÀ</h3><ul class="fact-list">${p.facts.map(f=>`<li>${icon('check')}<span>${esc(f)}</span></li>`).join('')}</ul></div>` : ''}
      <div class="detail-next"><h3>${p.status==='done'?'Si ça reprend':'Reprendre ici, si l’envie revient'}</h3><p>${esc(p.next || 'Rien de prévu. On reprend quand ça amuse.')}</p><button class="text-button" data-plan-project="${esc(p.id)}">${icon('calendar')}Lui donner une date ${icon('arrow')}</button></div>
      <p class="detail-meta">${esc(p.source)}</p>
      <div class="detail-bottom"><span class="day-badge">${p.status==='done'?'Fini':'Ouvert'}</span><button class="button button-outline" data-edit-project="${esc(p.id)}">${icon('edit')}Mettre à jour</button></div>
      ${storageNote()}
    </div>`);
  }

  function openIdea(id) {
    const idea = state.ideas.find(i=>i.id === id); if (!idea) return;
    const project = state.projects.find(p=>p.id === idea.projectId);
    openDialog(`${dialogHeading(idea.category || 'Une idée à explorer', idea.title)}<div class="dialog-body">
      <span class="day-badge">${esc(idea.stage)}</span><p class="detail-intro" style="margin-top:20px">${esc(idea.notes || 'Quelques mots, puis on verra ce que cette idée devient.')}</p>
      ${project?`<div class="detail-block"><h3>LE FIL QUI LA RELIE</h3><button class="text-button" data-open-project="${esc(project.id)}">${icon('folder')}${esc(project.title)} ${icon('arrow')}</button></div>`:''}
      <div class="detail-bottom"><button class="button button-outline" data-edit-idea="${esc(idea.id)}">${icon('edit')}Faire mûrir</button>${idea.convertedTo?`<button class="button button-secondary" data-open-project="${esc(idea.convertedTo)}">Ouvrir le projet ${icon('arrow')}</button>`:`<button class="button button-secondary" data-convert-idea="${esc(idea.id)}">En faire un projet ${icon('arrow')}</button>`}</div>
      ${storageNote()}
    </div>`);
  }

  function projectOptions(selected = '', optional = true) {
    return `${optional?'<option value="">Sans projet pour le moment</option>':''}${state.projects.map(p=>`<option value="${esc(p.id)}" ${selected===p.id?'selected':''}>${esc(p.title)}</option>`).join('')}`;
  }

  function openIdeaForm(id = null) {
    const idea = state.ideas.find(i=>i.id === id);
    const categories = ['À explorer','IA & outils','Application','Site & idées','Atelier','Recherche'];
    if (idea?.category && !categories.includes(idea.category)) categories.push(idea.category);
    openDialog(`${dialogHeading(idea?'Dans le carnet':'Une place pour ce qui vient',idea?'Faire mûrir l’idée':'Une nouvelle idée','Pas besoin d’avoir déjà toutes les réponses.')}<div class="dialog-body"><form class="dialog-form" data-form="idea" data-id="${esc(id || '')}">
      <div class="form-group"><label for="idea-title">Un titre, même provisoire</label><input class="form-input" id="idea-title" name="title" value="${esc(idea?.title || '')}" placeholder="Et si on essayait de…" required maxlength="140" autofocus></div>
      <div class="form-group"><label for="idea-notes">Ce que vous avez en tête <span>facultatif</span></label><textarea class="form-input" id="idea-notes" name="notes" rows="5" maxlength="6000" placeholder="Le point de départ, une question, un lien à ne pas perdre…">${esc(idea?.notes || '')}</textarea></div>
      <div class="form-row"><div class="form-group"><label for="idea-category">Un coin du carnet</label><select class="form-input" id="idea-category" name="category">${categories.map(c=>`<option ${c===(idea?.category || 'À explorer')?'selected':''}>${esc(c)}</option>`).join('')}</select></div><div class="form-group"><label for="idea-stage">Où en est l’idée ?</label><select class="form-input" id="idea-stage" name="stage">${['À explorer','En réflexion',...(idea?.convertedTo?['En projet']:[])].map(s=>`<option ${s===idea?.stage?'selected':''}>${s}</option>`).join('')}</select></div></div>
      <div class="form-group"><label for="idea-project">Un lien avec un projet ? <span>facultatif</span></label><select class="form-input" id="idea-project" name="projectId">${projectOptions(idea?.projectId || '')}</select></div>
      <div class="dialog-actions"><button class="button button-subtle" type="button" data-action="close-dialog">Annuler</button><button class="button button-primary" type="submit">${icon('check')}${idea?'Garder les changements':'Garder cette idée'}</button></div>
    </form>${storageNote()}</div>`);
  }

  function openProjectForm(id = null) {
    const p = state.projects.find(p=>p.id === id);
    openDialog(`${dialogHeading('Une chose à la fois',p?'Mettre à jour le projet':'Un nouveau projet','Le plus utile : savoir où reprendre.')}<div class="dialog-body"><form class="dialog-form" data-form="project" data-id="${esc(id || '')}">
      <div class="form-group"><label for="project-title">Le nom du projet</label><input class="form-input" id="project-title" name="title" required maxlength="140" value="${esc(p?.title || '')}" placeholder="Ce que vous voulez construire" autofocus></div>
      <div class="form-group"><label for="project-description">L’idée de départ</label><textarea class="form-input" id="project-description" name="description" rows="3" maxlength="6000" placeholder="À quoi cela doit servir ?">${esc(p?.description || '')}</textarea></div>
      <div class="form-group"><label for="project-next">Le prochain petit pas</label><textarea class="form-input" id="project-next" name="next" rows="2" maxlength="1000" placeholder="Une seule action pour pouvoir reprendre…">${esc(p?.next || '')}</textarea></div>
      <div class="form-row"><div class="form-group"><label for="project-status">Où en est-il ?</label><select class="form-input" id="project-status" name="status"><option value="active" ${p?.status!=='done'?'selected':''}>Ouvert</option><option value="done" ${p?.status==='done'?'selected':''}>Fini</option></select></div><div class="form-group"><label for="project-category">Un domaine</label><input class="form-input" id="project-category" name="category" maxlength="80" value="${esc(p?.category || '')}" placeholder="Atelier, numérique…"></div></div>
      <div class="form-group"><label style="display:flex;align-items:center;gap:7px"><input type="checkbox" name="useProgress" id="use-progress" ${p?.progress!==null?'checked':''}>Garder un repère d’avancement <span class="range-value" id="range-value">${p?.progress ?? 0} %</span></label><input type="range" min="0" max="100" step="5" class="range-input" id="project-progress" name="progress" value="${p?.progress ?? 0}" ${p?.progress===null?'disabled':''}><p class="form-hint">Un repère manuel, pas une mesure automatique du travail réalisé.</p></div>
      <div class="dialog-actions"><button class="button button-subtle" type="button" data-action="close-dialog">Annuler</button><button class="button button-primary" type="submit">${icon('check')}${p?'Garder les changements':'Créer le projet'}</button></div>
    </form>${storageNote()}</div>`);
  }

  function openSchedule(taskId = null, projectId = '') {
    const t = state.tasks.find(t=>t.id === taskId);
    const p = state.projects.find(p=>p.id === (t?.projectId || projectId));
    openDialog(`${dialogHeading('L’agenda, à votre rythme',t?.date?'Revoir cette étape':'Donner une date, si vous le voulez','Une date que vous posez. Jamais une échéance qu’on vous impose.')}<div class="dialog-body"><form class="dialog-form" data-form="task" data-id="${esc(taskId || '')}">
      <div class="form-group"><label for="task-title">L’étape à garder en vue</label><input class="form-input" id="task-title" name="title" required maxlength="240" value="${esc(t?.title || p?.next || '')}" placeholder="Une petite action concrète" autofocus></div>
      <div class="form-group"><label for="task-project">Le projet concerné <span>facultatif</span></label><select class="form-input" id="task-project" name="projectId">${projectOptions(t?.projectId || projectId)}</select></div>
      <div class="form-row"><div class="form-group"><label for="task-date">Un jour <span>facultatif</span></label><input class="form-input" type="date" id="task-date" name="date" value="${esc(t?.date || selectedDate)}"><p class="form-hint">Laissez vide pour garder l’étape sans date.</p></div><div class="form-group"><label for="task-time">Une heure <span>facultatif</span></label><input class="form-input" type="time" id="task-time" name="time" value="${esc(t?.time || '')}"></div></div>
      <div class="form-group"><label for="task-notes">Un détail pour reprendre <span>facultatif</span></label><textarea class="form-input" id="task-notes" name="notes" rows="3" maxlength="6000" placeholder="Ce que vous voulez retrouver ici…">${esc(t?.notes || '')}</textarea></div>
      <div class="dialog-actions">${t?.date?`<button class="button button-subtle" type="button" data-unschedule-task="${esc(t.id)}" style="margin-right:auto">Retirer la date</button>`:''}<button class="button button-subtle" type="button" data-action="close-dialog">Annuler</button><button class="button button-primary" type="submit">${icon('calendar')}Garder cette étape</button></div>
    </form>${storageNote()}</div>`);
  }

  function openHelp() {
    openDialog(`${dialogHeading('Le fonctionnement, simplement','Chacun son rôle.','Le site fait avancer les idées. GitHub garde la trace.')}<div class="dialog-body">
      <div class="role-list">
        <div class="role-item">${icon('sprout')}<div><h3>Le seul juge de vos idées, c’est vous.</h3><p>Ces projets sont des curiosités, parfois juste pour rire. Le carnet n’ordonne rien, ne juge rien, ne rappelle rien, et ne cherche aucune rentabilité. Un projet qui arrête d’amuser n’est pas un échec : il est fini. L’agenda propose une case pour une date — il ne réclame jamais son exécution.</p></div></div>
        <div class="role-item">${icon('github')}<div><h3>GitHub conserve les versions publiées.</h3><p>Le dépôt reste la mémoire du site. Cet aperçu ne sait pas écrire dans GitHub : aucun fichier n’y est envoyé automatiquement.</p></div></div>
        <div class="role-item">${icon('calendar')}<div><h3>L’agenda ne vous commande pas.</h3><p>Les étapes sans date restent visibles. Une case cochée termine une étape, sans changer automatiquement le pourcentage d’un projet. Aucun rappel ni e-mail n’est envoyé.</p></div></div>
      </div>
      <div class="help-storage"><h3>Pour ne rien perdre — et changer d’ordinateur</h3><p>Les ajouts sont conservés dans ce navigateur seulement. Ils ne se retrouvent pas tout seuls sur un autre poste. Une sauvegarde permet de transporter le carnet, les projets et l’agenda.</p><div class="help-buttons"><button class="button button-outline" data-action="export">${icon('download')}Exporter la sauvegarde</button><button class="button button-outline" data-action="import">Ouvrir une sauvegarde</button></div></div>
      <p class="help-publication">Cet accueil est un brouillon de travail. Le site déjà en ligne et les bases Notion n’ont pas été modifiés. Les deux projets d’atelier et leurs pourcentages reprennent le dernier point connu, pas une vérification des essais.</p>
      <div class="dialog-actions" style="margin-top:20px"><button class="button button-secondary" data-action="close-dialog">C’est compris ${icon('check')}</button></div>
    </div>`);
  }

  function exportState() {
    const data = {...state, exportedAt: new Date().toISOString(), application: 'Le repère — idées & projets'};
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], {type:'application/json;charset=utf-8'}));
    const link = document.createElement('a'); link.href = url; link.download = `le-repere-${TODAY}.json`; document.body.appendChild(link); link.click(); link.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
    toast('Sauvegarde téléchargée. Elle contient les idées, les projets et l’agenda.');
  }

  function showSearch(query) {
    const results = $('#search-results');
    const q = fold(query.trim());
    if (!q) { closeSearch(); return; }
    const projects = state.projects.filter(p=>fold(`${p.title} ${p.description} ${p.next}`).includes(q)).slice(0,4);
    const ideas = state.ideas.filter(i=>fold(`${i.title} ${i.notes}`).includes(q)).slice(0,4);
    results.innerHTML = `${projects.length?`<div class="search-label">PROJETS</div>${projects.map(p=>`<button class="search-result" data-open-project="${esc(p.id)}">${icon(p.icon)}<span>${esc(p.title)}<small>${p.status==='active'?'Ouvert':'Fini'}${p.progress!==null?` · ${p.progress} %`:''}</small></span></button>`).join('')}`:''}${ideas.length?`<div class="search-label">CARNET D’IDÉES</div>${ideas.map(i=>`<button class="search-result" data-open-idea="${esc(i.id)}">${icon('bulb')}<span>${esc(i.title)}<small>${esc(i.stage)}</small></span></button>`).join('')}`:''}${!projects.length&&!ideas.length?'<p class="no-results">Aucun fil retrouvé. Essayez un autre mot.</p>':''}`;
    results.hidden = false;
  }

  function closeSearch() {
    $('#search-results').hidden = true;
  }

  function closeMobile() {
    $('#sidebar').classList.remove('is-open'); $('#mobile-shade').classList.remove('visible'); $('#mobile-menu').setAttribute('aria-expanded','false');
  }

  document.addEventListener('click', event => {
    const button = event.target.closest('button, a[data-view]');
    if (!event.target.closest('.search-wrap')) closeSearch();
    if (!button) return;
    if (button.dataset.view) { event.preventDefault(); switchView(button.dataset.view); return; }
    if (button.dataset.openProject) { closeSearch(); openProject(button.dataset.openProject); return; }
    if (button.dataset.openIdea) { closeSearch(); openIdea(button.dataset.openIdea); return; }
    if (button.dataset.editIdea) { openIdeaForm(button.dataset.editIdea); return; }
    if (button.dataset.editProject) { openProjectForm(button.dataset.editProject); return; }
    if (button.dataset.projectFilter) {
      if (button.dataset.context==='overview') overviewFilter=button.dataset.projectFilter; else projectFilter=button.dataset.projectFilter;
      render(); return;
    }
    if (button.dataset.ideaFilter) { ideaFilter=button.dataset.ideaFilter; render(); return; }
    if (button.dataset.selectDate) { selectedDate=button.dataset.selectDate; if(currentView==='agenda')calendarMonth=selectedDate.slice(0,7); render(); return; }
    if (button.dataset.weekShift) { selectedDate=addDays(selectedDate,Number(button.dataset.weekShift)*7); calendarMonth=selectedDate.slice(0,7);render();return; }
    if (button.dataset.monthShift) {
      const d = dateObj(`${calendarMonth}-01`); d.setMonth(d.getMonth()+Number(button.dataset.monthShift)); calendarMonth=isoDate(d).slice(0,7); selectedDate=calendarMonth===TODAY.slice(0,7)?TODAY:`${calendarMonth}-01`;render();return;
    }
    if (button.dataset.toggleTask) {
      const t=state.tasks.find(t=>t.id===button.dataset.toggleTask);if(!t)return;t.done=!t.done;commit(t.done?'Un petit pas de fait. Le projet garde son avancement manuel.':'L’étape est de nouveau ouverte.');return;
    }
    if (button.dataset.editTask) { openSchedule(button.dataset.editTask); return; }
    if (button.dataset.planProject) {
      const p=state.projects.find(p=>p.id===button.dataset.planProject);if(!p)return;
      const task=state.tasks.find(t=>t.projectId===p.id&&!t.done);openSchedule(task?.id||null,p.id);return;
    }
    if (button.dataset.unscheduleTask) {
      const t=state.tasks.find(t=>t.id===button.dataset.unscheduleTask);if(!t)return;t.date=null;t.time='';dialog.close();commit('La date est retirée. L’étape reste dans les prochains pas.');return;
    }
    if (button.dataset.convertIdea) {
      const idea=state.ideas.find(i=>i.id===button.dataset.convertIdea);if(!idea||idea.convertedTo)return;
      const project={id:makeId('project'),title:idea.title,category:idea.category,status:'active',progress:0,icon:idea.category==='Application'?'phone':'folder',tone:'sage',description:idea.notes,next:'Préciser le premier petit pas.',facts:['L’idée d’origine est conservée dans le carnet.'],source:'Créé à partir du carnet dans cet aperçu. Pas encore publié sur GitHub.'};
      state.projects.push(project);idea.convertedTo=project.id;idea.stage='En projet';saveState();render();openProject(project.id);toast('Le projet est créé. L’idée d’origine reste dans le carnet.');return;
    }
    const action=button.dataset.action;
    if(action==='new-idea')openIdeaForm();
    if(action==='new-project')openProjectForm();
    if(action==='new-task')openSchedule();
    if(action==='help')openHelp();
    if(action==='close-dialog')dialog.close();
    if(action==='export')exportState();
    if(action==='import')$('#import-file').click();
    if(action==='today'){selectedDate=TODAY;calendarMonth=TODAY.slice(0,7);render();}
    if(action==='confirm-import'){
      if(!pendingImport)return;state=pendingImport;pendingImport=null;dialog.close();commit('Sauvegarde ouverte. Votre repère est de retour.');
    }
  });

  document.addEventListener('submit', event => {
    const form=event.target.closest('[data-form]');if(!form)return;event.preventDefault();
    const values=new FormData(form);const title=String(values.get('title')||'').trim();
    if(!title){form.querySelector('[name=title]').focus();return;}
    if(form.dataset.form==='idea'){
      const existing=state.ideas.find(i=>i.id===form.dataset.id);
      const data={title,notes:String(values.get('notes')||'').trim(),category:String(values.get('category')||'À explorer'),stage:String(values.get('stage')||'À explorer'),projectId:String(values.get('projectId')||'')};
      if(existing)Object.assign(existing,data);else state.ideas.unshift({id:makeId('idea'),...data,convertedTo:null});
      dialog.close();commit(existing?'L’idée a grandi. Les changements sont gardés ici.':'Une nouvelle idée a trouvé sa place dans le carnet.');
    }
    if(form.dataset.form==='project'){
      const existing=state.projects.find(p=>p.id===form.dataset.id);
      const data={title,description:String(values.get('description')||'').trim(),next:String(values.get('next')||'').trim(),status:String(values.get('status')),category:String(values.get('category')||'Mon projet').trim(),progress:values.get('useProgress')==='on'?Number(values.get('progress')||0):null};
      if(existing){Object.assign(existing,data);existing.source='Mis à jour dans cet aperçu. La version publiée sur GitHub n’est pas modifiée.';}else state.projects.push({id:makeId('project'),...data,icon:'folder',tone:'sage',facts:[],source:'Ajouté dans cet aperçu. Pas encore publié sur GitHub.'});
      dialog.close();commit(existing?'Le point sur le projet est à jour, dans ce navigateur.':'Un nouveau projet, un premier petit pas.');
    }
    if(form.dataset.form==='task'){
      const existing=state.tasks.find(t=>t.id===form.dataset.id);const date=String(values.get('date')||'');
      if(date&&!validDate(date)){toast('Choisissez une date valide, ou laissez le jour vide.',false);return;}
      const data={title,projectId:String(values.get('projectId')||''),date:date||null,time:date?String(values.get('time')||''):'',notes:String(values.get('notes')||'').trim()};
      if(existing)Object.assign(existing,data);else state.tasks.push({id:makeId('task'),...data,done:false});
      if(date){selectedDate=date;calendarMonth=date.slice(0,7);}
      dialog.close();commit(date?'Une place est gardée dans l’agenda. Sans rappel automatique.':'L’étape reste visible, sans date imposée.');
    }
  });

  document.addEventListener('input', event => {
    if(event.target.id==='global-search')showSearch(event.target.value);
    if(event.target.id==='project-progress')$('#range-value').textContent=`${event.target.value} %`;
  });
  document.addEventListener('change', event => {
    if(event.target.id==='use-progress')$('#project-progress').disabled=!event.target.checked;
  });
  $('#global-search').addEventListener('focus',event=>{if(event.target.value)showSearch(event.target.value);});
  $('#global-search').addEventListener('keydown',event=>{
    if(event.key==='ArrowDown'){const first=$('.search-result');if(first){event.preventDefault();first.focus();}}
    if(event.key==='Enter'){const first=$('.search-result');if(first){event.preventDefault();first.click();}}
  });
  $('#search-results').addEventListener('keydown',event=>{
    if(!['ArrowDown','ArrowUp'].includes(event.key))return;
    const all=$$('.search-result');const index=all.indexOf(document.activeElement);if(index<0)return;
    event.preventDefault();all[(index+(event.key==='ArrowDown'?1:all.length-1))%all.length]?.focus();
  });
  document.addEventListener('keydown',event=>{
    const tab=event.target.closest('[role=tab]');
    if(tab&&['ArrowLeft','ArrowRight','Home','End'].includes(event.key)){
      event.preventDefault();
      const tabs=$$('[role=tab]',tab.closest('[role=tablist]'));const index=tabs.indexOf(tab);
      const next=event.key==='Home'?tabs[0]:event.key==='End'?tabs[tabs.length-1]:tabs[(index+(event.key==='ArrowRight'?1:tabs.length-1))%tabs.length];
      const nextIndex=tabs.indexOf(next);const context=tab.dataset.context;next.click();
      const list=context?$(`[role=tab][data-context="${context}"]`)?.closest('[role=tablist]'):$('[role=tablist]');
      if(list)$$('[role=tab]',list)[nextIndex]?.focus();
      return;
    }
    const typing=['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName)||document.activeElement?.isContentEditable;
    if((event.key==='/'&&!typing&&!dialog.open)||((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==='k'&&!dialog.open)){event.preventDefault();$('#global-search').focus();}
    if(event.key==='Escape'){closeSearch();closeMobile();$('#global-search').blur();}
  });
  dialog.addEventListener('click',event=>{
    if(event.target!==dialog)return;const rect=dialog.getBoundingClientRect();
    if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close();
  });
  $('#mobile-menu').addEventListener('click',()=>{
    const open=$('#sidebar').classList.toggle('is-open');$('#mobile-shade').classList.toggle('visible',open);$('#mobile-menu').setAttribute('aria-expanded',String(open));
  });
  $('#mobile-shade').addEventListener('click',closeMobile);

  let pendingImport=null;
  $('#import-file').addEventListener('change',async event=>{
    const file=event.target.files[0];if(!file)return;
    try{
      if(file.size>5*1024*1024)throw new Error('Ce fichier est trop volumineux.');
      pendingImport=normalizeState(JSON.parse(await file.text()));
      openDialog(`${dialogHeading('Retrouver son repère','Ouvrir cette sauvegarde ?','Elle remplacera les données de cet aperçu dans ce navigateur.')}<div class="dialog-body"><p class="detail-intro">${pendingImport.projects.length} projets, ${pendingImport.ideas.length} idées et ${pendingImport.tasks.length} étapes ont été retrouvés dans « ${esc(file.name)} ».</p><p class="form-hint">Vous pouvez d’abord exporter votre état actuel si vous souhaitez le garder.</p><div class="dialog-actions" style="margin-top:20px"><button class="button button-subtle" data-action="export">Sauvegarder l’état actuel</button><button class="button button-primary" data-action="confirm-import">Ouvrir la sauvegarde</button></div></div>`);
    }catch(err){pendingImport=null;toast('Ce fichier n’est pas une sauvegarde valide du Repère.',false);}
    event.target.value='';
  });

  render();
  showApercuCount();
  if(!storageAvailable)setTimeout(()=>toast('Le stockage local est indisponible ou illisible. Une sauvegarde exportée permet de garder vos ajouts.',false),1000);
})();
