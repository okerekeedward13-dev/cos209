/* Topic: The PRD — what it is, its eleven sections, and the Campus Connect example.
   Source: Week 4 slides 16, 17, 18, 19, 20. */
(function () {
  const M = window.COS209;

  M.topics.push({
    id: 'prd',
    part: 'A',
    order: 100,
    title: 'The PRD: What It Is, Its Sections, and the Campus Connect Example',
    deck: 'Week 4',
    slides: '16-20',
    icon: '📄',
    summary: [
      `A **PRD** is a structured document that explains what product we are building, why we are building it, who the product is for, what users should be able to do, what requirements the system must satisfy, and what is included and excluded from the first release. Think of it as a **shared agreement between the business and the engineering team**.`,
      `A professional PRD has **eleven sections**: product overview, problem statement, business objectives, target users, stakeholders, user stories, functional requirements, non-functional requirements, scope and priorities, acceptance criteria, and assumptions and open questions. The last one matters — **mature teams write down what they do not know**.`,
      `The lecture closes by linking the whole lesson into six steps: stakeholder discovery; identify goals and user needs; write user stories and acceptance criteria; define functional and non-functional requirements; prioritise with MoSCoW; produce the PRD. **A PRD is not new work — it is the lesson's work assembled in one place.**`
    ],
    bullets: [
      `**Product overview** — what is the product? **Problem statement** — what problem are we solving? **Business objectives** — what does the business want?`,
      `**Target users** — who will use the product? **Stakeholders** — who is involved or affected? **User stories** — what do users want to accomplish?`,
      `**Functional requirements** — what must the system do? **Non-functional requirements** — how well must it operate?`,
      `**Scope and priorities** — what is included in the MVP? **Acceptance criteria** — how do we verify features? **Assumptions and open questions** — what remains unconfirmed?`,
      `Campus Connect PRD — **Product overview**: a student-focused marketplace that enables university students to buy and sell products within their academic community.`,
      `**Problem statement**: students rely on fragmented communication channels to advertise and discover products, making product discovery and seller accountability difficult.`,
      `**Proposed solution**: a central marketplace where registered students can create product listings, discover products and connect with other students.`,
      `**Target users**: student buyers, student sellers, marketplace administrators.`,
      `**MVP features**: registration, product listing management, product browsing and search, product details, buyer-to-seller communication, basic listing moderation.`,
      `**Success metrics**: registered students, active product listings, active buyers and sellers, percentage of listings resulting in successful sales, reported suspicious listings.`,
      `The six steps: stakeholder discovery → identify goals and user needs → user stories and acceptance criteria → functional and non-functional requirements → MoSCoW → the PRD.`,
      `Final takeaway: **understand the problem before writing the solution.**`
    ],
    keyTerms: [
      { term: 'PRD', def: 'Product Requirements Document — a structured document that is the shared agreement between the business and the engineering team.' },
      { term: 'Product overview', def: 'What is the product?' },
      { term: 'Problem statement', def: 'What problem are we solving?' },
      { term: 'Success metrics', def: 'How we will know the product is working — registered students, active listings, active buyers and sellers, percentage of listings resulting in sales, reported suspicious listings.' }
    ],
    table: {
      head: ['PRD section', 'What it explains'],
      rows: [
        ['Product overview', 'What is the product?'],
        ['Problem statement', 'What problem are we solving?'],
        ['Business objectives', 'What does the business want?'],
        ['Target users', 'Who will use the product?'],
        ['Stakeholders', 'Who is involved or affected?'],
        ['User stories', 'What do users want to accomplish?'],
        ['Functional requirements', 'What must the system do?'],
        ['Non-functional requirements', 'How well must it operate?'],
        ['Scope and priorities', 'What is included in the MVP?'],
        ['Acceptance criteria', 'How do we verify features?'],
        ['Assumptions and open questions', 'What remains unconfirmed?']
      ]
    },
    diagram: {
      title: 'The six steps that produce a PRD',
      type: 'flow',
      items: ['Stakeholder discovery', 'Goals and user needs', 'User stories & acceptance criteria', 'Functional & non-functional requirements', 'MoSCoW prioritisation', 'Produce the PRD'],
      caption: 'Each step feeds the next one. A PRD is not new work — it is the lesson’s work assembled in one place.'
    },
    quick: [
      `A **PRD** explains what to build, why, who for, what users should do, what requirements to satisfy, and what is in and out of the first release.`,
      `It is a **shared agreement between the business and the engineering team**.`,
      `**Eleven sections**: product overview, problem statement, business objectives, target users, stakeholders, user stories, functional requirements, non-functional requirements, scope and priorities, acceptance criteria, assumptions and open questions.`,
      `**Mature teams write down what they do not know** — that is why assumptions and open questions is a PRD section.`,
      `Campus Connect PRD **problem statement**: students rely on fragmented communication channels to advertise and discover products, making product discovery and seller accountability difficult.`,
      `**Target users**: student buyers, student sellers, marketplace administrators.`,
      `**Success metrics**: registered students, active listings, active buyers and sellers, percentage of listings resulting in sales, reported suspicious listings.`,
      `**Understand the problem before writing the solution.**`
    ],
    src: 'Week 4 · slides 16-20'
  });

  M.questions.push(
    {
      id: 'prd-q1', topic: 'prd', type: 'mcq', likelihood: 'High',
      q: 'What is the PRD?',
      options: [
        'A database schema for the project',
        'A structured document that explains what to build, why, who for, and what is in and out of the first release',
        'A Gantt chart of the sprint plan',
        'A list of API endpoints'
      ],
      answer: 1,
      explain: `A PRD is a structured document covering the six questions on slide 16, and it is the **shared agreement between the business and the engineering team**.`,
      ref: 'Week 4 · slide 16'
    },
    {
      id: 'prd-q2', topic: 'prd', type: 'mcq', likelihood: 'High',
      q: 'Which PRD section answers "What remains unconfirmed?"',
      options: [
        'Scope and priorities',
        'Acceptance criteria',
        'Assumptions and open questions',
        'Business objectives'
      ],
      answer: 2,
      explain: `**Assumptions and open questions** — what remains unconfirmed? The notes add that mature teams write down what they do not know.`,
      ref: 'Week 4 · slide 17'
    },
    {
      id: 'prd-q3', topic: 'prd', type: 'mcq', likelihood: 'Medium',
      q: 'Which PRD section explains "What is included in the MVP?"',
      options: ['Target users', 'Scope and priorities', 'Stakeholders', 'Product overview'],
      answer: 1,
      explain: `**Scope and priorities** — what is included in the MVP?`,
      ref: 'Week 4 · slide 17'
    },
    {
      id: 'prd-q4', topic: 'prd', type: 'mcq', likelihood: 'Medium',
      q: 'Which of these is a Campus Connect success metric?',
      options: [
        'Number of lines of code written',
        'Registered students, active listings, and the percentage of listings resulting in successful sales',
        'Number of meetings held with the founder',
        'The number of database tables'
      ],
      answer: 1,
      explain: `Success metrics answer how we will know the product is working: **registered students, active product listings, active buyers and sellers, percentage of listings resulting in successful sales, reported suspicious listings**.`,
      ref: 'Week 4 · slide 18'
    },
    {
      id: 'prd-q5', topic: 'prd', type: 'tf', likelihood: 'High',
      q: 'A PRD is a new piece of work that is separate from stakeholder interviews, user stories and requirements.',
      options: ['True', 'False'],
      answer: 1,
      explain: `False. The notes are explicit: **a PRD is not new work. It is the lesson’s work assembled in one place** — stakeholders from slide 5, user stories from 9, acceptance criteria from 10, and so on.`,
      ref: 'Week 4 · slide 17'
    },
    {
      id: 'prd-q6', topic: 'prd', type: 'tf', likelihood: 'High',
      q: 'The PRD gives designers, frontend developers, backend developers and testers a common understanding of the product.',
      options: ['True', 'False'],
      answer: 0,
      explain: `True. Everyone reads the same document, so nobody builds from a private memory of a meeting.`,
      ref: 'Week 4 · slide 16'
    },
    {
      id: 'prd-q7', topic: 'prd', type: 'tf', likelihood: 'Medium',
      q: 'A PRD is a living document — when an open question is answered, it is updated.',
      options: ['True', 'False'],
      answer: 0,
      explain: `True. The notes call it a living document: when an open question is answered, we update it.`,
      ref: 'Week 4 · slide 16'
    },
    {
      id: 'prd-q8', topic: 'prd', type: 'fill', likelihood: 'High',
      q: 'PRD stands for Product ______ Document.',
      answer: 'Requirements',
      accept: ['requirements'],
      explain: `**Product Requirements Document.**`,
      ref: 'Week 4 · slide 16'
    },
    {
      id: 'prd-q9', topic: 'prd', type: 'fill', likelihood: 'Medium',
      q: 'The PRD problem statement for Campus Connect says students rely on ______ communication channels.',
      answer: 'fragmented',
      accept: ['Fragmented'],
      explain: `Students rely on **fragmented** communication channels to advertise and discover products, making product discovery and seller accountability difficult.`,
      ref: 'Week 4 · slide 18'
    },
    {
      id: 'prd-q10', topic: 'prd', type: 'short', likelihood: 'High',
      q: 'List the eleven sections a professional PRD should contain.',
      answer: 'Product overview, problem statement, business objectives, target users, stakeholders, user stories, functional requirements, non-functional requirements, scope and priorities, acceptance criteria, and assumptions and open questions.',
      accept: [
        'overview, problem statement, business objectives, target users, stakeholders, user stories, functional requirements, non-functional requirements, scope and priorities, acceptance criteria, assumptions and open questions',
        'product overview problem statement business objectives target users stakeholders user stories functional requirements non-functional requirements scope and priorities acceptance criteria assumptions and open questions'
      ],
      explain: `Slide 17 splits them across two tables — context on the left, the build contract on the right.`,
      ref: 'Week 4 · slide 17'
    },
    {
      id: 'prd-q11', topic: 'prd', type: 'short', likelihood: 'High',
      q: 'What are the six steps that connect everything in the lesson and produce a PRD?',
      answer: '1. Stakeholder discovery — understand the business and its users. 2. Identify goals and user needs — understand what the business and users expect. 3. Write user stories and acceptance criteria — define what users want and how to verify it. 4. Define functional and non-functional requirements — describe system behaviour and quality expectations. 5. Prioritise with MoSCoW — determine what belongs in the MVP. 6. Produce the PRD — a shared product requirements document.',
      accept: [
        'stakeholder discovery, goals and user needs, user stories and acceptance criteria, functional and non-functional requirements, moscow, produce the prd',
        'discover stakeholders, identify goals and needs, write stories and acceptance criteria, define requirements, prioritise with moscow, produce the prd'
      ],
      explain: `Slide 19 lists the six steps in order, and each step feeds the next one.`,
      ref: 'Week 4 · slide 19'
    },
    {
      id: 'prd-q12', topic: 'prd', type: 'short', likelihood: 'Medium',
      q: 'Why does a PRD belong in the hands of frontend, backend, designers and testers alike?',
      answer: 'Because it gives them a common understanding of the product, so nobody builds from a private memory of a meeting. It prevents the situation where the frontend and backend developers remember different rules for price, which produces bugs and arguments.',
      accept: [
        'it is a shared agreement so everyone builds from the same rules, not private memories of a meeting',
        'common understanding prevents disagreements between frontend and backend over rules like price'
      ],
      explain: `Slide 16 and its notes: designers, frontend developers, backend developers and testers all read the same document.`,
      ref: 'Week 4 · slide 16'
    }
  );

  M.cards.push(
    { id: 'prd-c1', topic: 'prd', front: 'What is a PRD?', back: 'A structured document that explains what product we are building, why, who it is for, what users should be able to do, what requirements the system must satisfy, and what is included and excluded from the first release.', tag: 'definition' },
    { id: 'prd-c2', topic: 'prd', front: 'What is the PRD in one line of business terms?', back: 'A shared agreement between the business and the engineering team.', tag: 'concept' },
    { id: 'prd-c3', topic: 'prd', front: 'Why do all the roles read the PRD?', back: 'So designers, frontend developers, backend developers and testers share a common understanding of the product instead of private memories of a meeting.', tag: 'concept' },
    { id: 'prd-c4', topic: 'prd', front: 'Which eleven sections does a professional PRD contain?', back: 'Product overview, problem statement, business objectives, target users, stakeholders, user stories, functional requirements, non-functional requirements, scope and priorities, acceptance criteria, assumptions and open questions.', tag: 'term' },
    { id: 'prd-c5', topic: 'prd', front: 'Which PRD section explains "How do we verify features?"', back: 'Acceptance criteria.', tag: 'term' },
    { id: 'prd-c6', topic: 'prd', front: 'Which PRD section explains "Who will use the product?"', back: 'Target users.', tag: 'term' },
    { id: 'prd-c7', topic: 'prd', front: 'Why is "assumptions and open questions" a PRD section?', back: 'Because mature teams write down what they do not know.', tag: 'concept' },
    { id: 'prd-c8', topic: 'prd', front: 'How does the PRD state the problem?', back: 'Students rely on fragmented communication channels to advertise and discover products, making product discovery and seller accountability difficult.', tag: 'term' },
    { id: 'prd-c9', topic: 'prd', front: 'What is the Campus Connect proposed solution?', back: 'A central marketplace where registered students can create product listings, discover products and connect with other students.', tag: 'term' },
    { id: 'prd-c10', topic: 'prd', front: 'Who are the three target user groups in the Campus Connect PRD?', back: 'Student buyers, student sellers, marketplace administrators.', tag: 'term' },
    { id: 'prd-c11', topic: 'prd', front: 'List the six MVP features in the Campus Connect PRD.', back: 'Registration, product listing management, product browsing and search, product details, buyer-to-seller communication, basic listing moderation.', tag: 'term' },
    { id: 'prd-c12', topic: 'prd', front: 'List the five Campus Connect success metrics.', back: 'Registered students, active product listings, active buyers and sellers, percentage of listings resulting in successful sales, reported suspicious listings.', tag: 'term' },
    { id: 'prd-c13', topic: 'prd', front: 'Why do success metrics belong in a PRD?', back: 'To answer how we will know the product is working.', tag: 'concept' },
    { id: 'prd-c14', topic: 'prd', front: 'What are the six steps that produce a PRD?', back: 'Stakeholder discovery → identify goals and user needs → user stories and acceptance criteria → functional and non-functional requirements → MoSCoW prioritisation → produce the PRD.', tag: 'term' },
    { id: 'prd-c15', topic: 'prd', front: 'Is the PRD separate work from the rest of the lesson?', back: 'No. A PRD is not new work — it is the lesson’s work assembled in one place.', tag: 'concept' },
    { id: 'prd-c16', topic: 'prd', front: 'What is the final takeaway of Week 4?', back: 'Understand the problem before writing the solution.', tag: 'concept' }
  );
})();
