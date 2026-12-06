/* ==========================================================================
   COS 209 Study App — Pass Questions view
   Practice mode gives instant feedback per question. Quiz mode runs one
   question at a time, optionally timed, and scores the attempt at the end.
   ========================================================================== */
'use strict';

const TYPE_LABEL = {
  mcq: 'Multiple choice', tf: 'True / False', fill: 'Fill in the blank',
  short: 'Short answer', code: 'Code tracing', calc: 'Calculation'
};

const qFilter = { topic: 'all', type: 'all', likelihood: 'all', text: '' };
let qMode = 'practice';                       /* 'practice' | 'quiz' */
let quiz = { list: [], i: 0, picks: {}, timerId: null, deadline: 0, limit: 0, submitted: false };

/* ------------------------------------------------------------- helpers -- */
function matchedQuestions() {
  const t = qFilter.text.trim().toLowerCase();
  return M.questions.filter(q => {
    if (qFilter.topic !== 'all' && q.topic !== qFilter.topic) return false;
    if (qFilter.type !== 'all' && q.type !== qFilter.type) return false;
    if (qFilter.likelihood !== 'all' && q.likelihood !== qFilter.likelihood) return false;
    if (t && (q.q + ' ' + (q.explain || '')).toLowerCase().indexOf(t) === -1) return false;
    return true;
  });
}

function likChip(lik) {
  const cls = lik === 'High' ? 'high' : lik === 'Medium' ? 'medium' : 'low';
  return `<span class="chip ${cls}">${esc(lik || '')}</span>`;
}

function isChoice(q) { return q.type === 'mcq' || q.type === 'tf'; }

/* ----------------------------------------------------------- rendering -- */
function renderQuestions() {
  const host = $('#view-questions');
  const list = matchedQuestions();

  let html = `
    <div class="view-head">
      <span class="eyebrow">Pass Questions</span>
      <h1>Likely exam questions</h1>
      <p>Every question is drawn from the course decks. Each is marked <b>High</b>, <b>Medium</b> or
      <b>Low</b> likelihood, and every explanation points back at the slide it came from.</p>
    </div>

    <div class="toolbar">
      <div class="grow">
        <label class="sr-only" for="qSearch">Search questions</label>
        <input class="field" id="qSearch" type="search" placeholder="Search questions…" value="${esc(qFilter.text)}">
      </div>
      <select class="field" id="qTopic" aria-label="Filter by topic"></select>
      <select class="field" id="qType" aria-label="Filter by question type"></select>
      <select class="field" id="qLik" aria-label="Filter by likelihood"></select>
      <button class="btn" id="qModeBtn" type="button">${qMode === 'quiz' ? 'Switch to practice' : 'Start a timed quiz'}</button>
    </div>

    <div class="toolbar" id="qModeBar" style="${qMode === 'quiz' ? '' : 'display:none'}">
      <span class="timer" id="qTimer" hidden>⏱ <span id="qTimerText">--:--</span></span>
      <div class="progress-bar"><div class="progress-fill" id="qProgress" style="width:0%"></div></div>
      <span class="fc-stat" id="qCounter">Question 0 of 0</span>
      <select class="field" id="qLimit" aria-label="Quiz length in minutes" style="max-width:150px">
        <option value="0">No time limit</option>
        <option value="5">5 minutes</option>
        <option value="10">10 minutes</option>
        <option value="20">20 minutes</option>
      </select>
      <button class="btn" id="qPrev" type="button">Previous</button>
      <button class="btn primary" id="qNext" type="button">Next</button>
      <button class="btn" id="qSubmit" type="button">Finish quiz</button>
    </div>

    <div id="qScore"></div>
    <div id="qList"></div>`;

  host.innerHTML = html;

  /* filter options */
  const topicSel = $('#qTopic');
  topicSel.innerHTML = `<option value="all">All topics</option>` + M.topics.map(t =>
    `<option value="${esc(t.id)}">${esc(t.title)}</option>`).join('');
  topicSel.value = qFilter.topic;

  const typeSel = $('#qType');
  typeSel.innerHTML = `<option value="all">All types</option>` +
    Object.keys(TYPE_LABEL).map(k => `<option value="${k}">${TYPE_LABEL[k]}</option>`).join('');
  typeSel.value = qFilter.type;

  const likSel = $('#qLik');
  likSel.innerHTML = `<option value="all">Any likelihood</option>` +
    ['High', 'Medium', 'Low'].map(k => `<option value="${k}">${k} likelihood</option>`).join('');
  likSel.value = qFilter.likelihood;

  /* listeners */
  topicSel.addEventListener('change', () => { qFilter.topic = topicSel.value; renderQuestions(); });
  typeSel.addEventListener('change', () => { qFilter.type = typeSel.value; renderQuestions(); });
  likSel.addEventListener('change', () => { qFilter.likelihood = likSel.value; renderQuestions(); });
  $('#qSearch').addEventListener('input', (e) => {
    qFilter.text = e.target.value;
    if (qMode === 'practice') renderQuestionList();
    else buildQuiz();
  });
  $('#qModeBtn').addEventListener('click', () => {
    if (qMode === 'practice') { startQuiz(); } else { stopTimer(); qMode = 'practice'; renderQuestions(); }
  });
  $('#qLimit').addEventListener('change', (e) => {
    quiz.limit = parseInt(e.target.value, 10) || 0;
    if (qMode === 'quiz') startTimer();
  });
  $('#qPrev').addEventListener('click', () => { if (quiz.i > 0) { quiz.i--; drawQuizQuestion(); } });
  $('#qNext').addEventListener('click', () => {
    if (quiz.i < quiz.list.length - 1) { quiz.i++; drawQuizQuestion(); }
    else submitQuiz();
  });
  $('#qSubmit').addEventListener('click', submitQuiz);

  if (qMode === 'quiz') {
    $('#qLimit').value = String(quiz.limit || 0);
    if (!quiz.list.length) buildQuiz();
    else drawQuizQuestion();
    if (quiz.limit && !quiz.timerId && !quiz.submitted) startTimer();
  } else {
    renderQuestionList();
  }
}

