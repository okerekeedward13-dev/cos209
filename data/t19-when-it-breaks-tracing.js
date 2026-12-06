/* Topic: the "When it breaks" symptom table and the Lab — trace the request.
   Source: Deep Dive (One Request End to End · POST /api/listings) slides 12-14. */
(function () {
  const M = window.COS209;

  M.topics.push({
    id: 'when-it-breaks-tracing',
    part: 'E',
    order: 190,
    title: 'When It Breaks — Symptoms, Causes and Tracing',
    deck: 'Deep Dive',
    slides: '12-14',
    icon: '🩺',
    summary: [
      `**Read the symptom, find the layer.** The debug table is the fastest thing on this deck and it is pure exam material: **req.body is undefined → express.json() missing or placed after routes → Lead. 404 Route not found → wrong mount path or typo in the URL → Lead. 400 on a valid listing → price sent as a string, not a number → Dev B. 500 and no document → wrong key path or Firestore not created → Dev A. Request hangs forever → no res.json() and no next() → Dev B.**`,
      `The **Lab: trace the request**. Each developer adds **one log line**. The Lead logs the method and URL before the routes (and calls \`next()\`); Dev B logs what the validator received, then that the controller ran; Dev A logs that the model saved the document and prints the ID.`,
      `The **expected output** is four lines in this order: \`POST /api/listings\`, \`validate: { title: 'Jollof rice', price: 1500, category: 'food' }\`, \`controller: create\`, \`model: saved 7xQ2kLm9PaZ1\`. The rule that makes it diagnostic: **if a line is missing, the request stopped in the layer before it.** Remove one layer's log and say what breaks; Dev C pastes the terminal output into the PR.`
    ],
    bullets: [
      `**Read the symptom, find the layer.**`,
      `**req.body is undefined → express.json() missing or placed after routes → Lead.**`,
      `**404 Route not found → wrong mount path or typo in the URL → Lead.**`,
      `**400 on a valid listing → price sent as a string, not a number → Dev B.**`,
      `**500 and no document → wrong key path or Firestore not created → Dev A.**`,
      `**Request hangs forever → no res.json() and no next() → Dev B.**`,
      `**Lab: trace the request — each developer adds one log line.**`,
      `Lead, in \`app.js\` **before the routes**: \`app.use((req, res, next) => { console.log(req.method, req.originalUrl); next(); });\` — runs for every request before any route; it prints the method and URL, then \`next()\` lets the request continue. **Forgetting next() makes requests hang.**`,
      `Dev B, in \`validate.js\`, first line: \`console.log('validate:', req.body);\` — shows what the validator received, so you can see whether req.body was parsed.`,
      `Dev B, in the controller, first line: \`console.log('controller: create');\` — proves the controller ran, which means validation passed.`,
      `Dev A, in the model, after \`add()\`: \`console.log('model: saved', ref.id);\` — proves Firestore saved the document and prints the ID, which should match the console.`,
      `Expected output — **four lines in this order**: \`POST /api/listings\`, \`validate: { title: 'Jollof rice', price: 1500, category: 'food' }\`, \`controller: create\`, \`model: saved 7xQ2kLm9PaZ1\`.`,
      `**If a line is missing, the request stopped in the layer before it.**`,
      `**Remove one layer's log and say what breaks.** Dev C pastes the terminal output into the PR.`
    ],
    keyTerms: [
      { term: 'Trace the request', def: 'Adding one log line per layer so the terminal output shows exactly how far a request got.' },
      { term: 'next()', def: 'The call that lets a request continue to the next middleware or route. Forgetting it makes requests hang.' },
      { term: 'Original URL', def: 'req.originalUrl — the full URL the client asked for, logged by the Lead’s middleware.' }
    ],
    table: {
      head: ['Symptom', 'Likely cause', 'Owner'],
      rows: [
        ['req.body is undefined', 'express.json() missing or placed after routes', 'Lead'],
        ['404 Route not found', 'Wrong mount path or typo in the URL', 'Lead'],
        ['400 on a valid listing', 'Price sent as a string, not a number', 'Dev B'],
        ['500 and no document', 'Wrong key path or Firestore not created', 'Dev A'],
        ['Request hangs forever', 'No res.json() and no next()', 'Dev B']
      ]
    },
    code: {
      lang: 'javascript',
      label: 'The four log lines',
      code: '// Lead, app.js, before the routes\napp.use((req, res, next) => {\n  console.log(req.method, req.originalUrl);\n  next();\n});\n// Dev B: validate.js, first line\nconsole.log(\'validate:\', req.body);\n// Dev B: controller, first line\nconsole.log(\'controller: create\');\n// Dev A: model, after add()\nconsole.log(\'model: saved\', ref.id);'
    },
    diagram: {
      title: 'Expected output — four lines, in order',
      type: 'flow',
      items: [
        'POST /api/listings',
        'validate: { title: \'Jollof rice\', price: 1500, category: \'food\' }',
        'controller: create',
        'model: saved 7xQ2kLm9PaZ1'
      ],
      caption: 'If a line is missing, the request stopped in the layer before it. Dev C pastes the terminal output into the PR.'
    },
    quick: [
      `**Read the symptom, find the layer.**`,
      `**req.body undefined → express.json() missing or placed after routes → Lead.**`,
      `**404 Route not found → wrong mount path or typo in the URL → Lead.**`,
      `**400 on a valid listing → price sent as a string, not a number → Dev B.**`,
      `**500 and no document → wrong key path or Firestore not created → Dev A.**`,
      `**Request hangs forever → no res.json() and no next() → Dev B.**`,
      `One log line per layer: Lead logs **method + originalUrl before the routes and calls next()**; Dev B logs **validate: + req.body** then **controller: create**; Dev A logs **model: saved + ref.id** after \`add()\`.`,
      `**Forgetting next() makes requests hang.**`,
      `Expected output, four lines in order: **POST /api/listings** → **validate: { title: 'Jollof rice', price: 1500, category: 'food' }** → **controller: create** → **model: saved 7xQ2kLm9PaZ1**.`,
      `**If a line is missing, the request stopped in the layer before it.**`
    ],
    src: 'Deep Dive: One Request End to End · POST /api/listings · slides 12-14'
  });

  M.questions.push(
    {
      id: 'wb-q1', topic: 'when-it-breaks-tracing', type: 'mcq', likelihood: 'High',
      q: 'A request hangs forever and never returns. What is the likely cause and who owns it?',
      options: [
        'Wrong mount path or typo in the URL — Lead',
        'No res.json() and no next() — Dev B',
        'Wrong key path or Firestore not created — Dev A',
        'Price sent as a string, not a number — Dev B'
      ],
      answer: 1,
      explain: `**Request hangs forever → no res.json() and no next() → Dev B.** Forgetting \`next()\` in middleware makes requests hang.`,
      ref: 'Deep Dive · slide 12'
    },
    {
      id: 'wb-q2', topic: 'when-it-breaks-tracing', type: 'mcq', likelihood: 'High',
      q: 'req.body is undefined in the controller. What should you check first?',
      options: [
        'Whether Firestore was created',
        'Whether express.json() is missing or placed after the routes',
        'Whether the price is a string',
        'Whether the ID is correct'
      ],
      answer: 1,
      explain: `**req.body is undefined → express.json() missing or placed after routes → Lead.** The body parser must be mounted before the routes that need it.`,
      ref: 'Deep Dive · slide 12'
    },
    {
      id: 'wb-q3', topic: 'when-it-breaks-tracing', type: 'mcq', likelihood: 'High',
      q: 'A perfectly valid listing comes back as 400. What is the likely cause?',
      options: [
        'Price sent as a string, not a number',
        'Wrong mount path',
        'Firestore not created',
        'The route was not mounted'
      ],
      answer: 0,
      explain: `**400 on a valid listing → price sent as a string, not a number → Dev B.**`,
      ref: 'Deep Dive · slide 12'
    },
    {
      id: 'wb-q4', topic: 'when-it-breaks-tracing', type: 'mcq', likelihood: 'High',
      q: 'In the expected trace output, which line comes third?',
      options: [
        'POST /api/listings',
        'validate: { title: ... }',
        'controller: create',
        'model: saved 7xQ2kLm9PaZ1'
      ],
      answer: 2,
      explain: `The four lines in order: **POST /api/listings**, **validate: {...}**, **controller: create**, **model: saved 7xQ2kLm9PaZ1**.`,
      ref: 'Deep Dive · slide 14'
    },
    {
      id: 'wb-q5', topic: 'when-it-breaks-tracing', type: 'mcq', likelihood: 'Medium',
      q: 'What does the Lead\'s log line print?',
      options: [
        'The request body',
        'The method and the original URL',
        'The Firestore document ID',
        'The controller name'
      ],
      answer: 1,
      explain: `\`console.log(req.method, req.originalUrl);\` — it prints the method and URL, then \`next()\` lets the request continue.`,
      ref: 'Deep Dive · slide 13'
    },
    {
      id: 'wb-q6', topic: 'when-it-breaks-tracing', type: 'mcq', likelihood: 'Medium',
      q: 'Who owns a 500 with no document written?',
      options: ['The Lead', 'Dev A', 'Dev B', 'Dev C'],
      answer: 1,
      explain: `**500 and no document → wrong key path or Firestore not created → Dev A**, who owns the model and Firestore.`,
      ref: 'Deep Dive · slide 12'
    },
    {
      id: 'wb-q7', topic: 'when-it-breaks-tracing', type: 'tf', likelihood: 'High',
      q: 'If one of the four expected log lines is missing, the request stopped in the layer before it.',
      options: ['True', 'False'],
      answer: 0,
      explain: `True. That is exactly the diagnostic rule on slide 14.`,
      ref: 'Deep Dive · slide 14'
    },
    {
      id: 'wb-q8', topic: 'when-it-breaks-tracing', type: 'tf', likelihood: 'High',
      q: 'Forgetting next() in the logging middleware makes requests hang.',
      options: ['True', 'False'],
      answer: 0,
      explain: `True. The Lead's middleware must call \`next()\` so the request continues to the routes.`,
      ref: 'Deep Dive · slide 13'
    },
    {
      id: 'wb-q9', topic: 'when-it-breaks-tracing', type: 'tf', likelihood: 'Medium',
      q: 'A 404 with "Route not found" is usually a wrong mount path or a typo in the URL.',
      options: ['True', 'False'],
      answer: 0,
      explain: `True — and it is owned by the **Lead**, who owns the mount in app.js and the routes.`,
      ref: 'Deep Dive · slide 12'
    },
    {
      id: 'wb-q10', topic: 'when-it-breaks-tracing', type: 'tf', likelihood: 'Medium',
      q: 'The Dev A log line prints the Firestore document ID, which should match the console.',
      options: ['True', 'False'],
      answer: 0,
      explain: `True. \`console.log('model: saved', ref.id);\` — it proves Firestore saved the document and prints the ID, which should match the console.`,
      ref: 'Deep Dive · slide 13'
    },
    {
      id: 'wb-q11', topic: 'when-it-breaks-tracing', type: 'fill', likelihood: 'High',
      q: 'In the Lead\'s middleware, the call that lets the request continue is ______().',
      answer: 'next',
      accept: ['next'],
      explain: `**Forgetting next() makes requests hang.** The middleware prints the method and URL, then \`next()\` lets the request continue.`,
      ref: 'Deep Dive · slide 13'
    },
    {
      id: 'wb-q12', topic: 'when-it-breaks-tracing', type: 'fill', likelihood: 'Medium',
      q: 'The Dev A log line prints "model: saved" followed by ______.id.',
      answer: 'ref',
      accept: ['ref'],
      explain: `\`console.log('model: saved', ref.id);\` — Dev A logs this in the model, after \`add()\`.`,
      ref: 'Deep Dive · slide 13'
    },
    {
      id: 'wb-q13', topic: 'when-it-breaks-tracing', type: 'short', likelihood: 'High',
      q: 'Given the symptom "req.body is undefined", what is the likely cause, who owns it, and how do you fix it?',
      answer: 'express.json() is missing, or it was placed after the routes. The Lead owns it. The fix is to mount the JSON body parser in app.js before the route handlers, so the body is parsed before any controller runs.',
      accept: [
        'express.json is missing or mounted after the routes; the lead owns it; mount the body parser before the routes',
        'the json body parser was missing or placed after the routes, owned by the lead, so move it before the route handlers'
      ],
      explain: `Slide 12 gives the cause and owner; the fix follows from how Express middleware order works.`,
      ref: 'Deep Dive · slide 12'
    },
    {
      id: 'wb-q14', topic: 'when-it-breaks-tracing', type: 'short', likelihood: 'High',
      q: 'Describe the lab: which log line does each developer add, and what does each one prove?',
      answer: 'The Lead adds a middleware in app.js before the routes that prints the method and original URL and calls next(), proving the request reached the server and showing which URL was called. Dev B adds console.log(\'validate:\', req.body) as the first line of validate.js, showing what the validator received and whether req.body was parsed, and console.log(\'controller: create\') as the first line of the controller, proving validation passed. Dev A adds console.log(\'model: saved\', ref.id) in the model after add(), proving Firestore saved the document and printing the ID.',
      accept: [
        'lead logs method and url before the routes and calls next; dev b logs the body the validator received and that the controller ran; dev a logs the saved document id after add',
        'each developer adds one line: lead logs request method and url, dev b logs validate body then controller create, dev a logs model saved with the id'
      ],
      explain: `Slide 13 gives the code and the "why each line" explanation for all four.`,
      ref: 'Deep Dive · slide 13'
    },
    {
      id: 'wb-q15', topic: 'when-it-breaks-tracing', type: 'short', likelihood: 'Medium',
      q: 'What are the four expected lines of terminal output, and what does a missing line tell you?',
      answer: 'POST /api/listings, then validate: { title: \'Jollof rice\', price: 1500, category: \'food\' }, then controller: create, then model: saved 7xQ2kLm9PaZ1. If a line is missing, the request stopped in the layer before it — so a missing "controller: create" means validation rejected it, and a missing "model: saved" means it never reached the database.',
      accept: [
        'post api listings, validate with the jollof rice body, controller create, model saved with the id; a missing line means the request stopped in the layer before it',
        'the four lines are the request line, the validate line, the controller line and the model saved line; a missing line shows where the request stopped'
      ],
      explain: `Slide 14 is the expected output plus the diagnostic rule.`,
      ref: 'Deep Dive · slide 14'
    }
  );

  M.cards.push(
    { id: 'wb-c1', topic: 'when-it-breaks-tracing', front: 'How do you debug a request?', back: 'Read the symptom, find the layer.', tag: 'concept' },
    { id: 'wb-c2', topic: 'when-it-breaks-tracing', front: 'req.body is undefined — cause and owner?', back: 'express.json() missing or placed after the routes — Lead.', tag: 'term' },
    { id: 'wb-c3', topic: 'when-it-breaks-tracing', front: '404 Route not found — cause and owner?', back: 'Wrong mount path or typo in the URL — Lead.', tag: 'term' },
    { id: 'wb-c4', topic: 'when-it-breaks-tracing', front: '400 on a valid listing — cause and owner?', back: 'Price sent as a string, not a number — Dev B.', tag: 'term' },
    { id: 'wb-c5', topic: 'when-it-breaks-tracing', front: '500 and no document — cause and owner?', back: 'Wrong key path or Firestore not created — Dev A.', tag: 'term' },
    { id: 'wb-c6', topic: 'when-it-breaks-tracing', front: 'Request hangs forever — cause and owner?', back: 'No res.json() and no next() — Dev B.', tag: 'term' },
    { id: 'wb-c7', topic: 'when-it-breaks-tracing', front: 'What log line does the Lead add, and where?', back: 'In app.js, before the routes: app.use((req, res, next) => { console.log(req.method, req.originalUrl); next(); }); — it runs for every request before any route.', tag: 'term' },
    { id: 'wb-c8', topic: 'when-it-breaks-tracing', front: 'What log line does Dev B add to validate.js?', back: "console.log('validate:', req.body); — it shows what the validator received, so you can see whether req.body was parsed.", tag: 'term' },
    { id: 'wb-c9', topic: 'when-it-breaks-tracing', front: 'What log line does Dev B add to the controller?', back: "console.log('controller: create'); — it proves the controller ran, which means validation passed.", tag: 'term' },
    { id: 'wb-c10', topic: 'when-it-breaks-tracing', front: 'What log line does Dev A add, and where?', back: 'In the model, after add(): console.log(\'model: saved\', ref.id); — it proves Firestore saved the document and prints the ID.', tag: 'term' },
    { id: 'wb-c11', topic: 'when-it-breaks-tracing', front: 'Why must the Lead\'s middleware call next()?', back: 'It lets the request continue to the routes. Forgetting next() makes requests hang.', tag: 'concept' },
    { id: 'wb-c12', topic: 'when-it-breaks-tracing', front: 'Write the four expected terminal lines.', back: "POST /api/listings\nvalidate: { title: 'Jollof rice', price: 1500, category: 'food' }\ncontroller: create\nmodel: saved 7xQ2kLm9PaZ1", tag: 'term' },
    { id: 'wb-c13', topic: 'when-it-breaks-tracing', front: 'What does a missing log line tell you?', back: 'The request stopped in the layer before it.', tag: 'concept' },
    { id: 'wb-c14', topic: 'when-it-breaks-tracing', front: 'What does Dev C do with the terminal output?', back: 'Pastes it into the PR.', tag: 'term' },
    { id: 'wb-c15', topic: 'when-it-breaks-tracing', front: 'What is the second part of the lab task?', back: 'Remove one layer\'s log and say what breaks.', tag: 'term' }
  );
})();
