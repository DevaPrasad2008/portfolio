/* =====================================================================
   PERSONAL PORTFOLIO – JAVASCRIPT
   ---------------------------------------------------------------------
   PART 1  (lines near the top)  : YOUR DATA – edit this to personalise the site
   PART 2                        : Helper functions
   PART 3                        : Features (theme, menu, typing, reveal, ...)
   PART 4                        : Rendering cards (skills, achievements, ...)
   PART 5                        : Start everything
   ===================================================================== */
'use strict';

/* =====================================================================
   PART 1 – YOUR DATA  (edit here!)
   ===================================================================== */

/* --- Basic settings ---
   Leave a value as '' (empty) if you don't have it yet. */
const CONFIG = {
  email: 'your.email@example.com',                 // EDIT: your real email
  github: 'https://github.com/DevaPrasad2008',
  linkedin: '',                                    // EDIT: e.g. 'https://www.linkedin.com/in/your-name'
  resume: '',                                      // EDIT: e.g. 'assets/resume.pdf' (put the file in an "assets" folder)
  photo: ''                                        // EDIT: e.g. 'assets/photo.jpg'
};

/* --- Words typed in the hero section --- */
const TYPING_PHRASES = [
  'C, Python & Java fundamentals',
  'HTML, CSS & JavaScript',
  'Data Structures & Algorithms',
  'how to build real projects'
];

/* --- SKILLS ---
   level is a number from 5 to 100. These are only SAMPLE values.
   You can also change/remove/add skills on the website using the "Edit skills" button
   (the website remembers those changes in your browser). */
const DEFAULT_SKILLS = [
  { group: 'Programming Languages', icon: '⌨️', items: [
    { name: 'C', level: 50 }, { name: 'Python', level: 45 },
    { name: 'Java', level: 35 }, { name: 'JavaScript', level: 40 }
  ]},
  { group: 'Web Development', icon: '🌐', items: [
    { name: 'HTML', level: 60 }, { name: 'CSS', level: 50 }, { name: 'JavaScript (web)', level: 40 }
  ]},
  { group: 'Computer Science Fundamentals', icon: '🧠', items: [
    { name: 'Data Structures & Algorithms', level: 30 }, { name: 'Object-Oriented Programming', level: 35 },
    { name: 'Database Management Systems', level: 30 }, { name: 'Computer Networks', level: 20 },
    { name: 'Operating Systems', level: 20 }
  ]},
  { group: 'Tools & Platforms', icon: '🧰', items: [
    { name: 'Git & GitHub', level: 40 }, { name: 'VS Code', level: 60 },
    { name: 'MySQL', level: 30 }, { name: 'Linux basics', level: 25 }
  ]}
];

/* --- ACHIEVEMENT CATEGORIES (id must match the "category" of each achievement) --- */
const ACH_CATEGORIES = [
  { id: 'academic',    label: 'Academic',          icon: '🎓' },
  { id: 'programming', label: 'Programming',       icon: '💻' },
  { id: 'project',     label: 'Projects',          icon: '🛠️' },
  { id: 'event',       label: 'Technical Events',  icon: '🎤' },
  { id: 'learning',    label: 'Learning',          icon: '📚' },
  { id: 'leadership',  label: 'Leadership',        icon: '🤝' }
];

/* --- ACHIEVEMENTS ---
   EVERYTHING BELOW IS A SAMPLE PLACEHOLDER, NOT A REAL ACHIEVEMENT.
   For each real achievement:
     1. Change title, description and date
     2. Set sample: false   (this removes the "Sample" label)
     3. Optional: image: 'assets/my-proof.jpg'   link: 'https://...'
   To add more, copy one block and paste it below. To remove one, delete its block. */