function renderQuestionList() {
  const host = $('#qList');
  const list = matchedQuestions();
  if (!list.length) {
    host.innerHTML = '<div class="empty"><h3>No questions match</h3><p>Try clearing the filters.</p></div>';
    return;
  }
  host.innerHTML = list.map((q, i) => questionCard(q, i, 'practice')).join('');
  wirePractice(host);
}

function questionCard(q, index, mode) {
  const saved = STATE.answers[q.id];
  const answered = mode === 'practice' && saved;
  const lik = likChip(q.likelihood);

  let body = '';
  if (isChoice(q)) {
    const opts = q.options || [];
    body = `<div class="options">${opts.map((o, oi) => {
      let cls = '';
      if (answered) {
        if (oi === q.answer) cls = ' show-right';
        if (saved.given === oi && oi !== q.answer) cls = ' picked-wrong';
        if (saved.given === oi && oi === q.answer) cls = ' picked-right';
      }
      return `<button class="option ${cls}" type="button" data-qid="${esc(q.id)}" data-opt="${oi}" ${answered ? 'disabled' : ''}>
        <span class="marker">${String.fromCharCode(65 + oi)}</span><span>${md(o)}</span></button>`;
    }).join('')}</div>`;
  } else {
    body = `<div class="typed-answer">
      <input type="text" id="in-${esc(q.id)}" placeholder="Type your answer…" ${answered ? 'disabled' : ''}>
      <button class="btn" type="button" data-check="${esc(q.id)}" ${answered ? 'disabled' : ''}>Check</button>
    </div>`;
  }

  const fb = answered ? feedbackHtml(q, saved) : '';

  return `
  <div class="qcard ${answered ? (saved.correct ? 'correct' : 'wrong') : ''}" id="q-${esc(q.id)}">
    <div class="q-head">
      <span class="q-num">Q${index + 1}</span>
      <span class="chip">${esc(TYPE_LABEL[q.type] || q.type)}</span>
      ${lik}
      <span class="chip">${esc(topicTitle(q.topic))}</span>
    </div>
    <div class="q-text">${md(q.q)}</div>
    ${body}
    ${fb}
    ${q.ref ? `<div class="topic-foot"><span>Source: ${esc(q.ref)}</span></div>` : ''}
  </div>`;
}

function feedbackHtml(q, saved) {
  const cls = saved.correct ? 'ok' : 'no';
  const head = saved.correct
    ? '<b>Correct.</b>'
    : (isChoice(q) ? '<b>Not quite.</b>' : '<b>Here is the answer.</b>');
  let model = '';
  if (!isChoice(q)) {
    const accepts = (q.accept || []).length ? ' <b>Also accepted:</b> ' + md((q.accept || []).join(' · ')) : '';
    model = `<div class="model-answer"><b>Model answer:</b> ${md(q.answer)}${accepts}</div>`;
  }
  return `${model}<div class="feedback ${cls}">${head} ${md(q.explain || '')}
    <span class="src">Source: ${esc(q.ref || '')}</span></div>`;
}

