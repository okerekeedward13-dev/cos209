/* ==========================================================================
   COS 209 Study App — core engine
   Data loading, formatting helpers, theme, storage, routing and the topic rail.
   ========================================================================== */
'use strict';

const M = (window.COS209 = window.COS209 || { topics: [], questions: [], cards: [] });
M.topics = M.topics || [];
M.questions = M.questions || [];
M.cards = M.cards || [];

M.topics.sort;   /* sorted in boot(), after the topic files have registered */

const PARTS = {
  A: { title: 'Requirements & Product',  sub: 'Week 4',      hue: 'plum' },
  B: { title: 'Backend Fundamentals',    sub: 'Journey of a request', hue: 'accent' },
  C: { title: 'Architecture & Technology', sub: 'Week 5',    hue: 'plum' },
  D: { title: 'Building the API',        sub: 'Express · Firebase · MVC', hue: 'accent' },
  E: { title: 'End-to-End & Team Practice', sub: 'Deep dive', hue: 'plum' }
};
const PART_ORDER = ['A', 'B', 'C', 'D', 'E'];

/* ------------------------------------------------------------- helpers -- */
const $  = (sel, root) => (root || document).querySelector(sel);
const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

const CH_AMP = String.fromCharCode(38);
const CH_LT  = String.fromCharCode(60);
const CH_GT  = String.fromCharCode(62);
const CH_DQ  = String.fromCharCode(34);
const CH_SQ  = String.fromCharCode(39);

function esc(s) {
  return String(s == null ? '' : s)
    .split(CH_AMP).join(CH_AMP + 'amp;')
    .split(CH_LT).join(CH_AMP + 'lt;')
    .split(CH_GT).join(CH_AMP + 'gt;')
    .split(CH_DQ).join(CH_AMP + 'quot;')
    .split(CH_SQ).join(CH_AMP + '#39;');
}

/* Minimal inline formatter: **bold**, `code`, and plain line breaks. */
function md(text) {
  let out = esc(text == null ? '' : text);
  out = out.replace(/`([^`]+)`/g, '<code>$1</code>');
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/\n/g, '<br>');
  return out;
}

/* Lightweight syntax highlighting for the code samples (js / http / bash). */
const KEYWORDS = /\b(const|let|var|function|return|async|await|try|catch|throw|new|if|else|for|of|in|require|module|exports|export|class|extends|typeof|instanceof|null|undefined|true|false|this)\b/g;

function highlight(code, lang) {
  let s = esc(code);
  if (lang === 'http' || lang === 'text' || lang === 'bash') {
    s = s.replace(/^(GET|POST|PATCH|DELETE|PUT) (\S+)( HTTP\/[\d.]+)?$/gm,
      '<span class="tok-fn">$1</span> <span class="tok-kw">$2</span>$3');
    s = s.replace(/^([A-Za-z-]+): (.+)$/gm, '<span class="tok-kw">$1</span>: <span class="tok-str">$2</span>');
    s = s.replace(/^\$ (.+)$/gm, '<span class="tok-fn">$</span> <span class="tok-kw">$1</span>');
    s = s.replace(/(\/\/[^\n]*)/g, '<span class="tok-com">$1</span>');
    return s;
  }
  s = s.replace(/(\/\/[^\n]*|\/\*[\s\S]*?\*\/)/g, '<span class="tok-com">$1</span>');
  s = s.replace(/('[^'\n]*'|"[^"\n]*"|`[^`\n]*`)/g, '<span class="tok-str">$1</span>');
  s = s.replace(KEYWORDS, '<span class="tok-kw">$1</span>');
  s = s.replace(/\b(\d+(?:\.\d+)?)\b/g, '<span class="tok-num">$1</span>');
  s = s.replace(/([A-Za-z_$][\w$]*)(?=\s*\()/g, '<span class="tok-fn">$1</span>');
  return s;
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function topicById(id) { return M.topics.find(t => t.id === id); }
function topicTitle(id) { const t = topicById(id); return t ? t.title : id; }

/* ------------------------------------------------------------- storage -- */
const KEY = 'cos209.v1';

function loadState() {
  let s = {};
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) s = JSON.parse(raw) || {};
  } catch (e) { s = {}; }
  return {
    theme: s.theme || 'auto',
    quick: !!s.quick,
    cards: s.cards || {},          /* cardId -> 'know' | 'learn' */
    answers: s.answers || {},      /* questionId -> {given, correct} */
    wrongIds: s.wrongIds || [],    /* question ids answered incorrectly */
    view: s.view || 'summary'
  };
}

function saveState() {
  try { localStorage.setItem(KEY, JSON.stringify(STATE)); } catch (e) { /* private mode */ }
}

let STATE = loadState();

/* --------------------------------------------------------------- theme -- */
function applyTheme() {
  const root = document.documentElement;
  if (STATE.theme === 'auto') root.removeAttribute('data-theme');
  else root.setAttribute('data-theme', STATE.theme);
}

function toggleTheme() {
  const isDark = STATE.theme === 'dark' ||
    (STATE.theme === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  STATE.theme = isDark ? 'light' : 'dark';
  applyTheme();
  saveState();
  toast(STATE.theme === 'dark' ? 'Dark mode on' : 'Light mode on');
}

/* --------------------------------------------------------------- toast -- */
let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 1900);
}