const ACHIEVEMENTS = [
  { category: 'academic', sample: true, title: 'Academic Excellence',
    description: 'Placeholder: describe your semester result, e.g. your GPA or percentage.',
    date: 'Add date / year', link: '', image: '' },
  { category: 'academic', sample: true, title: 'Subject Topper / Department Recognition',
    description: 'Placeholder: mention the subject, the award or the recognition you received.',
    date: 'Add date / year', link: '', image: '' },

  { category: 'programming', sample: true, title: 'HackerRank Problem Solving',
    description: 'Placeholder: write how many problems you solved and which badges you earned.',
    date: 'Add date / year', link: '', image: '' },
  { category: 'programming', sample: true, title: 'Coding Competition Participation',
    description: 'Placeholder: name the contest, the organiser and your result.',
    date: 'Add date / year', link: '', image: '' },

  { category: 'project', sample: true, title: 'Personal Portfolio Website',
    description: 'Placeholder: a website built with HTML, CSS and JavaScript. Add the live link when it is published.',
    date: 'Add date / year', link: '', image: '' },
  { category: 'project', sample: true, title: 'JavaScript Calculator',
    description: 'Placeholder: describe what your calculator can do and what you learned.',
    date: 'Add date / year', link: '', image: '' },

  { category: 'event', sample: true, title: 'Hackathon Participation',
    description: 'Placeholder: name the hackathon, your team and what you built.',
    date: 'Add date / year', link: '', image: '' },
  { category: 'event', sample: true, title: 'Technical Workshop Attended',
    description: 'Placeholder: workshop topic, organiser and your key takeaways.',
    date: 'Add date / year', link: '', image: '' },

  { category: 'learning', sample: true, title: 'Online Programming Course Completed',
    description: 'Placeholder: course name and platform (for example NPTEL, Coursera, freeCodeCamp).',
    date: 'Add date / year', link: '', image: '' },
  { category: 'learning', sample: true, title: 'Learned a New Programming Language',
    description: 'Placeholder: which language, and the small program you wrote with it.',
    date: 'Add date / year', link: '', image: '' },

  { category: 'leadership', sample: true, title: 'Volunteer at a College Tech Event',
    description: 'Placeholder: describe your role and what you helped organise.',
    date: 'Add date / year', link: '', image: '' },
  { category: 'leadership', sample: true, title: 'Peer-Learning Session',
    description: 'Placeholder: topic you explained to classmates, and how many joined.',
    date: 'Add date / year', link: '', image: '' }
];

/* --- PROJECTS ---
   type is used by the filter buttons: 'web' or 'python'.
   status: 'Sample idea' shows a label. Change it to 'Completed' or 'In progress' when real.
   github: link to the repository.   demo: link to the live page ('' = not available yet) */
const PROJECTS = [
  { title: 'Personal Portfolio Website', emoji: '🌐', type: 'web', status: 'Sample idea',
    description: 'A responsive website to present my skills, projects and achievements.',
    tags: ['HTML', 'CSS', 'JavaScript'], github: 'https://github.com/DevaPrasad2008', demo: '' },
  { title: 'Simple Calculator', emoji: '🧮', type: 'web', status: 'Sample idea',
    description: 'A calculator that handles basic arithmetic with a clean on-screen keypad.',
    tags: ['HTML', 'CSS', 'JavaScript'], github: 'https://github.com/DevaPrasad2008', demo: '' },
  { title: 'Student Record Management System', emoji: '🗂️', type: 'python', status: 'Sample idea',
    description: 'A console program to add, search, update and delete student records.',
    tags: ['Python'], github: 'https://github.com/DevaPrasad2008', demo: '' },
  { title: 'To-Do List Application', emoji: '✅', type: 'web', status: 'Sample idea',
    description: 'Add, complete and delete tasks. Tasks can be saved in the browser with localStorage.',
    tags: ['HTML', 'CSS', 'JavaScript'], github: 'https://github.com/DevaPrasad2008', demo: '' },
  { title: 'Library Management System', emoji: '📚', type: 'python', status: 'Sample idea',
    description: 'Manage books, members and issue/return records using a MySQL database.',
    tags: ['Python', 'MySQL'], github: 'https://github.com/DevaPrasad2008', demo: '' },
  { title: 'Number Guessing Game', emoji: '🎯', type: 'python', status: 'Sample idea',
    description: 'The computer picks a secret number and gives hints until you guess it.',
    tags: ['Python'], github: 'https://github.com/DevaPrasad2008', demo: '' },
  { title: 'Tic-Tac-Toe Game', emoji: '❌', type: 'web', status: 'Sample idea',
    description: 'A two-player browser game that detects wins and draws.',
    tags: ['HTML', 'CSS', 'JavaScript'], github: 'https://github.com/DevaPrasad2008', demo: '' }
];

