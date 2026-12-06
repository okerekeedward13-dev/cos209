/* Topic: Routing, app.js wiring and the single error exit.
   Source: Deep Dive slides 5 and 11; Team Practical slide 8. */
(function () {
  const M = window.COS209;

  M.topics.push({
    id: 'routing-and-errors',
    part: 'E',
    order: 50,
    title: 'Routing, app.js and the One Exit for Errors',
    deck: 'Deep Dive',
    slides: '5, 11',
    icon: '🧭',
    summary: [
      `Express matches the **method and path**, then runs the chain. The line \`router.post('/', validateListing, c.create)\` means only POST matches, the path '/' sits inside the mount point \`/api/listings\`, \`validateListing\` runs first and calls \`next()\` or stops with a 400, and \`c.create\` runs **only if validateListing called next()**.`,
      `In \`app.js\` the order matters. The line \`app.use(express.json())\` must be **before the routes**, or they will see an empty body. The 404 catch-all comes after the routes, and the error middleware comes **last of all**.`,
      `The error middleware \`error.js\` is the single exit for errors. Its **four arguments** tell Express it is an error handler: it runs only when \`next(err)\` is called or something throws. It logs the error, uses \`err.status || 500\`, and **hides the real message from clients when the status is 500**.`
    ],
    bullets: [
      `**router.post('/')** — only POST requests match. A GET on the same path goes to \`router.get\`.`,
      `The path '/' is **inside** the mount point; \`app.use('/api/listings', ...)\` adds the prefix.`,
      `**validateListing** is the first handler: it calls \`next()\` if the body is fine, or sends 400 and stops.`,
      `**c.create** runs only if validateListing called \`next()\`.`,
      `POST /api/listings → validate, then create.`,
      `POST /api/listings/abc → 404: no POST route with an id.`,
      `POST /api/listing → 404: mount path does not match.`,
      `**app.use(express.json())** must come **before the routes**, or they will see an empty body.`,
      `The **404 catch-all** goes after the routes; the **error middleware goes last**.`,
      `**const status = err.status || 500;** — use the error's own status, such as 400 or 404, otherwise 500.`,
      `For a **500**, **hide the real message** from clients; otherwise show \`err.message\`.`
    ],
    keyTerms: [
      { term: 'Mount point', def: "The prefix given to app.use('/api/listings', ...). A route of '/' inside it answers /api/listings." },
      { term: 'Chain', def: 'The handlers registered on one route. Each runs in order, and each can stop the request or pass it on with next().' },
      { term: 'Error handler', def: 'A middleware with four arguments — (err, req, res, next). Express runs it only when next(err) is called or something throws.' },
      { term: '404 catch-all', def: 'app.use((req, res) => res.status(404).json({ success: false, message: "Not found" })) — placed after the routes.' }
    ],
    table: {
      head: ['Request', 'Result'],
      rows: [
        ['POST /api/listings', 'Validate, then create'],
        ['POST /api/listings/abc', '404: no POST route with an id'],
        ['POST /api/listing', '404: mount path does not match']
      ]
    },
    code: {
      lang: 'js',
      label: 'routes/listing.routes.js and app.js',
      code: `// routes/listing.routes.js
const router = require('express').Router();
const c = require('../controllers/listing.controller');
const { validateListing } = require('../middleware/validate');
router.post('/', validateListing, c.create);
router.get('/', c.getAll);
router.get('/:id', c.getOne);
router.patch('/:id', c.update);
router.delete('/:id', c.remove);
module.exports = router;

// app.js
require('dotenv').config();
const express = require('express');
const app = express();
app.use(express.json());
app.use('/api/listings',
require('./routes/listing.routes'));
app.use((req, res) => res.status(404)
.json({ success: false, message: 'Not found' }));
app.use(require('./middleware/error'));
module.exports = app;

// server.js
require('./app').listen(3000);`
    },
    diagram: {
      title: 'One exit for errors — middleware/error.js',
      type: 'flow',
      items: ['Something throws or calls next(err)', 'error.js logs it', 'status = err.status || 500', 'Reply with success: false', '500 hides the real message'],
      caption: 'Four arguments tell Express this is an error handler.'
    },
    quick: [
      `**router.post('/', validateListing, c.create)** — POST only; validate first; the controller runs only after \`next()\`.`,
      `POST /api/listings/abc → 404. POST /api/listing → 404.`,
      `**express.json() must come before the routes**, or they see an empty body.`,
      `The **404 catch-all** goes after the routes; the **error middleware goes last**.`,
      `**server.js** is one line: \`require('./app').listen(3000)\`.`,
      `**error.js** has **four arguments** — that is how Express knows it is an error handler.`,
      `**const status = err.status || 500;** — use the error's own status, otherwise 500.`,
      `For a **500**, hide the real message and send "Internal server error".`
    ],
    src: 'Week 5 · slide 5; Deep Dive · slides 5, 11; Team Practical · slide 8'
  });

  M.questions.push(
    {
      id: 're-q1', topic: 'routing-and-errors', type: 'mcq', likelihood: 'High',
      q: 'A client sends POST /api/listing (missing the final "s"). What happens?',
      options: [
        'The request is validated and created',
        '404, because the mount path does not match',
        '404, because no POST route has an id',
        '400, because the body is empty'
      ],
      answer: 1,
      explain: `The mount point is \`/api/listings\`. The path \`/api/listing\` does not match it, so the request never reaches the router — **404: mount path does not match**. (The "no POST route with an id" 404 is for \`/api/listings/abc\`.)`,
      ref: 'Deep Dive · slide 5'
    },
    {
      id: 're-q2', topic: 'routing-and-errors', type: 'mcq', likelihood: 'High',
      q: 'Why must app.use(express.json()) be placed before the routes?',
      options: [
        'So that error.js can find the route',
        'Because Express otherwise leaves the body unread and req.body is undefined',
        'Because the 404 catch-all would run first',
        'Because the server would not listen on port 3000'
      ],
      answer: 1,
      explain: `\`app.use()\` registers middleware that runs on every request, in order. Without \`express.json()\`, Express leaves the body unread and **req.body is undefined**, so the routes would see an empty body.`,
      ref: 'Deep Dive · slide 4'
    },
    {
      id: 're-q3', topic: 'routing-and-errors', type: 'mcq', likelihood: 'High',
      q: 'What tells Express that a middleware is an error handler?',
      options: [
        'Its filename',
        'It has four arguments: (err, req, res, next)',
        'It is registered with app.use(express.json())',
        'It returns res.status(500)'
      ],
      answer: 1,
      explain: `**Four arguments tell Express this is an error handler.** It runs only when \`next(err)\` is called or something throws.`,
      ref: 'Deep Dive · slide 11'
    },
    {
      id: 're-q4', topic: 'routing-and-errors', type: 'mcq', likelihood: 'Medium',
      q: 'What status does error.js send when the error has no status of its own?',
      options: ['400', '404', '500', '200'],
      answer: 2,
      explain: `The line \`const status = err.status || 500;\` — it uses the error's own status, such as 400 or 404, and falls back to **500**.`,
      ref: 'Deep Dive · slide 11'
    },
    {
      id: 're-q5', topic: 'routing-and-errors', type: 'tf', likelihood: 'High',
      q: 'c.create runs only if validateListing called next().',
      options: ['True', 'False'],
      answer: 0,
      explain: `True. \`validateListing\` is the first handler: it calls \`next()\` if the body is fine, or sends 400 and stops. **c.create runs only if validateListing called next()**.`,
      ref: 'Deep Dive · slide 5'
    },
    {
      id: 're-q6', topic: 'routing-and-errors', type: 'tf', likelihood: 'High',
      q: 'The error handler shows the real error message to the client even when the status is 500.',
      options: ['True', 'False'],
      answer: 1,
      explain: `False. **For a 500, hide the real message from clients** and send "Internal server error". The full error is still logged in the terminal for developers.`,
      ref: 'Deep Dive · slide 11'
    },
    {
      id: 're-q7', topic: 'routing-and-errors', type: 'tf', likelihood: 'Medium',
      q: 'A GET request to /api/listings is handled by router.get, not router.post.',
      options: ['True', 'False'],
      answer: 0,
      explain: `True. \`router.post\` only POST requests match; a GET on the same path goes to \`router.get\`.`,
      ref: 'Deep Dive · slide 5'
    },
    {
      id: 're-q8', topic: 'routing-and-errors', type: 'fill', likelihood: 'High',
      q: 'In error.js the status is chosen with the line: const status = err.______ || 500;',
      answer: 'status',
      accept: ['Status'],
      explain: `The line is \`const status = err.status || 500;\` — use the error's own status, such as 400 or 404, otherwise 500.`,
      ref: 'Deep Dive · slide 11'
    },
    {
      id: 're-q9', topic: 'routing-and-errors', type: 'fill', likelihood: 'Medium',
      q: 'The client app mounts the listing router at ______.',
      answer: '/api/listings',
      accept: ['api/listings'],
      explain: `The line is \`app.use('/api/listings', require('./routes/listing.routes'));\` — the mount point supplies the prefix.`,
      ref: 'Team Practical · slide 8'
    },
    {
      id: 're-q10', topic: 'routing-and-errors', type: 'short', likelihood: 'High',
      q: 'Explain why error.js is placed last in app.js and why it takes four arguments.',
      answer: 'It is placed last so that it is the final fallback after the routes and the 404 catch-all. Its four arguments — (err, req, res, next) — are how Express recognises an error handler, and it runs only when next(err) is called or something throws.',
      accept: [
        'it is last so it catches everything after the routes, and four arguments mark it as an error handler that runs on next(err)',
        'four arguments makes it an error handler; placed last so it is the final fallback'
      ],
      explain: `Deep Dive slide 11 gives both points: the file path is a reminder of where it lives, and the four arguments tell Express this is an error handler.`,
      ref: 'Deep Dive · slide 11'
    },
    {
      id: 're-q11', topic: 'routing-and-errors', type: 'code', likelihood: 'High',
      q: 'A client posts valid JSON to /api/listings but the reply says req.body is undefined. Which line is most likely missing or misplaced?',
      answer: 'app.use(express.json()); — it must be registered before the routes, otherwise Express leaves the body unread and req.body is undefined.',
      accept: [
        'express.json() missing or placed after the routes',
        'app.use(express.json()) is missing or after the routes'
      ],
      explain: `This is the first row of the "when it breaks" table: **req.body is undefined → express.json() missing or placed after routes**, owned by the Lead.`,
      ref: 'Deep Dive · slide 12'
    },
    {
      id: 're-q12', topic: 'routing-and-errors', type: 'code', likelihood: 'Medium',
      q: "Which HTTP method and path does router.get('/:id') handle, and what does it call?",
      answer: 'It handles GET /api/listings/:id — the mount point adds the /api/listings prefix — and calls c.getOne.',
      accept: [
        'get api listings id, c getone',
        'get /api/listings/:id calling c.getone'
      ],
      explain: `The route path is relative to the mount point, and the handler is \`c.getOne\`, which calls \`Listing.findById(req.params.id)\`.`,
      ref: 'Team Practical · slide 8'
    }
  );

  M.cards.push(
    { id: 're-c1', topic: 'routing-and-errors', front: 'How does Express decide which route handles a request?', back: 'It matches the method and the path, then runs the registered chain of handlers in order.', tag: 'definition' },
    { id: 're-c2', topic: 'routing-and-errors', front: 'What is a mount point?', back: "The prefix passed to app.use — here /api/listings. A route of '/' inside it answers /api/listings.", tag: 'term' },
    { id: 're-c3', topic: 'routing-and-errors', front: 'What happens on POST /api/listings/abc?', back: '404 — no POST route with an id.', tag: 'term' },
    { id: 're-c4', topic: 'routing-and-errors', front: 'What happens on POST /api/listing?', back: '404 — the mount path does not match.', tag: 'term' },
    { id: 're-c5', topic: 'routing-and-errors', front: 'What does c.create do if validateListing never calls next()?', back: 'It never runs. The controller only runs after validation passes.', tag: 'concept' },
    { id: 're-c6', topic: 'routing-and-errors', front: 'Where must app.use(express.json()) sit in app.js?', back: 'Before the routes. Otherwise Express leaves the body unread and req.body is undefined.', tag: 'term' },
    { id: 're-c7', topic: 'routing-and-errors', front: 'What is the order of the pieces in app.js?', back: 'dotenv config → express() → app.use(express.json()) → the mounted routes → the 404 catch-all → the error middleware (last).', tag: 'term' },
    { id: 're-c8', topic: 'routing-and-errors', front: 'How does Express know error.js is an error handler?', back: 'It takes four arguments: (err, req, res, next).', tag: 'concept' },
    { id: 're-c9', topic: 'routing-and-errors', front: 'When does the error handler run?', back: 'Only when next(err) is called or something throws.', tag: 'term' },
    { id: 're-c10', topic: 'routing-and-errors', front: 'How is the status code chosen in error.js?', back: 'const status = err.status || 500; — the error’s own status, or 500 as the fallback.', tag: 'term' },
    { id: 're-c11', topic: 'routing-and-errors', front: 'What does the client see when the status is 500?', back: 'success: false with the message "Internal server error" — the real message is hidden and only logged in the terminal.', tag: 'term' },
    { id: 're-c12', topic: 'routing-and-errors', front: 'Which port does server.js listen on?', back: '3000 — require(\'./app\').listen(3000);', tag: 'term' },
    { id: 're-c13', topic: 'routing-and-errors', front: 'Which five routes are registered for listings?', back: 'POST /, GET /, GET /:id, PATCH /:id, DELETE /:id — all inside the /api/listings mount point.', tag: 'term' }
  );
})();
