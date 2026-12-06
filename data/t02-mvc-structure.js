/* Topic: Proper MVC — folder structure and layer jobs for the CampusConnect API.
   Source: CampusConnect API Express + Firebase + MVC (Team Practical), slides 2-3. */
(function () {
  const M = window.COS209;

  M.topics.push({
    id: 'mvc-structure',
    part: 'D',
    order: 20,
    title: 'Proper MVC: Structure and Layer Jobs',
    deck: 'Team Practical',
    slides: '2-3',
    icon: '🏗️',
    summary: [
      `The request path in the CampusConnect API is **Client → Route → Validator → Controller → Model → Firestore**. The **response is the View**.`,
      `Ada sends \`POST /api/listings\`, the model saves a document in Firestore, and the controller returns **201 Created** with JSON. Chika sends \`GET /api/listings\` and the same path runs **in reverse**: Firestore, model, controller, JSON.`,
      `Proper MVC means **one folder per responsibility**. The Model is the only part that talks to Firestore, the Controller receives \`req\` and sends \`res\`, Routes map the URL and method, Middleware handles validation and errors, and the View is the JSON response shape.`
    ],
    bullets: [
      `**Client** — Postman or the frontend.`,
      `**Route** — maps the URL to the controller.`,
      `**Validator** — checks the body.`,
      `**Controller** — handles \`req\` and \`res\`.`,
      `**Model** — reads and writes.`,
      `**Firestore** — the Firebase database.`,
      `The **response is the View**.`,
      `A **GET** runs the same path in reverse: Firestore, model, controller, JSON.`
    ],
    keyTerms: [
      { term: 'Model', def: 'The only part that talks to Firestore. It reads and writes, and it holds no req or res.' },
      { term: 'Controller', def: 'Receives req, sends res. It coordinates the model and decides the status code.' },
      { term: 'Routes', def: 'Maps the URL and the method to the right controller function.' },
      { term: 'Middleware', def: 'Handles validation and errors around the main logic.' },
      { term: 'View', def: 'In this API the View is the JSON response shape.' }
    ],
    table: {
      head: ['Layer', 'Job'],
      rows: [
        ['Model', 'Only part that talks to Firestore'],
        ['Controller', 'Receives req, sends res'],
        ['Routes', 'Maps URL and method'],
        ['Middleware', 'Validation and errors'],
        ['View', 'The JSON response shape']
      ]
    },
    code: {
      lang: 'text',
      label: 'campusconnect-api — one folder per responsibility',
      code: 'campusconnect-api/\nsrc/\n  config/firebase.js\n  models/listing.model.js\n  controllers/listing.controller.js\n  routes/listing.routes.js\n  middleware/validate.js\n  middleware/error.js\n  app.js\nserver.js\ntests/listing.test.js\n.env and serviceAccountKey.json\npackage.json'
    },
    diagram: {
      title: "Ada's post, from request to database",
      type: 'flow',
      items: ['Client (Postman or frontend)', 'Route', 'Validator', 'Controller', 'Model', 'Firestore'],
      caption: 'The response is the View. A GET runs the same path in reverse.'
    },
    quick: [
      `The path: **Client → Route → Validator → Controller → Model → Firestore**. The **response is the View**.`,
      `**Model** = the only part that talks to Firestore.`,
      `**Controller** = receives \`req\`, sends \`res\`.`,
      `**Routes** = maps URL and method. **Middleware** = validation and errors.`,
      `**View** = the JSON response shape.`,
      `POST returns **201 Created** with JSON; GET runs the path in reverse.`,
      `Proper MVC = **one folder per responsibility**: \`models/\`, \`controllers/\`, \`routes/\`, \`middleware/\`, \`config/\`, plus \`app.js\`, \`server.js\` and \`tests/\`.`
    ],
    src: 'Team Practical · slides 2-3'
  });

  M.questions.push(
    {
      id: 'mvc-q1', topic: 'mvc-structure', type: 'mcq', likelihood: 'High',
      q: 'Which layer is the only part that talks to Firestore?',
      options: ['Controller', 'Model', 'Route', 'Middleware'],
      answer: 1,
      explain: `The layer table says it directly: the **Model** is the only part that talks to Firestore. The controller calls the model; the model does the reading and writing.`,
      ref: 'Team Practical · slide 3'
    },
    {
      id: 'mvc-q2', topic: 'mvc-structure', type: 'mcq', likelihood: 'High',
      q: 'In the CampusConnect API, what is the View?',
      options: [
        'The Firestore console',
        'The HTML pages rendered by the frontend',
        'The JSON response shape',
        'The Postman collection'
      ],
      answer: 2,
      explain: `Slide 2 states it: **the response is the View**. In this API there are no server-rendered HTML pages, so the View is the JSON response shape.`,
      ref: 'Team Practical · slide 2'
    },
    {
      id: 'mvc-q3', topic: 'mvc-structure', type: 'mcq', likelihood: 'Medium',
      q: 'Which file holds the code that checks the request body?',
      options: ['models/listing.model.js', 'controllers/listing.controller.js', 'middleware/validate.js', 'routes/listing.routes.js'],
      answer: 2,
      explain: `**middleware/validate.js** holds the validation. The model is the only file that touches Firestore, the controller handles req and res, and the routes map URLs to controllers.`,
      ref: 'Team Practical · slides 3, 7'
    },
    {
      id: 'mvc-q4', topic: 'mvc-structure', type: 'tf', likelihood: 'High',
      q: 'The View in this API is the JSON response shape.',
      options: ['True', 'False'],
      answer: 0,
      explain: `True. The layer table lists **View — the JSON response shape**.`,
      ref: 'Team Practical · slide 3'
    },
    {
      id: 'mvc-q5', topic: 'mvc-structure', type: 'tf', likelihood: 'Medium',
      q: 'A GET request travels through the same layers as a POST, but in the opposite direction.',
      options: ['True', 'False'],
      answer: 0,
      explain: `True. Ada's POST runs client → route → validator → controller → model → Firestore, while Chika's GET runs the same path in reverse: Firestore, model, controller, JSON.`,
      ref: 'Team Practical · slide 2'
    },
    {
      id: 'mvc-q6', topic: 'mvc-structure', type: 'tf', likelihood: 'Medium',
      q: 'The controller contains the code that writes documents to Firestore.',
      options: ['True', 'False'],
      answer: 1,
      explain: `False. The **model** is the only part that talks to Firestore — there is no Firebase code in the controller.`,
      ref: 'Team Practical · slides 3, 6'
    },
    {
      id: 'mvc-q7', topic: 'mvc-structure', type: 'fill', likelihood: 'High',
      q: 'The layer that maps the URL and the method to a controller is the ______ layer.',
      answer: 'Routes',
      accept: ['routes', 'route', 'routing'],
      explain: `The layer table gives Routes the job of **mapping URL and method**.`,
      ref: 'Team Practical · slide 3'
    },
    {
      id: 'mvc-q8', topic: 'mvc-structure', type: 'fill', likelihood: 'Medium',
      q: 'In the CampusConnect API the View is the ______ response shape.',
      answer: 'JSON',
      accept: ['json'],
      explain: `Slide 3: **View — the JSON response shape**.`,
      ref: 'Team Practical · slide 3'
    },
    {
      id: 'mvc-q9', topic: 'mvc-structure', type: 'short', likelihood: 'High',
      q: 'Name the five MVC layers of the CampusConnect API and the job of each.',
      answer: 'Model — the only part that talks to Firestore. Controller — receives req and sends res. Routes — maps URL and method. Middleware — validation and errors. View — the JSON response shape.',
      accept: [
        'model talks to firestore, controller receives req and sends res, routes maps url and method, middleware handles validation and errors, view is the json response shape',
        'model: firestore only. controller: req and res. routes: url and method. middleware: validation and errors. view: json response shape'
      ],
      explain: `This is the layer job table on slide 3, worth memorising row by row.`,
      ref: 'Team Practical · slide 3'
    },
    {
      id: 'mvc-q10', topic: 'mvc-structure', type: 'code', likelihood: 'Medium',
      q: 'A colleague puts this in models/listing.model.js: "if (req.body.title === \'\') return res.status(400).json({error: \'bad\'})". Which rule does it break?',
      answer: 'The model must not contain req or res. Validation belongs in middleware/validate.js, and the controller decides the status code.',
      accept: [
        'no req or res in the model',
        'the model should not use req or res, validation belongs in middleware'
      ],
      explain: `The model rules say **no req or res in here**, return plain objects or null when not found, and **the controller decides the status code**.`,
      ref: 'Team Practical · slide 6'
    }
  );

  M.cards.push(
    { id: 'mvc-c1', topic: 'mvc-structure', front: 'Which layer is the only part that talks to Firestore?', back: 'The Model.', tag: 'term' },
    { id: 'mvc-c2', topic: 'mvc-structure', front: 'What is the View in the CampusConnect API?', back: 'The JSON response shape. The response is the View.', tag: 'definition' },
    { id: 'mvc-c3', topic: 'mvc-structure', front: 'What does the Controller do?', back: 'It receives req and sends res. It coordinates the model and decides the status code.', tag: 'definition' },
    { id: 'mvc-c4', topic: 'mvc-structure', front: 'What do the Routes do?', back: 'They map the URL and the method to the right controller function.', tag: 'definition' },
    { id: 'mvc-c5', topic: 'mvc-structure', front: 'What do the Middleware handle?', back: 'Validation and errors.', tag: 'definition' },
    { id: 'mvc-c6', topic: 'mvc-structure', front: 'What is the full request path for a POST /api/listings?', back: 'Client → Route → Validator → Controller → Model → Firestore. The response is the View.', tag: 'term' },
    { id: 'mvc-c7', topic: 'mvc-structure', front: 'In which direction does a GET /api/listings travel?', back: 'In reverse: Firestore, model, controller, JSON.', tag: 'term' },
    { id: 'mvc-c8', topic: 'mvc-structure', front: 'What status does the controller return when Ada posts a listing?', back: '201 Created with JSON.', tag: 'term' },
    { id: 'mvc-c9', topic: 'mvc-structure', front: 'List the folders in src/ of campusconnect-api.', back: 'config/ (firebase.js), models/ (listing.model.js), controllers/ (listing.controller.js), routes/ (listing.routes.js), middleware/ (validate.js, error.js).', tag: 'term' },
    { id: 'mvc-c10', topic: 'mvc-structure', front: 'Which three files sit at the top level of campusconnect-api?', back: 'app.js, server.js, tests/listing.test.js — plus .env, serviceAccountKey.json and package.json.', tag: 'term' },
    { id: 'mvc-c11', topic: 'mvc-structure', front: 'Which rule keeps HTTP concerns out of the model?', back: 'The model has no req or res in it — it returns plain objects, or null when not found, and the controller decides the status code.', tag: 'term' },
    { id: 'mvc-c12', topic: 'mvc-structure', front: 'What does proper MVC mean in this project?', back: 'One folder per responsibility — models, controllers, routes, middleware and config are kept apart.', tag: 'concept' }
  );
})();