/* -------------------------------------------------------- practice mode -- */
function wirePractice(host) {
  $$('.option', host).forEach(btn => {
    btn.addEventListener('click', () => {
      const qid = btn.getAttribute('data-qid');
      const q = M.questions.find(x => x.id === qid);
      const oi = parseInt(btn.getAttribute('data-opt'), 10);
      const correct = oi === q.answer;
      STATE.answers[qid] = { given: oi, correct: correct };
      if (!correct) { if (STATE.wrongIds.indexOf(qid) === -1) STATE.wrongIds.push(qid); }
      else { STATE.wrongIds = STATE.wrongIds.filter(id => id !== qid); }
      saveState();
      const card = document.getElementById('q-' + qid);
      if (card) {
        card.classList.add(correct ? 'correct' : 'wrong');
        $$('.option', card).forEach(b => {
          const o = parseInt(b.getAttribute('data-opt'), 10);
          b.setAttribute('disabled', 'disabled');
          if (o === q.answer) b.classList.add('show-right');
          if (o === oi && !correct) b.classList.add('picked-wrong');
          if (o === oi && correct) b.classList.add('picked-right');
        });
        const fb = document.createElement('div');
        fb.innerHTML = feedbackHtml(q, STATE.answers[qid]);
        while (fb.firstChild) card.appendChild(fb.firstChild);
      }
    });
  });

  $$('[data-check]', host).forEach(btn => {
    btn.addEventListener('click', () => {
      const qid = btn.getAttribute('data-check');
      const q = M.questions.find(x => x.id === qid);
      const input = document.getElementById('in-' + qid);
      const typed = (input.value || '').trim();
      const norm = s => s.toLowerCase().replace(/[^\w\s]/g, '').replace(/\s+/g, ' ').trim();
      const acceptSet = [q.answer].concat(q.accept || []).map(norm);
      const correct = typed.length > 0 && acceptSet.indexOf(norm(typed)) > -1;

      STATE.answers[qid] = { given: typed, correct: correct };
      if (!correct) { if (STATE.wrongIds.indexOf(qid) === -1) STATE.wrongIds.push(qid); }
      else { STATE.wrongIds = STATE.wrongIds.filter(id => id !== qid); }
      saveState();

      const card = document.getElementById('q-' + qid);
      const fb = document.createElement('div');
      fb.innerHTML = feedbackHtml(q, STATE.answers[qid]);
      while (fb.firstChild) card.appendChild(fb.firstChild);
      btn.setAttribute('disabled', 'disabled');
      input.setAttribute('disabled', 'disabled');
      card.classList.add(correct ? 'correct' : 'wrong');
      if (!correct) {
        toast('Compare your answer with the model answer above');
      }
    });
  });
}

/* ------------------------------------------------------------ quiz mode -- */
function startQuiz() {
  const list = matchedQuestions();
  if (!list.length) { toast('No questions match the current filters'); return; }
  qMode = 'quiz';
  quiz = { list: list, i: 0, picks: {}, timerId: null, deadline: 0, limit: 0, submitted: false };
  renderQuestions();
  toast('Quiz started — ' + list.length + ' questions');
}

function buildQuiz() {
  quiz.list = matchedQuestions();
  if (quiz.i >= quiz.list.length) quiz.i = Math.max(0, quiz.list.length - 1);
  drawQuizQuestion();
}

function stopTimer() {
  if (quiz.timerId) { clearInterval(quiz.timerId); quiz.timerId = null; }
  const t = $('#qTimer');
  if (t) t.hidden = true;
}

function startTimer() {
  stopTimer();
  if (!quiz.limit) return;
  quiz.deadline = Date.now() + quiz.limit * 60000;
  quiz.timerId = setInterval(updateTimer, 500);
  updateTimer();
}

function updateTimer() {
  const box = $('#qTimer');
  if (!box) return;
  if (!quiz.limit) { box.hidden = true; return; }
  const left = Math.max(0, quiz.deadline - Date.now());
  box.hidden = false;
  const m = Math.floor(left / 60000), s = Math.floor((left % 60000) / 1000);
  $('#qTimerText').textContent = m + ':' + String(s).padStart(2, '0');
  box.classList.toggle('low', left < 60000);
  if (left <= 0) { stopTimer(); submitQuiz(); }
}

