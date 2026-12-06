/* Topic: the Week 5 framing, the four-chapter road map, and the two-person architecture assignment.
   Source: Week 5 slides 1, 2, 20. */
(function () {
  const M = window.COS209;

  M.topics.push({
    id: 'week5-frame-and-assignment',
    part: 'C',
    order: 220,
    title: 'The Week 5 Story, the Road Map and the Assignment',
    deck: 'Week 5',
    slides: '1, 2, 20',
    icon: '🗺️',
    summary: [
      `**From what to how.** Week 4 answered *what are we building?* — Week 5 answers *how should we build it?* The story of Campus Connect is told through **one power bank**: we follow Ada's listing from her phone, through our system, into a **PostgreSQL** database and out onto the internet. **Nobody can build from the PRD alone, because it does not say where the code lives, which database we use or where the app runs.**`,
      `**Meet the cast.** **Ada** — seller, has a power bank to sell before exams. **Tunde** — buyer, needs a power bank for the hostel. **The admin** — reviews reported listings. **Ada does not care about architecture. She cares that her power bank sells. Our job is to make sure the system behind that sale is solid.**`,
      `**The story in four chapters.** 1 *Ada's request* (slides 3-7) — from PRD to layers and components. 2 *The shape of the system* (slides 8-11) — monolith or microservices, context and container diagrams. 3 *Choosing the tools* (slides 12-18) — criteria, language, PostgreSQL, hosting, build vs buy. 4 *Writing it down* (slides 19-20) — Architecture Decision Records and the assignment. The deliverable is **\`/docs/02-architecture.md\`**.`
    ],
    bullets: [
      `**From what to how.** Week 4 answered *what are we building?* This week answers *how should we build it?*`,
      `The story is told through **one power bank** — Ada's listing from her phone, through the system, into a **PostgreSQL** database and out onto the internet.`,
      `**Nobody can build from the PRD alone**, because it does not say where the code lives, which database we use or where the app runs.`,
      `**Ada** — seller, has a power bank to sell before exams. **Tunde** — buyer, needs a power bank for the hostel. **The admin** — reviews reported listings.`,
      `**Ada does not care about architecture. She cares that her power bank sells.** Our job is to make sure the system behind that sale is solid.`,
      `Chapter 1 — **Ada's request** (slides 3 to 7): from PRD to layers and components; how one request moves through the backend.`,
      `Chapter 2 — **The shape of the system** (slides 8 to 11): monolith or microservices; context and container diagrams.`,
      `Chapter 3 — **Choosing the tools** (slides 12 to 18): criteria, language, PostgreSQL, hosting, and what to build or buy.`,
      `Chapter 4 — **Writing it down** (slides 19 and 20): Architecture Decision Records and the two-person assignment.`,
      `The deliverable is **\`/docs/02-architecture.md\`** in the GitHub repository, and there are two of us, so we split it in half.`,
      `**Member 1** — context diagram, **ADR-001: the architecture style**, and assembles \`02-architecture.md\`.`,
      `**Member 2** — container diagram, **ADR-002: PostgreSQL**, and the **build vs buy table and hosting plan**.`,
      `The GitHub deliverable: **\`/docs/02-architecture.md\`**, containing **both diagrams and at least two ADRs**.`,
      `Together they check every decision against a PRD requirement, and that **every ADR lists alternatives, a cost and a review trigger**.`,
      `**Final takeaway: architecture is a set of justified decisions. Write down what you chose, what you rejected and why.**`,
      `**And Ada's power bank? Sold.**`
    ],
    keyTerms: [
      { term: 'From what to how', def: 'Week 4 answered what to build; Week 5 answers how to build it.' },
      { term: '/docs/02-architecture.md', def: 'The architecture deliverable in the GitHub repository — both diagrams and at least two ADRs.' },
      { term: 'ADR-001', def: 'Member 1’s record: the architecture style — modular monolith.' },
      { term: 'ADR-002', def: 'Member 2’s record: PostgreSQL as the database.' }
    ],
    table: {
      head: ['Chapter', 'Slides', 'What it covers'],
      rows: [
        ['1 — Ada’s request', '3 to 7', 'From PRD to layers and components; how one request moves through the backend'],
        ['2 — The shape of the system', '8 to 11', 'Monolith or microservices; context and container diagrams'],
        ['3 — Choosing the tools', '12 to 18', 'Criteria, language, PostgreSQL, hosting, and what to build or buy'],
        ['4 — Writing it down', '19 and 20', 'Architecture Decision Records and the two-person assignment']
      ]
    },
    table2: {
      head: ['Member', 'What they do'],
      rows: [
        ['Member 1', 'Context diagram; ADR-001 — the architecture style; assembles 02-architecture.md'],
        ['Member 2', 'Container diagram; ADR-002 — PostgreSQL; build vs buy table and hosting plan']
      ]
    },
    diagram: {
      title: 'The four-chapter road map',
      type: 'flow',
      items: [
        '1 Ada’s request (3-7)',
        '2 The shape of the system (8-11)',
        '3 Choosing the tools (12-18)',
        '4 Writing it down (19-20) → /docs/02-architecture.md'
      ],
      caption: 'Ada does not care about architecture. She cares that her power bank sells.'
    },
    quick: [
      `**From what to how.** Week 4 = what we build; Week 5 = how we build it. Told through **one power bank** and **PostgreSQL**.`,
      `**Nobody can build from the PRD alone** — it does not say where the code lives, which database we use, or where the app runs.`,
      `The cast: **Ada** (seller, power bank before exams), **Tunde** (buyer, needs one for the hostel), **the admin** (reviews reported listings).`,
      `**Ada does not care about architecture. She cares that her power bank sells.**`,
      `Four chapters: **1 Ada’s request (3-7)** · **2 The shape of the system (8-11)** · **3 Choosing the tools (12-18)** · **4 Writing it down (19-20)**.`,
      `Deliverable: **\`/docs/02-architecture.md\`** — **both diagrams and at least two ADRs**.`,
      `**Member 1**: context diagram, **ADR-001** (architecture style), assembles the document. **Member 2**: container diagram, **ADR-002** (PostgreSQL), build vs buy table and hosting plan.`,
      `Check **every decision against a PRD requirement**, and that **every ADR lists alternatives, a cost and a review trigger**.`,
      `**Final takeaway: architecture is a set of justified decisions. Write down what you chose, what you rejected and why.**`
    ],
    src: 'Week 5 · slides 1, 2, 20'
  });

  M.questions.push(
    {
      id: 'wf-q1', topic: 'week5-frame-and-assignment', type: 'mcq', likelihood: 'High',
      q: 'What is the Week 5 architecture deliverable?',
      options: [
        '/docs/02-architecture.md, with both diagrams and at least two ADRs',
        'A running Express API with Firestore',
        'A PRD with the functional requirements',
        'A slide deck of context diagrams only'
      ],
      answer: 0,
      explain: `**The GitHub deliverable is \`/docs/02-architecture.md\`** — **both diagrams and at least two ADRs.** Week 6 builds on this document, so keep it safe.`,
      ref: 'Week 5 · slides 2, 20'
    },
    {
      id: 'wf-q2', topic: 'week5-frame-and-assignment', type: 'mcq', likelihood: 'High',
      q: 'Who writes ADR-002?',
      options: [
        'Member 1, alongside the context diagram',
        'Member 2, alongside the container diagram',
        'Both members together',
        'The team as a whole, in a meeting'
      ],
      answer: 1,
      explain: `**Member 2** — container diagram, **ADR-002: PostgreSQL**, build vs buy table and hosting plan. Member 1 writes ADR-001 on the architecture style.`,
      ref: 'Week 5 · slide 20'
    },
    {
      id: 'wf-q3', topic: 'week5-frame-and-assignment', type: 'mcq', likelihood: 'Medium',
      q: 'Why can the team not build from the PRD alone?',
      options: [
        'Because it does not say where the code lives, which database we use or where the app runs',
        'Because the PRD is written in a language the developers do not read',
        'Because the PRD does not list the functional requirements',
        'Because the PRD is only one page long'
      ],
      answer: 0,
      explain: `**Nobody can build from that alone, because it does not say where the code lives, which database we use or where the app runs.**`,
      ref: 'Week 5 · slide 1'
    },
    {
      id: 'wf-q4', topic: 'week5-frame-and-assignment', type: 'mcq', likelihood: 'Medium',
      q: 'Which chapter covers "Monolith or microservices? Context and container diagrams"?',
      options: ['Chapter 1 — Ada’s request', 'Chapter 2 — The shape of the system', 'Chapter 3 — Choosing the tools', 'Chapter 4 — Writing it down'],
      answer: 1,
      explain: `**Chapter 2 — The shape of the system (slides 8 to 11).**`,
      ref: 'Week 5 · slide 2'
    },
    {
      id: 'wf-q5', topic: 'week5-frame-and-assignment', type: 'mcq', likelihood: 'Medium',
      q: 'What two checks does the pair make together at the end?',
      options: [
        'Every decision is checked against a PRD requirement, and every ADR lists alternatives, a cost and a review trigger',
        'Every decision is checked against the schedule, and every ADR lists an author and a date',
        'Every diagram is drawn in colour, and every ADR is signed by the founder',
        'Every decision is checked by a client, and every ADR lists a competitor'
      ],
      answer: 0,
      explain: `**Together we check every decision against a PRD requirement and that every ADR lists alternatives, a cost and a review trigger.**`,
      ref: 'Week 5 · slide 20'
    },
    {
      id: 'wf-q6', topic: 'week5-frame-and-assignment', type: 'tf', likelihood: 'High',
      q: 'The final takeaway is that architecture is a set of justified decisions — write down what you chose, what you rejected and why.',
      options: ['True', 'False'],
      answer: 0,
      explain: `True. And Ada's power bank? Sold.`,
      ref: 'Week 5 · slide 20'
    },
    {
      id: 'wf-q7', topic: 'week5-frame-and-assignment', type: 'tf', likelihood: 'Medium',
      q: 'Ada is the buyer in the Week 5 story; Tunde is the seller.',
      options: ['True', 'False'],
      answer: 1,
      explain: `False. **Ada is the seller** with a power bank to sell before exams; **Tunde is the buyer** who needs one for the hostel.`,
      ref: 'Week 5 · slide 1'
    },
    {
      id: 'wf-q8', topic: 'week5-frame-and-assignment', type: 'tf', likelihood: 'Medium',
      q: 'The Week 5 deliverable must contain both diagrams and at least two ADRs.',
      options: ['True', 'False'],
      answer: 0,
      explain: `True. **Both diagrams and at least two ADRs**, in \`/docs/02-architecture.md\`.`,
      ref: 'Week 5 · slide 20'
    },
    {
      id: 'wf-q9', topic: 'week5-frame-and-assignment', type: 'fill', likelihood: 'Medium',
      q: 'The architecture deliverable lives at ______ in the GitHub repository.',
      answer: '/docs/02-architecture.md',
      accept: ['/docs/02-architecture.md', 'docs/02-architecture.md', '02-architecture.md'],
      explain: `**Our deliverable is /docs/02-architecture.md**, and there are two of us, so we split it in half.`,
      ref: 'Week 5 · slides 2, 20'
    },
    {
      id: 'wf-q10', topic: 'week5-frame-and-assignment', type: 'fill', likelihood: 'Medium',
      q: 'Member 1 writes the ______ diagram; Member 2 writes the container diagram.',
      answer: 'context',
      accept: ['context'],
      explain: `**Member 1 — context diagram, ADR-001. Member 2 — container diagram, ADR-002.**`,
      ref: 'Week 5 · slide 20'
    },
    {
      id: 'wf-q11', topic: 'week5-frame-and-assignment', type: 'short', likelihood: 'High',
      q: 'What are the four chapters of the Week 5 story, with their slide ranges?',
      answer: '1) Ada’s request — slides 3 to 7: from PRD to layers and components, how one request moves through the backend. 2) The shape of the system — slides 8 to 11: monolith or microservices, context and container diagrams. 3) Choosing the tools — slides 12 to 18: criteria, language, PostgreSQL, hosting, and what to build or buy. 4) Writing it down — slides 19 and 20: Architecture Decision Records and the two-person assignment.',
      accept: [
        'ada request slides 3-7, shape of the system 8-11, choosing the tools 12-18, writing it down 19-20',
        'one request, system shape, choosing tools, and writing decisions down, covering slides 3-7, 8-11, 12-18 and 19-20'
      ],
      explain: `Slide 2 lays out the four chapters with their slide ranges.`,
      ref: 'Week 5 · slide 2'
    },
    {
      id: 'wf-q12', topic: 'week5-frame-and-assignment', type: 'short', likelihood: 'Medium',
      q: 'How is the two-person assignment split, and what does each member produce?',
      answer: 'Member 1 draws the context diagram, writes ADR-001 on the architecture style, and assembles /docs/02-architecture.md. Member 2 draws the container diagram, writes ADR-002 on PostgreSQL, and writes the build versus buy table and the hosting plan. Together they check every decision against a PRD requirement and that every ADR lists alternatives, a cost and a review trigger.',
      accept: [
        'member 1 does the context diagram and adr-001 and assembles the document; member 2 does the container diagram adr-002 the build versus buy table and the hosting plan',
        'one member takes the context diagram and the style adr, the other takes the container diagram the postgres adr and the build-versus-buy table'
      ],
      explain: `Slide 20 gives the split member by member.`,
      ref: 'Week 5 · slide 20'
    },
    {
      id: 'wf-q13', topic: 'week5-frame-and-assignment', type: 'short', likelihood: 'Medium',
      q: 'Why is the whole Week 5 lecture told as a story about one power bank?',
      answer: 'It keeps one concrete request running through every layer — from Ada’s phone through the system into PostgreSQL and back out onto the internet — so the architecture decisions stay attached to a real need. Ada does not care about architecture; she cares that her power bank sells, and the team’s job is to make sure the system behind that sale is solid.',
      accept: [
        'so every slide follows one real listing further and the decisions stay tied to a real need; ada cares that her power bank sells, not about architecture',
        'it makes the architecture concrete by following ada listing a power bank from her phone through the database and back'
      ],
      explain: `Slide 1 sets it up and closes the lesson on slide 20 with "And Ada’s power bank? Sold."`,
      ref: 'Week 5 · slides 1, 20'
    }
  );

  M.cards.push(
    { id: 'wf-c1', topic: 'week5-frame-and-assignment', front: 'What question does Week 5 answer?', back: 'How should we build it. Week 4 answered what we are building.', tag: 'term' },
    { id: 'wf-c2', topic: 'week5-frame-and-assignment', front: 'Why can the team not build from the PRD alone?', back: 'Because it does not say where the code lives, which database we use or where the app runs.', tag: 'concept' },
    { id: 'wf-c3', topic: 'week5-frame-and-assignment', front: 'What is the Week 5 story told through?', back: 'One power bank — Ada’s listing from her phone, through the system, into PostgreSQL and out onto the internet.', tag: 'term' },
    { id: 'wf-c4', topic: 'week5-frame-and-assignment', front: 'Who is Ada?', back: 'The seller. She has a power bank to sell before exams.', tag: 'definition' },
    { id: 'wf-c5', topic: 'week5-frame-and-assignment', front: 'Who is Tunde?', back: 'The buyer. He needs a power bank for the hostel.', tag: 'definition' },
    { id: 'wf-c6', topic: 'week5-frame-and-assignment', front: 'Who is the admin?', back: 'Reviews reported listings.', tag: 'definition' },
    { id: 'wf-c7', topic: 'week5-frame-and-assignment', front: 'List the four chapters and their slide ranges.', back: '1 Ada’s request (3-7); 2 The shape of the system (8-11); 3 Choosing the tools (12-18); 4 Writing it down (19-20).', tag: 'term' },
    { id: 'wf-c8', topic: 'week5-frame-and-assignment', front: 'What is the architecture deliverable?', back: '/docs/02-architecture.md — both diagrams and at least two ADRs.', tag: 'term' },
    { id: 'wf-c9', topic: 'week5-frame-and-assignment', front: 'What does Member 1 do?', back: 'Context diagram; ADR-001 on the architecture style; assembles 02-architecture.md.', tag: 'term' },
    { id: 'wf-c10', topic: 'week5-frame-and-assignment', front: 'What does Member 2 do?', back: 'Container diagram; ADR-002 on PostgreSQL; the build vs buy table and hosting plan.', tag: 'term' },
    { id: 'wf-c11', topic: 'week5-frame-and-assignment', front: 'What two checks do the pair make together?', back: 'Every decision is checked against a PRD requirement, and every ADR lists alternatives, a cost and a review trigger.', tag: 'term' },
    { id: 'wf-c12', topic: 'week5-frame-and-assignment', front: 'What is the final takeaway of Week 5?', back: 'Architecture is a set of justified decisions. Write down what you chose, what you rejected and why.', tag: 'concept' },
    { id: 'wf-c13', topic: 'week5-frame-and-assignment', front: 'What does Ada care about?', back: 'That her power bank sells. The team’s job is to make sure the system behind that sale is solid.', tag: 'concept' }
  );
})();