/* --- CERTIFICATIONS (all SAMPLE placeholders – replace with real certificates) ---
   image: 'assets/cert1.jpg' shows your real certificate in the preview window. */
const CERTIFICATES = [
  { icon: '💻', title: 'Programming Certificate (sample)', org: 'Issuing organisation', date: 'Completion date', link: '', image: '' },
  { icon: '🐍', title: 'Python Certification (sample)', org: 'Issuing organisation', date: 'Completion date', link: '', image: '' },
  { icon: '🌐', title: 'Web Development Certification (sample)', org: 'Issuing organisation', date: 'Completion date', link: '', image: '' },
  { icon: '🗄️', title: 'Database Certification (sample)', org: 'Issuing organisation', date: 'Completion date', link: '', image: '' },
  { icon: '🛠️', title: 'Technical Workshop Certificate (sample)', org: 'Issuing organisation', date: 'Completion date', link: '', image: '' },
  { icon: '🎓', title: 'Online Course Completion (sample)', org: 'Issuing organisation', date: 'Completion date', link: '', image: '' }
];

/* --- WORKSHOPS & ACTIVITIES timeline (SAMPLE placeholders) --- */
const ACTIVITIES = [
  { icon: '🛠️', type: 'College Workshop',   title: 'College Workshop',    date: 'Add date', text: 'Placeholder: workshop name, topic and what you learned.' },
  { icon: '🎤', type: 'Technical Seminar',  title: 'Technical Seminar',   date: 'Add date', text: 'Placeholder: seminar topic and the speaker or organiser.' },
  { icon: '⚡', type: 'Coding Bootcamp',    title: 'Coding Bootcamp',     date: 'Add date', text: 'Placeholder: bootcamp name, duration and skills practised.' },
  { icon: '🏆', type: 'Hackathon',          title: 'Hackathon',           date: 'Add date', text: 'Placeholder: hackathon name, your team and your project idea.' },
  { icon: '🏫', type: 'Department Activity', title: 'Department Activity', date: 'Add date', text: 'Placeholder: the department event you took part in.' },
  { icon: '🎪', type: 'Tech Fest',          title: 'Tech Fest',           date: 'Add date', text: 'Placeholder: the fest name and the events you joined.' },
  { icon: '🙌', type: 'Volunteering',       title: 'Volunteering',        date: 'Add date', text: 'Placeholder: where you volunteered and what you helped with.' },
  { icon: '👥', type: 'Peer Learning',      title: 'Peer-Learning Session', date: 'Add date', text: 'Placeholder: the topic you studied or taught together.' }
];


/* =====================================================================
   PART 2 – HELPER FUNCTIONS
   ===================================================================== */

/* Short names for finding elements */
const $  = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => Array.from(parent.querySelectorAll(selector));

/* Makes text safe before putting it inside HTML (protects against broken markup) */
function escapeHTML(text) {
  return String(text).replace(/[&<>"']/g, ch => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]
  ));
}

/* Saving in the browser. try/catch because some browsers block storage. */
function saveData(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* ignore */ }
}
function loadData(key) {
  try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; }
}

/* Small pop-up message at the bottom of the screen */
let toastTimer;
function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3800);
}

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;


/* =====================================================================
   PART 3 – FEATURES
   ===================================================================== */

/* ---------- Dark / light mode ---------- */
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const button = $('#theme-toggle');
  // In dark mode we show a sun (click = go light). In light mode we show a moon.
  button.textContent = theme === 'dark' ? '☀' : '☾';
  button.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  const meta = $('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#080B12' : '#F7F4EE');
}
function initTheme() {
  applyTheme(loadData('portfolio-theme') || 'dark');
  $('#theme-toggle').addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    saveData('portfolio-theme', next);
  });
}

