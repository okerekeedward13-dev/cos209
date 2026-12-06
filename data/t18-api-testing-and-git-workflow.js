/* Topic: the API testing table, team roles and ownership, and the GitHub workflow.
   Source: CampusConnect API (Express + Firebase + MVC) Team Practical slides 4, 9, 10. */
(function () {
  const M = window.COS209;

  M.topics.push({
    id: 'api-testing-and-git-workflow',
    part: 'E',
    order: 180,
    title: 'API Testing, Team Roles and the GitHub Workflow',
    deck: 'Team Practical',
    slides: '4, 9, 10',
    icon: '🧪',
    summary: [
      `**One lead, three developers, clear ownership.** The **Team Lead** creates the repo, protects main, owns \`src/app.js\`, \`server.js\` and \`routes/\`, reviews every pull request and runs the final demo. **Dev A** owns the database and model (Firebase project, Firestore, service key — \`config/firebase.js\`, \`models/listing.model.js\`). **Dev B** owns the controller and validation (\`controllers/listing.controller.js\`, \`middleware/validate.js\`, \`middleware/error.js\`, status codes). **Dev C** owns testing and docs (\`tests/listing.test.js\`, Postman collection, \`curl-tests.md\`, README and bug reports to owners).`,
      `**API testing — test every route, then check Firestore.** Seven rows, each with a request, an expected status code and what to check in the console: **Create → 201**, **List → 200**, **One → 200**, **Bad price → 400**, **Unknown id → 404**, **Update → 200**, **Delete → 200**. The final challenge runs the whole story end to end with **no manual edits in the console**.`,
      `**GitHub workflow — lead merges, everyone reviews.** Four branches, one per owner. A **four-step build order**: Lead sets up repo, protected main and skeleton → Dev A builds Firebase and model → Dev B builds controller and validation → Lead adds routes, merges all, and Dev C tests main. The rules are short and absolute: **no direct push to main, one approval from the Lead, commits start with \`feat:\`, \`fix:\` or \`docs:\`**. Marks: **20 each** across five areas.`
    ],
    bullets: [
      `**The team: one lead, three developers, clear ownership.**`,
      `**Team Lead** — creates the repo, protects main, owns \`src/app.js\`, \`server.js\` and \`routes/\`; reviews every pull request and runs the final demo.`,
      `**Dev A: Database and Model** — Firebase project, Firestore, service key; \`config/firebase.js\`, \`models/listing.model.js\`.`,
      `**Dev B: Controller and Validation** — \`controllers/listing.controller.js\`, \`middleware/validate.js\`, \`middleware/error.js\`, status codes.`,
      `**Dev C: Testing and Docs** — \`tests/listing.test.js\`, Postman collection, \`curl-tests.md\`, README and bug reports to owners.`,
      `**Test every route, then check Firestore.**`,
      `**Create — POST /api/listings → 201**; new document appears.`,
      `**List — GET /api/listings → 200**; matches the console.`,
      `**One — GET /api/listings/:id → 200**; same document.`,
      `**Bad price — POST with price -5 → 400**; no new document.`,
      `**Unknown id — GET /api/listings/nope → 404**; nothing changes.`,
      `**Update — PATCH /:id with price 1800 → 200**; field changed.`,
      `**Delete — DELETE /:id → 200**; document gone.`,
      `**Final challenge: Ada posts Jollof rice for ₦1,500, Chika reads it, Ada changes it to ₦1,800, Ada deletes it, Chika gets 404. No manual edits in the console.**`,
      `**GitHub workflow: lead merges, everyone reviews.**`,
      `Branches: **Lead \`feature/server-routing\`, Dev A \`feature/firebase-model\`, Dev B \`feature/controller-validation\`, Dev C \`feature/api-testing\`.**`,
      `Build order: **1 Lead: repo, protected main, skeleton. 2 Dev A: Firebase and model, then PR. 3 Dev B: controller and validation, then PR. 4 Lead: routes, merge all, Dev C tests main.**`,
      `Rules: **no direct push to main; one approval from the Lead; commits start with \`feat:\`, \`fix:\` or \`docs:\`.**`,
      `**Marks (20 each)**: Server and routes · Model and Firebase · Controller and validation · Testing · Git and docs.`
    ],
    keyTerms: [
      { term: 'Team Lead', def: 'Creates the repo, protects main, owns app.js, server.js and routes/, reviews every pull request and runs the final demo.' },
      { term: 'Protected main', def: 'A main branch that cannot be pushed to directly — changes arrive through a pull request with the Lead’s approval.' },
      { term: 'PR', def: 'Pull request — how a developer proposes their work for review and merge.' },
      { term: 'API test table', def: 'Every route, its request, its expected status code and what to check in the Firestore console.' }
    ],
    table: {
      head: ['Test', 'Request', 'Expect', 'Check in console'],
      rows: [
        ['Create', 'POST /api/listings', '201', 'New document appears'],
        ['List', 'GET /api/listings', '200', 'Matches the console'],
        ['One', 'GET /api/listings/:id', '200', 'Same document'],
        ['Bad price', 'POST with price -5', '400', 'No new document'],
        ['Unknown id', 'GET /api/listings/nope', '404', 'Nothing changes'],
        ['Update', 'PATCH /:id with price 1800', '200', 'Field changed'],
        ['Delete', 'DELETE /:id', '200', 'Document gone']
      ]
    },
    table2: {
      head: ['Owner', 'Files they own', 'Job'],
      rows: [
        ['Team Lead', 'src/app.js, server.js, routes/', 'Repo, protected main, reviews every PR, final demo'],
        ['Dev A — Database and Model', 'config/firebase.js, models/listing.model.js', 'Firebase project, Firestore, service key'],
        ['Dev B — Controller and Validation', 'controllers/listing.controller.js, middleware/validate.js, middleware/error.js', 'Controller logic, validation, status codes'],
        ['Dev C — Testing and Docs', 'tests/listing.test.js, Postman collection, curl-tests.md', 'API tests, README, bug reports to owners']
      ]
    },
    diagram: {
      title: 'GitHub build order',
      type: 'flow',
      items: ['1 Lead: repo, protected main, skeleton', '2 Dev A: Firebase and model, then PR', '3 Dev B: controller and validation, then PR', '4 Lead: routes, merge all, Dev C tests main'],
      caption: 'Rules: no direct push to main. One approval from the Lead. Commits start with feat:, fix: or docs:.'
    },
    quick: [
      `**One lead, three developers, clear ownership.**`,
      `**Team Lead** — repo, protected main, owns \`src/app.js\`, \`server.js\`, \`routes/\`; reviews every PR; runs the final demo.`,
      `**Dev A** — database and model: \`config/firebase.js\`, \`models/listing.model.js\`.`,
      `**Dev B** — controller and validation: \`controllers/listing.controller.js\`, \`middleware/validate.js\`, \`middleware/error.js\`, status codes.`,
      `**Dev C** — testing and docs: \`tests/listing.test.js\`, Postman collection, \`curl-tests.md\`, README, bug reports to owners.`,
      `Test table (request → status): **Create POST /api/listings → 201**; **List GET /api/listings → 200**; **One GET /api/listings/:id → 200**; **Bad price POST price -5 → 400**; **Unknown id GET /api/listings/nope → 404**; **Update PATCH /:id price 1800 → 200**; **Delete DELETE /:id → 200**.`,
      `**Final challenge: Ada posts Jollof rice for ₦1,500, Chika reads it, Ada changes it to ₦1,800, Ada deletes it, Chika gets 404. No manual edits in the console.**`,
      `Branches: **feature/server-routing (Lead), feature/firebase-model (Dev A), feature/controller-validation (Dev B), feature/api-testing (Dev C)**.`,
      `Build order: **repo + protected main + skeleton → Dev A model → Dev B controller → Lead routes, merge all, Dev C tests main.**`,
      `Rules: **no direct push to main; one approval from the Lead; commits start with \`feat:\`, \`fix:\` or \`docs:\`.**`,
      `**Marks: 20 each** — Server and routes, Model and Firebase, Controller and validation, Testing, Git and docs.`
    ],
    src: 'CampusConnect API (Express + Firebase + MVC) Team Practical · slides 4, 9, 10'
  });

  M.questions.push(
    {
      id: 'tw-q1', topic: 'api-testing-and-git-workflow', type: 'mcq', likelihood: 'High',
      q: 'What status code should a successful POST /api/listings (Create) return?',
      options: ['200', '201', '400', '404'],
      answer: 1,
      explain: `**Create — POST /api/listings → 201**, and a new document appears in the console.`,
      ref: 'Team Practical · slide 9'
    },
    {
      id: 'tw-q2', topic: 'api-testing-and-git-workflow', type: 'mcq', likelihood: 'High',
      q: 'A client POSTs a listing with price -5. What should happen?',
      options: [
        '201 Created, with the price stored',
        '200 OK, with the price corrected to 0',
        '400 Bad Request, and no new document appears',
        '404 Not Found'
      ],
      answer: 2,
      explain: `**Bad price — POST with price -5 → 400; no new document.** The validator rejects it.`,
      ref: 'Team Practical · slide 9'
    },
    {
      id: 'tw-q3', topic: 'api-testing-and-git-workflow', type: 'mcq', likelihood: 'High',
      q: 'Who owns routes/ and the repository?',
      options: ['Dev A', 'Dev B', 'Dev C', 'The Team Lead'],
      answer: 3,
      explain: `The **Team Lead** creates the repo, protects main, and owns \`src/app.js\`, \`server.js\` and \`routes/\`.`,
      ref: 'Team Practical · slide 4'
    },
    {
      id: 'tw-q4', topic: 'api-testing-and-git-workflow', type: 'mcq', likelihood: 'High',
      q: 'Which rule must every developer follow on GitHub?',
      options: [
        'Push directly to main to save time',
        'Get two approvals before merging',
        'No direct push to main; one approval from the Lead',
        'Use branch names like "my-branch"'
      ],
      answer: 2,
      explain: `**No direct push to main. One approval from the Lead.**`,
      ref: 'Team Practical · slide 10'
    },
    {
      id: 'tw-q5', topic: 'api-testing-and-git-workflow', type: 'mcq', likelihood: 'Medium',
      q: 'Which commit message prefixes are allowed?',
      options: ['`feat:`, `fix:` or `docs:`', '`add:`, `change:` or `update:`', 'Any prefix at all', 'No prefix — a plain sentence'],
      answer: 0,
      explain: `**Commits start with feat:, fix: or docs:.**`,
      ref: 'Team Practical · slide 10'
    },
    {
      id: 'tw-q6', topic: 'api-testing-and-git-workflow', type: 'mcq', likelihood: 'Medium',
      q: 'What does Dev B own?',
      options: [
        'Firebase project and Firestore',
        'Controller and validation — listing.controller.js, validate.js, error.js, status codes',
        'API tests and the Postman collection',
        'The repository and protected main'
      ],
      answer: 1,
      explain: `**Dev B: Controller and Validation** — \`controllers/listing.controller.js\`, \`middleware/validate.js\`, \`middleware/error.js\`, status codes.`,
      ref: 'Team Practical · slide 4'
    },
    {
      id: 'tw-q7', topic: 'api-testing-and-git-workflow', type: 'mcq', likelihood: 'Medium',
      q: 'Which branch does Dev A work on?',
      options: ['feature/server-routing', 'feature/firebase-model', 'feature/controller-validation', 'feature/api-testing'],
      answer: 1,
      explain: `**Dev A: \`feature/firebase-model\`.** The Lead has \`feature/server-routing\`, Dev B has \`feature/controller-validation\` and Dev C has \`feature/api-testing\`.`,
      ref: 'Team Practical · slide 10'
    },
    {
      id: 'tw-q8', topic: 'api-testing-and-git-workflow', type: 'mcq', likelihood: 'Medium',
      q: 'What is the fourth step of the build order?',
      options: [
        'Dev C writes the tests',
        'Dev A creates the Firebase project',
        'The Lead adds the routes, merges all, and Dev C tests main',
        'The Lead runs the final demo'
      ],
      answer: 2,
      explain: `**4. Lead: routes, merge all, Dev C tests main.**`,
      ref: 'Team Practical · slide 10'
    },
    {
      id: 'tw-q9', topic: 'api-testing-and-git-workflow', type: 'tf', likelihood: 'High',
      q: 'The Delete test should return 200 and the document should be gone from the console.',
      options: ['True', 'False'],
      answer: 0,
      explain: `True. **Delete — DELETE /:id → 200; document gone.**`,
      ref: 'Team Practical · slide 9'
    },
    {
      id: 'tw-q10', topic: 'api-testing-and-git-workflow', type: 'tf', likelihood: 'High',
      q: 'GET /api/listings/nope should return 404 and change nothing in the database.',
      options: ['True', 'False'],
      answer: 0,
      explain: `True. **Unknown id — GET /api/listings/nope → 404; nothing changes.**`,
      ref: 'Team Practical · slide 9'
    },
    {
      id: 'tw-q11', topic: 'api-testing-and-git-workflow', type: 'tf', likelihood: 'High',
      q: 'The final challenge must be completed with manual edits in the Firestore console.',
      options: ['True', 'False'],
      answer: 1,
      explain: `False. The challenge says **no manual edits in the console** — Ada posts, Chika reads, Ada updates, Ada deletes, Chika gets 404, all through the API.`,
      ref: 'Team Practical · slide 9'
    },
    {
      id: 'tw-q12', topic: 'api-testing-and-git-workflow', type: 'tf', likelihood: 'Medium',
      q: 'Dev C is responsible for the README and for filing bug reports to the owners.',
      options: ['True', 'False'],
      answer: 0,
      explain: `True. **Dev C: Testing and Docs** — \`tests/listing.test.js\`, Postman collection, \`curl-tests.md\`, README and bug reports to owners.`,
      ref: 'Team Practical · slide 4'
    },
    {
      id: 'tw-q13', topic: 'api-testing-and-git-workflow', type: 'fill', likelihood: 'High',
      q: 'The Team Lead creates the repo and protects ______ so nobody can push to it directly.',
      answer: 'main',
      accept: ['main', 'main branch', 'the main branch'],
      explain: `**Creates the repo, protects main.** Combined with the rule **no direct push to main, one approval from the Lead.**`,
      ref: 'Team Practical · slides 4, 10'
    },
    {
      id: 'tw-q14', topic: 'api-testing-and-git-workflow', type: 'fill', likelihood: 'Medium',
      q: 'Each of the five marked areas is worth ______ marks.',
      answer: '20',
      accept: ['20'],
      explain: `**Marks (20 each)** — Server and routes, Model and Firebase, Controller and validation, Testing, Git and docs.`,
      ref: 'Team Practical · slide 10'
    },
    {
      id: 'tw-q15', topic: 'api-testing-and-git-workflow', type: 'fill', likelihood: 'Medium',
      q: 'Dev C writes API tests and a Postman collection, and files bug reports to the ______.',
      answer: 'owners',
      accept: ['owners', 'the owners', 'owner'],
      explain: `**README and bug reports to owners.**`,
      ref: 'Team Practical · slide 4'
    },
    {
      id: 'tw-q16', topic: 'api-testing-and-git-workflow', type: 'short', likelihood: 'High',
      q: 'List the seven API tests with the request and the expected status code.',
      answer: 'Create — POST /api/listings → 201, new document appears. List — GET /api/listings → 200, matches the console. One — GET /api/listings/:id → 200, same document. Bad price — POST with price -5 → 400, no new document. Unknown id — GET /api/listings/nope → 404, nothing changes. Update — PATCH /:id with price 1800 → 200, field changed. Delete — DELETE /:id → 200, document gone.',
      accept: [
        'create post 201, list get 200, one get by id 200, bad price 400, unknown id 404, update patch 200, delete 200',
        'post create 201, get all 200, get one 200, price -5 gives 400, unknown id gives 404, patch update 200, delete 200'
      ],
      explain: `This is the whole table on slide 9 — memorise the status codes in the order Create, List, One, Bad price, Unknown id, Update, Delete.`,
      ref: 'Team Practical · slide 9'
    },
    {
      id: 'tw-q17', topic: 'api-testing-and-git-workflow', type: 'short', likelihood: 'High',
      q: 'Describe the four-step build order and the Git rules.',
      answer: 'Build order: 1 — Lead: repo, protected main, skeleton. 2 — Dev A: Firebase and model, then PR. 3 — Dev B: controller and validation, then PR. 4 — Lead: routes, merge all, Dev C tests main. Rules: no direct push to main; one approval from the Lead; commits start with feat:, fix: or docs:.',
      accept: [
        'lead sets up repo protected main and skeleton, dev a does firebase and model with a pr, dev b does controller and validation with a pr, lead adds routes merges all and dev c tests main; no direct push to main, one lead approval, commits start with feat fix or docs',
        '1 repo and skeleton from the lead, 2 dev a firebase model then pr, 3 dev b controller validation then pr, 4 lead routes and merge all then dev c tests main'
      ],
      explain: `Slide 10 lists the build order and the three rules in full.`,
      ref: 'Team Practical · slide 10'
    },
    {
      id: 'tw-q18', topic: 'api-testing-and-git-workflow', type: 'short', likelihood: 'Medium',
      q: 'Describe the team structure and who owns which files.',
      answer: 'One lead, three developers, clear ownership. The Team Lead creates the repo, protects main, owns src/app.js, server.js and routes/, reviews every pull request and runs the final demo. Dev A owns the database and model — the Firebase project, Firestore, service key, config/firebase.js and models/listing.model.js. Dev B owns the controller and validation — controllers/listing.controller.js, middleware/validate.js, middleware/error.js and status codes. Dev C owns testing and docs — tests/listing.test.js, the Postman collection, curl-tests.md, the README and bug reports to owners.',
      accept: [
        'lead has repo main and routes, dev a firebase and model files, dev b controller validate and error middleware, dev c tests postman readme and bug reports',
        'the lead owns app.js server.js and routes and reviews pull requests; dev a owns firebase and model; dev b owns controller and validation; dev c owns testing and docs'
      ],
      explain: `Slide 4 is the whole team slide, one box per owner.`,
      ref: 'Team Practical · slide 4'
    },
    {
      id: 'tw-q19', topic: 'api-testing-and-git-workflow', type: 'short', likelihood: 'Medium',
      q: 'Walk through the final challenge end to end.',
      answer: 'Ada posts Jollof rice for ₦1,500. Chika reads it. Ada changes it to ₦1,800. Ada deletes it. Chika gets 404. No manual edits in the console — every step goes through the API.',
      accept: [
        'ada posts jollof rice for 1500, chika reads it, ada updates to 1800, ada deletes it and chika gets 404, all through the api with no manual console edits',
        'post 1500, read, patch to 1800, delete, then a 404 on the missing listing'
      ],
      explain: `Slide 9 sets this as the final challenge, with the no-manual-edits rule.`,
      ref: 'Team Practical · slide 9'
    }
  );

  M.cards.push(
    { id: 'tw-c1', topic: 'api-testing-and-git-workflow', front: 'How is the team structured?', back: 'One lead, three developers, clear ownership.', tag: 'term' },
    { id: 'tw-c2', topic: 'api-testing-and-git-workflow', front: 'What does the Team Lead own and do?', back: 'Creates the repo, protects main, owns src/app.js, server.js and routes/. Reviews every pull request and runs the final demo.', tag: 'term' },
    { id: 'tw-c3', topic: 'api-testing-and-git-workflow', front: 'What does Dev A own?', back: 'Database and Model — Firebase project, Firestore, service key; config/firebase.js and models/listing.model.js.', tag: 'term' },
    { id: 'tw-c4', topic: 'api-testing-and-git-workflow', front: 'What does Dev B own?', back: 'Controller and Validation — controllers/listing.controller.js, middleware/validate.js, middleware/error.js, status codes.', tag: 'term' },
    { id: 'tw-c5', topic: 'api-testing-and-git-workflow', front: 'What does Dev C own?', back: 'Testing and Docs — tests/listing.test.js, Postman collection, curl-tests.md, README and bug reports to owners.', tag: 'term' },
    { id: 'tw-c6', topic: 'api-testing-and-git-workflow', front: 'What is the Create test?', back: 'POST /api/listings → 201. New document appears.', tag: 'term' },
    { id: 'tw-c7', topic: 'api-testing-and-git-workflow', front: 'What is the List test?', back: 'GET /api/listings → 200. Matches the console.', tag: 'term' },
    { id: 'tw-c8', topic: 'api-testing-and-git-workflow', front: 'What is the "One" test?', back: 'GET /api/listings/:id → 200. Same document.', tag: 'term' },
    { id: 'tw-c9', topic: 'api-testing-and-git-workflow', front: 'What is the Bad price test?', back: 'POST with price -5 → 400. No new document.', tag: 'term' },
    { id: 'tw-c10', topic: 'api-testing-and-git-workflow', front: 'What is the Unknown id test?', back: 'GET /api/listings/nope → 404. Nothing changes.', tag: 'term' },
    { id: 'tw-c11', topic: 'api-testing-and-git-workflow', front: 'What is the Update test?', back: 'PATCH /:id with price 1800 → 200. Field changed.', tag: 'term' },
    { id: 'tw-c12', topic: 'api-testing-and-git-workflow', front: 'What is the Delete test?', back: 'DELETE /:id → 200. Document gone.', tag: 'term' },
    { id: 'tw-c13', topic: 'api-testing-and-git-workflow', front: 'Walk through the final challenge.', back: 'Ada posts Jollof rice for ₦1,500, Chika reads it, Ada changes it to ₦1,800, Ada deletes it, Chika gets 404. No manual edits in the console.', tag: 'term' },
    { id: 'tw-c14', topic: 'api-testing-and-git-workflow', front: 'Which branch does each person use?', back: 'Lead — feature/server-routing. Dev A — feature/firebase-model. Dev B — feature/controller-validation. Dev C — feature/api-testing.', tag: 'term' },
    { id: 'tw-c15', topic: 'api-testing-and-git-workflow', front: 'What is the build order?', back: '1 Lead: repo, protected main, skeleton. 2 Dev A: Firebase and model, then PR. 3 Dev B: controller and validation, then PR. 4 Lead: routes, merge all, Dev C tests main.', tag: 'term' },
    { id: 'tw-c16', topic: 'api-testing-and-git-workflow', front: 'What are the three Git rules?', back: 'No direct push to main. One approval from the Lead. Commits start with feat:, fix: or docs:.', tag: 'term' },
    { id: 'tw-c17', topic: 'api-testing-and-git-workflow', front: 'What is a protected main branch?', back: 'A main branch nobody can push to directly — work arrives by pull request and needs the Lead’s approval.', tag: 'definition' },
    { id: 'tw-c18', topic: 'api-testing-and-git-workflow', front: 'How are the 20 marks split?', back: '20 each across five areas — Server and routes, Model and Firebase, Controller and validation, Testing, Git and docs.', tag: 'term' }
  );
})();
