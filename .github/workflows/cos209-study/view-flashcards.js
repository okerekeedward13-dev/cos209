/* ==========================================================================
   COS 209 Study App — Flashcards view
   One card at a time, click to flip, graded "I know it" / "Still learning".
   Progress lives in localStorage so it survives a refresh.
   ========================================================================== */
'use strict';

const fcFilter = { topic: 'all', mode: 'all' };   /* mode: 'all' | 'missed' | 'new' */
let fcOrder = [];
let fcIndex = 0;
let fcFlipped = false;

function fcDeck() {
  let list = M.cards.slice();
  if (fcFilter.topic !== 'all') list = list.filter(c => c.topic === fcFilter.topic);
  if (fcFilter.mode === 'missed') list = list.filter(c => STATE.cards[c.id] === 'learn');
  if (fcFilter.mode === 'new') list = list.filter(c => !STATE.cards[c.id]);
  return list;
}

function fcStats() {
  const know = M.cards.filter(c => STATE.cards[c.id] === 'know').length;
  const learn = M.cards.filter(c => STATE.cards[c.id] === 'learn').length;
  return { know: know, learn: learn, total: M.cards.length, unseen: M.cards.length - know - learn };
}

function renderFlashcards() {
  const host = $('#view-flashcards');
  const deck = fcDeck();

  if (!fcOrder.length || fcOrder.length !== deck.length) {
    fcOrder = deck.map(c => c.id);
    fcIndex = 0;
  }

  const s = fcStats();

  host.innerHTML = `
    <div class="view-head">
      <span class="eyebrow">Flashcards</span>
      <h1>Key terms, definitions and comparisons</h1>
      <p>Tap a card to flip it. Mark yourself <b>I know it</b> or <b>Still learning</b> — your progress is
      saved in this browser, so you can come back to just the ones you missed.</p>
    </div>

    <div class="toolbar">
      <div class="grow">
        <label class="sr-only" for="fcTopic">Filter by topic</label>
        <select class="field" id="fcTopic"></select>
      </div>
      <select class="field" id="fcMode" aria-label="Card selection">
        <option value="all">All cards</option>
        <option value="missed">Only the ones I missed</option>
        <option value="new">Only unseen cards</option>
      </select>
      <button class="btn" id="fcShuffle" type="button">Shuffle</button>
      <button class="btn" id="fcPrev" type="button">Previous</button>
      <button class="btn" id="fcNext" type="button">Next</button>
    </div>

    <div class="fc-stats">
      <span class="fc-stat know"><b>${s.know}</b> known</span>
      <span class="fc-stat learn"><b>${s.learn}</b> still learning</span>
      <span class="fc-stat"><b>${s.unseen}</b> unseen</span>
      <span class="fc-stat">of <b>${s.total}</b> cards</span>
      <div class="progress-bar" style="margin-left:auto"><div class="progress-fill" id="fcProgress" style="width:0%"></div></div>
    </div>

    <div class="fc-stage" id="fcStage"></div>
    <div class="fc-actions">
      <button class="btn learn" id="fcLearn" type="button">Still learning</button>
      <button class="btn know" id="fcKnow" type="button">I know it</button>
    </div>`;

  $('#fcTopic').innerHTML = `<option value="all">All topics</option>` + M.topics.map(t =>
    `<option value="${esc(t.id)}">${esc(t.title)}</option>`).join('');
  $('#fcTopic').value = fcFilter.topic;
  $('#fcMode').value = fcFilter.mode;

  $('#fcTopic').addEventListener('change', (e) => {
    fcFilter.topic = e.target.value; fcOrder = []; fcIndex = 0; fcFlipped = false; renderFlashcards();
  });
  $('#fcMode').addEventListener('change', (e) => {
    fcFilter.mode = e.target.value; fcOrder = []; fcIndex = 0; fcFlipped = false; renderFlashcards();
  });
  $('#fcShuffle').addEventListener('click', () => {
    fcOrder = shuffle(fcDeck().map(c => c.id));
    fcIndex = 0; fcFlipped = false; drawCard(); toast('Deck shuffled');
  });
  $('#fcPrev').addEventListener('click', () => step(-1));
  $('#fcNext').addEventListener('click', () => step(1));
  $('#fcKnow').addEventListener('click', () => mark('know'));
  $('#fcLearn').addEventListener('click', () => mark('learn'));

  drawCard();
}

function step(dir) {
  const deck = fcDeck();
  if (!deck.length) return;
  fcIndex = (fcIndex + dir + deck.length) % deck.length;
  fcFlipped = false;
  drawCard();
}

function currentCard() {
  const deck = fcDeck();
  if (!deck.length) return null;
  if (fcIndex >= deck.length) fcIndex = deck.length - 1;
  if (fcIndex < 0) fcIndex = 0;
  return deck[fcIndex];
}

function mark(verdict) {
  const c = currentCard();
  if (!c) return;
  STATE.cards[c.id] = verdict;
  saveState();
  toast(verdict === 'know' ? 'Marked as known' : 'Added to review');
  renderFlashcards();
}

function drawCard() {
  const stage = $('#fcStage');
  const deck = fcDeck();
  const c = currentCard();

  if (!c) {
    stage.innerHTML = `<div class="empty"><h3>No cards here</h3>
      <p>${fcFilter.mode === 'missed' ? 'You have not marked any cards as "Still learning".' : 'Try a different filter.'}</p></div>`;
    return;
  }

  const state = STATE.cards[c.id];
  const stateLabel = state === 'know' ? 'Known' : state === 'learn' ? 'Still learning' : 'Not seen yet';

  stage.innerHTML = `
    <div class="fc-card ${fcFlipped ? 'flipped' : ''}" id="fcCard" role="button" tabindex="0"
         aria-label="Flashcard. Press Enter or Space to flip.">
      <div class="fc-face fc-front">
        <span class="fc-tag">${esc(c.tag || 'concept')} · ${esc(topicTitle(c.topic))}</span>
        <h3>${md(c.front)}</h3>
        <span class="fc-hint">Tap to reveal</span>
      </div>
      <div class="fc-face fc-back">
        <span class="fc-tag">${esc(stateLabel)}</span>
        <div class="fc-body">${md(c.back)}</div>
        <span class="fc-hint">Tap to flip back</span>
      </div>
    </div>`;

  const card = $('#fcCard');
  const flip = () => { fcFlipped = !fcFlipped; card.classList.toggle('flipped', fcFlipped); };
  card.addEventListener('click', flip);
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); }
  });

  const s = fcStats();
  const bar = $('#fcProgress');
  if (bar) bar.style.width = (s.total ? ((s.know + s.learn) / s.total * 100) : 0) + '%';
  const counter = document.getElementById('fcCounter');
  if (counter) counter.textContent = `Card ${fcIndex + 1} of ${deck.length}`;
}

/* ---------------------------------------------- deep link from summary -- */
window.openCardsFor = function (topicId) {
  fcFilter.topic = topicId;
  fcFilter.mode = 'all';
  fcOrder = [];
  fcIndex = 0;
  fcFlipped = false;
  setView('flashcards');
};