/* ---------- Navigation: hamburger menu, smooth scroll, active link ---------- */
function initNavigation() {
  const navbar = $('#navbar');
  const menuButton = $('#menu-toggle');
  const navLinks = $('#nav-links');

  function setMenu(open) {
    navLinks.classList.toggle('open', open);
    menuButton.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  menuButton.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  document.addEventListener('click', e => {
    if (!navbar.contains(e.target)) setMenu(false);     // click outside closes the menu
  });
  window.addEventListener('resize', () => { if (window.innerWidth > 1080) setMenu(false); });

  /* Smooth scrolling for every link that points to a section (href="#something") */
  $$('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const id = link.getAttribute('href');
      if (id.length < 2) return;                         // "#" alone = not a section link
      const target = $(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
      try { history.pushState(null, '', id); } catch (err) { /* ignore */ }
      setMenu(false);
    });
  });

  /* Navbar gets a background after scrolling a little */
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
    $('#back-to-top').classList.toggle('show', window.scrollY > 600);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Highlight the nav link of the section currently on screen */
  const sections = $$('main section[id]');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      // a section can say data-nav="about" to highlight a different link
      const linkId = entry.target.dataset.nav || entry.target.id;
      $$('.nav-link').forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + linkId);
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });                // "active" = section crossing the middle of the screen
  sections.forEach(section => observer.observe(section));
}

/* ---------- Back-to-top button ---------- */
function initBackToTop() {
  $('#back-to-top').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });
}

/* ---------- Typing animation in the hero ---------- */
function initTyping() {
  const el = $('#typed-text');
  if (prefersReducedMotion) { el.textContent = TYPING_PHRASES[0]; return; }
  let phraseIndex = 0, charIndex = 0, deleting = false;

  function tick() {
    const phrase = TYPING_PHRASES[phraseIndex];
    charIndex += deleting ? -1 : 1;
    el.textContent = phrase.slice(0, charIndex);

    let delay = deleting ? 35 : 75;
    if (!deleting && charIndex === phrase.length) { delay = 1600; deleting = true; }          // pause when finished typing
    else if (deleting && charIndex === 0) { deleting = false; phraseIndex = (phraseIndex + 1) % TYPING_PHRASES.length; delay = 400; }
    setTimeout(tick, delay);
  }
  tick();
}

/* ---------- Scroll reveal: elements fade in when they enter the screen ---------- */
let revealObserver;
function initReveal() {
  revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);          // animate only once
      }
    });
  }, { threshold: 0.12 });
  observeReveals();
}
/* Call again after creating new cards so they animate too */
function observeReveals() {
  $$('.reveal:not(.visible)').forEach(el => revealObserver.observe(el));
}

/* ---------- Soft glow that follows the mouse on cards ---------- */
function initCardGlow() {
  document.addEventListener('pointermove', e => {
    const card = e.target.closest ? e.target.closest('.glow-card') : null;
    if (!card) return;
    const box = card.getBoundingClientRect();
    card.style.setProperty('--mx', (e.clientX - box.left) + 'px');
    card.style.setProperty('--my', (e.clientY - box.top) + 'px');
  });
}

/* ---------- Preview pop-up (certificates & achievement proofs) ---------- */
function openPreview({ kind, title, note, image, link }) {
  const modal = $('#preview-modal');
  $('#modal-kind').textContent = kind;
  $('#modal-title').textContent = title;
  $('#modal-note').textContent = note || '';

  // Show the real image if you added one, otherwise a clear placeholder
  $('#modal-media').innerHTML = image
    ? `<img src="${escapeHTML(image)}" alt="${escapeHTML(kind + ': ' + title)}">`
    : `<div class="placeholder-art"><span class="ph-icon" aria-hidden="true">🖼️</span>
         <strong>Image placeholder</strong>
         <small>Add your image path in js/script.js (the "image" field) to show it here.</small></div>`;

  $('#modal-actions').innerHTML = link
    ? `<a class="btn btn-primary btn-sm" href="${escapeHTML(link)}" target="_blank" rel="noopener noreferrer">Open link ↗</a>`
    : '';

  if (typeof modal.showModal === 'function') modal.showModal();
  else modal.setAttribute('open', '');                  // very old browsers
}
function initModal() {
  const modal = $('#preview-modal');
  const close = () => (modal.close ? modal.close() : modal.removeAttribute('open'));
  $('#modal-close').addEventListener('click', close);
  modal.addEventListener('click', e => { if (e.target === modal) close(); });   // click on dark background closes it
}

