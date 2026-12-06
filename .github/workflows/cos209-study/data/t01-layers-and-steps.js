/* Topic: Layers and Steps — how one request travels the backend.
   Source: BU-209 Week 5, slides 5-6. */
(function () {
  const M = window.COS209;

  M.topics.push({
    id: 'layers-and-steps',
    part: 'C',
    order: 10,
    title: 'Layers and Steps: One Request, Six Steps',
    deck: 'Week 5',
    slides: '5-6',
    icon: '🧱',
    summary: [
      `A **layer** is a part of the backend with one job. Requests pass through the layers in a fixed order, and layers are the **structure** of the code. A **step** is one thing that happens to a request as it passes through, and steps are **what happens, in order**.`,
      `Campus Connect has five layers, in the order a request travels: **Routes → Middleware → Controller → Model → Database**. The controller appears twice in the journey, because it first receives the request and later sends the reply.`,
      `Ada's power bank is one request with **six steps across five layers**. A price of \`-500\` would be stopped at step 2 with a \`400\`, so the database is never touched.`
    ],
    bullets: [
      `**Layer** = structure (what the code is divided into). **Step** = sequence (what happens, in order).`,
      `The five layers in order: **Routes, Middleware, Controller, Model, Database**.`,
      `Step 1 — Routes: the request is matched to the listing controller.`,
      `Step 2 — Middleware: \`validateListing\` checks title, price and category.`,
      `Step 3 — Controller: receives the valid request and calls the model.`,
      `Step 4 — Model: prepares the data and runs \`INSERT INTO listings\`.`,
      `Step 5 — Database: PostgreSQL stores the row and creates its ID.`,
      `Step 6 — Controller: sends \`201 Created\` with the listing as JSON.`
    ],
    keyTerms: [
      { term: 'Layer', def: 'A part of the backend with one job. Requests pass through the layers in a fixed order. Layers are the structure of the code.' },
      { term: 'Step', def: 'One thing that happens to a request as it passes through. Steps are what happens, in order.' },
      { term: 'validateListing', def: 'The middleware in step 2 that checks title, price and category before anything reaches the database.' },
      { term: '201 Created', def: 'The status the controller sends in step 6, with the listing as JSON.' }
    ],
    table: {
      head: ['Step', 'Layer', 'What happens'],
      rows: [
        ['1', 'Routes', 'The request is matched to the listing controller'],
        ['2', 'Middleware', 'validateListing checks title, price and category'],
        ['3', 'Controller', 'Receives the valid request and calls the model'],
        ['4', 'Model', 'Prepares the data and runs INSERT INTO listings'],
        ['5', 'Database', 'PostgreSQL stores the row and creates its ID'],
        ['6', 'Controller', 'Sends 201 Created with the listing as JSON']
      ]
    },
    code: {
      lang: 'text',
      label: "Ada's request body — POST /api/listings",
      code: '{\n  "title": "10,000mAh power bank",\n  "price": 12000,\n  "category": "electronics"\n}'
    },
    diagram: {
      title: 'The five layers of Campus Connect',
      type: 'flow',
      items: ['Routes', 'Middleware', 'Controller', 'Model', 'Database'],
      caption: 'In the order a request travels. The controller appears twice: it receives the request, then sends the reply.'
    },
    quick: [
      `**Layer** = the structure of the code (one job each). **Step** = what happens, in order.`,
      `Five layers in order: **Routes → Middleware → Controller → Model → Database**.`,
      `Posting a power bank is **one request, six steps, five layers**.`,
      `Step 1 matches the route; step 2 validates; step 3 the controller calls the model; step 4 the model runs the INSERT; step 5 PostgreSQL stores the row and creates its ID; step 6 the controller sends **201 Created** as JSON.`,
      `A **price of -500** is stopped at **step 2** with a **400** — the database is never touched.`
    ],
    src: 'Week 5 · slides 5-6'
  });

  M.questions.push(
    {
      id: 'ls-q1', topic: 'layers-and-steps', type: 'mcq', likelihood: 'High',
      q: 'Which layer matches an incoming request to the listing controller?',
      options: ['Routes', 'Middleware', 'Controller', 'Model'],
      answer: 0,
      explain: `Step 1 is Routes: the request is matched to the listing controller. Middleware validates in step 2, the controller receives in step 3, and the model runs the INSERT in step 4.`,
      ref: 'Week 5 · slide 6'
    },
    {
      id: 'ls-q2', topic: 'layers-and-steps', type: 'mcq', likelihood: 'High',
      q: 'A client posts a listing with a price of -500. What happens?',
      options: [
        'The database stores it and the controller decides the status',
        'It is stopped at step 2 with a 400, and the database is never touched',
        'The model rejects it with a 404',
        'It is stored with a negative price and corrected later'
      ],
      answer: 1,
      explain: `validateListing runs in step 2 and checks title, price and category. A price of -500 fails that check, so the request is stopped with a 400 and the database is never touched.`,
      ref: 'Week 5 · slide 6'
    },
    {
      id: 'ls-q3', topic: 'layers-and-steps', type: 'tf', likelihood: 'High',
      q: 'A layer describes what happens to a request in order, while a step describes the structure of the code.',
      options: ['True', 'False'],
      answer: 1,
      explain: `It is the other way round. A **layer** is a part of the backend with one job — the structure of the code. A **step** is one thing that happens to a request as it passes through — what happens, in order.`,
      ref: 'Week 5 · slide 5'
    },
    {
      id: 'ls-q4', topic: 'layers-and-steps', type: 'tf', likelihood: 'Medium',
      q: 'The controller appears twice in the six-step journey of a request.',
      options: ['True', 'False'],
      answer: 0,
      explain: `True. The controller appears twice because it receives the request (step 3) and later sends the reply (step 6).`,
      ref: 'Week 5 · slides 5-6'
    },
    {
      id: 'ls-q5', topic: 'layers-and-steps', type: 'fill', likelihood: 'High',
      q: 'The middleware that checks title, price and category in step 2 is called ______.',
      answer: 'validateListing',
      accept: ['validatelisting'],
      explain: `Step 2 names the middleware directly: **validateListing checks title, price and category**.`,
      ref: 'Week 5 · slide 6'
    },
    {
      id: 'ls-q6', topic: 'layers-and-steps', type: 'fill', likelihood: 'Medium',
      q: 'The layer that runs INSERT INTO listings is the ______.',
      answer: 'Model',
      accept: ['model layer', 'the model'],
      explain: `Step 4 is the Model layer: it prepares the data and runs the INSERT. The Database layer (step 5) is where PostgreSQL actually stores the row.`,
      ref: 'Week 5 · slide 6'
    },
    {
      id: 'ls-q7', topic: 'layers-and-steps', type: 'short', likelihood: 'High',
      q: 'Explain the difference between a layer and a step, using the Campus Connect example.',
      answer: 'A layer is a part of the backend with one job, and the layers are the structure of the code — routes, middleware, controller, model, database. A step is one thing that happens to a request as it passes through, and steps are what happens in order. Posting a power bank is one request with six steps across five layers.',
      accept: [
        'A layer is a part of the backend with one job and layers are the structure of the code, while a step is one thing that happens to a request as it passes through and steps are what happens in order.',
        'Layers are structure, steps are sequence. A layer has one job and requests pass through the layers in a fixed order; a step is one thing that happens to a request as it passes through.'
      ],
      explain: `This is the slide 5 distinction, and the notes stress it: layers are structure, steps are what happens in time.`,
      ref: 'Week 5 · slide 5'
    },
    {
      id: 'ls-q8', topic: 'layers-and-steps', type: 'code', likelihood: 'High',
      q: 'A request body is {"title": "10,000mAh power bank", "price": -500, "category": "electronics"}. Which step stops it, which layer does the stopping, and what status is returned?',
      answer: 'Step 2, the Middleware layer, where validateListing checks title, price and category. The request is stopped with a 400 and the database is never touched.',
      accept: [
        'Step 2, Middleware, 400',
        'step 2 middleware 400 bad request'
      ],
      explain: `The price fails the middleware check in step 2, so the request never reaches the model or the database.`,
      ref: 'Week 5 · slide 6'
    }
  );

  M.cards.push(
    { id: 'ls-c1', topic: 'layers-and-steps', front: 'What is a layer?', back: 'A part of the backend with one job. Requests pass through the layers in a fixed order. Layers are the structure of the code.', tag: 'definition' },
    { id: 'ls-c2', topic: 'layers-and-steps', front: 'What is a step?', back: 'One thing that happens to a request as it passes through. Steps are what happens, in order.', tag: 'definition' },
    { id: 'ls-c3', topic: 'layers-and-steps', front: 'Layer vs step — what is the difference?', back: 'Layers are the structure of the code (what the backend is divided into). Steps are what happens to a request, in order.', tag: 'comparison' },
    { id: 'ls-c4', topic: 'layers-and-steps', front: 'What are the five layers of Campus Connect, in order?', back: 'Routes → Middleware → Controller → Model → Database.', tag: 'term' },
    { id: 'ls-c5', topic: 'layers-and-steps', front: 'What happens in step 1 (Routes)?', back: 'The request is matched to the listing controller.', tag: 'term' },
    { id: 'ls-c6', topic: 'layers-and-steps', front: 'What does validateListing check?', back: 'Title, price and category. It runs in step 2, in the Middleware layer.', tag: 'term' },
    { id: 'ls-c7', topic: 'layers-and-steps', front: 'What does the Model layer do in step 4?', back: 'It prepares the data and runs INSERT INTO listings.', tag: 'term' },
    { id: 'ls-c8', topic: 'layers-and-steps', front: 'What does the Database layer do in step 5?', back: 'PostgreSQL stores the row and creates its ID.', tag: 'term' },
    { id: 'ls-c9', topic: 'layers-and-steps', front: 'What status does the controller send in step 6?', back: '201 Created, with the listing as JSON.', tag: 'term' },
    { id: 'ls-c10', topic: 'layers-and-steps', front: 'Why does the controller appear twice in the journey?', back: 'It receives the request (step 3) and later sends the reply (step 6).', tag: 'concept' },
    { id: 'ls-c11', topic: 'layers-and-steps', front: 'What happens if a listing is posted with a price of -500?', back: 'It is stopped at step 2 with a 400, and the database is never touched.', tag: 'term' },
    { id: 'ls-c12', topic: 'layers-and-steps', front: 'How many steps and layers are in the "post a power bank" request?', back: 'One request, six steps across five layers.', tag: 'term' }
  );
})();
