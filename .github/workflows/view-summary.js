/* ==========================================================================
   COS 209 Study App — Summary view
   Renders the topic-by-topic digest of the course decks, with a per-topic
   "quick revision" panel and a jump into the questions / flashcards for it.
   ========================================================================== */
'use strict';

/* Topic ids the reader has switched to quick-only on their own. */
const localQuick = new Set();

function renderSummary() {
  const host = $('#view-summary');
  if (!M.topics.length) {
    host.innerHTML = '<div class="empty"><h3>No content loaded</h3><p>The data files in <code>data/</code> did not load.</p></div>';
    return;
  }

  const deckNote = 'Every point below comes from the BU-209 course decks: ' +
    'Week 4 (Stakeholder Meeting & PRD), Week 5 (Campus Connect Architecture), ' +
    'Backend Development Basics, the Express + Firebase + MVC team practical, ' +
    'and the POST /api/listings deep dive.';

  let html = `
    <div class="view-head">
      <span class="eyebrow">Summary</span>
      <h1>The whole course, topic by topic</h1>
      <p>${esc(deckNote)}</p>
    </div>
    <div class="note">
      <span>◎</span>
      <span><b>Exam tip:</b> use <b>Quick revision mode</b> in the sidebar to hide every topic down to its
      must-know list. Each topic also has its own quick-revision button.</span>
    </div>
    <div class="note flag">
      <span>⚑</span>
      <span><b>Flagged in the source — read this before you answer.</b> The decks use the name
      <b>CampusConnect</b> for <b>two different projects</b>. <b>Backend Development Basics</b> describes
      <b>CampusConnect</b> as an app <b>linking students with businesses on campus</b> (shops, food
      vendors, a tailor) — Ada, Tunde and the admin, a tailor near a hostel. <b>Week 4, Week 5 and the
      team practical</b> describe <b>Campus Connect</b> as a <b>student-to-student marketplace</b> for
      buying and selling textbooks, clothes, gadgets and food, with listings, search and messaging
      (Ada, Tunde and the Administrator again, but with listings and prices). The decks never say whether
      these are one project renamed, two projects, or a teaching simplification. <b>Both versions are
      reproduced here exactly as each deck states them, and the topic headings say which is which — so
      quote the one your question is drawn from.</b></span>
    </div>
    <div class="note flag">
      <span>⚑</span>
      <span><b>One more flag.</b> There is <b>no PDF</b> in the course folder — the source material is
      <b>five PowerPoint decks (79 slides)</b>, and everything in this app comes from them, including
      the speaker notes. The Backend Basics notes cite a <b>"popular backend technologies list"</b> as a
      source for the take-home; that list is <b>not a separate file</b> — it is printed on slide 14 of
      the deck itself, and that is the version reproduced in the take-home topic.</span>
    </div>`;

  M.topics.forEach(t => { html += topicHtml(t); });

  html += `<div class="foot-note">Source: BU-209 Backend Engineering course decks. Slide references are shown on every topic.</div>`;
  host.innerHTML = html;

  wireSummary();
  applyQuickVisibility();
  observeTopics();
}