/* ---------- Buttons that have no link yet show a friendly hint ---------- */
function initMissingLinks() {
  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-missing]');
    if (btn) showToast(btn.dataset.missing);
  });
}

/* ---------- Links from CONFIG (GitHub, LinkedIn, email, resume, photo) ---------- */
function initProfileLinks() {
  $$('.js-github').forEach(a => { a.href = CONFIG.github; });

  $$('.js-linkedin').forEach(a => {
    if (CONFIG.linkedin) {
      a.href = CONFIG.linkedin; a.target = '_blank'; a.rel = 'noopener noreferrer';
      if (a.matches('.contact-item a')) a.textContent = CONFIG.linkedin.replace(/^https?:\/\/(www\.)?/, '');
    } else {
      a.addEventListener('click', e => {
        e.preventDefault();
        showToast('LinkedIn link not added yet. Set CONFIG.linkedin in js/script.js.');
      });
    }
  });

  $$('.js-email').forEach(a => { a.href = 'mailto:' + CONFIG.email; a.textContent = CONFIG.email; });

  // Resume button
  $('#resume-btn').addEventListener('click', () => {
    if (!CONFIG.resume) {
      showToast('Resume not added yet. Put your PDF in an "assets" folder and set CONFIG.resume in js/script.js.');
      return;
    }
    const a = document.createElement('a');
    a.href = CONFIG.resume;
    a.download = '';
    document.body.appendChild(a);
    a.click();
    a.remove();
  });

  // Profile photo
  if (CONFIG.photo) {
    $('#profile-photo').innerHTML = `<img src="${escapeHTML(CONFIG.photo)}" alt="Portrait of Deva Prasad">`;
  }

  $('#year').textContent = new Date().getFullYear();
}


/* =====================================================================
   PART 4 – RENDERING CARDS FROM THE DATA ABOVE
   ===================================================================== */

/* ---------- Skills (editable) ---------- */
const SKILLS_KEY = 'portfolio-skills';
let skills = loadSkills();
let editingSkills = false;
let skillsVisible = false;     // becomes true once the section has scrolled into view (to start bar animation)

function loadSkills() {
  const saved = loadData(SKILLS_KEY);
  // use saved skills only if they look valid
  if (Array.isArray(saved) && saved.every(g => g && Array.isArray(g.items))) return saved;
  return JSON.parse(JSON.stringify(DEFAULT_SKILLS));     // a fresh copy of the defaults
}
function levelLabel(level) {
  if (level >= 70) return 'Comfortable';
  if (level >= 40) return 'Learning';
  return 'Just started';
}
function fillBars() {
  $$('.bar-fill').forEach(bar => { bar.style.width = bar.dataset.level + '%'; });
}

function renderSkills() {
  $('#skills-grid').innerHTML = skills.map((group, g) => `
    <article class="card glow-card skill-card reveal" style="--d:${(g % 2) * 0.08}s">
      <h3><span class="skill-icon" aria-hidden="true">${group.icon}</span>${escapeHTML(group.group)}</h3>
      ${group.items.length ? `<ul>${group.items.map((skill, s) => `
        <li class="skill-item">
          <div class="skill-top">
            <span class="skill-name">${escapeHTML(skill.name)}</span>
            <span class="skill-level">${levelLabel(skill.level)}</span>
            ${editingSkills ? `<button class="remove-skill" type="button" data-g="${g}" data-s="${s}" aria-label="Remove ${escapeHTML(skill.name)}">✕</button>` : ''}
          </div>
          <div class="skill-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100"
               aria-valuenow="${skill.level}" aria-label="${escapeHTML(skill.name)} level">
            <span class="bar-fill" data-level="${skill.level}"></span>
          </div>
          ${editingSkills ? `<input class="level-range" type="range" min="5" max="100" step="5" value="${skill.level}"
               data-g="${g}" data-s="${s}" aria-label="Level for ${escapeHTML(skill.name)}">` : ''}
        </li>`).join('')}</ul>`
        : '<p class="empty-note">No skills here yet. Use “Edit skills” to add some.</p>'}
    </article>`).join('');

  // fill the category dropdown of the "add skill" form
  $('#new-skill-group').innerHTML = skills
    .map((group, g) => `<option value="${g}">${escapeHTML(group.group)}</option>`).join('');

  observeReveals();
  if (skillsVisible) setTimeout(fillBars, 60);           // animate the bars after the cards exist
}

