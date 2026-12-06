/* Topic: Functional vs non-functional requirements, MoSCoW and MVP.
   Source: Week 4 slides 11-15. */
(function () {
  const M = window.COS209;

  M.topics.push({
    id: 'requirements',
    part: 'A',
    order: 70,
    title: 'Functional vs Non-Functional, MoSCoW and MVP',
    deck: 'Week 4',
    slides: '11-15',
    icon: '📐',
    summary: [
      `**Functional requirements** describe what the system must do. **Non-functional requirements** describe how well the system operates and the constraints it must satisfy. The rule to memorise: functional is what the system does, non-functional is how well it does it.`,
      `Whenever possible, non-functional requirements should have **measurable targets**. "It must be fast" is useless; "95% of searches return within 2 seconds under agreed normal load" is a requirement you can test. A feature that works slowly is still a failing feature.`,
      `**MoSCoW** sorts a long wish list into Must Have, Should Have, Could Have and Won't Have (this release). **MVP** means Minimum Viable Product: the smallest version that delivers enough value to its intended users and lets the business validate its assumptions. **An MVP is not an unfinished product** — it is a deliberately limited one with a clearly defined scope.`
    ],
    bullets: [
      `**FR-01** Students can register and log in. **FR-02** Sellers can create product listings.`,
      `**FR-03** Sellers can edit their listings. **FR-04** Buyers can browse products.`,
      `**FR-05** Buyers can search by keyword and category. **FR-06** Buyers can contact sellers.`,
      `**FR-07** Sellers can mark products as sold. **FR-08** Users can report suspicious listings.`,
      `**FR-09** Administrators can review reported listings.`,
      `Each requirement describes an action or behaviour the system must support, and the IDs let you refer to it in a pull request, a test case or a meeting.`,
      `Non-functional categories: **Performance, Security, Availability, Scalability, Reliability, Privacy**.`,
      `**Must Have** — essential for the first release. **Should Have** — important but not essential to launch.`,
      `**Could Have** — additional value if resources permit. **Won't Have (this release)** — explicitly excluded from current scope.`,
      `The objective is to build the **right product first, not the biggest product first**.`,
      `The Campus Connect MVP: student registration and authentication, create product listings, browse available products, view product details, contact sellers, manage listings.`,
      `**AI recommendations and advanced analytics can come later.**`
    ],
    keyTerms: [
      { term: 'Functional requirement', def: 'Describes what the system must do — an action or behaviour the system must support.' },
      { term: 'Non-functional requirement', def: 'Describes how well the system operates and the constraints it must satisfy. Should have measurable targets.' },
      { term: 'MoSCoW', def: 'Must Have, Should Have, Could Have, Won’t Have (this release) — a way of prioritising requirements.' },
      { term: 'MVP', def: 'Minimum Viable Product: the smallest version that delivers enough value to its intended users and lets the business validate its assumptions.' },
      { term: 'Reliability requirement', def: 'Failed submissions must not create duplicate listings.' }
    ],
    table: {
      head: ['ID', 'Campus Connect functional requirement'],
      rows: [
        ['FR-01', 'Students can register and log in.'],
        ['FR-02', 'Sellers can create product listings.'],
        ['FR-03', 'Sellers can edit their listings.'],
        ['FR-04', 'Buyers can browse products.'],
        ['FR-05', 'Buyers can search by keyword and category.'],
        ['FR-06', 'Buyers can contact sellers.'],
        ['FR-07', 'Sellers can mark products as sold.'],
        ['FR-08', 'Users can report suspicious listings.'],
        ['FR-09', 'Administrators can review reported listings.']
      ]
    },
    table2: {
      head: ['Non-functional category', 'Campus Connect example'],
      rows: [
        ['Performance', '95% of searches return within 2 seconds under agreed normal load.'],
        ['Security', 'Passwords must never be stored in plain text.'],
        ['Availability', 'Platform must meet an agreed uptime target.'],
        ['Scalability', 'System must accommodate growth in students and listings.'],
        ['Reliability', 'Failed submissions must not create duplicate listings.'],
        ['Privacy', 'Private student information must follow agreed access permissions.']
      ]
    },
    diagram: {
      title: 'MoSCoW — prioritising the founder’s wish list',
      type: 'grid',
      items: [
        'Must Have — essential for the first release: registration, product listings, browsing',
        'Should Have — important but not essential to launch: search filters, listing reports',
        'Could Have — additional value if resources permit: ratings, featured listings',
        'Won’t Have (this release) — explicitly excluded: AI recommendations, delivery fleet management'
      ],
      caption: 'Build the right product first, not the biggest product first.'
    },
    quick: [
      `**Functional = what the system does. Non-functional = how well it does it.**`,
      `Nine functional requirements: **FR-01 to FR-09**, each an action or behaviour the system must support.`,
      `Six non-functional categories: **Performance, Security, Availability, Scalability, Reliability, Privacy**.`,
      `Non-functional requirements need **measurable targets** — "95% of searches return within 2 seconds", not "it must be fast".`,
      `A student uploads a product but it takes 30 seconds: the function works, the **performance requirement failed**.`,
      `**MoSCoW** = Must Have, Should Have, Could Have, Won't Have (this release).`,
      `**Won't Have** is *explicitly* excluded — writing it down protects the team from scope creep.`,
      `**MVP** = the smallest version that delivers value and validates assumptions. **An MVP is not an unfinished product.**`
    ],
    src: 'Week 4 · slides 11-15'
  });

  M.questions.push(
    {
      id: 'rq-q1', topic: 'requirements', type: 'mcq', likelihood: 'High',
      q: 'Which requirement is non-functional?',
      options: [
        'Students can create accounts',
        'Search results return within 2 seconds',
        'Sellers can upload images',
        'Buyers can contact sellers'
      ],
      answer: 1,
      explain: `**Search results return within 2 seconds** is non-functional — it describes how well the system performs. The other three describe what the system does.`,
      ref: 'Week 4 · slide 13'
    },
    {
      id: 'rq-q2', topic: 'requirements', type: 'mcq', likelihood: 'High',
      q: 'Which of these is functional?',
      options: [
        'Passwords are securely hashed',
        'System supports 10,000 concurrent users',
        'Sellers can upload images',
        'The system must meet an uptime target'
      ],
      answer: 2,
      explain: `**Sellers can upload images** describes what the system does, so it is functional. Hashing, concurrency and uptime are all about quality, not behaviour.`,
      ref: 'Week 4 · slide 13'
    },
    {
      id: 'rq-q3', topic: 'requirements', type: 'mcq', likelihood: 'High',
      q: 'A student successfully uploads a product, but it takes 30 seconds to appear. Has the system met all its requirements?',
      options: [
        'Yes, because the upload succeeded',
        'No — the functionality may work, but the performance requirement may have failed',
        'Yes, because performance is only tested under heavy load',
        'No, because the upload should have been rejected'
      ],
      answer: 1,
      explain: `**No. The functionality may work, but the performance requirement may have failed.** A feature that works slowly is still a failing feature.`,
      ref: 'Week 4 · slide 13'
    },
    {
      id: 'rq-q4', topic: 'requirements', type: 'mcq', likelihood: 'High',
      q: 'Which requirement ID covers "Buyers can search by keyword and category"?',
      options: ['FR-01', 'FR-03', 'FR-05', 'FR-09'],
      answer: 2,
      explain: `**FR-05** is "Buyers can search by keyword and category". FR-01 is register and log in, FR-03 is edit listings, FR-09 is administrators reviewing reported listings.`,
      ref: 'Week 4 · slide 11'
    },
    {
      id: 'rq-q5', topic: 'requirements', type: 'mcq', likelihood: 'Medium',
      q: 'Under MoSCoW, where do search filters and listing reports sit?',
      options: [
        'Must Have',
        'Should Have — important but not essential to launch',
        'Could Have',
        'Won’t Have (this release)'
      ],
      answer: 1,
      explain: `**Should Have** — important but not essential to launch. Registration, listings and browsing are the Must Haves; ratings and featured listings are Could Haves.`,
      ref: 'Week 4 · slide 14'
    },
    {
      id: 'rq-q6', topic: 'requirements', type: 'mcq', likelihood: 'High',
      q: 'Which of these belongs in the Campus Connect MVP?',
      options: [
        'AI recommendations',
        'Delivery fleet management',
        'Product listing management and browsing',
        'Advanced analytics'
      ],
      answer: 2,
      explain: `The MVP is student registration and authentication, create product listings, browse available products, view product details, contact sellers and manage listings. **AI recommendations and advanced analytics can come later.**`,
      ref: 'Week 4 · slide 15'
    },
    {
      id: 'rq-q7', topic: 'requirements', type: 'tf', likelihood: 'High',
      q: '"Passwords are securely hashed" is a non-functional requirement.',
      options: ['True', 'False'],
      answer: 0,
      explain: `True. It adds no new feature — it describes quality, so it is non-functional. This is the row students argue about in the slide's quiz.`,
      ref: 'Week 4 · slide 13'
    },
    {
      id: 'rq-q8', topic: 'requirements', type: 'tf', likelihood: 'High',
      q: 'An MVP is an unfinished product — whatever is half working counts as the MVP.',
      options: ['True', 'False'],
      answer: 1,
      explain: `False. **An MVP is not an unfinished product. It is a deliberately limited product with a clearly defined scope.** A half-working login is unfinished; a complete login with no chat feature is an MVP.`,
      ref: 'Week 4 · slide 15'
    },
    {
      id: 'rq-q9', topic: 'requirements', type: 'tf', likelihood: 'Medium',
      q: 'The requirement "Failed submissions must not create duplicate listings" belongs to the Reliability category.',
      options: ['True', 'False'],
      answer: 0,
      explain: `True. The six non-functional categories include **Reliability — failed submissions must not create duplicate listings**.`,
      ref: 'Week 4 · slide 12'
    },
    {
      id: 'rq-q10', topic: 'requirements', type: 'tf', likelihood: 'Medium',
      q: 'Writing a feature down as "Won’t Have (this release)" helps protect the team from scope creep.',
      options: ['True', 'False'],
      answer: 0,
      explain: `True. The slide stresses the word *explicitly*: writing down a Won't protects the team from scope creep.`,
      ref: 'Week 4 · slide 14'
    },
    {
      id: 'rq-q11', topic: 'requirements', type: 'fill', likelihood: 'High',
      q: 'Non-functional = how well the system does it. Functional = ______.',
      answer: 'What the system does',
      accept: ['what the system does', 'what the system does.'],
      explain: `The Remember card on slide 12: **Functional = What the system does. Non-functional = How well the system does it.**`,
      ref: 'Week 4 · slide 12'
    },
    {
      id: 'rq-q12', topic: 'requirements', type: 'fill', likelihood: 'High',
      q: 'In MoSCoW, the letter M stands for ______ Have.',
      answer: 'Must',
      accept: ['Must Have', 'Must'],
      explain: `**Must Have** — essential for the first release.`,
      ref: 'Week 4 · slide 14'
    },
    {
      id: 'rq-q13', topic: 'requirements', type: 'fill', likelihood: 'Medium',
      q: 'MVP stands for Minimum ______ Product.',
      answer: 'Viable',
      accept: ['viable'],
      explain: `**Minimum Viable Product** — the smallest version that delivers enough value to its intended users and allows the business to validate its assumptions.`,
      ref: 'Week 4 · slide 15'
    },
    {
      id: 'rq-q14', topic: 'requirements', type: 'short', likelihood: 'High',
      q: 'What is the difference between a functional and a non-functional requirement, and why should non-functional requirements be measurable?',
      answer: 'A functional requirement describes what the system must do — an action or behaviour it must support. A non-functional requirement describes how well the system operates and the constraints it must satisfy. Non-functional requirements should have measurable targets because a requirement like "it must be fast" cannot be tested or verified, whereas "95% of searches return within 2 seconds under agreed normal load" can.',
      accept: [
        'functional is what the system does, non-functional is how well it does it, and measurable targets let you test them',
        'functional describes behaviour, non-functional describes quality and constraints; without a number you cannot verify it'
      ],
      explain: `Slide 12 gives the Remember card and the rule that non-functional requirements should have measurable targets.`,
      ref: 'Week 4 · slide 12'
    },
    {
      id: 'rq-q15', topic: 'requirements', type: 'short', likelihood: 'High',
      q: 'What does MVP stand for, and what is an MVP not?',
      answer: 'MVP stands for Minimum Viable Product: the smallest version of a product that delivers enough value to its intended users and allows the business to validate its assumptions. An MVP is NOT an unfinished product — it is a deliberately limited product with a clearly defined scope.',
      accept: [
        'minimum viable product - the smallest version that delivers value and validates assumptions. it is not an unfinished product but a deliberately limited one',
        'minimum viable product; it is deliberately limited with a clear scope, not half-finished'
      ],
      explain: `Slide 15 gives both halves, and the notes stress the dark box: a half-working login is unfinished; a complete login with no chat feature is an MVP.`,
      ref: 'Week 4 · slide 15'
    },
    {
      id: 'rq-q16', topic: 'requirements', type: 'code', likelihood: 'Medium',
      q: 'A colleague writes the requirement "The system should feel fast and reliable." What is wrong with it, and how would you rewrite it?',
      answer: 'It is a non-functional requirement with no measurable target, so it cannot be tested or verified. Rewrite it with numbers and conditions — for example "95% of searches return within 2 seconds under agreed normal load" and "failed submissions must not create duplicate listings".',
      accept: [
        'no measurable target, it needs a number and a condition, e.g. 95% of searches within 2 seconds',
        'it is not measurable so it cannot be verified; add a target like 95% of searches under 2 seconds'
      ],
      explain: `Slide 12: a requirement like "it must be fast" is useless. Always attach a number.`,
      ref: 'Week 4 · slide 12'
    }
  );

  M.cards.push(
    { id: 'rq-c1', topic: 'requirements', front: 'Functional requirement vs non-functional requirement', back: 'Functional = what the system does. Non-functional = how well the system does it, and the constraints it must satisfy.', tag: 'comparison' },
    { id: 'rq-c2', topic: 'requirements', front: 'What is the measurable performance requirement for Campus Connect?', back: '95% of searches return within 2 seconds under agreed normal load.', tag: 'term' },
    { id: 'rq-c3', topic: 'requirements', front: 'Which six non-functional categories are used in the lecture?', back: 'Performance, Security, Availability, Scalability, Reliability, Privacy.', tag: 'term' },
    { id: 'rq-c4', topic: 'requirements', front: 'What is the Security non-functional requirement?', back: 'Passwords must never be stored in plain text.', tag: 'term' },
    { id: 'rq-c5', topic: 'requirements', front: 'What is the Reliability non-functional requirement?', back: 'Failed submissions must not create duplicate listings.', tag: 'term' },
    { id: 'rq-c6', topic: 'requirements', front: 'What is the Privacy non-functional requirement?', back: 'Private student information must follow agreed access permissions.', tag: 'term' },
    { id: 'rq-c7', topic: 'requirements', front: 'What does FR-01 cover?', back: 'Students can register and log in.', tag: 'term' },
    { id: 'rq-c8', topic: 'requirements', front: 'What does FR-05 cover?', back: 'Buyers can search by keyword and category.', tag: 'term' },
    { id: 'rq-c9', topic: 'requirements', front: 'What does FR-09 cover?', back: 'Administrators can review reported listings.', tag: 'term' },
    { id: 'rq-c10', topic: 'requirements', front: 'Why do the functional requirements carry IDs like FR-01?', back: 'So a requirement can be referred to in a pull request, a test case or a meeting without ambiguity.', tag: 'concept' },
    { id: 'rq-c11', topic: 'requirements', front: 'A product works but takes 30 seconds to appear. Did the system meet its requirements?', back: 'No. The functionality may work, but the performance requirement may have failed. A feature that works slowly is still a failing feature.', tag: 'concept' },
    { id: 'rq-c12', topic: 'requirements', front: 'What does MoSCoW stand for?', back: 'Must Have, Should Have, Could Have, Won’t Have (this release).', tag: 'term' },
    { id: 'rq-c13', topic: 'requirements', front: 'MoSCoW — Must Have vs Should Have', back: 'Must Have is essential for the first release (registration, listings, browsing). Should Have is important but not essential to launch (search filters, listing reports).', tag: 'comparison' },
    { id: 'rq-c14', topic: 'requirements', front: 'MoSCoW — Could Have vs Won’t Have', back: 'Could Have is additional value if resources permit (ratings, featured listings). Won’t Have (this release) is explicitly excluded from current scope (AI recommendations, delivery fleet management).', tag: 'comparison' },
    { id: 'rq-c15', topic: 'requirements', front: 'What is the goal of MoSCoW?', back: 'To build the right product first, not the biggest product first.', tag: 'concept' },
    { id: 'rq-c16', topic: 'requirements', front: 'What does MVP stand for and what is it?', back: 'Minimum Viable Product — the smallest version that delivers enough value to its intended users and allows the business to validate its assumptions.', tag: 'definition' },
    { id: 'rq-c17', topic: 'requirements', front: 'What is an MVP NOT?', back: 'An MVP is not an unfinished product. It is a deliberately limited product with a clearly defined scope.', tag: 'concept' },
    { id: 'rq-c18', topic: 'requirements', front: 'List the six items in the possible Campus Connect MVP.', back: 'Student registration and authentication. Create product listings. Browse available products. View product details. Contact sellers. Manage listings.', tag: 'term' },
    { id: 'rq-c19', topic: 'requirements', front: 'Why should non-functional requirements be measurable?', back: 'A requirement like "it must be fast" is useless. Always attach a number so it can be tested.', tag: 'concept' }
  );
})();