/* --------------------------------------------------------- topic markup -- */
function topicHtml(t) {
  const src = t.src ? esc(t.src) : '';
  let body = '';

  if (t.summary && t.summary.length) {
    body += `<div class="prose">${t.summary.map(p => `<p>${md(p)}</p>`).join('')}</div>`;
  }

  if (t.bullets && t.bullets.length) {
    body += `<div class="prose"><ul>${t.bullets.map(b => `<li>${md(b)}</li>`).join('')}</ul></div>`;
  }

  if (t.keyTerms && t.keyTerms.length) {
    body += `<dl class="terms">${t.keyTerms.map(k =>
      `<div class="term"><dt>${md(k.term)}</dt><dd>${md(k.def)}</dd></div>`).join('')}</dl>`;
  }

  [t.table, t.table2].filter(Boolean).forEach(tb => {
    body += `<div class="table-wrap"><table>
      <thead><tr>${tb.head.map(h => `<th>${md(h)}</th>`).join('')}</tr></thead>
      <tbody>${tb.rows.map(r => `<tr>${r.map(c => `<td>${md(c)}</td>`).join('')}</tr>`).join('')}</tbody>
    </table></div>`;
  });

  if (t.code) {
    body += `<div class="code-block">
      <div class="code-label"><span>${esc(t.code.label || 'Code')}</span><span>${esc(t.code.lang || 'text')}</span></div>
      <pre><code>${highlight(t.code.code, t.code.lang)}</code></pre>
    </div>`;
  }

  if (t.diagram) {
    const d = t.diagram;
    let inner;
    if (d.type === 'grid') {
      inner = `<div class="grid-cards">${(d.items || []).map(i =>
        `<div class="grid-card">${md(i)}</div>`).join('')}</div>`;
    } else {
      const nodes = (d.items || []).map(i => `<div class="flow-node">${md(i)}</div>`).join('<div class="flow-arrow" aria-hidden="true">→</div>');
      inner = `<div class="flow">${nodes}</div>`;
    }
    body += `<div class="diagram">
      <div class="diagram-title">${esc(d.title || 'Diagram')}</div>
      ${inner}
      ${d.caption ? `<div class="diagram-caption">${md(d.caption)}</div>` : ''}
    </div>`;
  }

  const quick = (t.quick && t.quick.length) ? `
    <div class="quick-panel" data-quick-panel="${esc(t.id)}" hidden>
      <h3>Quick revision</h3>
      <ul>${t.quick.map(q => `<li>${md(q)}</li>`).join('')}</ul>
    </div>` : '';

  return `
  <article class="topic" id="topic-${esc(t.id)}" data-topic="${esc(t.id)}">
    <div class="topic-head">
      <div class="topic-glyph" aria-hidden="true">${t.icon || '◆'}</div>
      <div>
        <h2>${esc(t.title)}</h2>
        <div class="topic-meta">
          <span class="chip plum">${esc(t.deck || '')}</span>
          ${t.slides ? `<span class="chip">Slides ${esc(t.slides)}</span>` : ''}
          ${t.part && PARTS[t.part] ? `<span class="chip accent">${esc(PARTS[t.part].title)}</span>` : ''}
        </div>
      </div>
    </div>

    ${(t.quick && t.quick.length) ? `<button class="quick-toggle" type="button" data-quick-toggle="${esc(t.id)}" aria-pressed="false">Quick revision only</button>` : ''}

    ${t.note ? `<div class="note flag inline"><span>⚑</span><span>${md(t.note)}</span></div>` : ''}

    <div class="topic-body" data-full-body="${esc(t.id)}" ${t.quick && t.quick.length ? 'style="margin-top:14px"' : ''}>
      ${body}
    </div>

    ${quick}

    <div class="topic-foot">
      <span>Source: ${src}</span>
      <span>
        <button class="btn ghost" type="button" data-to-questions="${esc(t.id)}">Practice questions</button>
        <button class="btn ghost" type="button" data-to-cards="${esc(t.id)}">Flashcards</button>
      </span>
    </div>
  </article>`;
}

/* ------------------------------------------------------------- wiring -- */
function wireSummary() {
  $$('[data-quick-toggle]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-quick-toggle');
      if (localQuick.has(id)) localQuick.delete(id); else localQuick.add(id);
      applyQuickVisibility();
    });
  });

  $$('[data-to-questions]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (window.openQuestionsFor) window.openQuestionsFor(btn.getAttribute('data-to-questions'));
    });
  });

  $$('[data-to-cards]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (window.openCardsFor) window.openCardsFor(btn.getAttribute('data-to-cards'));
    });
  });
}

function applyQuickVisibility() {
  $$('[data-full-body]').forEach(el => {
    const id = el.getAttribute('data-full-body');
    el.hidden = STATE.quick || localQuick.has(id);
  });
  $$('[data-quick-panel]').forEach(el => {
    const id = el.getAttribute('data-quick-panel');
    el.hidden = !(STATE.quick || localQuick.has(id));
  });
  $$('[data-quick-toggle]').forEach(btn => {
    const id = btn.getAttribute('data-quick-toggle');
    const on = STATE.quick || localQuick.has(id);
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    btn.textContent = on ? 'Show full summary' : 'Quick revision only';
  });
}
window.applyQuickVisibility = applyQuickVisibility;

/* --------------------------------------------------------- scroll spy -- */
let topicObserver;
function observeTopics() {
  if (topicObserver) topicObserver.disconnect();
  const els = $$('.topic');
  if (!els.length || !('IntersectionObserver' in window)) return;
  topicObserver = new IntersectionObserver((entries) => {
    const vis = entries.filter(e => e.isIntersecting)
      .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
    if (vis.length) markRailActive(vis[0].target.getAttribute('data-topic'));
  }, { rootMargin: '-80px 0px -60% 0px', threshold: 0 });
  els.forEach(el => topicObserver.observe(el));
}
