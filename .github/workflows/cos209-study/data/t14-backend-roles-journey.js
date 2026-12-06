/* Topic: Frontend vs backend vs database vs API, the seven-step journey, and backend responsibilities.
   Source: Backend Development Basics slides 1-5.

   NOTE: this deck's CampusConnect links students with BUSINESSES on campus
   (shops, food vendors, a tailor) — a different project from the Week 4/5 and
   team-practical "Campus Connect" student marketplace. The source is ambiguous
   about whether these are one project, so the app keeps both descriptions
   exactly as the decks give them. */
(function () {
  const M = window.COS209;

  M.topics.push({
    id: 'backend-roles-journey',
    part: 'B',
    order: 140,
    title: 'The Four Parts and the Journey of One Tap',
    deck: 'Backend Basics',
    slides: '1-5',
    icon: '🧱',
    summary: [
      `The whole lesson in one line: **Client → Server → Database → Response**. Four parts sit behind the screen. The **frontend** is what users see and touch. The **backend** is the logic, rules and security behind the screen — the server-side part that handles business logic, databases, authentication, APIs and data processing. The **database** stores and remembers the data. The **API** is the messenger between frontend and backend.`,
      `The restaurant analogy makes it stick: the customer orders through the waiter, the kitchen cooks using the pantry, and the waiter returns the plate. The customer can never walk into the kitchen and read the secret recipe — **the backend hides logic and secrets, and clients only talk through the API. That is security.**`,
      `Follow one tap. Ada taps **Find** to look for a tailor near her hostel, and her request travels seven steps. **Steps 1 to 3 go in, 4 and 5 do the work, 6 and 7 come back.** Step 4 is where the backend earns its salary: is Ada logged in, is she allowed to see this, and is the ask valid? The student sees only steps 1 and 7 — everything between is the backend's job.`
    ],
    bullets: [
      `**Frontend** — what users see and touch. **Backend** — logic, rules and security behind the screen.`,
      `**Database** — stores and remembers the data. **API** — the messenger between frontend and backend.`,
      `If Ada changes her phone number in the app, **four parts are involved**: the frontend (the form), the API (carries the change), the backend (validates), the database (stores it).`,
      `The journey: **1 Student taps Find → 2 Frontend sends ask → 3 API receives → 4 Backend checks login → 5 Database finds shops → 6 Backend builds reply → 7 Frontend shows list**.`,
      `The backend refuses a request from someone who is not logged in at **step 4**.`,
      `Ten backend responsibilities: **business logic, authentication, authorization, database operations, API development, file processing, payments, notifications, security, performance and scalability**.`,
      `**Business logic** — only verified students can post reviews. **Authentication** — log in with a campus email.`,
      `**Authorization** — owners edit only their own shop. **Database operations** — save and search shops and reviews.`,
      `**API development** — serve the shop list to the app. **File processing** — resize shop photos on upload.`,
      `**Payments** — pay a vendor inside the app. **Notifications** — tell Ada her order is ready.`,
      `**Security** — hash passwords, validate input. **Performance and scalability** — stay fast on market day.`,
      `Without authorization, **any student can edit any shop**. Without validation, **bad data reaches the database**.`
    ],
    keyTerms: [
      { term: 'Backend', def: 'The server-side part that handles business logic, databases, authentication, APIs and data processing.' },
      { term: 'Frontend', def: 'What users see and touch.' },
      { term: 'API', def: 'The messenger between frontend and backend.' },
      { term: 'Database', def: 'Stores and remembers the data.' },
      { term: 'Business logic', def: 'The rules the business imposes — for example, only verified students can post reviews.' },
      { term: 'File processing', def: 'Backend work such as resizing shop photos on upload.' }
    ],
    table: {
      head: ['Part', 'What it does'],
      rows: [
        ['Frontend', 'What users see and touch'],
        ['Backend', 'Logic, rules and security behind the screen'],
        ['Database', 'Stores and remembers the data'],
        ['API', 'The messenger between frontend and backend']
      ]
    },
    table2: {
      head: ['Backend responsibility', 'CampusConnect example'],
      rows: [
        ['Business logic', 'Only verified students can post reviews'],
        ['Authentication', 'Log in with a campus email'],
        ['Authorization', 'Owners edit only their own shop'],
        ['Database operations', 'Save and search shops and reviews'],
        ['API development', 'Serve the shop list to the app'],
        ['File processing', 'Resize shop photos on upload'],
        ['Payments', 'Pay a vendor inside the app'],
        ['Notifications', 'Tell Ada her order is ready'],
        ['Security', 'Hash passwords, validate input'],
        ['Performance and scalability', 'Stay fast on market day']
      ]
    },
    diagram: {
      title: 'The journey of one tap',
      type: 'flow',
      items: ['1 Student taps Find', '2 Frontend sends ask', '3 API receives', '4 Backend checks login', '5 Database finds shops', '6 Backend builds reply', '7 Frontend shows list'],
      caption: 'Steps 1 to 3 go in, 4 and 5 do the work, 6 and 7 come back. The student sees only steps 1 and 7.'
    },
    quick: [
      `**Client → Server → Database → Response.**`,
      `**Frontend** = what users see and touch. **Backend** = logic, rules and security behind the screen. **Database** = stores and remembers the data. **API** = the messenger between frontend and backend.`,
      `Restaurant analogy: customer → waiter → kitchen and pantry → waiter returns the plate. **The backend hides logic and secrets; clients only talk through the API. That is security.**`,
      `The seven steps: Student taps Find, Frontend sends ask, API receives, **Backend checks login**, Database finds shops, Backend builds reply, Frontend shows list.`,
      `**Steps 1 to 3 go in, 4 and 5 do the work, 6 and 7 come back.**`,
      `The backend refuses an unauthenticated request at **step 4**.`,
      `Ten backend responsibilities: business logic, authentication, authorization, database operations, API development, file processing, payments, notifications, security, performance and scalability.`,
      `No authorization → **any student can edit any shop**. No validation → **bad data reaches the database**.`
    ],
    note: `**Flag:** in this deck, **CampusConnect links students with businesses on campus** (shops, food vendors, a tailor) — not the student-to-student marketplace of the Week 4, Week 5 and team-practical decks. Answer "shops, owners, vendors" questions from this deck's version.`,
    src: 'Backend Development Basics · slides 1-5'
  });

  M.questions.push(
    {
      id: 'bj-q1', topic: 'backend-roles-journey', type: 'mcq', likelihood: 'High',
      q: 'At which step of the seven-step journey would the backend refuse a request from someone who is not logged in?',
      options: ['Step 1', 'Step 3', 'Step 4', 'Step 7'],
      answer: 2,
      explain: `**Step 4 — Backend checks login.** That is where the backend earns its salary: is Ada logged in, is she allowed to see this, and is the ask valid?`,
      ref: 'Backend Basics · slide 4'
    },
    {
      id: 'bj-q2', topic: 'backend-roles-journey', type: 'mcq', likelihood: 'High',
      q: 'Which part of the system is "the messenger between frontend and backend"?',
      options: ['The database', 'The API', 'The frontend router', 'The file storage'],
      answer: 1,
      explain: `The **API** is the messenger between frontend and backend. The database stores and remembers the data; the frontend is what users see and touch.`,
      ref: 'Backend Basics · slide 2'
    },
    {
      id: 'bj-q3', topic: 'backend-roles-journey', type: 'mcq', likelihood: 'High',
      q: 'Ada changes her phone number in the app. Which parts of the system are involved?',
      options: [
        'Only the database',
        'The frontend form, the API, the backend validation and the database',
        'Only the backend and the database',
        'The frontend and the API only'
      ],
      answer: 1,
      explain: `All four: **frontend** (the form), **API** (carries the change), **backend** (validates), **database** (stores it).`,
      ref: 'Backend Basics · slide 2'
    },
    {
      id: 'bj-q4', topic: 'backend-roles-journey', type: 'mcq', likelihood: 'High',
      q: 'Which of these is a backend responsibility?',
      options: [
        'Choosing the colour of the buttons',
        'Resizing shop photos on upload',
        'Designing the home screen layout',
        'Writing the app store description'
      ],
      answer: 1,
      explain: `**File processing — resize shop photos on upload** is one of the ten backend responsibilities. Designing colours and layout is frontend work.`,
      ref: 'Backend Basics · slide 5'
    },
    {
      id: 'bj-q5', topic: 'backend-roles-journey', type: 'mcq', likelihood: 'Medium',
      q: 'In the restaurant analogy, what does the API correspond to?',
      options: ['The kitchen', 'The waiter', 'The pantry', 'The menu'],
      answer: 1,
      explain: `The customer orders through the **waiter** — the API is the waiter. The kitchen is the backend logic, the pantry is the database, and the plate is the response.`,
      ref: 'Backend Basics · slide 3'
    },
    {
      id: 'bj-q6', topic: 'backend-roles-journey', type: 'mcq', likelihood: 'Medium',
      q: 'Which responsibility covers "Owners edit only their own shop"?',
      options: ['Authentication', 'Authorization', 'Business logic', 'File processing'],
      answer: 1,
      explain: `That is **authorization** — what you are permitted to do. Authentication is who you are; authorization is what you may do.`,
      ref: 'Backend Basics · slide 5'
    },
    {
      id: 'bj-q7', topic: 'backend-roles-journey', type: 'tf', likelihood: 'High',
      q: 'In the seven-step journey, steps 1 to 3 go in, 4 and 5 do the work, and 6 and 7 come back.',
      options: ['True', 'False'],
      answer: 0,
      explain: `True. And the student sees only steps 1 and 7 — everything between is the backend's job.`,
      ref: 'Backend Basics · slide 4'
    },
    {
      id: 'bj-q8', topic: 'backend-roles-journey', type: 'tf', likelihood: 'High',
      q: 'The restaurant analogy explains security: the backend hides logic and secrets, and clients only talk through the API.',
      options: ['True', 'False'],
      answer: 0,
      explain: `True. The customer can never walk into the kitchen and read the secret recipe — **that is security**.`,
      ref: 'Backend Basics · slide 3'
    },
    {
      id: 'bj-q9', topic: 'backend-roles-journey', type: 'tf', likelihood: 'Medium',
      q: 'The backend is responsible for the colours and layout of the app.',
      options: ['True', 'False'],
      answer: 1,
      explain: `False. The frontend is what users see and touch. The backend is the logic, rules and security behind the screen.`,
      ref: 'Backend Basics · slide 2'
    },
    {
      id: 'bj-q10', topic: 'backend-roles-journey', type: 'fill', likelihood: 'High',
      q: 'Which backend responsibility means "Hash passwords, validate input"?',
      answer: 'Security',
      accept: ['security'],
      explain: `**Security — hash passwords, validate input.**`,
      ref: 'Backend Basics · slide 5'
    },
    {
      id: 'bj-q11', topic: 'backend-roles-journey', type: 'fill', likelihood: 'Medium',
      q: 'The backend role that means "Log in with a campus email" is ______.',
      answer: 'Authentication',
      accept: ['authentication'],
      explain: `**Authentication — log in with a campus email.**`,
      ref: 'Backend Basics · slide 5'
    },
    {
      id: 'bj-q12', topic: 'backend-roles-journey', type: 'short', likelihood: 'High',
      q: 'Explain the restaurant analogy for frontend, backend, database and API, and what it teaches about security.',
      answer: 'The customer orders through the waiter, the kitchen cooks using the pantry, and the waiter returns the plate. The waiter is the API, the kitchen is the backend logic, the pantry is the database, and the customer only ever talks through the API. The customer can never walk into the kitchen and read the secret recipe — the backend hides logic and secrets and clients only talk through the API. That is security.',
      accept: [
        'waiter is the api, kitchen is the backend, pantry is the database; the customer cannot reach the kitchen directly, so the backend hides logic and secrets',
        'customer orders through the waiter, kitchen cooks from the pantry, waiter returns the plate; clients only talk through the api so secrets stay hidden'
      ],
      explain: `Slide 3 gives the one-sentence version and the knowledge check that turns it into the security point.`,
      ref: 'Backend Basics · slide 3'
    },
    {
      id: 'bj-q13', topic: 'backend-roles-journey', type: 'short', likelihood: 'Medium',
      q: 'Name the ten responsibilities of a backend developer, with a CampusConnect example for three of them.',
      answer: 'Business logic (only verified students can post reviews), authentication (log in with a campus email), authorization (owners edit only their own shop), database operations (save and search shops and reviews), API development (serve the shop list to the app), file processing (resize shop photos on upload), payments (pay a vendor inside the app), notifications (tell Ada her order is ready), security (hash passwords, validate input), performance and scalability (stay fast on market day).',
      accept: [
        'business logic, authentication, authorization, database operations, api development, file processing, payments, notifications, security, performance and scalability',
        'the ten are business logic, authentication, authorization, database operations, api development, file processing, payments, notifications, security, performance and scalability'
      ],
      explain: `Slide 5 lists all ten with an example beside each. The class quiz asks for any three.`,
      ref: 'Backend Basics · slides 5, 13'
    },
    {
      id: 'bj-q14', topic: 'backend-roles-journey', type: 'short', likelihood: 'Medium',
      q: 'What goes wrong in CampusConnect if authorization is missing, and what if validation is missing?',
      answer: 'Without authorization, any student can edit any shop. Without validation, bad data reaches the database.',
      accept: [
        'no authorization means any student can edit any shop; no validation means bad data reaches the database',
        'anyone could edit any shop, and bad data would reach the database'
      ],
      explain: `This is the slide 5 knowledge check, and the notes accept any sensible answer along these lines.`,
      ref: 'Backend Basics · slide 5'
    }
  );

  M.cards.push(
    { id: 'bj-c1', topic: 'backend-roles-journey', front: 'What is the backend?', back: 'The server-side part that handles business logic, databases, authentication, APIs and data processing. Logic, rules and security behind the screen.', tag: 'definition' },
    { id: 'bj-c2', topic: 'backend-roles-journey', front: 'What is the frontend?', back: 'What users see and touch.', tag: 'definition' },
    { id: 'bj-c3', topic: 'backend-roles-journey', front: 'What is the database?', back: 'Stores and remembers the data.', tag: 'definition' },
    { id: 'bj-c4', topic: 'backend-roles-journey', front: 'What is the API?', back: 'The messenger between frontend and backend.', tag: 'definition' },
    { id: 'bj-c5', topic: 'backend-roles-journey', front: 'What is the whole journey in one line?', back: 'Client → Server → Database → Response.', tag: 'term' },
    { id: 'bj-c6', topic: 'backend-roles-journey', front: 'Restaurant analogy — who is the waiter?', back: 'The API. The kitchen is the backend logic, the pantry is the database, and the plate is the response.', tag: 'comparison' },
    { id: 'bj-c7', topic: 'backend-roles-journey', front: 'Why can the customer never walk into the kitchen?', back: 'The backend hides logic and secrets and clients only talk through the API. That is security.', tag: 'concept' },
    { id: 'bj-c8', topic: 'backend-roles-journey', front: 'List the seven steps of one tap.', back: '1 Student taps Find, 2 Frontend sends ask, 3 API receives, 4 Backend checks login, 5 Database finds shops, 6 Backend builds reply, 7 Frontend shows list.', tag: 'term' },
    { id: 'bj-c9', topic: 'backend-roles-journey', front: 'Which steps "go in", which "do the work", and which "come back"?', back: 'Steps 1 to 3 go in, 4 and 5 do the work, 6 and 7 come back.', tag: 'term' },
    { id: 'bj-c10', topic: 'backend-roles-journey', front: 'At which step does the backend refuse an unauthenticated request?', back: 'Step 4 — Backend checks login.', tag: 'term' },
    { id: 'bj-c11', topic: 'backend-roles-journey', front: 'Which steps does the student actually see?', back: 'Only steps 1 and 7. Everything between is the backend’s job.', tag: 'concept' },
    { id: 'bj-c12', topic: 'backend-roles-journey', front: 'Name the ten backend responsibilities.', back: 'Business logic, authentication, authorization, database operations, API development, file processing, payments, notifications, security, performance and scalability.', tag: 'term' },
    { id: 'bj-c13', topic: 'backend-roles-journey', front: 'Business logic vs authentication vs authorization', back: 'Business logic — only verified students can post reviews. Authentication — log in with a campus email. Authorization — owners edit only their own shop.', tag: 'comparison' },
    { id: 'bj-c14', topic: 'backend-roles-journey', front: 'What is file processing, and what is its example?', back: 'Backend work on uploaded files — resize shop photos on upload.', tag: 'term' },
    { id: 'bj-c15', topic: 'backend-roles-journey', front: 'What is the performance and scalability responsibility?', back: 'Stay fast on market day.', tag: 'term' },
    { id: 'bj-c16', topic: 'backend-roles-journey', front: 'What breaks without authorization? Without validation?', back: 'Without authorization, any student can edit any shop. Without validation, bad data reaches the database.', tag: 'concept' },
    { id: 'bj-c17', topic: 'backend-roles-journey', front: 'Which four parts are involved when Ada changes her phone number?', back: 'Frontend (the form), API (carries the change), backend (validates), database (stores it).', tag: 'term' }
  );
})();
