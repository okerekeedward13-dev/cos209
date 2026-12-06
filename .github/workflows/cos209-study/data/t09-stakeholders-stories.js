/* Topic: Stakeholders, stakeholder interviews, business goals vs user needs, user stories.
   Source: Week 4 slides 5, 6, 7, 8, 9, 10. */
(function () {
  const M = window.COS209;

  M.topics.push({
    id: 'stakeholders-stories',
    part: 'A',
    order: 90,
    title: 'Stakeholders, Interviews, User Needs and User Stories',
    deck: 'Week 4',
    slides: '5-10',
    icon: '🗣️',
    summary: [
      `A **stakeholder** is any individual or group with an interest in a product, its development, operation or success — not only the person paying for it. Different stakeholders have different expectations, and understanding them helps us avoid building a product that solves the wrong problem.`,
      `A **stakeholder interview** is a structured conversation designed to discover business problems, user expectations and product requirements. It asks four groups of questions: **business, user, product and transaction**. The objective is to uncover requirements, not make assumptions.`,
      `**Business goals** are what the organisation wants to achieve; **user needs** are what the people using the product want to accomplish. A **user story** describes one feature from the perspective of the person who will use it, in three parts: as a, I want, so that. **Acceptance criteria** define the conditions that must be satisfied before the feature is considered complete.`
    ],
    bullets: [
      `**Founder** — business growth and product success. **Student sellers** — advertising and managing products.`,
      `**Student buyers** — discovering affordable products. **Campus administrators** — rules and accountability.`,
      `**Customer support** — handling complaints and reports. **Finance team** — revenue and transaction management.`,
      `Engineers usually forget support and finance first — they are the stakeholders who feel every complaint and every transaction the API produces.`,
      `**Business questions**: what problem are we solving, who is our target audience, how will the business generate revenue, what makes Campus Connect different from WhatsApp?`,
      `**User questions**: must users have a university email, can one student buy and sell, how will students verify their identities, can students from different universities interact?`,
      `**Product questions**: can sellers upload product images, can buyers search by category, can sellers edit or delete listings, can users report suspicious products?`,
      `**Transaction questions**: will payments happen inside the platform, who handles delivery, who handles disputes, will Campus Connect charge commission?`,
      `A meeting must produce **documented findings**, keeping **confirmed decisions** separate from **unanswered questions**.`,
      `Never document an assumption as an approved business requirement.`,
      `The translation skill: the user says "I want to find products without searching through several WhatsApp groups"; the requirement says "The system shall allow authenticated users to search available product listings using keywords and categories".`,
      `User story format: **As a [type of user], I want [an action or feature], So that [the benefit I receive]**.`,
      `The **so that** part states the benefit — if you cannot write it, you may not need the feature.`,
      `Acceptance criteria for Create Product Listing: seller must be authenticated; name and description provided; price valid and greater than zero; at least one image if required by the agreed business rule; invalid submissions rejected with an appropriate error; successful listings appear according to the agreed publishing rules.`
    ],
    keyTerms: [
      { term: 'Stakeholder', def: 'Any individual or group that has an interest in a product, its development, operation or success.' },
      { term: 'Stakeholder interview', def: 'A structured conversation designed to discover business problems, user expectations and product requirements.' },
      { term: 'Business goal', def: 'What the organisation wants to achieve.' },
      { term: 'User need', def: 'What the people using the product want to accomplish.' },
      { term: 'User story', def: 'A feature described from the perspective of the person who will use it: as a, I want, so that.' },
      { term: 'Acceptance criteria', def: 'The conditions that must be satisfied before a feature is considered complete.' }
    ],
    table: {
      head: ['Stakeholder', 'Interest'],
      rows: [
        ['Founder', 'Business growth and product success.'],
        ['Student sellers', 'Advertising and managing products.'],
        ['Student buyers', 'Discovering affordable products.'],
        ['Campus administrators', 'Rules and accountability.'],
        ['Customer support', 'Handling complaints and reports.'],
        ['Finance team', 'Revenue and transaction management.']
      ]
    },
    table2: {
      head: ['Business goals', 'User needs'],
      rows: [
        ['Increase marketplace activity.', 'Find products easily.'],
        ['Generate revenue.', 'Purchase affordable products.'],
        ['Attract more sellers.', 'Advertise products quickly.'],
        ['Build marketplace trust.', 'Identify genuine student sellers.'],
        ['Reduce fraudulent listings.', 'Report suspicious products.']
      ]
    },
    code: {
      lang: 'text',
      label: 'User story format',
      code: 'As a [type of user],\nI want [an action or feature],\nSo that [the benefit I receive].'
    },
    diagram: {
      title: 'The four groups of stakeholder interview questions',
      type: 'grid',
      items: [
        'Business — problem, audience, revenue, difference from WhatsApp',
        'User — university email, buying and selling, identity verification, other universities',
        'Product — images, search by category, edit or delete listings, report suspicious products',
        'Transaction — payments, delivery, disputes, commission'
      ],
      caption: 'The objective is to uncover requirements, not make assumptions.'
    },
    quick: [
      `A **stakeholder** is anyone with an interest in the product — not only the payer.`,
      `Six Campus Connect stakeholders: founder, student sellers, student buyers, campus administrators, customer support, finance team.`,
      `A **stakeholder interview** asks **business, user, product and transaction** questions.`,
      `A meeting must produce **documented findings**: keep confirmed decisions separate from unanswered questions.`,
      `**Never document an assumption as an approved business requirement.**`,
      `**Business goals** = what the organisation wants. **User needs** = what the users want to accomplish.`,
      `A user story is **As a [role], I want [action], So that [benefit]**. The *so that* is the part most often skipped.`,
      `**Acceptance criteria** say when a feature is done; without them, "done" means whatever the developer feels like.`
    ],
    src: 'Week 4 · slides 5-10'
  });

  M.questions.push(
    {
      id: 'ss-q1', topic: 'stakeholders-stories', type: 'mcq', likelihood: 'High',
      q: 'Which of these is NOT one of the four stakeholder interview question groups?',
      options: ['Business questions', 'User questions', 'Transaction questions', 'Cooking questions'],
      answer: 3,
      explain: `The four groups are **business, user, product and transaction**. There is no cooking group.`,
      ref: 'Week 4 · slide 6'
    },
    {
      id: 'ss-q2', topic: 'stakeholders-stories', type: 'mcq', likelihood: 'High',
      q: 'Who is a stakeholder of Campus Connect?',
      options: [
        'Only the founder who pays for the product',
        'Only the students who use the app',
        'Anyone with an interest in the product, its development, operation or success — including administrators, support and finance',
        'Only the backend engineers building it'
      ],
      answer: 2,
      explain: `A stakeholder is **any individual or group that has an interest in a product, its development, operation or success** — not only the person paying for it. Campus administrators, customer support and the finance team are all stakeholders.`,
      ref: 'Week 4 · slide 5'
    },
    {
      id: 'ss-q3', topic: 'stakeholders-stories', type: 'mcq', likelihood: 'High',
      q: 'Which pair is a business goal and its matching user need?',
      options: [
        'Increase marketplace activity — Find products easily',
        'Find products easily — Increase marketplace activity',
        'Report suspicious products — Reduce fraudulent listings',
        'Generate revenue — Advertise products quickly'
      ],
      answer: 0,
      explain: `Business goals sit in the left column and user needs in the right: **Increase marketplace activity** pairs with **Find products easily**. (Option C reverses the columns.)`,
      ref: 'Week 4 · slide 8'
    },
    {
      id: 'ss-q4', topic: 'stakeholders-stories', type: 'mcq', likelihood: 'High',
      q: 'Which three parts make up a user story?',
      options: [
        'Role, feature, deadline',
        'As a [type of user], I want [an action or feature], So that [the benefit I receive]',
        'Title, description, acceptance test',
        'Problem, solution, risk'
      ],
      answer: 1,
      explain: `The format is **As a [type of user], I want [an action or feature], So that [the benefit I receive]**.`,
      ref: 'Week 4 · slide 9'
    },
    {
      id: 'ss-q5', topic: 'stakeholders-stories', type: 'mcq', likelihood: 'Medium',
      q: 'Which of these is an acceptance criterion for Create Product Listing?',
      options: [
        'The founder must approve the listing',
        'Price must be valid and greater than zero',
        'The student must be in the Computer Science department',
        'The listing must get at least ten views'
      ],
      answer: 1,
      explain: `The criteria include: seller must be authenticated; product name and description provided; **price must be valid and greater than zero**; at least one image if required by the agreed business rule; invalid submissions rejected with an appropriate error; successful listings appear according to the agreed publishing rules.`,
      ref: 'Week 4 · slide 10'
    },
    {
      id: 'ss-q6', topic: 'stakeholders-stories', type: 'mcq', likelihood: 'Medium',
      q: 'Which stakeholders do engineers most often forget first?',
      options: [
        'The founder and student sellers',
        'Customer support and the finance team',
        'Student buyers and campus administrators',
        'The backend engineers themselves'
      ],
      answer: 1,
      explain: `The notes ask which stakeholder engineers forget first: **usually support and finance**. They receive every complaint the API produces and care about every transaction.`,
      ref: 'Week 4 · slide 5'
    },
    {
      id: 'ss-q7', topic: 'stakeholders-stories', type: 'tf', likelihood: 'High',
      q: 'An unresolved question such as "will payments happen inside the platform?" belongs in the findings list as a confirmed decision.',
      options: ['True', 'False'],
      answer: 1,
      explain: `False. The notes are explicit: **never document an assumption as an approved business requirement.** Unresolved questions go in their own list — verification, payments, delivery and commission were all still open.`,
      ref: 'Week 4 · slide 7'
    },
    {
      id: 'ss-q8', topic: 'stakeholders-stories', type: 'tf', likelihood: 'High',
      q: 'The "so that" clause of a user story is optional and can usually be skipped.',
      options: ['True', 'False'],
      answer: 1,
      explain: `False. The *so that* part is **the most important and the most often skipped**. It states the benefit, and if you cannot write it, you may not need the feature.`,
      ref: 'Week 4 · slide 9'
    },
    {
      id: 'ss-q9', topic: 'stakeholders-stories', type: 'tf', likelihood: 'Medium',
      q: 'Acceptance criteria are only useful to QA engineers.',
      options: ['True', 'False'],
      answer: 1,
      explain: `False. Frontend developers understand interface behaviour, backend developers understand validation and system behaviour, **QA engineers know what to test**, and product managers know when to say the feature is complete.`,
      ref: 'Week 4 · slide 10'
    },
    {
      id: 'ss-q10', topic: 'stakeholders-stories', type: 'fill', likelihood: 'High',
      q: 'The four interview question groups are business, user, product and ______ questions.',
      answer: 'transaction',
      accept: ['Transaction'],
      explain: `Slide 6 lists four cards: business, user, product and **transaction** questions.`,
      ref: 'Week 4 · slide 6'
    },
    {
      id: 'ss-q11', topic: 'stakeholders-stories', type: 'fill', likelihood: 'Medium',
      q: 'A stakeholder is any individual or group with an interest in a product, its development, ______ or success.',
      answer: 'operation',
      accept: ['Operation'],
      explain: `The definition on slide 5 is: interest in a product, its development, **operation** or success.`,
      ref: 'Week 4 · slide 5'
    },
    {
      id: 'ss-q12', topic: 'stakeholders-stories', type: 'short', likelihood: 'High',
      q: 'What is the difference between a user need and a business goal?',
      answer: 'Business goals are what the organisation wants to achieve, such as increasing marketplace activity or generating revenue. User needs are what the people using the product want to accomplish, such as finding products easily or purchasing affordable products. They are linked outcomes with different owners.',
      accept: [
        'business goals are what the organisation wants, user needs are what the users want to accomplish',
        'goals are organisational outcomes, needs are what users are trying to do'
      ],
      explain: `Slide 8: different owners, linked outcomes. The business wants to reduce fraudulent listings; the user wants to report suspicious products.`,
      ref: 'Week 4 · slide 8'
    },
    {
      id: 'ss-q13', topic: 'stakeholders-stories', type: 'short', likelihood: 'High',
      q: 'Turn this user need into a product requirement: "I want to know the seller is real."',
      answer: 'The system shall allow authenticated users to view verified seller information for a listing, so that buyers can identify genuine student sellers before making contact.',
      accept: [
        'the system shall allow authenticated users to view verified seller details for a listing',
        'the system shall show verified seller information so buyers can identify genuine sellers'
      ],
      explain: `The deck teaches the translation: "I want to find products without searching through several WhatsApp groups" becomes "The system shall allow authenticated users to search available product listings using keywords and categories". The engineering words are: system shall, authenticated, keywords, categories.`,
      ref: 'Week 4 · slide 8'
    },
    {
      id: 'ss-q14', topic: 'stakeholders-stories', type: 'code', likelihood: 'Medium',
      q: 'Which acceptance criterion maps to each piece of backend work for Create Product Listing?',
      answer: 'Seller must be authenticated → auth middleware. Name and description provided → validation. Price greater than zero → the validator. Invalid submissions rejected with an appropriate error → a 400 response with a clear message. Image rule → depends on an agreed business rule, so it is a question for the founder. Publishing rules → the agreed publishing rules decide when the listing appears.',
      accept: [
        'auth middleware, validation, price validator, 400 response with a clear message, image rule depends on an agreed business rule',
        'authenticated to auth middleware, required fields to validation, price to the validator, invalid input to 400'
      ],
      explain: `Slide 10 and the notes map each bullet to code, and flag that the image rule depends on an agreed business rule — so it is a question for the founder.`,
      ref: 'Week 4 · slide 10'
    }
  );

  M.cards.push(
    { id: 'ss-c1', topic: 'stakeholders-stories', front: 'What is a stakeholder?', back: 'Any individual or group that has an interest in a product, its development, operation or success.', tag: 'definition' },
    { id: 'ss-c2', topic: 'stakeholders-stories', front: 'Why identify stakeholders?', back: 'Different stakeholders have different expectations, and understanding them helps us avoid building a product that solves the wrong problem.', tag: 'concept' },
    { id: 'ss-c3', topic: 'stakeholders-stories', front: 'Name the six Campus Connect stakeholders.', back: 'Founder, student sellers, student buyers, campus administrators, customer support, finance team.', tag: 'term' },
    { id: 'ss-c4', topic: 'stakeholders-stories', front: 'What does the finance team care about?', back: 'Revenue and transaction management.', tag: 'term' },
    { id: 'ss-c5', topic: 'stakeholders-stories', front: 'What does campus administration care about?', back: 'Rules and accountability.', tag: 'term' },
    { id: 'ss-c6', topic: 'stakeholders-stories', front: 'What is a stakeholder interview?', back: 'A structured conversation designed to discover business problems, user expectations and product requirements.', tag: 'definition' },
    { id: 'ss-c7', topic: 'stakeholders-stories', front: 'What are the four groups of interview questions?', back: 'Business, user, product and transaction questions.', tag: 'term' },
    { id: 'ss-c8', topic: 'stakeholders-stories', front: 'What is the objective of a stakeholder interview?', back: 'To uncover requirements, not make assumptions.', tag: 'concept' },
    { id: 'ss-c9', topic: 'stakeholders-stories', front: 'What must a stakeholder meeting produce?', back: 'Documented findings — a meeting that produces no document did not happen.', tag: 'concept' },
    { id: 'ss-c10', topic: 'stakeholders-stories', front: 'Why keep confirmed decisions and unresolved questions in separate lists?', back: 'Never document an assumption as an approved business requirement. The open questions tell you what you do not yet know.', tag: 'concept' },
    { id: 'ss-c11', topic: 'stakeholders-stories', front: 'What were the four unresolved questions in the Campus Connect meeting notes?', back: 'How will student verification work? Will payments happen inside the platform? Who handles delivery? Will the platform charge commission?', tag: 'term' },
    { id: 'ss-c12', topic: 'stakeholders-stories', front: 'Business goal vs user need', back: 'Business goals are what the organisation wants to achieve. User needs are what the people using the product want to accomplish.', tag: 'comparison' },
    { id: 'ss-c13', topic: 'stakeholders-stories', front: 'What is a user story?', back: 'A feature described from the perspective of the person who will use it, in three parts: as a, I want, so that.', tag: 'definition' },
    { id: 'ss-c14', topic: 'stakeholders-stories', front: 'Why is the "so that" clause the most important part of a user story?', back: 'It states the benefit. If you cannot write it, you may not need the feature.', tag: 'concept' },
    { id: 'ss-c15', topic: 'stakeholders-stories', front: 'Give the Campus Connect user story for uploading a product.', back: 'As a seller, I want to upload a product so that other students can discover it.', tag: 'term' },
    { id: 'ss-c16', topic: 'stakeholders-stories', front: 'Give the user story for marking a product as sold.', back: 'As a seller, I want to mark a product as sold so that buyers know it is unavailable.', tag: 'term' },
    { id: 'ss-c17', topic: 'stakeholders-stories', front: 'What are acceptance criteria?', back: 'The conditions that must be satisfied before a feature is considered complete.', tag: 'definition' },
    { id: 'ss-c18', topic: 'stakeholders-stories', front: 'User story vs acceptance criteria', back: 'A story says what the user wants. Acceptance criteria say when we are done.', tag: 'comparison' },
    { id: 'ss-c19', topic: 'stakeholders-stories', front: 'Who reads acceptance criteria?', back: 'Frontend developers (interface behaviour), backend developers (validation and system behaviour), QA engineers (what to test) and product managers (when it is complete).', tag: 'term' },
    { id: 'ss-c20', topic: 'stakeholders-stories', front: 'What does a valid product requirement look like, compared with a raw user need?', back: 'The need says "I want to find products without searching through several WhatsApp groups". The requirement says "The system shall allow authenticated users to search available product listings using keywords and categories" — buildable and testable.', tag: 'comparison' }
  );
})();
