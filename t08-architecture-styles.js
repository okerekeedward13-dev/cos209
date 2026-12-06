/* Topic: Monolith vs modular monolith vs microservices, and the ADR that records it.
   Source: Week 5 slides 8, 9, 19. */
(function () {
  const M = window.COS209;

  M.topics.push({
    id: 'architecture-styles',
    part: 'C',
    order: 80,
    title: 'Monolith, Modular Monolith, Microservices — and ADR-001',
    deck: 'Week 5',
    slides: '8, 9, 19',
    icon: '🏢',
    summary: [
      `A **monolith** is one app, one codebase, one database — simple to build and deploy, one place to debug, but it tangles without discipline and scales as one block. A **modular monolith** is still one app, split into clear modules — simple deployment, and a module can become a service later, but it needs discipline to keep the boundaries. **Microservices** are small services deployed separately — each scales alone and failures stay isolated, but network calls can fail and it needs a bigger team.`,
      `The comparison table turns it into a decision: a team of two, changing requirements and five features, one database, no part that needs to scale alone. **Modular monolith is proposed for the MVP**, and it is recorded as **ADR-001**.`,
      `An **ADR records one decision and why**: title, status, context, decision, alternatives, consequences, plus a review trigger. ADR-001 lists plain monolith and microservices as the alternatives, and states its costs — boundaries must be kept and the app scales as one unit. **An ADR with no cost is incomplete.**`
    ],
    bullets: [
      `**Monolith** — one app, one codebase, one database. Strengths: simple to build and deploy, one place to debug. Weaknesses: tangles without discipline, scales as one block.`,
      `**Modular monolith** — one app split into clear modules. Strengths: simple deployment, a module can become a service later. Weaknesses: needs discipline to keep boundaries.`,
      `**Microservices** — small services, each deployed separately. Strengths: scale each service alone, failures stay isolated. Weaknesses: network calls can fail, needs a bigger team.`,
      `Ada in a **monolith**: her listing, login and search all run in one app.`,
      `Ada in a **modular monolith**: Listings, Auth and Search are separate modules in the same app.`,
      `Ada in **microservices**: five services for two students to run — too much for an MVP.`,
      `Deployment: monolith one unit, modular monolith one unit, microservices many services.`,
      `Complexity: low, medium, high. Scaling: whole app, whole app, per service.`,
      `Best when: starting out, growth expected, proven need.`,
      `The decision for Campus Connect: **modular monolith**, recorded as **ADR-001**.`,
      `ADR-001 review trigger: **search must scale alone, or several teams release separately**.`,
      `ADR-002: PostgreSQL as the database — alternatives Cloud Firestore or MongoDB; review trigger is search outgrowing Postgres full-text, or hosting cost rising sharply.`
    ],
    keyTerms: [
      { term: 'Monolith', def: 'One app, one codebase, one database. Simple to build and deploy, but tangles without discipline and scales as one block.' },
      { term: 'Modular monolith', def: 'One app split into clear modules. Simple deployment, and a module can become a service later, but boundaries need discipline.' },
      { term: 'Microservices', def: 'Small services, each deployed separately. Scale each service alone and failures stay isolated, but network calls can fail and it needs a bigger team.' },
      { term: 'ADR', def: 'Architecture Decision Record — records one decision and why: title, status, context, decision, alternatives, consequences.' },
      { term: 'Review trigger', def: 'The condition that would make you revisit a decision. ADR-001: search must scale alone, or several teams release separately.' }
    ],
    table: {
      head: ['', 'Monolith', 'Modular monolith', 'Microservices'],
      rows: [
        ['Deployment', 'One unit', 'One unit', 'Many services'],
        ['Team size', 'Small', 'Small to medium', 'Several teams'],
        ['Complexity', 'Low', 'Medium', 'High'],
        ['Scaling', 'Whole app', 'Whole app', 'Per service'],
        ['Best when', 'Starting out', 'Growth expected', 'Proven need']
      ]
    },
    diagram: {
      title: 'Three ways to shape the system',
      type: 'grid',
      items: [
        'Monolith — one app, one codebase, one database',
        'Modular monolith — one app split into clear modules',
        'Microservices — small services, each deployed separately'
      ],
      caption: 'For a team of two with five MVP features and one database, microservices are too much.'
    },
    quick: [
      `**Monolith**: one app, one codebase, one database. Simple to build, one place to debug; tangles without discipline, scales as one block.`,
      `**Modular monolith**: one app, clear modules inside. Simple deployment, a module can become a service later; needs discipline to keep boundaries.`,
      `**Microservices**: small services deployed separately. Scale each alone, failures stay isolated; network calls can fail, needs a bigger team.`,
      `Table: deployment one/one/many · team size small, small-to-medium, several · complexity low/medium/high · scaling whole app, whole app, per service · best when starting out, growth expected, proven need.`,
      `**Campus Connect MVP: modular monolith**, recorded as **ADR-001**.`,
      `An **ADR** records one decision and why: title, status, context, decision, alternatives, consequences — plus a review trigger.`,
      `**An ADR with no cost is incomplete.** ADR-001 lists boundaries must be kept and the app scales as one unit.`,
      `ADR-002 is PostgreSQL; alternatives were Cloud Firestore or MongoDB.`
    ],
    src: 'Week 5 · slides 8, 9, 19'
  });

  M.questions.push(
    {
      id: 'as-q1', topic: 'architecture-styles', type: 'mcq', likelihood: 'High',
      q: 'Which architecture style was proposed for the Campus Connect MVP?',
      options: ['Monolith', 'Modular monolith', 'Microservices', 'Serverless'],
      answer: 1,
      explain: `A team of two, changing requirements and five features, one database, and no part that needs to scale alone points to a **modular monolith**. It is recorded as **ADR-001**.`,
      ref: 'Week 5 · slides 8-9'
    },
    {
      id: 'as-q2', topic: 'architecture-styles', type: 'mcq', likelihood: 'High',
      q: 'Under the comparison table, how does microservices scale?',
      options: ['The whole app', 'Per service', 'Not at all', 'By adding more databases'],
      answer: 1,
      explain: `The table reads **Scaling: whole app, whole app, per service**. Only microservices scale each service on its own.`,
      ref: 'Week 5 · slide 9'
    },
    {
      id: 'as-q3', topic: 'architecture-styles', type: 'mcq', likelihood: 'High',
      q: 'Which is a weakness of microservices?',
      options: [
        'Failures stay isolated',
        'Each service can scale on its own',
        'Network calls can fail',
        'Each service is deployed separately'
      ],
      answer: 2,
      explain: `**Network calls can fail** and **it needs a bigger team** are the weaknesses. Scaling each service alone and failures staying isolated are the strengths.`,
      ref: 'Week 5 · slide 8'
    },
    {
      id: 'as-q4', topic: 'architecture-styles', type: 'mcq', likelihood: 'High',
      q: 'What does an ADR record?',
      options: [
        'The database schema and the API routes',
        'One decision and why: title, status, context, decision, alternatives, consequences',
        'The sprint plan and the team roster',
        'Only the code that was written'
      ],
      answer: 1,
      explain: `An ADR records **one decision and why**: title, status, context, decision, alternatives, consequences — and the lecture adds a review trigger.`,
      ref: 'Week 5 · slide 19'
    },
    {
      id: 'as-q5', topic: 'architecture-styles', type: 'mcq', likelihood: 'Medium',
      q: 'What is the review trigger recorded in ADR-001?',
      options: [
        'When the founder asks for AI recommendations',
        'When search must scale alone, or several teams release separately',
        'When PostgreSQL hosting costs rise',
        'When the team grows to five developers'
      ],
      answer: 1,
      explain: `ADR-001 lists **search must scale alone, or several teams release separately**. Hosting cost rising sharply is ADR-002’s trigger, not ADR-001’s.`,
      ref: 'Week 5 · slide 19'
    },
    {
      id: 'as-q6', topic: 'architecture-styles', type: 'tf', likelihood: 'High',
      q: 'A modular monolith and a monolith are both deployed as one unit.',
      options: ['True', 'False'],
      answer: 0,
      explain: `True. The table shows deployment as **one unit** for both — the difference is that the modular monolith is split into clear modules inside that one app.`,
      ref: 'Week 5 · slide 9'
    },
    {
      id: 'as-q7', topic: 'architecture-styles', type: 'tf', likelihood: 'High',
      q: 'An ADR that lists no costs or downsides is complete.',
      options: ['True', 'False'],
      answer: 1,
      explain: `False. The notes are blunt: **an ADR with no cost is incomplete.** Both ADRs list a downside — ADR-001 says boundaries must be kept and the app scales as one unit.`,
      ref: 'Week 5 · slide 19'
    },
    {
      id: 'as-q8', topic: 'architecture-styles', type: 'tf', likelihood: 'Medium',
      q: 'A monolith is simple to build and deploy, and one place to debug.',
      options: ['True', 'False'],
      answer: 0,
      explain: `True. Those are the monolith’s two strengths: **simple to build and deploy** and **one place to debug**.`,
      ref: 'Week 5 · slide 8'
    },
    {
      id: 'as-q9', topic: 'architecture-styles', type: 'fill', likelihood: 'High',
      q: 'The Campus Connect architecture decision is recorded as ADR-______.',
      answer: '001',
      accept: ['1', 'ADR-001'],
      explain: `**ADR-001: Use a modular monolith**, status Proposed (class example).`,
      ref: 'Week 5 · slide 19'
    },
    {
      id: 'as-q10', topic: 'architecture-styles', type: 'fill', likelihood: 'Medium',
      q: 'The two alternatives listed in ADR-001 are a plain ______, or microservices.',
      answer: 'monolith',
      accept: ['monolith', 'plain monolith'],
      explain: `ADR-001 lists **a plain monolith, or microservices** as the alternatives.`,
      ref: 'Week 5 · slide 19'
    },
    {
      id: 'as-q11', topic: 'architecture-styles', type: 'short', likelihood: 'High',
      q: 'Why was a modular monolith chosen over microservices for the Campus Connect MVP?',
      answer: 'The team is two students, the requirements are still changing, there are five MVP features and one database, and no part needs to scale alone yet — so the first three answers point to a monolith or modular monolith while the last two rule out microservices. A modular monolith keeps clear module boundaries so a module can be split into a service later if the need ever arises. It is recorded as ADR-001.',
      accept: [
        'team of two, changing requirements, five features, one database, nothing needs to scale alone, so microservices are too much; modules can be split later',
        'two people cannot run many services, requirements still change, and clear modules can be split into services later'
      ],
      explain: `Slide 9 and its notes give the exact reasoning, ending with the review triggers that would make the team revisit the decision.`,
      ref: 'Week 5 · slide 9'
    },
    {
      id: 'as-q12', topic: 'architecture-styles', type: 'short', likelihood: 'Medium',
      q: 'What are the three weaknesses of a monolith?',
      answer: 'A monolith tangles without discipline, scales as one block, and — by contrast with the alternatives — it is the simplest to build and deploy but has no clear module boundaries. The lecture lists exactly two weaknesses: it tangles without discipline, and it scales as one block.',
      accept: [
        'it tangles without discipline and it scales as one block',
        'tangles without discipline, scales as one block'
      ],
      explain: `Slide 8 lists the monolith weaknesses as: tangles without discipline; scales as one block. Its strengths are simple to build and deploy, and one place to debug.`,
      ref: 'Week 5 · slide 8'
    },
    {
      id: 'as-q13', topic: 'architecture-styles', type: 'code', likelihood: 'Low',
      q: 'Your team is now three teams releasing independently and search needs its own scaling. Which ADR do you revisit, and why?',
      answer: 'ADR-001, the modular monolith. Its review trigger is exactly "search must scale alone, or several teams release separately" — so the decision would be marked superseded and a new ADR written for splitting search into a service.',
      accept: [
        'adr 001 because its review trigger is search scaling alone or several teams releasing separately',
        'adr-001 the modular monolith decision'
      ],
      explain: `The review trigger is what makes an ADR useful six months later. If a decision changes, mark the old ADR superseded and write a new one.`,
      ref: 'Week 5 · slide 19'
    }
  );

  M.cards.push(
    { id: 'as-c1', topic: 'architecture-styles', front: 'What is a monolith?', back: 'One app, one codebase, one database. Strengths: simple to build and deploy, one place to debug. Weaknesses: tangles without discipline, scales as one block.', tag: 'definition' },
    { id: 'as-c2', topic: 'architecture-styles', front: 'What is a modular monolith?', back: 'One app split into clear modules. Strengths: simple deployment, a module can become a service later. Weakness: needs discipline to keep boundaries.', tag: 'definition' },
    { id: 'as-c3', topic: 'architecture-styles', front: 'What are microservices?', back: 'Small services, each deployed separately. Strengths: scale each service alone, failures stay isolated. Weaknesses: network calls can fail, needs a bigger team.', tag: 'definition' },
    { id: 'as-c4', topic: 'architecture-styles', front: 'Monolith vs microservices — deployment', back: 'A monolith deploys as one unit; microservices deploy as many services.', tag: 'comparison' },
    { id: 'as-c5', topic: 'architecture-styles', front: 'Monolith vs microservices — team size', back: 'A monolith suits a small team; microservices needs several teams.', tag: 'comparison' },
    { id: 'as-c6', topic: 'architecture-styles', front: 'Monolith vs microservices — complexity', back: 'Low for a monolith, medium for a modular monolith, high for microservices.', tag: 'comparison' },
    { id: 'as-c7', topic: 'architecture-styles', front: 'Monolith vs microservices — scaling', back: 'The whole app for a monolith and a modular monolith; per service for microservices.', tag: 'comparison' },
    { id: 'as-c8', topic: 'architecture-styles', front: 'Monolith vs microservices — best when', back: 'Starting out for a monolith, growth expected for a modular monolith, proven need for microservices.', tag: 'comparison' },
    { id: 'as-c9', topic: 'architecture-styles', front: 'What was chosen for the Campus Connect MVP?', back: 'A modular monolith — a team of two, changing requirements and five MVP features.', tag: 'term' },
    { id: 'as-c10', topic: 'architecture-styles', front: 'What is an ADR?', back: 'Architecture Decision Record — it records one decision and why: title, status, context, decision, alternatives, consequences.', tag: 'definition' },
    { id: 'as-c11', topic: 'architecture-styles', front: 'Why record an ADR at all?', back: 'Because six months from now nobody remembers why we chose PostgreSQL. The ADR does.', tag: 'concept' },
    { id: 'as-c12', topic: 'architecture-styles', front: 'What is the context in ADR-001?', back: 'Team of two, changing requirements, five MVP features.', tag: 'term' },
    { id: 'as-c13', topic: 'architecture-styles', front: 'What are the consequences in ADR-001?', back: 'Simple to deploy and debug. Boundaries must be kept. The app scales as one unit.', tag: 'term' },
    { id: 'as-c14', topic: 'architecture-styles', front: 'What is the review trigger in ADR-001?', back: 'Search must scale alone, or several teams release separately.', tag: 'term' },
    { id: 'as-c15', topic: 'architecture-styles', front: 'What is ADR-002?', back: 'Use PostgreSQL as the database. Alternatives: Cloud Firestore or MongoDB. Review trigger: search outgrows Postgres full-text, or hosting cost rises sharply.', tag: 'term' },
    { id: 'as-c16', topic: 'architecture-styles', front: 'Why must an ADR list a cost?', back: 'An ADR with no cost is incomplete.', tag: 'concept' },
    { id: 'as-c17', topic: 'architecture-styles', front: 'What happens when a decision changes?', back: 'Mark the old ADR superseded and write a new one.', tag: 'term' }
  );
})();