function initSkills() {
  const grid = $('#skills-grid');
  const tools = $('#skill-tools');
  const editButton = $('#edit-skills-btn');

  renderSkills();

  // Start the bar animation when the Skills section first comes into view
  const watcher = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      skillsVisible = true;
      setTimeout(fillBars, 250);
      watcher.disconnect();
    }
  }, { threshold: 0.15 });
  watcher.observe($('#skills'));

  // Turn edit mode on/off
  editButton.addEventListener('click', () => {
    editingSkills = !editingSkills;
    editButton.textContent = editingSkills ? '✔ Done editing' : '✎ Edit skills';
    editButton.setAttribute('aria-pressed', String(editingSkills));
    tools.hidden = !editingSkills;
    renderSkills();
  });

  // Remove a skill (event delegation: one listener handles every ✕ button)
  grid.addEventListener('click', e => {
    const btn = e.target.closest('.remove-skill');
    if (!btn) return;
    skills[btn.dataset.g].items.splice(btn.dataset.s, 1);
    saveData(SKILLS_KEY, skills);
    renderSkills();
  });

  // Change a level with the slider (we update the bar directly so the slider isn't re-created while dragging)
  grid.addEventListener('input', e => {
    const slider = e.target.closest('.level-range');
    if (!slider) return;
    const level = Number(slider.value);
    skills[slider.dataset.g].items[slider.dataset.s].level = level;
    saveData(SKILLS_KEY, skills);
    const row = slider.closest('.skill-item');
    $('.bar-fill', row).style.width = level + '%';
    $('.bar-fill', row).dataset.level = level;
    $('.skill-level', row).textContent = levelLabel(level);
    $('.skill-bar', row).setAttribute('aria-valuenow', level);
  });

  // Add a new skill
  $('#skill-form').addEventListener('submit', e => {
    e.preventDefault();
    const nameInput = $('#new-skill-name');
    const name = nameInput.value.trim();
    if (!name) return;
    skills[$('#new-skill-group').value].items.push({ name, level: Number($('#new-skill-level').value) });
    saveData(SKILLS_KEY, skills);
    nameInput.value = '';
    renderSkills();
    showToast(`Added “${name}”.`);
  });

  // Reset everything back to the defaults at the top of this file
  $('#reset-skills-btn').addEventListener('click', () => {
    if (!confirm('Reset all skills to the default list?')) return;
    skills = JSON.parse(JSON.stringify(DEFAULT_SKILLS));
    saveData(SKILLS_KEY, skills);
    renderSkills();
  });
}

/* ---------- Achievements ---------- */
let activeCategory = 'all';

function renderAchievementTabs() {
  const tabs = [{ id: 'all', label: 'All', icon: '✨' }, ...ACH_CATEGORIES];
  $('#ach-tabs').innerHTML = tabs.map(cat => {
    const count = cat.id === 'all' ? ACHIEVEMENTS.length : ACHIEVEMENTS.filter(a => a.category === cat.id).length;
    return `<button class="tab ${cat.id === activeCategory ? 'is-active' : ''}" type="button" data-cat="${cat.id}"
              aria-pressed="${cat.id === activeCategory}">${cat.icon} ${cat.label}<span class="count">${count}</span></button>`;
  }).join('');
}

