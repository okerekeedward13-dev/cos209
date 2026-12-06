/* Topic: Client-server, backend components, and the context and container diagrams.
   Source: Week 5 slides 3, 4, 7, 10, 11. */
(function () {
  const M = window.COS209;

  M.topics.push({
    id: 'client-server-diagrams',
    part: 'C',
    order: 110,
    title: 'Client-Server, Components and the C4 Diagrams',
    deck: 'Week 5',
    slides: '3, 4, 7, 10-11',
    icon: '🗺️',
    summary: [
      `**Client-server** in three boxes. The **client** is Tunde's browser or phone — it shows screens and sends requests. The **server** is our backend API — it applies rules and checks permissions. The **database** is PostgreSQL, storing users, listings and reports. **The client never talks to the database directly.**`,
      `A **component** is a part of the system with one clear job, its own logic and its own data. Campus Connect has five: Authentication (FR-01), Listings (FR-02, FR-03, FR-07), Browse and search (FR-04, FR-05), Messaging (FR-06) and Reports (FR-08, FR-09) — plus **shared concerns**: validation, errors and logging for every component.`,
      `The **Level 1 system context diagram** is the widest view, drawn for anyone including stakeholders, with no technology in it: three people above the system, four outside systems below, and the rule that **a dashed box means possible, not confirmed by the founder**. The **Level 2 container diagram** zooms in one level and names the technology on every container.`
    ],
    bullets: [
      `Each PRD input drives an architecture decision: functional requirements → which components the backend needs; non-functional requirements → technology choices; MVP scope and MoSCoW → what we build first; stakeholders and users → who the system talks to; open questions → decisions to record as ADRs.`,
      `Tunde searches for a power bank: the client sends \`GET /api/listings?category=electronics&q=power+bank\`; the server checks the request, asks PostgreSQL and returns the matching listings as JSON.`,
      `Ada's phone number sits in the database. **Because only the server can read it, a curious buyer cannot grab it from the browser.**`,
      `**Authentication** — FR-01: students register and log in. **Listings** — FR-02, FR-03, FR-07: create, edit, mark as sold.`,
      `**Browse and search** — FR-04, FR-05. **Messaging** — FR-06: buyers contact sellers. **Reports** — FR-08, FR-09: report listings, admins review.`,
      `**Shared concerns** — validation, errors and logging for every component.`,
      `How to split into components: group requirements that use the same data, name each group by its job, then check every requirement has exactly one home.`,
      `Context diagram people: **Ada, seller** (lists and manages products); **Tunde, buyer** (browses and contacts sellers); **Administrator** (reviews reported listings).`,
      `Context diagram outside systems: **Authentication** (verifies who the user is), **Email service** (sends notifications), **Image storage** (keeps product photos), **Payments** (only if confirmed — drawn dashed).`,
      `Context diagram rules: every box has a name and one-line job, every arrow has a direction and a label, and it fits on one page.`,
      `Container diagram: **Client app** (web or mobile) → **HTTPS + JSON** → **API server** (Node.js and Express, modular monolith) containing Auth, Listings, Search, Messaging and Reports → **PostgreSQL** (users, listings, messages), **File storage** (product images), **Auth provider** (login and tokens), **Email service** (notification emails).`,
      `**The trust boundary is the key security idea: the client never reaches the database directly.**`,
      `A **container** here means something that runs or stores data — **not Docker**.`
    ],
    keyTerms: [
      { term: 'Client', def: 'Tunde’s browser or phone. Shows screens and sends requests.' },
      { term: 'Server', def: 'Our backend API. Applies rules and checks permissions.' },
      { term: 'Component', def: 'A part of the system with one clear job, its own logic and its own data.' },
      { term: 'Trust boundary', def: 'The line the client must never cross to reach PostgreSQL directly.' },
      { term: 'Container (C4)', def: 'Something that runs or stores data — not Docker.' },
      { term: 'Shared concerns', def: 'Validation, errors and logging for every component.' }
    ],
    table: {
      head: ['PRD input', 'Architecture decision it drives'],
      rows: [
        ['Functional requirements', 'Which components the backend needs'],
        ['Non-functional requirements', 'Technology choices'],
        ['MVP scope and MoSCoW', 'What we build first'],
        ['Stakeholders and users', 'Who the system talks to'],
        ['Open questions', 'Decisions to record as ADRs']
      ]
    },
    table2: {
      head: ['Component', 'Requirements it owns'],
      rows: [
        ['Authentication', 'FR-01 — students register and log in'],
        ['Listings', 'FR-02, FR-03, FR-07 — create, edit, mark as sold'],
        ['Browse and search', 'FR-04, FR-05 — browse and search products'],
        ['Messaging', 'FR-06 — buyers contact sellers'],
        ['Reports', 'FR-08, FR-09 — report listings, admins review'],
        ['Shared concerns', 'Validation, errors and logging for every component']
      ]
    },
    diagram: {
      title: 'Level 2: Container diagram',
      type: 'flow',
      items: ['Client app (web or mobile)', 'HTTPS + JSON', 'API server — Node.js and Express, modular monolith: Auth, Listings, Search, Messaging, Reports', 'PostgreSQL, File storage, Auth provider, Email service'],
      caption: 'The trust boundary: the client never talks to PostgreSQL directly. Name the technology on every container.'
    },
    quick: [
      `Three boxes: **client** (shows screens, sends requests), **server** (applies rules, checks permissions), **database** (stores users, listings, reports).`,
      `**The client never talks to the database directly.**`,
      `Tunde’s search: \`GET /api/listings?category=electronics&q=power+bank\` → server checks → PostgreSQL → JSON back.`,
      `Five components: **Authentication, Listings, Browse and search, Messaging, Reports** — plus **shared concerns** (validation, errors, logging).`,
      `Listings owns **FR-02, FR-03, FR-07**; Reports owns **FR-08, FR-09**.`,
      `A **component** has one clear job, its own logic and its own data.`,
      `Context diagram: **Ada, Tunde and the Administrator** above; **Authentication, Email service, Image storage** and a **dashed Payments** box below.`,
      `**Dashed box = possible, not confirmed by the founder.**`,
      `Container diagram: **Client app → HTTPS + JSON → API server (Node.js and Express, modular monolith) → PostgreSQL, File storage, Auth provider, Email service**.`,
      `**The trust boundary: the client never reaches the database directly.** A container runs or stores data — it is not Docker.`
    ],
    src: 'Week 5 · slides 3, 4, 7, 10-11'
  });

  M.questions.push(
    {
      id: 'cd-q1', topic: 'client-server-diagrams', type: 'mcq', likelihood: 'High',
      q: 'In the client-server design, who may talk to PostgreSQL directly?',
      options: [
        'The client app, for read-only speed',
        'Only the server — the client never talks to the database directly',
        'Anyone who knows the connection string',
        'The authentication provider'
      ],
      answer: 1,
      explain: `**The client never talks to the database directly.** Only the server may reach it. That is also why Ada's phone number cannot be grabbed from the browser.`,
      ref: 'Week 5 · slide 4'
    },
    {
      id: 'cd-q2', topic: 'client-server-diagrams', type: 'mcq', likelihood: 'High',
      q: 'Which component owns FR-06, buyers contacting sellers?',
      options: ['Listings', 'Messaging', 'Authentication', 'Reports'],
      answer: 1,
      explain: `**Messaging — FR-06: buyers contact sellers.** Listings owns FR-02, FR-03 and FR-07; Authentication owns FR-01; Reports owns FR-08 and FR-09.`,
      ref: 'Week 5 · slide 7'
    },
    {
      id: 'cd-q3', topic: 'client-server-diagrams', type: 'mcq', likelihood: 'High',
      q: 'What does a dashed box mean in the system context diagram?',
      options: [
        'A deprecated component',
        'Something possible but not confirmed by the founder',
        'A component outside the trust boundary',
        'A component that must be built first'
      ],
      answer: 1,
      explain: `**Dashed box = possible, not confirmed by the founder.** Payments is drawn dashed because payments were an open question in Week 4.`,
      ref: 'Week 5 · slide 10'
    },
    {
      id: 'cd-q4', topic: 'client-server-diagrams', type: 'mcq', likelihood: 'Medium',
      q: 'What is a container in the C4 model?',
      options: [
        'A Docker image',
        'Something that runs or stores data',
        'A class in the codebase',
        'A sprint container'
      ],
      answer: 1,
      explain: `Presenter 2 says it plainly: a container here means **something that runs or stores data, not Docker**.`,
      ref: 'Week 5 · slide 11'
    },
    {
      id: 'cd-q5', topic: 'client-server-diagrams', type: 'mcq', likelihood: 'Medium',
      q: 'Which PRD input drives the decision about which components the backend needs?',
      options: [
        'Non-functional requirements',
        'Functional requirements',
        'MVP scope and MoSCoW',
        'Open questions'
      ],
      answer: 1,
      explain: `The mapping is direct: **functional requirements → which components the backend needs**; non-functional requirements → technology choices; MVP scope and MoSCoW → what we build first; stakeholders and users → who the system talks to; open questions → ADRs.`,
      ref: 'Week 5 · slide 3'
    },
    {
      id: 'cd-q6', topic: 'client-server-diagrams', type: 'tf', likelihood: 'High',
      q: 'The system context diagram should contain no technology, so it can be read by stakeholders.',
      options: ['True', 'False'],
      answer: 0,
      explain: `True. Level 1 is the widest view, **drawn for anyone including stakeholders, with no technology**. The technology names appear on the Level 2 container diagram.`,
      ref: 'Week 5 · slide 10'
    },
    {
      id: 'cd-q7', topic: 'client-server-diagrams', type: 'tf', likelihood: 'Medium',
      q: 'A container diagram should name the technology on every container.',
      options: ['True', 'False'],
      answer: 0,
      explain: `True. The rule on slide 11 is to **name the technology on every container** — Node.js and Express for the API server, PostgreSQL for the database.`,
      ref: 'Week 5 · slide 11'
    },
    {
      id: 'cd-q8', topic: 'client-server-diagrams', type: 'tf', likelihood: 'Medium',
      q: 'Shared concerns — validation, errors and logging — belong to just the Listings component.',
      options: ['True', 'False'],
      answer: 1,
      explain: `False. **Shared concerns** means validation, errors and logging **for every component**, not one of them.`,
      ref: 'Week 5 · slide 7'
    },
    {
      id: 'cd-q9', topic: 'client-server-diagrams', type: 'fill', likelihood: 'High',
      q: 'In the context diagram, the three people are Ada (seller), Tunde (buyer) and the ______.',
      answer: 'Administrator',
      accept: ['administrator', 'admin'],
      explain: `The **Administrator reviews reported listings**.`,
      ref: 'Week 5 · slide 10'
    },
    {
      id: 'cd-q10', topic: 'client-server-diagrams', type: 'fill', likelihood: 'Medium',
      q: 'The client and the API server communicate using ______ and JSON.',
      answer: 'HTTPS',
      accept: ['https'],
      explain: `The arrow between client and server carries **HTTPS with JSON**.`,
      ref: 'Week 5 · slide 11'
    },
    {
      id: 'cd-q11', topic: 'client-server-diagrams', type: 'short', likelihood: 'High',
      q: 'How do you decide where to split a system into components?',
      answer: 'Group requirements that use the same data, name each group by its job, then check that every requirement has exactly one home. Campus Connect has five components — Authentication, Listings, Browse and search, Messaging and Reports — plus shared concerns for validation, errors and logging.',
      accept: [
        'group requirements by the data they use, name each group by its job, and give every requirement exactly one home',
        'group by shared data, name by job, check each requirement has one home'
      ],
      explain: `Slide 7 states the three-step method and applies it: FR-01 is authentication, FR-02/03/07 are listings, FR-04/05 are finding products, FR-06 messaging, FR-08/09 reports.`,
      ref: 'Week 5 · slide 7'
    },
    {
      id: 'cd-q12', topic: 'client-server-diagrams', type: 'short', likelihood: 'Medium',
      q: 'What are the three rules for drawing a system context diagram?',
      answer: 'Every box has a name and a one-line job, every arrow has a direction and a label, and it fits on one page.',
      accept: [
        'name and one-line job on every box, direction and label on every arrow, and it fits on one page',
        'each box has a name and one-line job, arrows have direction and label, fits on one page'
      ],
      explain: `Presenter 1 lists these three rules on slide 10.`,
      ref: 'Week 5 · slide 10'
    },
    {
      id: 'cd-q13', topic: 'client-server-diagrams', type: 'code', likelihood: 'Medium',
      q: 'Tunde searches for a power bank. Write the request he sends and describe the path it takes through the system.',
      answer: 'He sends GET /api/listings?category=electronics&q=power+bank. The server checks the request, asks PostgreSQL, and returns the matching listings as JSON. The client never talks to the database directly.',
      accept: [
        'get api listings category electronics q power bank, server checks it, asks postgresql, returns json',
        'get /api/listings?category=electronics&q=power+bank then server queries postgres and returns json'
      ],
      explain: `This is the Campus Connect example on slide 4, and the trust boundary rule is part of it.`,
      ref: 'Week 5 · slide 4'
    }
  );

  M.cards.push(
    { id: 'cd-c1', topic: 'client-server-diagrams', front: 'What is the client in the Campus Connect design?', back: 'Tunde’s browser or phone. It shows screens and sends requests.', tag: 'definition' },
    { id: 'cd-c2', topic: 'client-server-diagrams', front: 'What is the server?', back: 'Our backend API. It applies rules and checks permissions.', tag: 'definition' },
    { id: 'cd-c3', topic: 'client-server-diagrams', front: 'What is the database in the design?', back: 'PostgreSQL. It stores users, listings and reports.', tag: 'definition' },
    { id: 'cd-c4', topic: 'client-server-diagrams', front: 'Who is allowed to talk to the database?', back: 'Only the server. The client never talks to the database directly.', tag: 'concept' },
    { id: 'cd-c5', topic: 'client-server-diagrams', front: 'Why does keeping the client away from the database matter?', back: 'Ada’s phone number sits in the database. Because only the server can read it, a curious buyer cannot grab it from the browser.', tag: 'concept' },
    { id: 'cd-c6', topic: 'client-server-diagrams', front: 'What is a component?', back: 'A part of the system with one clear job, its own logic and its own data.', tag: 'definition' },
    { id: 'cd-c7', topic: 'client-server-diagrams', front: 'Name the five components plus shared concerns.', back: 'Authentication (FR-01), Listings (FR-02/03/07), Browse and search (FR-04/05), Messaging (FR-06), Reports (FR-08/09), plus shared concerns — validation, errors and logging for every component.', tag: 'term' },
    { id: 'cd-c8', topic: 'client-server-diagrams', front: 'How do you decide where to split into components?', back: 'Group requirements that use the same data, name each group by its job, then check every requirement has exactly one home.', tag: 'concept' },
    { id: 'cd-c9', topic: 'client-server-diagrams', front: 'What is the system context diagram?', back: 'The widest C4 view, drawn for anyone including stakeholders, with no technology in it.', tag: 'definition' },
    { id: 'cd-c10', topic: 'client-server-diagrams', front: 'What does a dashed box mean on the context diagram?', back: 'Possible, not confirmed by the founder — as with Payments.', tag: 'term' },
    { id: 'cd-c11', topic: 'client-server-diagrams', front: 'What are the three context diagram rules?', back: 'Every box has a name and a one-line job; every arrow has a direction and a label; it fits on one page.', tag: 'term' },
    { id: 'cd-c12', topic: 'client-server-diagrams', front: 'What is a container diagram?', back: 'Level 2 of the C4 model: it zooms in one level and names the technology on every container. A container runs or stores data — it is not Docker.', tag: 'definition' },
    { id: 'cd-c13', topic: 'client-server-diagrams', front: 'What is the trust boundary?', back: 'The line the client must not cross to reach PostgreSQL directly — the key security idea of the container diagram.', tag: 'definition' },
    { id: 'cd-c14', topic: 'client-server-diagrams', front: 'Which containers sit below the API server in the container diagram?', back: 'PostgreSQL (users, listings, messages), File storage (product images), Auth provider (login and tokens) and Email service (notification emails).', tag: 'term' },
    { id: 'cd-c15', topic: 'client-server-diagrams', front: 'Which five modules does the API server contain?', back: 'Auth, Listings, Search, Messaging and Reports — inside a Node.js and Express modular monolith.', tag: 'term' },
    { id: 'cd-c16', topic: 'client-server-diagrams', front: 'Which PRD input drives technology choices?', back: 'Non-functional requirements. Functional requirements drive which components the backend needs; MVP scope drives what we build first; open questions become ADRs.', tag: 'term' }
  );
})();