/* --------------------------------------------------------------- rail -- */
function buildRail() {
  const body = $('#railBody');
  const groups = new Map();
  M.topics.forEach(t => {
    if (!groups.has(t.part)) groups.set(t.part, []);
    groups.get(t.part).push(t);
  });

  let html = '';
  PART_ORDER.forEach(p => {
    const list = groups.get(p);
    if (!list || !list.length) return;
    const meta = PARTS[p] || { title: p, sub: '' };
    html += `<div class="rail-part">${esc(meta.title)} <span>${esc(meta.sub)}</span></div>`;
    list.forEach(t => {
      html += `<button class="toc-link" type="button" data-topic="${esc(t.id)}">` +
              `<span class="tick"></span><span class="lbl">${esc(t.title)}</span></button>`;
    });
  });
  body.innerHTML = html;

  $$('.toc-link', body).forEach(b => {
    b.addEventListener('click', () => {
      goToTopic(b.dataset.topic);
      closeRail();
    });
  });
}

function markRailActive(id) {
  $$('.toc-link').forEach(b => {
    b.setAttribute('aria-current', b.dataset.topic === id ? 'true' : 'false');
  });
}

/* ------------------------------------------------------------ routing -- */
const VIEWS = ['summary', 'questions', 'flashcards'];

function currentView() {
  const h = (location.hash || '').replace('#', '');
  return VIEWS.indexOf(h) > -1 ? h : (STATE.view || 'summary');
}

function setView(name) {
  if (VIEWS.indexOf(name) === -1) name = 'summary';
  STATE.view = name;
  saveState();
  if (location.hash.replace('#', '') !== name) {
    history.replaceState(null, '', '#' + name);
  }
  VIEWS.forEach(v => {
    const sec = $('#view-' + v);
    if (sec) sec.hidden = (v !== name);
  });
  $$('.tab').forEach(t => t.setAttribute('aria-selected', t.dataset.view === name ? 'true' : 'false'));
  window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  if (name === 'summary')   renderSummary();
  if (name === 'questions') renderQuestions();
  if (name === 'flashcards') renderFlashcards();
}

function goToTopic(id) {
  setView('summary');
  requestAnimationFrame(() => {
    const el = document.getElementById('topic-' + id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      markRailActive(id);
    }
  });
}

/* -------------------------------------------------------------- quick -- */
function setQuick(on) {
  STATE.quick = on;
  saveState();
  const btn = $('#railQuick');
  if (btn) {
    btn.textContent = on ? 'Full summary mode' : 'Quick revision mode';
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
  }
  if (window.applyQuickVisibility) window.applyQuickVisibility();
}

/* --------------------------------------------------------------- rail UI -- */
function openRail() {
  $('#rail').classList.add('open');
  $('#scrim').classList.add('show');
  $('#railToggle').setAttribute('aria-expanded', 'true');
}
function closeRail() {
  $('#rail').classList.remove('open');
  $('#scrim').classList.remove('show');
  $('#railToggle').setAttribute('aria-expanded', 'false');
}

/* --------------------------------------------------------------- boot -- */
function boot() {
  M.topics.sort((a, b) => (a.order || 0) - (b.order || 0));
  M.questions.sort((a, b) => (a.order || 0) - (b.order || 0));
  M.cards.sort((a, b) => (a.order || 0) - (b.order || 0));
  applyTheme();

  $('#themeToggle').addEventListener('click', toggleTheme);
  $('#railToggle').addEventListener('click', () => {
    $('#rail').classList.contains('open') ? closeRail() : openRail();
  });
  $('#scrim').addEventListener('click', closeRail);
  $('#railQuick').addEventListener('click', () => {
    setQuick(!STATE.quick);
    toast(STATE.quick ? 'Quick revision mode on' : 'Full summary mode on');
  });
  $('#railReset').addEventListener('click', () => {
    if (!window.confirm('Clear all flashcard and quiz progress stored in this browser?')) return;
    STATE.cards = {};
    STATE.answers = {};
    STATE.wrongIds = [];
    saveState();
    renderSummary();
    if (currentView() === 'questions') renderQuestions();
    if (currentView() === 'flashcards') renderFlashcards();
    toast('Progress cleared');
  });

  $$('.tab').forEach(t => {
    t.addEventListener('click', () => setView(t.dataset.view));
  });

  window.addEventListener('hashchange', () => setView(currentView()));

  buildRail();
  setQuick(STATE.quick);
  setView(currentView());
}

/* ------------------------------------------------------- data loading -- */
/* Each topic lives in its own file under data/. manifest.js lists them; we
   load them in order so a topic appears the moment its file exists. */
function loadDataFiles() {
  const files = window.COS209_FILES || [];
  let i = 0;
  (function next() {
    if (i >= files.length) { boot(); return; }
    const s = document.createElement('script');
    s.src = 'data/' + files[i++];
    s.onload = next;
    s.onerror = function () {
      console.warn('COS209: could not load ' + this.src);
      next();
    };
    document.head.appendChild(s);
  })();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', loadDataFiles);
} else {
  loadDataFiles();
}