function renderAchievements() {
  const list = ACHIEVEMENTS
    .map((item, index) => ({ item, index }))             // remember original position for the proof button
    .filter(({ item }) => activeCategory === 'all' || item.category === activeCategory);

  $('#ach-grid').innerHTML = list.map(({ item, index }, i) => {
    const cat = ACH_CATEGORIES.find(c => c.id === item.category) || { icon: '⭐', label: item.category };
    return `
    <article class="card glow-card ach-card reveal" style="--d:${(i % 3) * 0.08}s">
      <button class="ach-proof" type="button" data-index="${index}" aria-label="View proof for ${escapeHTML(item.title)}">
        ${item.image
          ? `<img src="${escapeHTML(item.image)}" alt="Proof for ${escapeHTML(item.title)}" loading="lazy">`
          : `<span class="placeholder-art"><span class="ph-icon" aria-hidden="true">🖼️</span><small>Certificate / proof image placeholder</small></span>`}
      </button>
      <div class="ach-body">
        <div class="ach-meta">
          <span class="badge">${cat.icon} ${escapeHTML(cat.label)}</span>
          ${item.sample ? '<span class="badge badge-sample">Sample</span>' : ''}
        </div>
        <h3>${escapeHTML(item.title)}</h3>
        <p>${escapeHTML(item.description)}</p>
        <div class="ach-foot">
          <span class="ach-date">📅 ${escapeHTML(item.date)}</span>
          ${item.link
            ? `<a href="${escapeHTML(item.link)}" target="_blank" rel="noopener noreferrer">View link ↗</a>`
            : '<span class="muted-link">No link yet</span>'}
        </div>
      </div>
    </article>`;
  }).join('');
  observeReveals();
}

function initAchievements() {
  renderAchievementTabs();
  renderAchievements();

  $('#ach-tabs').addEventListener('click', e => {
    const tab = e.target.closest('.tab');
    if (!tab) return;
    activeCategory = tab.dataset.cat;
    renderAchievementTabs();
    renderAchievements();
  });

  // Clicking the proof image opens the preview window
  $('#ach-grid').addEventListener('click', e => {
    const btn = e.target.closest('.ach-proof');
    if (!btn) return;
    const item = ACHIEVEMENTS[btn.dataset.index];
    openPreview({
      kind: 'Achievement proof',
      title: item.title,
      note: item.sample ? 'This is a sample placeholder. Replace it with your real achievement.' : item.date,
      image: item.image,
      link: item.link
    });
  });
}

/* ---------- Projects ---------- */
let activeProjectType = 'all';
const PROJECT_FILTERS = [
  { id: 'all', label: 'All projects' },
  { id: 'web', label: 'Web (HTML/CSS/JS)' },
  { id: 'python', label: 'Python' }
];