function drawQuizQuestion() {
  const host = $('#qList');
  const q = quiz.list[quiz.i];
  if (!q) { host.innerHTML = ''; return; }

  const picked = quiz.picks[q.id];
  let body = '';
  if (isChoice(q)) {
    body = `<div class="options">${(q.options || []).map((o, oi) => {
      let cls = '';
      if (picked != null) {
        if (picked === oi) cls = ' picked-right';
      }
      return `<button class="option ${cls}" type="button" data-qpick="${oi}">
        <span class="marker">${String.fromCharCode(65 + oi)}</span><span>${md(o)}</span></button>`;
    }).join('')}</div>`;
  } else {
    body = `<div class="typed-answer">
      <input type="text" id="qpick-in" placeholder="Type your answer…" value="${esc(picked || '')}">
    </div>`;
  }

  host.innerHTML = `
    <div class="qcard">
      <div class="q-head">
        <span class="q-num">Question ${quiz.i + 1}</span>
        <span class="chip">${esc(TYPE_LABEL[q.type] || q.type)}</span>
        ${likChip(q.likelihood)}
      </div>
      <div class="q-text">${md(q.q)}</div>
      ${body}
    </div>`;

  $$('[data-qpick]', host).forEach(btn => {
    btn.addEventListener('click', () => {
      quiz.picks[q.id] = parseInt(btn.getAttribute('data-qpick'), 10);
      drawQuizQuestion();
    });
  });
  const inp = $('#qpick-in');
  if (inp) {
    inp.addEventListener('change', () => { quiz.picks[q.id] = inp.value.trim(); });
    inp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { quiz.picks[q.id] = inp.value.trim(); if (quiz.i < quiz.list.length - 1) { quiz.i++; drawQuizQuestion(); } else submitQuiz(); }
    });
  }

  $('#qCounter').textContent = 'Question ' + (quiz.i + 1) + ' of ' + quiz.list.length;
  $('#qProgress').style.width = ((quiz.i + 1) / quiz.list.length * 100) + '%';
  $('#qPrev').disabled = quiz.i === 0;
  $('#qNext').textContent = quiz.i < quiz.list.length - 1 ? 'Next' : 'Finish quiz';
}

function submitQuiz() {
  if (quiz.submitted) return;
  quiz.submitted = true;
  stopTimer();

  let right = 0, graded = 0;
  quiz.list.forEach(q => {
    const pick = quiz.picks[q.id];
    let ok = false;
    if (isChoice(q)) { graded++; ok = pick === q.answer; }
    else if (pick) {
      const norm = s => s.toLowerCase().replace(/[^\w\s]/g, '').replace(/\s+/g, ' ').trim();
      const acceptSet = [q.answer].concat(q.accept || []).map(norm);
      graded++; ok = acceptSet.indexOf(norm(pick)) > -1;
    }
    if (ok) right++;
    STATE.answers[q.id] = { given: pick, correct: ok };
    if (!ok) { if (STATE.wrongIds.indexOf(q.id) === -1) STATE.wrongIds.push(q.id); }
    else { STATE.wrongIds = STATE.wrongIds.filter(id => id !== q.id); }
  });
  saveState();

  const pct = graded ? Math.round((right / graded) * 100) : 0;
  const missed = quiz.list.filter(q => !(STATE.answers[q.id] || {}).correct);

  $('#qScore').innerHTML = `
    <div class="score-panel">
      <div class="score-figure">${right}<small>/${graded}</small></div>
      <div class="score-detail">
        <h3>${pct}% correct</h3>
        <p>${missed.length ? missed.length + ' question' + (missed.length === 1 ? '' : 's') + ' to revisit.' : 'Perfect score on every question you answered.'}</p>
      </div>
      <div class="score-actions">
        <button class="btn primary" id="qRetryWrong" type="button" ${missed.length ? '' : 'disabled'}>Retry only what I got wrong</button>
        <button class="btn" id="qReviewAll" type="button">Review all answers</button>
      </div>
    </div>`;

  $('#qRetryWrong').addEventListener('click', () => {
    const keep = quiz.list.filter(q => !(STATE.answers[q.id] || {}).correct);
    quiz = { list: keep, i: 0, picks: {}, timerId: null, deadline: 0, limit: 0, submitted: false };
    STATE.answers = {};
    quiz.list.forEach(q => { STATE.answers[q.id] = { given: '', correct: false }; });
    saveState();
    renderQuestions();
    toast('Retrying ' + keep.length + ' question' + (keep.length === 1 ? '' : 's'));
  });
  $('#qReviewAll').addEventListener('click', () => {
    qMode = 'practice';
    renderQuestions();
    toast('Showing every answer with feedback');
  });

  $('#qList').innerHTML = quiz.list.map((q, i) => questionCard(q, i, 'practice')).join('');
  wirePractice($('#qList'));
  $('#qScore').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ---------------------------------------------- deep link from summary -- */
window.openQuestionsFor = function (topicId) {
  qFilter.topic = topicId;
  qFilter.type = 'all';
  qFilter.likelihood = 'all';
  setView('questions');
};
