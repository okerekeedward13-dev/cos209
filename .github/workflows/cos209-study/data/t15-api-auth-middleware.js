/* Topic: the API contract, authentication vs authorization, and middleware.
   Source: Backend Development Basics slides 6-8. */
(function () {
  const M = window.COS209;

  M.topics.push({
    id: 'api-auth-middleware',
    part: 'B',
    order: 150,
    title: 'The API Contract, Authentication vs Authorization, and Middleware',
    deck: 'Backend Basics',
    slides: '6-8',
    icon: '🔐',
    summary: [
      `**Key concept 1 — the API.** An API is a **contract between the frontend and the backend**: it says what the app may ask for and exactly what comes back. Three reasons it matters. **The app never touches the database directly. The phone app and the website share one backend. The backend can change inside without breaking the app.**`,
      `**Key concept 2 — authentication and authorization.** **Authentication: who are you?** Ada logs in with her campus email, the backend checks her password, it issues a **token (JWT)**, and every later ask carries the token. **Authorization: what may you do?** A **Student** reads shops and writes reviews, an **Owner** edits only their own shop, an **Admin** removes any listing. Passwords are stored **hashed, never as plain text**.`,
      `**Key concept 3 — middleware.** Middleware is a **line of checkpoints every request passes before the main logic**; each one can log, check, change or stop it. The chain is **Request → Log it → Login check → Validate → Main logic**. Checking the login in middleware means you **write the rule once, apply it everywhere, and stop bad requests early** so no real work is wasted.`
    ],
    bullets: [
      `**An API is a contract between the frontend and the backend.** It says what the app may ask for and exactly what comes back.`,
      `Why the API matters: **the app never touches the database directly; the phone app and website share one backend; the backend can change inside without breaking the app.**`,
      `CampusConnect example — **Ask**: list food vendors. **Get**: \`[{ id: 1, name: 'Mama Put' }]\`.`,
      `CampusConnect example — **Ask**: add a review for Mama Put. **Get**: \`{ saved: true }\`.`,
      `API styles you will meet: **REST and GraphQL**.`,
      `**Authentication: who are you?** 1 Ada logs in with her campus email, 2 the backend checks her password, 3 it issues a token (JWT), 4 every later ask carries the token.`,
      `**Authorization: what may you do?** **Student**: read shops, write reviews. **Owner**: edit their own shop only. **Admin**: remove any listing.`,
      `Tools you will meet for identity: **JWT, OAuth and sessions**.`,
      `A student trying to delete another student's review is stopped by **authorization** — she is logged in (authenticated) but not permitted.`,
      `**Passwords are stored hashed, never as plain text.**`,
      `**Middleware is a line of checkpoints every request passes before the main logic.** Each one can log, check, change or stop it.`,
      `The chain: **Request → Log it → Login check → Validate → Main logic**.`,
      `**Logger** — records every request so we can debug. **Login check** — turns guests away before any work starts. **Validator** — rejects an empty or broken review.`,
      `Check the login in middleware instead of inside every feature to **write the rule once, apply it everywhere, and stop bad requests early so no real work is wasted**.`
    ],
    keyTerms: [
      { term: 'API', def: 'A contract between the frontend and the backend — what the app may ask for and exactly what comes back.' },
      { term: 'Authentication', def: 'Who are you? Login, password check, then a token is issued.' },
      { term: 'Authorization', def: 'What may you do? Student, Owner and Admin each get different permissions.' },
      { term: 'JWT', def: 'The token issued by the backend after a successful login; every later request carries it.' },
      { term: 'Middleware', def: 'A line of checkpoints every request passes before the main logic. Each can log, check, change or stop it.' }
    ],
    table: {
      head: ['Role', 'What it may do'],
      rows: [
        ['Student', 'Read shops, write reviews'],
        ['Owner', 'Edit their own shop only'],
        ['Admin', 'Remove any listing']
      ]
    },
    table2: {
      head: ['Middleware checkpoint', 'What it does'],
      rows: [
        ['Logger', 'Records every request so we can debug'],
        ['Login check', 'Turns guests away before any work starts'],
        ['Validator', 'Rejects an empty or broken review']
      ]
    },
    code: {
      lang: 'text',
      label: 'CampusConnect asks and gets',
      code: 'Ask: list food vendors\nGet: [{ id: 1, name: \'Mama Put\' }]\n\nAsk: add a review for Mama Put\nGet: { saved: true }'
    },
    diagram: {
      title: 'The middleware chain',
      type: 'flow',
      items: ['Request', 'Log it', 'Login check', 'Validate', 'Main logic'],
      caption: 'Every checkpoint can log, change or stop the request.'
    },
    quick: [
      `**An API is a contract between the frontend and the backend** — what the app may ask for and exactly what comes back.`,
      `Why it matters: **the app never touches the database directly; the phone app and website share one backend; the backend can change inside without breaking the app.**`,
      `Examples: Ask *list food vendors* → Get \`[{ id: 1, name: 'Mama Put' }]\`. Ask *add a review* → Get \`{ saved: true }\`.`,
      `API styles: **REST and GraphQL**.`,
      `**Authentication = who are you?** Login → password checked → **JWT issued** → every later ask carries the token.`,
      `**Authorization = what may you do?** Student (read shops, write reviews), Owner (edit their own shop only), Admin (remove any listing).`,
      `Deleting another student's review is stopped by **authorization**, not authentication.`,
      `**Passwords are stored hashed, never as plain text.** Identity tools: **JWT, OAuth, sessions**.`,
      `**Middleware = a line of checkpoints every request passes before the main logic.** Chain: **Request → Log it → Login check → Validate → Main logic**.`,
      `Logger (debug), Login check (turn guests away before any work starts), Validator (reject an empty or broken review).`,
      `Why middleware: **write the rule once, apply it everywhere, stop bad requests early**.`
    ],
    src: 'Backend Development Basics · slides 6-8'
  });

  M.questions.push(
    {
      id: 'am-q1', topic: 'api-auth-middleware', type: 'mcq', likelihood: 'High',
      q: 'A logged-in student tries to delete another student’s review. Which check should stop it?',
      options: ['Authentication', 'Authorization', 'Validation', 'Middleware'],
      answer: 1,
      explain: `**Authorization.** She is logged in (authenticated) but not permitted. Authentication answers *who are you*; authorization answers *what may you do*.`,
      ref: 'Backend Basics · slide 7'
    },
    {
      id: 'am-q2', topic: 'api-auth-middleware', type: 'mcq', likelihood: 'High',
      q: 'What does the backend issue after it checks Ada’s password?',
      options: ['A session cookie only', 'A token (JWT)', 'A database row', 'A hash of her password'],
      answer: 1,
      explain: `Step 3: **it issues a token (JWT)**, and every later ask carries the token. Passwords are stored hashed, never as plain text.`,
      ref: 'Backend Basics · slide 7'
    },
    {
      id: 'am-q3', topic: 'api-auth-middleware', type: 'mcq', likelihood: 'High',
      q: 'Which of these is NOT a reason the API matters?',
      options: [
        'The app never touches the database directly',
        'The phone app and website share one backend',
        'The backend can change inside without breaking the app',
        'The database can be deleted and rebuilt each request'
      ],
      answer: 3,
      explain: `Slide 6 lists exactly three: **the app never touches the database directly; the phone app and website share one backend; the backend can change inside without breaking the app.**`,
      ref: 'Backend Basics · slide 6'
    },
    {
      id: 'am-q4', topic: 'api-auth-middleware', type: 'mcq', likelihood: 'High',
      q: 'In the middleware chain, what comes immediately before "Main logic"?',
      options: ['Log it', 'Login check', 'Validate', 'Request'],
      answer: 2,
      explain: `The chain is **Request → Log it → Login check → Validate → Main logic**. Every checkpoint can log, change or stop the request.`,
      ref: 'Backend Basics · slide 8'
    },
    {
      id: 'am-q5', topic: 'api-auth-middleware', type: 'mcq', likelihood: 'Medium',
      q: 'What does the Validator middleware do?',
      options: [
        'Records every request so we can debug',
        'Turns guests away before any work starts',
        'Rejects an empty or broken review',
        'Issues a JWT after login'
      ],
      answer: 2,
      explain: `**Validator — rejects an empty or broken review.** The Logger records requests; the Login check turns guests away.`,
      ref: 'Backend Basics · slide 8'
    },
    {
      id: 'am-q6', topic: 'api-auth-middleware', type: 'mcq', likelihood: 'Medium',
      q: 'What may an Owner do?',
      options: [
        'Read shops and write reviews',
        'Edit their own shop only',
        'Remove any listing',
        'Nothing — owners only read'
      ],
      answer: 1,
      explain: `**Student**: read shops, write reviews. **Owner**: edit their own shop only. **Admin**: remove any listing.`,
      ref: 'Backend Basics · slide 7'
    },
    {
      id: 'am-q7', topic: 'api-auth-middleware', type: 'tf', likelihood: 'High',
      q: 'An API is a contract between the frontend and the backend — it says what the app may ask for and exactly what comes back.',
      options: ['True', 'False'],
      answer: 0,
      explain: `True. And because it is a contract, **the backend can change inside without breaking the app**.`,
      ref: 'Backend Basics · slide 6'
    },
    {
      id: 'am-q8', topic: 'api-auth-middleware', type: 'tf', likelihood: 'High',
      q: 'Passwords should be stored hashed, never as plain text.',
      options: ['True', 'False'],
      answer: 0,
      explain: `True. The speaker notes on slide 7 call this out explicitly.`,
      ref: 'Backend Basics · slide 7'
    },
    {
      id: 'am-q9', topic: 'api-auth-middleware', type: 'tf', likelihood: 'Medium',
      q: 'Middleware is a line of checkpoints every request passes before the main logic.',
      options: ['True', 'False'],
      answer: 0,
      explain: `True. **Each one can log, check, change or stop it.**`,
      ref: 'Backend Basics · slide 8'
    },
    {
      id: 'am-q10', topic: 'api-auth-middleware', type: 'tf', likelihood: 'Medium',
      q: 'The phone app and the website can each have their own separate backend.',
      options: ['True', 'False'],
      answer: 1,
      explain: `False. **The phone app and website share one backend** — that is one of the three reasons the API matters.`,
      ref: 'Backend Basics · slide 6'
    },
    {
      id: 'am-q11', topic: 'api-auth-middleware', type: 'fill', likelihood: 'High',
      q: 'The backend issues a ______ after it checks the password; every later ask carries it.',
      answer: 'token',
      accept: ['token', 'jwt', 'token (jwt)'],
      explain: `**It issues a token (JWT)**, and every later ask carries the token.`,
      ref: 'Backend Basics · slide 7'
    },
    {
      id: 'am-q12', topic: 'api-auth-middleware', type: 'fill', likelihood: 'Medium',
      q: 'Two API styles you will meet are ______ and GraphQL.',
      answer: 'REST',
      accept: ['rest'],
      explain: `**Styles you will meet: REST and GraphQL APIs.**`,
      ref: 'Backend Basics · slide 6'
    },
    {
      id: 'am-q13', topic: 'api-auth-middleware', type: 'fill', likelihood: 'Medium',
      q: 'The middleware that turns guests away before any work starts is the ______ check.',
      answer: 'Login',
      accept: ['login'],
      explain: `**Login check — turns guests away before any work starts.**`,
      ref: 'Backend Basics · slide 8'
    },
    {
      id: 'am-q14', topic: 'api-auth-middleware', type: 'short', likelihood: 'High',
      q: 'Explain the difference between authentication and authorization, with the three roles.',
      answer: 'Authentication is who you are: Ada logs in with her campus email, the backend checks her password, it issues a token (JWT), and every later ask carries the token. Authorization is what you may do: a Student can read shops and write reviews, an Owner can edit their own shop only, and an Admin can remove any listing.',
      accept: [
        'authentication is who you are and authorization is what you may do; student reads shops and writes reviews, owner edits their own shop only, admin removes any listing',
        'authentication identifies the user with a login and a jwt; authorization limits what each role can do — student, owner, admin'
      ],
      explain: `Slide 7 states both halves and the three role rules in the same layout.`,
      ref: 'Backend Basics · slide 7'
    },
    {
      id: 'am-q15', topic: 'api-auth-middleware', type: 'short', likelihood: 'High',
      q: 'What is middleware, and why should the login check live in middleware instead of inside every feature?',
      answer: 'Middleware is a line of checkpoints every request passes before the main logic; each checkpoint can log, check, change or stop it. The chain is Request, Log it, Login check, Validate, Main logic. Checking the login in middleware means you write the rule once, apply it everywhere, and stop bad requests early so no real work is wasted.',
      accept: [
        'middleware is a checkpoint chain every request passes before the main logic; putting the login check there means writing the rule once, applying it everywhere and stopping bad requests early',
        'a line of checkpoints before the main logic — logger, login check, validator — so the rule is written once and bad requests stop early'
      ],
      explain: `Slide 8 plus the notes give the definition and the reason.`,
      ref: 'Backend Basics · slide 8'
    },
    {
      id: 'am-q16', topic: 'api-auth-middleware', type: 'short', likelihood: 'Medium',
      q: 'Why should the phone app talk to the API instead of the database directly?',
      answer: 'The API protects the database, applies the rules, and lets many apps share one backend. It is the waiter in the restaurant analogy — the customer never walks into the kitchen.',
      accept: [
        'the api protects the database, applies the rules and lets many apps share one backend',
        'because the api protects the database and enforces rules while letting the phone app and website share one backend'
      ],
      explain: `Slide 6 knowledge check, with the answer in the speaker notes: **the API protects the database, applies the rules, and lets many apps share one backend.**`,
      ref: 'Backend Basics · slide 6'
    },
    {
      id: 'am-q17', topic: 'api-auth-middleware', type: 'code', likelihood: 'Medium',
      q: 'Write the request and the response for the CampusConnect call "add a review for Mama Put".',
      answer: 'Ask: add a review for Mama Put. Get: { saved: true }.',
      accept: [
        'ask: add a review for mama put. get: { saved: true }',
        'get { saved: true } after asking to add a review for mama put'
      ],
      explain: `Slide 6 gives the pair exactly. The other example is Ask: list food vendors → Get: [{ id: 1, name: "Mama Put" }].`,
      ref: 'Backend Basics · slide 6'
    }
  );

  M.cards.push(
    { id: 'am-c1', topic: 'api-auth-middleware', front: 'What is an API?', back: 'A contract between the frontend and the backend. It says what the app may ask for and exactly what comes back.', tag: 'definition' },
    { id: 'am-c2', topic: 'api-auth-middleware', front: 'Give three reasons the API matters.', back: 'The app never touches the database directly; the phone app and website share one backend; the backend can change inside without breaking the app.', tag: 'term' },
    { id: 'am-c3', topic: 'api-auth-middleware', front: 'CampusConnect — Ask: list food vendors. What comes back?', back: 'Get: [{ id: 1, name: "Mama Put" }].', tag: 'term' },
    { id: 'am-c4', topic: 'api-auth-middleware', front: 'CampusConnect — Ask: add a review for Mama Put. What comes back?', back: 'Get: { saved: true }.', tag: 'term' },
    { id: 'am-c5', topic: 'api-auth-middleware', front: 'Which two API styles will you meet?', back: 'REST and GraphQL.', tag: 'term' },
    { id: 'am-c6', topic: 'api-auth-middleware', front: 'What is authentication?', back: 'Who are you? Ada logs in with her campus email, the backend checks her password, it issues a token (JWT), and every later ask carries the token.', tag: 'definition' },
    { id: 'am-c7', topic: 'api-auth-middleware', front: 'What is authorization?', back: 'What may you do? Student reads shops and writes reviews, Owner edits their own shop only, Admin removes any listing.', tag: 'definition' },
    { id: 'am-c8', topic: 'api-auth-middleware', front: 'Which check stops a student deleting another student’s review?', back: 'Authorization. She is logged in (authenticated) but not permitted.', tag: 'concept' },
    { id: 'am-c9', topic: 'api-auth-middleware', front: 'How are passwords stored?', back: 'Hashed, never as plain text.', tag: 'term' },
    { id: 'am-c10', topic: 'api-auth-middleware', front: 'Name three identity tools.', back: 'JWT, OAuth and sessions.', tag: 'term' },
    { id: 'am-c11', topic: 'api-auth-middleware', front: 'What is middleware?', back: 'A line of checkpoints every request passes before the main logic. Each one can log, check, change or stop it.', tag: 'definition' },
    { id: 'am-c12', topic: 'api-auth-middleware', front: 'Write the middleware chain in order.', back: 'Request → Log it → Login check → Validate → Main logic.', tag: 'term' },
    { id: 'am-c13', topic: 'api-auth-middleware', front: 'What does the Logger middleware do?', back: 'Records every request so we can debug.', tag: 'term' },
    { id: 'am-c14', topic: 'api-auth-middleware', front: 'What does the Login check middleware do?', back: 'Turns guests away before any work starts.', tag: 'term' },
    { id: 'am-c15', topic: 'api-auth-middleware', front: 'What does the Validator middleware do?', back: 'Rejects an empty or broken review.', tag: 'term' },
    { id: 'am-c16', topic: 'api-auth-middleware', front: 'Why put the login check in middleware instead of inside every feature?', back: 'Write the rule once, apply it everywhere, and stop bad requests early so no real work is wasted.', tag: 'concept' },
    { id: 'am-c17', topic: 'api-auth-middleware', front: 'Why should the phone app talk to the API instead of the database directly?', back: 'The API protects the database, applies the rules, and lets many apps share one backend. It is the waiter — the customer never walks into the kitchen.', tag: 'concept' }
  );
})();
