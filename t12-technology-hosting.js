/* Topic: Judging technology, choosing Node/Express and PostgreSQL, hosting options, build vs buy.
   Source: Week 5 slides 12-18. */
(function () {
  const M = window.COS209;

  M.topics.push({
    id: 'technology-hosting',
    part: 'C',
    order: 120,
    title: 'Choosing Technology, PostgreSQL, Hosting and Build vs Buy',
    deck: 'Week 5',
    slides: '12-18',
    icon: '🛠️',
    summary: [
      `Before picking tools, agree on **how to judge them**. Seven criteria: **fit to requirements, team skills, ecosystem, cost, scalability, security, risk and lock-in**. Popular is not a reason — a reason is tied to a requirement, and the result is recorded in an ADR.`,
      `The pick is **Node.js with Express**, because the team both know JavaScript, so they build features instead of learning a language. The team gives up the Django admin and accepts that structure is its job. The database is **PostgreSQL**: relational data, joins and transactions, built-in full-text search answering FR-05, free and widely documented — kept behind the model layer so it can be swapped.`,
      `Hosting has three shapes: **managed platform** (furnished apartment), **virtual server** (empty house) and **serverless** (hotel room by the night). Campus Connect chooses a **managed platform**. And the build-vs-buy rule is simple: **build what makes your product different, buy what is common and risky.**`
    ],
    bullets: [
      `The seven criteria: **fit to requirements** (FR-05 needs keyword search, so the database must support it), **team skills**, **ecosystem**, **cost**, **scalability**, **security**, **risk and lock-in** (keep the database behind the model layer so we can change it).`,
      `**Node.js with Express** — strength: one language for server and web. Trade-off: few built-in rules, so structure comes from us (MVC).`,
      `**Python, Django or FastAPI** — strength: readable, Django has many built-in features, even an admin. Trade-off: our team would need to learn it.`,
      `**Java, Spring Boot** — strength: strong structure for large teams. Trade-off: heavier to set up for a small MVP.`,
      `**Why PostgreSQL**: our data is related (users, listings, messages, reports); joins and transactions keep data correct; built-in full-text search answers FR-05; free, open source, widely documented.`,
      `**What PostgreSQL costs us**: someone must host and back it up; we write schema migrations; more set-up before the first listing; keep it behind the model layer.`,
      `In the relational model Ada's row in \`users\` links to her power bank row in \`listings\` by \`seller_id\`.`,
      `**Managed platform** — furnished apartment. You push code; the platform builds it, runs it and gives you a URL. Examples: Render, Railway, Heroku, Fly.io.`,
      `**Virtual server** — empty house. You rent a Linux machine and install, secure and update everything yourself. Examples: DigitalOcean Droplet, AWS EC2, Hetzner.`,
      `**Serverless** — hotel room by the night. Your code runs only when a request arrives. Examples: AWS Lambda, Vercel Functions, Cloudflare Workers.`,
      `The hosting plan: **push to GitHub → platform builds it → add PostgreSQL and set DATABASE_URL as an environment variable → live on HTTPS**.`,
      `Why a managed platform first: less to run so we spend time on features; deploys from GitHub on every push; HTTPS and logs come built in; keep secrets in environment variables.`,
      `**When we would move**: costs grow faster than usage; we need more control of the machine; one module needs to scale on its own; free plans sleep — check limits first.`,
      `**Build vs buy**: Authentication — buy, hard to get right. Email — buy, delivery is specialised. Payments — buy, only if confirmed, card data is risky. Image storage — buy cloud storage, safer than our own servers. Hosting and PostgreSQL — buy, less to run for a team of two. **Listings and rules — build, this is the product.**`
    ],
    keyTerms: [
      { term: 'Team skills', def: 'One of the seven criteria: we both know JavaScript, so Node.js lets us start now.' },
      { term: 'Risk and lock-in', def: 'Keeping the database behind the model layer so we can change it.' },
      { term: 'Managed platform', def: 'Furnished apartment — you push code, the platform builds, runs and gives you a URL.' },
      { term: 'Virtual server', def: 'Empty house — you rent a Linux machine and install, secure and update everything yourself.' },
      { term: 'Serverless', def: 'Hotel room by the night — your code runs only when a request arrives.' },
      { term: 'Build vs buy', def: 'Build what makes your product different. Buy what is common and risky.' }
    ],
    table: {
      head: ['', 'Managed platform', 'Virtual server', 'Serverless'],
      rows: [
        ['Who runs it', 'The provider', 'You', 'The provider'],
        ['Setup effort', 'Minutes: connect GitHub', 'Hours: install, secure, deploy', 'Moderate: split into functions'],
        ['Scaling', 'Pick a bigger plan', 'Add machines yourself', 'Automatic, with limits'],
        ['Cost pattern', 'Fixed monthly plan', 'Fixed monthly machine', 'Pay per request'],
        ['Watch out for', 'Free plans may sleep', 'Security patches are yours', 'Cold starts, time limits'],
        ['Campus Connect', 'Express API and managed PostgreSQL', 'Too much upkeep for two', 'Awkward for a long-lived Express app']
      ]
    },
    table2: {
      head: ['Capability', 'Decision', 'Why'],
      rows: [
        ['Authentication', 'Buy: a trusted auth provider', 'Hard to get right'],
        ['Email', 'Buy: an email service', 'Delivery is specialised'],
        ['Payments', 'Buy, only if confirmed', 'Card data is risky'],
        ['Image storage', 'Buy: cloud storage', 'Safer than our own servers'],
        ['Hosting and PostgreSQL', 'Buy: managed platform', 'Less to run for a team of two'],
        ['Listings and rules', 'Build', 'This is the product']
      ]
    },
    diagram: {
      title: 'Our hosting plan: from laptop to live',
      type: 'flow',
      items: ['Push to GitHub', 'Platform builds it', 'Add PostgreSQL, set DATABASE_URL', 'Live on HTTPS'],
      caption: 'Ada’s power bank is online. Secrets go in environment variables, never in the code.'
    },
    quick: [
      `**Seven criteria**: fit to requirements, team skills, ecosystem, cost, scalability, security, risk and lock-in.`,
      `**Popular is not a reason**; a reason is tied to a requirement — and you record the result in an ADR.`,
      `**Pick: Node.js with Express** — one language for server and web; the trade-off is few built-in rules, so structure comes from us.`,
      `**PostgreSQL**: related data, joins and transactions, built-in full-text search for FR-05, free and open source.`,
      `**PostgreSQL costs**: someone must host and back it up, we write schema migrations, more set-up before the first listing.`,
      `**Keep the database behind the model layer** so we can change it.`,
      `**Managed platform = furnished apartment**, **virtual server = empty house**, **serverless = hotel room by the night**.`,
      `Hosting plan: **GitHub → platform builds it → PostgreSQL + DATABASE_URL environment variable → live on HTTPS**.`,
      `**Build vs buy: build what makes your product different, buy what is common and risky.** Build **Listings and rules**; buy auth, email, image storage, hosting and PostgreSQL; payments buy only if confirmed.`
    ],
    src: 'Week 5 · slides 12-18'
  });

  M.questions.push(
    {
      id: 'th-q1', topic: 'technology-hosting', type: 'mcq', likelihood: 'High',
      q: 'What was the rule for the build vs buy decision?',
      options: [
        'Build everything yourself to control the code',
        'Buy everything managed so you write no infrastructure code',
        'Build what makes your product different; buy what is common and risky',
        'Buy whatever has the cheapest free tier'
      ],
      answer: 2,
      explain: `**Build what makes your product different. Buy what is common and risky.** Listings and rules are built because that is the product; authentication, email, images and hosting are bought because they are risky, specialised or tedious.`,
      ref: 'Week 5 · slide 18'
    },
    {
      id: 'th-q2', topic: 'technology-hosting', type: 'mcq', likelihood: 'High',
      q: 'Which capability did the team BUILD?',
      options: ['Authentication', 'Email', 'Image storage', 'Listings and rules'],
      answer: 3,
      explain: `**Listings and rules — Build. This is the product.** Authentication is bought (hard to get right), email is bought (delivery is specialised), image storage is bought (safer than our own servers).`,
      ref: 'Week 5 · slide 18'
    },
    {
      id: 'th-q3', topic: 'technology-hosting', type: 'mcq', likelihood: 'High',
      q: 'Which hosting option was chosen for the Campus Connect MVP?',
      options: [
        'A virtual server you patch yourself',
        'A managed platform, with PostgreSQL beside it',
        'Serverless functions',
        'Running the API from a student laptop'
      ],
      answer: 1,
      explain: `A **managed platform** — our Express API runs on Render, with PostgreSQL beside it. The team chose it because there is less to run, deploys happen from GitHub on every push, and HTTPS and logs come built in.`,
      ref: 'Week 5 · slides 15-17'
    },
    {
      id: 'th-q4', topic: 'technology-hosting', type: 'mcq', likelihood: 'High',
      q: 'Why was Node.js with Express chosen over Django?',
      options: [
        'Django cannot serve JSON APIs',
        'Both the team know JavaScript, so they build features instead of learning a language',
        'Django has a worse admin panel',
        'Node.js is free and Django is not'
      ],
      answer: 1,
      explain: `It is a **team skills** reason: we both know JavaScript, so we build features instead of learning a language. The team openly admits what it gives up — the Django admin — and accepts that structure is its job.`,
      ref: 'Week 5 · slides 12-13'
    },
    {
      id: 'th-q5', topic: 'technology-hosting', type: 'mcq', likelihood: 'High',
      q: 'Which PostgreSQL feature answers FR-05 keyword search without adding another tool?',
      options: ['Joins', 'Transactions', 'Built-in full-text search', 'Schema migrations'],
      answer: 2,
      explain: `PostgreSQL has **built-in full-text search, which answers FR-05** without adding another tool for the MVP. Joins and transactions keep the related data correct.`,
      ref: 'Week 5 · slide 14'
    },
    {
      id: 'th-q6', topic: 'technology-hosting', type: 'mcq', likelihood: 'Medium',
      q: 'What is the serverless hosting analogy?',
      options: ['Furnished apartment', 'Empty house', 'Hotel room by the night', 'Shared office'],
      answer: 2,
      explain: `**Serverless is a hotel room by the night** — your code runs only when a request arrives. Managed platform is a furnished apartment; a virtual server is an empty house.`,
      ref: 'Week 5 · slide 15'
    },
    {
      id: 'th-q7', topic: 'technology-hosting', type: 'mcq', likelihood: 'Medium',
      q: 'How is the database connection string passed to the application?',
      options: [
        'Hard-coded in app.js',
        'Committed as an environment variable file',
        'Set as an environment variable, DATABASE_URL',
        'Written into the GitHub repository README'
      ],
      answer: 2,
      explain: `Step three of the launch plan: add PostgreSQL and **set DATABASE_URL as an environment variable** — never in the code. Secrets go in environment variables.`,
      ref: 'Week 5 · slide 17'
    },
    {
      id: 'th-q8', topic: 'technology-hosting', type: 'tf', likelihood: 'High',
      q: 'Payments was decided as a capability to buy.',
      options: ['True', 'False'],
      answer: 1,
      explain: `False. The decision is **"Buy, only if confirmed"** — payments were still an open question in Week 4, so it is not a settled decision yet.`,
      ref: 'Week 5 · slide 18'
    },
    {
      id: 'th-q9', topic: 'technology-hosting', type: 'tf', likelihood: 'Medium',
      q: 'A virtual server is a good fit for a team of two because it gives you total control.',
      options: ['True', 'False'],
      answer: 1,
      explain: `False as a recommendation. The table says a virtual server is **too much upkeep for two** — security patches are yours and setup takes hours. Total control is real, but the cost is too high for this team.`,
      ref: 'Week 5 · slides 15-16'
    },
    {
      id: 'th-q10', topic: 'technology-hosting', type: 'tf', likelihood: 'Medium',
      q: 'Popularity is a valid reason for choosing a technology.',
      options: ['True', 'False'],
      answer: 1,
      explain: `False. **Popular is not a reason; a reason is tied to a requirement.** Weigh each criterion against the PRD, then record the result in an ADR.`,
      ref: 'Week 5 · slide 12'
    },
    {
      id: 'th-q11', topic: 'technology-hosting', type: 'fill', likelihood: 'High',
      q: 'The seven criteria for judging a technology include fit to requirements, team skills, ecosystem, cost, scalability, security and risk and ______.',
      answer: 'lock-in',
      accept: ['lock in', 'lockin'],
      explain: `**Risk and lock-in** — keep the database behind the model layer so we can change it.`,
      ref: 'Week 5 · slide 12'
    },
    {
      id: 'th-q12', topic: 'technology-hosting', type: 'fill', likelihood: 'Medium',
      q: 'PostgreSQL is kept behind the ______ layer so we can change it later.',
      answer: 'model',
      accept: ['Model'],
      explain: `**Keep it behind the model layer** — because the database could change, nothing outside the model should know about it.`,
      ref: 'Week 5 · slide 14'
    },
    {
      id: 'th-q13', topic: 'technology-hosting', type: 'short', likelihood: 'High',
      q: 'List the seven criteria for judging a technology and give one Campus Connect example of each.',
      answer: 'Fit to requirements — FR-05 needs keyword search, so the database must support it. Team skills — we both know JavaScript, so Node.js lets us start now. Ecosystem — Express and PostgreSQL are widely documented. Cost — free tiers end, so check hosting limits. Scalability — growth in students and listings, and no duplicate listings. Security — passwords are never stored in plain text. Risk and lock-in — keep the database behind the model layer so we can change it.',
      accept: [
        'fit to requirements, team skills, ecosystem, cost, scalability, security, risk and lock-in',
        'seven criteria: fit to requirements, team skills, ecosystem, cost, scalability, security, risk and lock-in'
      ],
      explain: `Slide 12 gives all seven with the Campus Connect example attached to each.`,
      ref: 'Week 5 · slide 12'
    },
    {
      id: 'th-q14', topic: 'technology-hosting', type: 'short', likelihood: 'Medium',
      q: 'Compare the three hosting options: who runs it, the setup effort, how it scales and the cost pattern.',
      answer: 'Managed platform — the provider runs it; setup is minutes by connecting GitHub; you scale by picking a bigger plan; cost is a fixed monthly plan. Virtual server — you run it; setup takes hours to install, secure and deploy; you add machines yourself; cost is a fixed monthly machine. Serverless — the provider runs it; setup is moderate because you split code into functions; scaling is automatic with limits; cost is pay per request.',
      accept: [
        'managed: provider runs, minutes, bigger plan, fixed monthly plan. vps: you run, hours, add machines, fixed monthly machine. serverless: provider runs, moderate, automatic with limits, pay per request',
        'managed platform is fixed monthly plan with minutes setup; virtual server is fixed monthly machine with hours setup; serverless is pay per request and automatic scaling'
      ],
      explain: `Slide 16 is the row-by-row hosting comparison.`,
      ref: 'Week 5 · slide 16'
    },
    {
      id: 'th-q15', topic: 'technology-hosting', type: 'short', likelihood: 'Medium',
      q: 'What does PostgreSQL give the team, and what does it cost them?',
      answer: 'It gives them: related data handled by joins and transactions so the data stays correct, built-in full-text search that answers FR-05 without another tool, and a free, open source, widely documented system every host supports. It costs them: someone must host and back it up, they must write schema migrations, there is more set-up before the first listing, and it must be kept behind the model layer.',
      accept: [
        'gives joins transactions full text search and free open source. costs hosting and backups, schema migrations, more setup, and it must sit behind the model layer',
        'joins and transactions, built in full text search for fr 05, free and open source; the costs are hosting, backups, migrations and setup'
      ],
      explain: `Slide 14 lists "Why PostgreSQL" and "What it costs us" side by side.`,
      ref: 'Week 5 · slide 14'
    }
  );

  M.cards.push(
    { id: 'th-c1', topic: 'technology-hosting', front: 'List the seven criteria for judging a technology.', back: 'Fit to requirements, team skills, ecosystem, cost, scalability, security, risk and lock-in.', tag: 'term' },
    { id: 'th-c2', topic: 'technology-hosting', front: 'Why is popularity not a valid reason to pick a technology?', back: 'Popular is not a reason; a reason is tied to a requirement. Weigh each criterion against the PRD, then record the result in an ADR.', tag: 'concept' },
    { id: 'th-c3', topic: 'technology-hosting', front: 'Why Node.js with Express?', back: 'Both team members know JavaScript, so they build features instead of learning a language. Strength: one language for server and web. Trade-off: few built-in rules, so structure comes from us (MVC).', tag: 'term' },
    { id: 'th-c4', topic: 'technology-hosting', front: 'What is the Django trade-off?', back: 'Strength — readable, with many built-in features including an admin. Trade-off — the team would need to learn Python. We give up the Django admin.', tag: 'term' },
    { id: 'th-c5', topic: 'technology-hosting', front: 'What is the Spring Boot trade-off?', back: 'Strength — strong structure for large teams. Trade-off — heavier to set up for a small MVP.', tag: 'term' },
    { id: 'th-c6', topic: 'technology-hosting', front: 'Why PostgreSQL — give three reasons.', back: 'Our data is related (users, listings, messages, reports); joins and transactions keep data correct; built-in full-text search answers FR-05; free, open source, widely documented.', tag: 'term' },
    { id: 'th-c7', topic: 'technology-hosting', front: 'What does PostgreSQL cost the team?', back: 'Someone must host and back it up, they write schema migrations, there is more set-up before the first listing, and it must be kept behind the model layer.', tag: 'term' },
    { id: 'th-c8', topic: 'technology-hosting', front: 'How are Ada’s user row and her power bank row linked?', back: 'By seller_id — Ada’s row in users points to her power bank row in listings.', tag: 'term' },
    { id: 'th-c9', topic: 'technology-hosting', front: 'Managed platform vs virtual server vs serverless — the housing analogy.', back: 'Managed platform = furnished apartment. Virtual server = empty house. Serverless = hotel room by the night.', tag: 'comparison' },
    { id: 'th-c10', topic: 'technology-hosting', front: 'Managed platform vs virtual server vs serverless — who runs it?', back: 'The provider runs a managed platform. You run a virtual server. The provider runs serverless.', tag: 'comparison' },
    { id: 'th-c11', topic: 'technology-hosting', front: 'Managed platform vs virtual server vs serverless — setup effort.', back: 'Minutes by connecting GitHub. Hours to install, secure and deploy. Moderate because you split code into functions.', tag: 'comparison' },
    { id: 'th-c12', topic: 'technology-hosting', front: 'Managed platform vs virtual server vs serverless — cost pattern.', back: 'Fixed monthly plan. Fixed monthly machine. Pay per request.', tag: 'comparison' },
    { id: 'th-c13', topic: 'technology-hosting', front: 'Managed platform vs virtual server vs serverless — watch out for.', back: 'Free plans may sleep. Security patches are yours. Cold starts and time limits.', tag: 'comparison' },
    { id: 'th-c14', topic: 'technology-hosting', front: 'What is the four-step hosting plan?', back: 'Push to GitHub. The platform builds it. Add PostgreSQL and set DATABASE_URL as an environment variable. Live on HTTPS.', tag: 'term' },
    { id: 'th-c15', topic: 'technology-hosting', front: 'When would the team move away from a managed platform?', back: 'Costs grow faster than usage; we need more control of the machine; one module needs to scale on its own; free plans sleep — check limits first.', tag: 'term' },
    { id: 'th-c16', topic: 'technology-hosting', front: 'Why a managed platform first?', back: 'Less to run, so we spend time on features. Deploys from GitHub on every push. HTTPS and logs come built in. Secrets stay in environment variables.', tag: 'term' },
    { id: 'th-c17', topic: 'technology-hosting', front: 'Build vs buy — the rule.', back: 'Build what makes your product different. Buy what is common and risky.', tag: 'concept' },
    { id: 'th-c18', topic: 'technology-hosting', front: 'Build vs buy — what do we buy, and why?', back: 'Authentication (hard to get right), Email (delivery is specialised), Image storage (safer than our own servers), Hosting and PostgreSQL (less to run for a team of two). Payments: buy, only if confirmed.', tag: 'term' },
    { id: 'th-c19', topic: 'technology-hosting', front: 'What do we build, and why?', back: 'Listings and rules — because this is the product. It is Ada’s power bank sale.', tag: 'term' },
    { id: 'th-c20', topic: 'technology-hosting', front: 'Which four questions decide build versus buy?', back: 'Is it our core product? Build it. Is it risky to get wrong, like security or money? Buy it. Can a provider do it better and cheaper? Buy it. Is it hard to leave later? Wrap it in your own layer.', tag: 'term' }
  );
})();
