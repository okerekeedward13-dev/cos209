/* Topic: Product Discovery, the five questions, the Campus Connect case study and the business model.
   Source: Week 4 slides 1-4. */
(function () {
  const M = window.COS209;

  M.topics.push({
    id: 'discovery-business-model',
    part: 'A',
    order: 130,
    title: 'Product Discovery and the Business Model',
    deck: 'Week 4',
    slides: '1-4',
    icon: '🧭',
    summary: [
      `Before writing code, software engineers must understand the product they are expected to build. A client says "I want an application where university students can buy and sell products." **Is that enough information to start coding? No.** Every one of those answers — which database, who can register, can one student both buy and sell, does payment happen inside the app — changes your tables, your endpoints and your validation rules.`,
      `So before code we do **Product Discovery and Requirements Engineering**, answering five questions: what problem are we solving, who will use the application, what should the application do, what rules should govern it, and what should the first version contain. A backend engineer who guesses builds the wrong API.`,
      `A **business model** explains how a business creates value, serves customers and generates revenue. For Campus Connect the target market is university students, sellers list and manage products, buyers discover and purchase them, and the platform provides product listings, search, communication and marketplace management. The four revenue streams are **possible** models, subject to stakeholder confirmation.`
    ],
    bullets: [
      `The five discovery questions: **what problem are we solving? who will use the application? what should the application do? what rules should govern it? what should the first version contain?**`,
      `This process is called **Product Discovery and Requirements Engineering**.`,
      `Students want to sell: **textbooks and academic materials; clothes, shoes and accessories; laptops, phones and gadgets; food and snacks; other personal items**.`,
      `Students currently rely on **WhatsApp groups, Instagram, word of mouth and physical announcements**.`,
      `The problem: **there is no centralised marketplace dedicated to connecting students who want to buy and sell within their university community.**`,
      `The solution comes **after** the problem: a student-to-student marketplace where students can list products, discover available items and connect with sellers.`,
      `A business model explains how a business **creates value, serves customers and generates revenue**.`,
      `**Target market**: university students. **Sellers**: list and manage products. **Buyers**: discover and purchase products.`,
      `The platform provides **product listings, search, communication and marketplace management**.`,
      `Potential revenue streams: **commission on transactions, paid product promotions, featured listings, premium seller subscriptions**.`,
      `These are **possible** revenue models, **subject to stakeholder confirmation** — never build a commission engine because a slide mentioned it.`,
      `**A student can be both a buyer and a seller.** These are activities, not necessarily separate account types.`
    ],
    keyTerms: [
      { term: 'Product Discovery', def: 'The work of understanding the problem, the users, the rules and the scope before any code is written.' },
      { term: 'Requirements Engineering', def: 'Turning what was discovered into documented, buildable requirements.' },
      { term: 'Business model', def: 'How a business creates value, serves customers and generates revenue.' },
      { term: 'Target market', def: 'The group a product is aimed at — university students for Campus Connect.' }
    ],
    table: {
      head: ['Business model part', 'Campus Connect'],
      rows: [
        ['Target market', 'University students'],
        ['Sellers', 'List and manage products'],
        ['Buyers', 'Discover and purchase products'],
        ['Platform', 'Product listings, search, communication, marketplace management'],
        ['Revenue stream 1', 'Commission on transactions'],
        ['Revenue stream 2', 'Paid product promotions'],
        ['Revenue stream 3', 'Featured listings'],
        ['Revenue stream 4', 'Premium seller subscriptions']
      ]
    },
    code: {
      lang: 'text',
      label: 'The client sentence that starts everything',
      code: '"I want an application where university students can buy and sell products."'
    },
    diagram: {
      title: 'Product Discovery — the five questions before any code',
      type: 'grid',
      items: [
        'What problem are we solving?',
        'Who will use the application?',
        'What should the application do?',
        'What rules should govern it?',
        'What should the first version contain?'
      ],
      caption: 'This process is called Product Discovery and Requirements Engineering.'
    },
    quick: [
      `A one-line client request is **not** enough to start coding — every unanswered question changes your tables, endpoints and validation rules.`,
      `**Product Discovery and Requirements Engineering** — five questions: problem, users, behaviour, rules, first version.`,
      `**Problem first, solution second.** Many failed products reverse that order.`,
      `The Campus Connect problem: **no centralised marketplace** for students to buy and sell within their university community.`,
      `Students currently use **WhatsApp groups, Instagram, word of mouth and physical announcements**.`,
      `A **business model** = creates value, serves customers, generates revenue.`,
      `Four **possible** revenue streams: commission, paid promotions, featured listings, premium seller subscriptions — all **subject to stakeholder confirmation**.`,
      `**One student can be both buyer and seller** — these are activities, not separate account types.`
    ],
    note: `**Flag:** here **Campus Connect is a student-to-student marketplace** — students buying and selling textbooks, clothes, gadgets and food, with listings and search. The Backend Basics deck uses the same name for a **businesses-on-campus** app; the decks never reconcile the two.`,
    src: 'Week 4 · slides 1-4'
  });

  M.questions.push(
    {
      id: 'db-q1', topic: 'discovery-business-model', type: 'mcq', likelihood: 'High',
      q: 'What is the process called that turns one vague client sentence into a document the team can build from?',
      options: [
        'Agile sprint planning',
        'Product Discovery and Requirements Engineering',
        'System architecture design',
        'Continuous deployment'
      ],
      answer: 1,
      explain: `**This process is called Product Discovery and Requirements Engineering.** The lecture promises to turn one vague sentence from a client into a document your whole team can build from.`,
      ref: 'Week 4 · slide 1'
    },
    {
      id: 'db-q2', topic: 'discovery-business-model', type: 'mcq', likelihood: 'High',
      q: 'Which of these is NOT one of the five questions asked before writing code?',
      options: [
        'What problem are we solving?',
        'What rules should govern it?',
        'Which ORM should we use?',
        'Who will use the application?'
      ],
      answer: 2,
      explain: `The five questions are: what problem are we solving, who will use the application, what should the application do, what rules should govern it, and what should the first version contain. The ORM choice is an architecture decision that comes much later.`,
      ref: 'Week 4 · slide 1'
    },
    {
      id: 'db-q3', topic: 'discovery-business-model', type: 'mcq', likelihood: 'Medium',
      q: 'What does a business model explain?',
      options: [
        'How a business creates value, serves customers and generates revenue',
        'How a database stores and indexes data',
        'How the frontend team is organised',
        'How to write unit tests'
      ],
      answer: 0,
      explain: `A business model explains how a business **creates value, serves customers and generates revenue**.`,
      ref: 'Week 4 · slide 4'
    },
    {
      id: 'db-q4', topic: 'discovery-business-model', type: 'mcq', likelihood: 'Medium',
      q: 'Which of these is the Campus Connect target market?',
      options: ['Local businesses', 'University students', 'The general public', 'Software vendors'],
      answer: 1,
      explain: `The **target market** is university students. Sellers and buyers are activities within that market, and the Campus Connect platform sits between them.`,
      ref: 'Week 4 · slide 4'
    },
    {
      id: 'db-q5', topic: 'discovery-business-model', type: 'mcq', likelihood: 'High',
      q: 'Which of these is a potential revenue stream for Campus Connect?',
      options: [
        'Commission on transactions',
        'A government tax',
        'Selling the students’ data',
        'Charging other universities'
      ],
      answer: 0,
      explain: `The four potential revenue streams are **commission on transactions, paid product promotions, featured listings and premium seller subscriptions** — all subject to stakeholder confirmation.`,
      ref: 'Week 4 · slide 4'
    },
    {
      id: 'db-q6', topic: 'discovery-business-model', type: 'tf', likelihood: 'High',
      q: 'Campus Connect should be built with separate buyer and seller account types by default.',
      options: ['True', 'False'],
      answer: 1,
      explain: `False. **A student can be both a buyer and a seller. These are activities, not necessarily separate account types.** A user is a user; buying or selling is something the user does.`,
      ref: 'Week 4 · slide 4'
    },
    {
      id: 'db-q7', topic: 'discovery-business-model', type: 'tf', likelihood: 'High',
      q: 'The commission revenue stream should be built immediately because it appears in the business model diagram.',
      options: ['True', 'False'],
      answer: 1,
      explain: `False. **Never build a commission engine because a slide mentioned it.** These are possible revenue models, subject to stakeholder confirmation.`,
      ref: 'Week 4 · slide 4'
    },
    {
      id: 'db-q8', topic: 'discovery-business-model', type: 'tf', likelihood: 'Medium',
      q: 'Students today find and advertise products through scattered channels such as WhatsApp groups and Instagram.',
      options: ['True', 'False'],
      answer: 0,
      explain: `True. Students rely on **WhatsApp groups, Instagram, word of mouth and physical announcements**, so the information is scattered and hard to search, with no accountability if a seller disappears.`,
      ref: 'Week 4 · slide 3'
    },
    {
      id: 'db-q9', topic: 'discovery-business-model', type: 'fill', likelihood: 'High',
      q: 'The five discovery questions end with "What should the first version ______?"',
      answer: 'contain',
      accept: ['contains'],
      explain: `The five questions are: what problem are we solving, who will use the application, what should the application do, what rules should govern it, and what should the first version **contain**.`,
      ref: 'Week 4 · slide 1'
    },
    {
      id: 'db-q10', topic: 'discovery-business-model', type: 'fill', likelihood: 'Medium',
      q: 'A business model explains how a business creates value, serves ______ and generates revenue.',
      answer: 'customers',
      accept: ['Customers'],
      explain: `**Creates value, serves customers and generates revenue.**`,
      ref: 'Week 4 · slide 4'
    },
    {
      id: 'db-q11', topic: 'discovery-business-model', type: 'short', likelihood: 'High',
      q: 'Why is one sentence from a client not enough to start coding?',
      answer: 'Because the unanswered questions change the design. Which database, who can register, can one student both buy and sell, does payment happen inside the app — every one of those answers changes your tables, your endpoints and your validation rules. A backend engineer who guesses builds the wrong API.',
      accept: [
        'because each unanswered question changes the tables, endpoints and validation rules, so guessing builds the wrong api',
        'unknowns about database, registration, roles and payments all change the design'
      ],
      explain: `Slide 1 and the speaker notes give exactly this list of unknowns.`,
      ref: 'Week 4 · slide 1'
    },
    {
      id: 'db-q12', topic: 'discovery-business-model', type: 'short', likelihood: 'Medium',
      q: 'State the Campus Connect problem and the proposed solution, in that order.',
      answer: 'Problem: students rely on fragmented channels such as WhatsApp groups and Instagram, and there is no centralised marketplace dedicated to connecting students who want to buy and sell within their university community, so discovery is hard and seller accountability is missing. Solution: a student-to-student marketplace where students can list products, discover available items and connect with sellers.',
      accept: [
        'problem: no centralised student marketplace, information scattered across whatsapp and instagram. solution: a student to student marketplace for listing, discovering and connecting',
        'no centralised marketplace exists; the solution is a student marketplace for listings, discovery and connecting with sellers'
      ],
      explain: `Slide 3 is emphatic about the order: **problem first, solution second. Many failed products reverse that order.**`,
      ref: 'Week 4 · slide 3'
    }
  );

  M.cards.push(
    { id: 'db-c1', topic: 'discovery-business-model', front: 'What is Product Discovery and Requirements Engineering?', back: 'The process of understanding the problem, the users, the behaviour, the rules and the scope before writing any code.', tag: 'definition' },
    { id: 'db-c2', topic: 'discovery-business-model', front: 'List the five discovery questions.', back: 'What problem are we solving? Who will use the application? What should the application do? What rules should govern it? What should the first version contain?', tag: 'term' },
    { id: 'db-c3', topic: 'discovery-business-model', front: 'Why is a one-line client request not enough to code from?', back: 'Each unanswered question — database, registration, buyer vs seller roles, payments — changes your tables, endpoints and validation rules. Guessing builds the wrong API.', tag: 'concept' },
    { id: 'db-c4', topic: 'discovery-business-model', front: 'What is the Campus Connect problem statement?', back: 'There is no centralised marketplace dedicated to connecting students who want to buy and sell within their university community.', tag: 'term' },
    { id: 'db-c5', topic: 'discovery-business-model', front: 'Where do students currently advertise and find products?', back: 'WhatsApp groups, Instagram, word of mouth and physical announcements.', tag: 'term' },
    { id: 'db-c6', topic: 'discovery-business-model', front: 'What order must problem and solution be presented in?', back: 'Problem first, solution second. Many failed products reverse that order.', tag: 'concept' },
    { id: 'db-c7', topic: 'discovery-business-model', front: 'What is a business model?', back: 'How a business creates value, serves customers and generates revenue.', tag: 'definition' },
    { id: 'db-c8', topic: 'discovery-business-model', front: 'What is the Campus Connect target market?', back: 'University students.', tag: 'term' },
    { id: 'db-c9', topic: 'discovery-business-model', front: 'What do sellers and buyers do in the business model?', back: 'Sellers list and manage products; buyers discover and purchase products.', tag: 'term' },
    { id: 'db-c10', topic: 'discovery-business-model', front: 'What does the Campus Connect platform provide?', back: 'Product listings, search, communication and marketplace management.', tag: 'term' },
    { id: 'db-c11', topic: 'discovery-business-model', front: 'List the four potential revenue streams.', back: 'Commission on transactions, paid product promotions, featured listings, premium seller subscriptions.', tag: 'term' },
    { id: 'db-c12', topic: 'discovery-business-model', front: 'Why should a commission engine not be built just because a slide mentioned it?', back: 'Because these are possible revenue models, subject to stakeholder confirmation.', tag: 'concept' },
    { id: 'db-c13', topic: 'discovery-business-model', front: 'Can one student be both a buyer and a seller?', back: 'Yes. These are activities, not necessarily separate account types. A user is a user; buying or selling is something the user does.', tag: 'concept' },
    { id: 'db-c14', topic: 'discovery-business-model', front: 'List the five kinds of item students want to sell.', back: 'Textbooks and academic materials; clothes, shoes and accessories; laptops, phones and gadgets; food and snacks; other personal items.', tag: 'term' }
  );
})();
