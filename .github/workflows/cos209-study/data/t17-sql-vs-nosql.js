/* Topic: SQL vs NoSQL — the pantry and our database.
   Source: Backend Development Basics slide 12.

   NOTE: the knowledge check on this slide has NO single right answer — the
   speaker notes say "Either can work" and "Accept any well-argued answer".
   The questions below are therefore worded so that the reasoning, not a
   single technology, is what is being marked. */
(function () {
  const M = window.COS209;

  M.topics.push({
    id: 'sql-vs-nosql',
    part: 'B',
    order: 170,
    title: 'SQL vs NoSQL — Choosing the Pantry',
    deck: 'Backend Basics',
    slides: '12',
    icon: '🗄️',
    summary: [
      `**Stop 4: the pantry, our database.** Two families. **SQL (relational)**: tables, rows, strict structure and relationships — **MySQL, PostgreSQL, SQLite**. **NoSQL (flexible)**: documents or key-value data with a flexible shape — **MongoDB, Redis, Firebase**.`,
      `The senior tip on the slide is the one to remember: **do not chase every tool. Learn one SQL and one NoSQL database properly.**`,
      `The knowledge check asks whether students, businesses and reviews — all linked — should use SQL or NoSQL. The speaker notes are deliberately open: **either can work. SQL is a strong default here because students, businesses and reviews are related and need consistency. Accept any well-argued answer.** The exam wants your reasoning, not a magic word.`
    ],
    bullets: [
      `**SQL (relational)**: tables, rows, strict structure and relationships. **MySQL, PostgreSQL, SQLite**.`,
      `**NoSQL (flexible)**: documents or key-value data with a flexible shape. **MongoDB, Redis, Firebase**.`,
      `**Senior tip: do not chase every tool. Learn one SQL and one NoSQL database properly.**`,
      `The knowledge check: **students, businesses and reviews are all linked — SQL or NoSQL, and why?**`,
      `The notes accept **any well-argued answer**; **either can work**.`,
      `**SQL is a strong default here** because students, businesses and reviews are related and need consistency.`,
      `The real skill is being able to **justify the choice from the data relationships and consistency needs**, not to recite a rule.`
    ],
    keyTerms: [
      { term: 'SQL (relational)', def: 'Tables, rows, strict structure and relationships. Examples: MySQL, PostgreSQL, SQLite.' },
      { term: 'NoSQL (flexible)', def: 'Documents or key-value data with a flexible shape. Examples: MongoDB, Redis, Firebase.' },
      { term: 'Relational database', def: 'A database that stores data in linked tables with a strict structure, so relationships and consistency are enforced.' }
    ],
    table: {
      head: ['', 'SQL (relational)', 'NoSQL (flexible)'],
      rows: [
        ['Shape', 'Tables, rows, strict structure', 'Documents or key-value data, flexible shape'],
        ['Examples', 'MySQL, PostgreSQL, SQLite', 'MongoDB, Redis, Firebase'],
        ['Strength', 'Relationships and consistency', 'Flexible structure and varied shapes'],
        ['CampusConnect fit', 'Strong default — students, businesses and reviews are all linked', 'Can work too; the choice must be justified']
      ]
    },
    code: {
      lang: 'text',
      label: 'The knowledge check',
      code: 'Students, businesses and reviews are all linked.\nSQL or NoSQL, and why?\n\nAnswer: Either can work. SQL is a strong default here because\nstudents, businesses and reviews are related and need consistency.\nAccept any well-argued answer.'
    },
    diagram: {
      title: 'Two families of database',
      type: 'grid',
      items: [
        'SQL (relational) — tables, rows, strict structure and relationships',
        'MySQL, PostgreSQL, SQLite',
        'NoSQL (flexible) — documents or key-value data, flexible shape',
        'MongoDB, Redis, Firebase'
      ],
      caption: 'Senior tip: do not chase every tool. Learn one SQL and one NoSQL database properly.'
    },
    quick: [
      `**SQL (relational)**: tables, rows, strict structure and relationships — **MySQL, PostgreSQL, SQLite**.`,
      `**NoSQL (flexible)**: documents or key-value data with a flexible shape — **MongoDB, Redis, Firebase**.`,
      `**Do not chase every tool. Learn one SQL and one NoSQL database properly.**`,
      `Knowledge check: students, businesses and reviews are all linked — SQL or NoSQL, and why?`,
      `**Either can work. SQL is a strong default** because students, businesses and reviews are related and need consistency. **Accept any well-argued answer** — mark the reasoning.`
    ],
    src: 'Backend Development Basics · slide 12'
  });

  M.questions.push(
    {
      id: 'sq-q1', topic: 'sql-vs-nosql', type: 'mcq', likelihood: 'High',
      q: 'Which of these is a SQL (relational) database?',
      options: ['MongoDB', 'Redis', 'PostgreSQL', 'Firebase'],
      answer: 2,
      explain: `**PostgreSQL** is relational, along with MySQL and SQLite. MongoDB, Redis and Firebase are the NoSQL examples on the slide.`,
      ref: 'Backend Basics · slide 12'
    },
    {
      id: 'sq-q2', topic: 'sql-vs-nosql', type: 'mcq', likelihood: 'High',
      q: 'Which of these is a NoSQL database?',
      options: ['SQLite', 'MongoDB', 'MySQL', 'PostgreSQL'],
      answer: 1,
      explain: `**MongoDB** — with Redis and Firebase — is NoSQL: documents or key-value data with a flexible shape.`,
      ref: 'Backend Basics · slide 12'
    },
    {
      id: 'sq-q3', topic: 'sql-vs-nosql', type: 'mcq', likelihood: 'Medium',
      q: 'How is SQL (relational) data shaped?',
      options: [
        'Tables, rows, strict structure and relationships',
        'Documents with a flexible shape',
        'Key-value pairs with no structure',
        'Flat text files'
      ],
      answer: 0,
      explain: `**Tables, rows, strict structure and relationships.** NoSQL uses documents or key-value data with a flexible shape.`,
      ref: 'Backend Basics · slide 12'
    },
    {
      id: 'sq-q4', topic: 'sql-vs-nosql', type: 'mcq', likelihood: 'Medium',
      q: 'What is the "senior tip" on the database slide?',
      options: [
        'Always choose PostgreSQL',
        'Never use NoSQL for a university project',
        'Do not chase every tool — learn one SQL and one NoSQL database properly',
        'Learn MongoDB before learning SQL'
      ],
      answer: 2,
      explain: `**Senior tip: do not chase every tool. Learn one SQL and one NoSQL database properly.**`,
      ref: 'Backend Basics · slide 12'
    },
    {
      id: 'sq-q5', topic: 'sql-vs-nosql', type: 'tf', likelihood: 'High',
      q: 'SQL is a strong default for CampusConnect because students, businesses and reviews are related and need consistency.',
      options: ['True', 'False'],
      answer: 0,
      explain: `True. The speaker notes also say **either can work** and to **accept any well-argued answer** — the reasoning is what matters.`,
      ref: 'Backend Basics · slide 12'
    },
    {
      id: 'sq-q6', topic: 'sql-vs-nosql', type: 'tf', likelihood: 'Medium',
      q: 'For the "students, businesses and reviews" question, the slide marks only one database as correct.',
      options: ['True', 'False'],
      answer: 1,
      explain: `False. The notes are explicit: **either can work** and **accept any well-argued answer.** A well-argued NoSQL answer earns the mark too.`,
      ref: 'Backend Basics · slide 12'
    },
    {
      id: 'sq-q7', topic: 'sql-vs-nosql', type: 'tf', likelihood: 'Medium',
      q: 'Firebase is a SQL relational database.',
      options: ['True', 'False'],
      answer: 1,
      explain: `False. Firebase is listed under **NoSQL (flexible)**, with MongoDB and Redis.`,
      ref: 'Backend Basics · slide 12'
    },
    {
      id: 'sq-q8', topic: 'sql-vs-nosql', type: 'fill', likelihood: 'High',
      q: 'MySQL, PostgreSQL and SQLite are examples of ______ databases.',
      answer: 'SQL',
      accept: ['sql', 'relational'],
      explain: `They are the **SQL (relational)** examples — tables, rows, strict structure and relationships.`,
      ref: 'Backend Basics · slide 12'
    },
    {
      id: 'sq-q9', topic: 'sql-vs-nosql', type: 'fill', likelihood: 'Medium',
      q: 'MongoDB, Redis and Firebase are examples of ______ databases.',
      answer: 'NoSQL',
      accept: ['nosql'],
      explain: `They are the **NoSQL (flexible)** examples — documents or key-value data with a flexible shape.`,
      ref: 'Backend Basics · slide 12'
    },
    {
      id: 'sq-q10', topic: 'sql-vs-nosql', type: 'short', likelihood: 'High',
      q: 'Should CampusConnect use SQL or NoSQL for students, businesses and reviews, and why?',
      answer: 'Either can work if the reasoning is sound. SQL is a strong default because students, businesses and reviews are all linked and need consistency — relationships and strict structure fit the data. A NoSQL answer is also acceptable if it argues the trade-off clearly. The slide accepts any well-argued answer.',
      accept: [
        'sql is a strong default because students, businesses and reviews are related and need consistency, though either could work with good reasoning',
        'either can work; sql fits because the data is related and needs consistency, and a well argued nosql answer is also accepted'
      ],
      explain: `The notes deliberately leave this open — **either can work** and **accept any well-argued answer**. Answer with the reasoning attached.`,
      ref: 'Backend Basics · slide 12'
    },
    {
      id: 'sq-q11', topic: 'sql-vs-nosql', type: 'short', likelihood: 'Medium',
      q: 'Compare SQL and NoSQL in one answer.',
      answer: 'SQL (relational) stores data in tables and rows with a strict structure and explicit relationships — for example MySQL, PostgreSQL and SQLite. NoSQL (flexible) stores documents or key-value data with a flexible shape — for example MongoDB, Redis and Firebase. The senior tip is not to chase every tool: learn one SQL and one NoSQL database properly.',
      accept: [
        'sql uses tables rows and relationships with a strict structure (mysql, postgresql, sqlite); nosql uses documents or key value data with a flexible shape (mongodb, redis, firebase)',
        'relational versus flexible: sql has tables and strict relationships, nosql has documents or key values that can vary in shape'
      ],
      explain: `Slide 12 gives both columns plus the senior tip.`,
      ref: 'Backend Basics · slide 12'
    }
  );

  M.cards.push(
    { id: 'sq-c1', topic: 'sql-vs-nosql', front: 'What is SQL (relational)?', back: 'Tables, rows, strict structure and relationships. Examples: MySQL, PostgreSQL, SQLite.', tag: 'definition' },
    { id: 'sq-c2', topic: 'sql-vs-nosql', front: 'What is NoSQL (flexible)?', back: 'Documents or key-value data with a flexible shape. Examples: MongoDB, Redis, Firebase.', tag: 'definition' },
    { id: 'sq-c3', topic: 'sql-vs-nosql', front: 'Name three SQL databases and three NoSQL databases.', back: 'SQL — MySQL, PostgreSQL, SQLite. NoSQL — MongoDB, Redis, Firebase.', tag: 'term' },
    { id: 'sq-c4', topic: 'sql-vs-nosql', front: 'What is the "senior tip" about databases?', back: 'Do not chase every tool. Learn one SQL and one NoSQL database properly.', tag: 'concept' },
    { id: 'sq-c5', topic: 'sql-vs-nosql', front: 'Students, businesses and reviews — SQL or NoSQL?', back: 'Either can work. SQL is a strong default because they are related and need consistency. Accept any well-argued answer.', tag: 'concept' },
    { id: 'sq-c6', topic: 'sql-vs-nosql', front: 'Why is SQL a strong default for CampusConnect?', back: 'Students, businesses and reviews are all linked and need consistency — relationships and a strict structure fit the data.', tag: 'concept' },
    { id: 'sq-c7', topic: 'sql-vs-nosql', front: 'What matters most when the exam asks you to choose a database?', back: 'The reasoning. The notes accept any well-argued answer, so explain the data relationships and consistency needs.', tag: 'concept' }
  );
})();