function renderProjects() {
  $('#proj-tabs').innerHTML = PROJECT_FILTERS.map(f =>
    `<button class="tab ${f.id === activeProjectType ? 'is-active' : ''}" type="button" data-type="${f.id}"
       aria-pressed="${f.id === activeProjectType}">${f.label}</button>`).join('');

  const list = PROJECTS.filter(p => activeProjectType === 'all' || p.type === activeProjectType);
  $('#proj-grid').innerHTML = list.map((p, i) => `
    <article class="card glow-card proj-card reveal" style="--d:${(i % 3) * 0.08}s">
      <div class="proj-preview" role="img" aria-label="Preview placeholder for ${escapeHTML(p.title)}">
        <span class="emoji" aria-hidden="true">${p.emoji}</span>
        ${p.status ? `<span class="badge ${p.status === 'Sample idea' ? 'badge-sample' : 'badge-live'}">${escapeHTML(p.status)}</span>` : ''}
      </div>
      <div class="proj-body">
        <h3>${escapeHTML(p.title)}</h3>
        <p>${escapeHTML(p.description)}</p>
        <div class="tags">${p.tags.map(t => `<span class="tag">${escapeHTML(t)}</span>`).join('')}</div>
        <div class="proj-actions">
          ${p.github
            ? `<a class="btn btn-outline btn-sm" href="${escapeHTML(p.github)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>`
            : `<button class="btn btn-ghost btn-sm" type="button" data-missing="GitHub link not added yet. Edit PROJECTS in js/script.js.">GitHub</button>`}
          ${p.demo
            ? `<a class="btn btn-primary btn-sm" href="${escapeHTML(p.demo)}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>`
            : `<button class="btn btn-ghost btn-sm" type="button" data-missing="Live demo not available yet. Add the link in PROJECTS in js/script.js.">Live Demo</button>`}
        </div>
      </div>
    </article>`).join('');
  observeReveals();
}

function initProjects() {
  renderProjects();
  $('#proj-tabs').addEventListener('click', e => {
    const tab = e.target.closest('.tab');
    if (!tab) return;
    activeProjectType = tab.dataset.type;
    renderProjects();
  });
}

/* ---------- Certifications ---------- */
function initCertificates() {
  $('#cert-grid').innerHTML = CERTIFICATES.map((c, i) => `
    <article class="card glow-card cert-card reveal" style="--d:${(i % 3) * 0.08}s">
      <div class="cert-top">
        <span class="cert-icon" aria-hidden="true">${c.icon}</span>
        <span class="badge badge-sample">Sample</span>
      </div>
      <h3>${escapeHTML(c.title)}</h3>
      <p class="cert-org">🏛️ ${escapeHTML(c.org)}</p>
      <p class="cert-date">📅 ${escapeHTML(c.date)}</p>
      <button class="btn btn-outline btn-sm" type="button" data-cert="${i}">View Certificate</button>
    </article>`).join('');

  $('#cert-grid').addEventListener('click', e => {
    const btn = e.target.closest('[data-cert]');
    if (!btn) return;
    const c = CERTIFICATES[btn.dataset.cert];
    openPreview({
      kind: 'Certificate preview',
      title: c.title,
      note: `${c.org} • ${c.date}`,
      image: c.image,
      link: c.link
    });
  });
  observeReveals();
}

/* ---------- Activities timeline ---------- */
function initActivities() {
  $('#act-timeline').innerHTML = ACTIVITIES.map((a, i) => `
    <li class="timeline-item reveal">
      <span class="timeline-dot" aria-hidden="true"></span>
      <div class="card glow-card timeline-card">
        <div class="timeline-top">
          <span class="badge">${a.icon} ${escapeHTML(a.type)}</span>
          <span class="badge badge-sample">Sample</span>
        </div>
        <h3>${escapeHTML(a.title)}</h3>
        <p class="timeline-meta">📅 ${escapeHTML(a.date)}</p>
        <p>${escapeHTML(a.text)}</p>
      </div>
    </li>`).join('');
  observeReveals();
}

/* ---------- Contact form validation ---------- */
function initContactForm() {
  const form = $('#contact-form');
  const status = $('#form-status');

  // Returns an error message, or '' when the field is fine
  function getError(input) {
    const value = input.value.trim();
    switch (input.name) {
      case 'name':
        return value.length < 2 ? 'Please enter your name (at least 2 characters).' : '';
      case 'email':
        if (!value) return 'Please enter your email address.';
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? '' : 'Please enter a valid email, like name@example.com.';
      case 'subject':
        return value.length < 3 ? 'Please enter a subject (at least 3 characters).' : '';
      case 'message':
        return value.length < 10 ? 'Your message should be at least 10 characters.' : '';
      default:
        return '';
    }
  }

  // Shows or clears the error under a field
  function showError(input, message) {
    $('#' + input.id + '-error').textContent = message;
    input.parentElement.classList.toggle('has-error', Boolean(message));
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
  }

  const fields = $$('input, textarea', form);

  // Check each field when the person leaves it, and re-check while fixing an error
  fields.forEach(input => {
    input.addEventListener('blur', () => showError(input, getError(input)));
    input.addEventListener('input', () => {
      if (input.parentElement.classList.contains('has-error')) showError(input, getError(input));
    });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    status.className = 'form-status';
    status.textContent = '';

    let firstBad = null;
    fields.forEach(input => {
      const message = getError(input);
      showError(input, message);
      if (message && !firstBad) firstBad = input;
    });
    if (firstBad) { firstBad.focus(); return; }

    // There is no backend, so we open the visitor's email app with the message ready to send.
    const body = `${$('#cf-message').value.trim()}\n\n— ${$('#cf-name').value.trim()} (${$('#cf-email').value.trim()})`;
    window.location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent($('#cf-subject').value.trim())}&body=${encodeURIComponent(body)}`;

    status.classList.add('ok');
    status.textContent = '✔ Looks good! Your email app should open — press Send there to deliver the message.';
    form.reset();
  });
}


/* =====================================================================
   PART 5 – START EVERYTHING
   ===================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initProfileLinks();
  initReveal();            // must run before the render functions below
  initNavigation();
  initBackToTop();
  initTyping();
  initCardGlow();
  initModal();
  initMissingLinks();

  initSkills();
  initAchievements();
  initProjects();
  initCertificates();
  initActivities();
  initContactForm();
});
