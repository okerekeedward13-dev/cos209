/* Topic: Request validation — the three checks, the errors array, the 400.
   Source: Deep Dive slides 6-7; Team Practical slide 7. */
(function () {
  const M = window.COS209;

  M.topics.push({
    id: 'validation',
    part: 'E',
    order: 30,
    title: 'Validation: Three Checks, Then next()',
    deck: 'Deep Dive',
    slides: '6-7',
    icon: '🛡️',
    summary: [
      `The validator is a **middleware** that takes \`req\`, \`res\` and \`next\`, makes **three checks**, and either replies with **400** or calls \`next()\` to hand the request to the controller. The checks are on \`title\`, \`price\` and \`category\`.`,
      `Two details are easy to miss in an exam. The **errors array collects every problem, not just the first**, so an empty body produces three errors in one reply. And \`typeof price !== 'number'\` rejects the **string** \`"1500"\` just as firmly as it rejects a negative number.`,
      `Bad data is stopped here, **before Firestore is touched**. The frontend can validate too, but the backend must check every request itself.`
    ],
    bullets: [
      `\`const { title, price, category } = req.body;\` — destructuring copies three fields out of \`req.body\`.`,
      `\`const errors = [];\` — an empty list that collects **every problem**, not just the first.`,
      `Title must exist and be text: \`if (!title || typeof title !== 'string')\`.`,
      `Price must be a number above 0: \`if (typeof price !== 'number' || price <= 0)\`.`,
      `Category must exist: \`if (!category)\`.`,
      `\`if (errors.length) return res.status(400).json({ success: false, errors });\` — the \`return\` prevents \`next()\` from running.`,
      `\`next();\` — no errors, so the request moves on to the controller.`,
      `A middleware takes \`req\`, \`res\` and \`next\`. \`next()\` hands the request on.`
    ],
    keyTerms: [
      { term: 'Destructuring', def: 'const { title, price, category } = req.body; — copies three fields out of req.body in one line.' },
      { term: 'Errors array', def: 'An empty list that collects every problem, not just the first, so one reply can report all of them.' },
      { term: 'return', def: 'Used before res.status(400) so next() cannot run after an error reply has been sent.' },
      { term: 'next()', def: 'Hands the request on to the next handler. It runs only when there are no errors.' }
    ],
    table: {
      head: ['Request body', 'Result'],
      rows: [
        ['Jollof rice, 1500, food', 'next(): goes to the controller'],
        ['price: -5', '400: Price must be positive'],
        ['price: "1500" (a string)', '400: same, typeof is string not number'],
        ['title: ""', '400: Title is required'],
        ['{} (empty)', '400: three errors in the list']
      ]
    },
    code: {
      lang: 'js',
      label: 'middleware/validate.js',
      code: `exports.validateListing = (req, res, next) => {
  const { title, price, category } = req.body;
  const errors = [];
  if (!title || typeof title !== 'string')
    errors.push('Title is required');
  if (typeof price !== 'number' || price <= 0)
    errors.push('Price must be positive');
  if (!category) errors.push('Category is required');
  if (errors.length) return res.status(400)
    .json({ success: false, errors });
  next();
};`
    },
    diagram: {
      title: 'What the backend replies when validation fails',
      type: 'flow',
      items: ['Request arrives', 'Three checks run', 'errors[] collects every problem', '400 with { success: false, errors }', 'Controller never runs'],
      caption: 'Firestore is never touched.'
    },
    quick: [
      `The validator checks **title, price and category** — three checks.`,
      `Title must exist **and be text**. Price must be **a number above 0**. Category must exist.`,
      `\`typeof price !== 'number'\` rejects the **string** \`"1500"\` as well as \`-5\`.`,
      `The **errors array collects every problem**, so \`{}\` returns **three errors at once**.`,
      `Any error → **400** with \`{ success: false, errors }\`; the \`return\` stops \`next()\`.`,
      `No errors → \`next()\` moves on to the controller.`,
      `**Bad data is stopped before Firestore is touched.** The frontend can validate too, but the backend must check every request itself.`
    ],
    src: 'Deep Dive · slides 6-7'
  });

  M.questions.push(
    {
      id: 'val-q1', topic: 'validation', type: 'mcq', likelihood: 'High',
      q: 'Which request body passes validation and reaches the controller?',
      options: [
        '{ "title": "Jollof rice", "price": 1500, "category": "food" }',
        '{ "title": "Jollof rice", "price": -5, "category": "food" }',
        '{ "title": "Jollof rice", "price": "1500", "category": "food" }',
        '{ }'
      ],
      answer: 0,
      explain: `Only the first one is valid: title is present and a string, price is the **number** 1500 and above zero, category is present. The others fail on price (-5 and the string "1500") or on all three fields ({}).`,
      ref: 'Deep Dive · slide 7'
    },
    {
      id: 'val-q2', topic: 'validation', type: 'mcq', likelihood: 'High',
      q: 'Why does the validator reject a price sent as the string "1500"?',
      options: [
        'Because typeof price is string, not number',
        'Because strings cannot be compared with <=',
        'Because the price is missing',
        'Because Firestore only stores numbers'
      ],
      answer: 0,
      explain: `The check is \`typeof price !== 'number' || price <= 0\`. The **typeof rejects the string "1500"** — the price must arrive as a number above 0.`,
      ref: 'Deep Dive · slide 6'
    },
    {
      id: 'val-q3', topic: 'validation', type: 'mcq', likelihood: 'High',
      q: 'How many errors does an empty body {} produce?',
      options: ['One', 'Two', 'Three', 'None — the controller handles it'],
      answer: 2,
      explain: `Three. The errors array collects **every problem, not just the first**, so a missing title, a non-numeric price and a missing category all arrive in the same 400 reply.`,
      ref: 'Deep Dive · slides 6-7'
    },
    {
      id: 'val-q4', topic: 'validation', type: 'tf', likelihood: 'High',
      q: 'The errors array collects every problem with the request, not just the first one it finds.',
      options: ['True', 'False'],
      answer: 0,
      explain: `True. The array starts empty and every failed check pushes a message onto it, then one reply lists them all.`,
      ref: 'Deep Dive · slide 6'
    },
    {
      id: 'val-q5', topic: 'validation', type: 'tf', likelihood: 'High',
      q: 'Because the frontend validates the form as well, the backend does not need to validate every request.',
      options: ['True', 'False'],
      answer: 1,
      explain: `False. The slide states it plainly: **the frontend can validate too, but the backend must check every request itself.** Anyone can post to your API without ever touching your frontend.`,
      ref: 'Deep Dive · slide 7'
    },
    {
      id: 'val-q6', topic: 'validation', type: 'tf', likelihood: 'Medium',
      q: 'The return keyword in the validator is optional, since res.status(400) already ends the request.',
      options: ['True', 'False'],
      answer: 1,
      explain: `False. The **return prevents next() from running** — without it, execution would fall through to \`next()\` and the controller would run even though a 400 had already been sent.`,
      ref: 'Deep Dive · slide 6'
    },
    {
      id: 'val-q7', topic: 'validation', type: 'fill', likelihood: 'High',
      q: 'The three fields the listing validator checks are title, price and ______.',
      answer: 'category',
      accept: ['Category'],
      explain: `The validator destructures \`title\`, \`price\` and \`category\` out of \`req.body\` and checks all three.`,
      ref: 'Deep Dive · slide 6'
    },
    {
      id: 'val-q8', topic: 'validation', type: 'fill', likelihood: 'High',
      q: 'When validation fails, the backend replies with status ______.',
      answer: '400',
      accept: ['400 bad request', '400'],
      explain: `Any error sends **400** with the list of errors: \`res.status(400).json({ success: false, errors })\`.`,
      ref: 'Deep Dive · slides 6-7'
    },
    {
      id: 'val-q9', topic: 'validation', type: 'fill', likelihood: 'Medium',
      q: 'The error message pushed for a price that is not a positive number is "______".',
      answer: 'Price must be positive',
      accept: ['price must be positive'],
      explain: `\`errors.push('Price must be positive')\` — that exact string appears in the validation table for both \`-5\` and the string \`"1500"\`.`,
      ref: 'Deep Dive · slides 6-7'
    },
    {
      id: 'val-q10', topic: 'validation', type: 'short', likelihood: 'High',
      q: 'Why does the validator collect all errors into an array instead of replying on the first failure?',
      answer: 'Because the errors array collects every problem, not just the first. The user gets all the problems with the listing in one reply instead of fixing them one at a time, and the backend still stops the request before it reaches Firestore.',
      accept: [
        'it collects every problem not just the first so the user sees all the errors at once',
        'so the client gets every problem in one reply rather than one error per attempt'
      ],
      explain: `Slide 6 says the array collects **every problem, not just the first**. Either way the request stops — it never reaches the controller or Firestore.`,
      ref: 'Deep Dive · slides 6-7'
    },
    {
      id: 'val-q11', topic: 'validation', type: 'code', likelihood: 'High',
      q: 'A client posts { "title": "Jollof rice", "price": -5, "category": "food" }. What status and body come back?',
      answer: '400 with { "success": false, "errors": ["Price must be positive"] }. The controller never runs and Firestore is never touched.',
      accept: [
        '400 price must be positive',
        'status 400 with price must be positive'
      ],
      explain: `The price fails \`typeof price !== 'number' || price <= 0\`, so the errors array holds one message and the reply is 400 with that list.`,
      ref: 'Deep Dive · slides 6-7'
    },
    {
      id: 'val-q12', topic: 'validation', type: 'code', likelihood: 'High',
      q: 'A client posts an empty body {}. What is in the errors array?',
      answer: 'Three errors: "Title is required", "Price must be positive" and "Category is required".',
      accept: [
        'title is required, price must be positive, category is required',
        'three errors title required price must be positive category required'
      ],
      explain: `All three checks fail on an empty body, and the array collects every problem, so all three messages are returned in one 400 reply.`,
      ref: 'Deep Dive · slide 7'
    }
  );

  M.cards.push(
    { id: 'val-c1', topic: 'validation', front: 'Which three fields does validateListing check?', back: 'title, price and category.', tag: 'term' },
    { id: 'val-c2', topic: 'validation', front: 'What three arguments does a middleware receive?', back: 'req, res and next.', tag: 'term' },
    { id: 'val-c3', topic: 'validation', front: 'What does next() do?', back: 'It hands the request on to the next handler. It runs only when there are no errors.', tag: 'definition' },
    { id: 'val-c4', topic: 'validation', front: 'Why does the validator use an errors array instead of stopping at the first problem?', back: 'To collect every problem, not just the first, so the client gets all of them in one reply.', tag: 'concept' },
    { id: 'val-c5', topic: 'validation', front: 'What does typeof price !== "number" reject?', back: 'The string "1500" as well as negative numbers. The price must be a number above 0.', tag: 'term' },
    { id: 'val-c6', topic: 'validation', front: 'What status does the validator send when there are errors?', back: '400, with { success: false, errors }.', tag: 'term' },
    { id: 'val-c7', topic: 'validation', front: 'What does the validator do when there are no errors?', back: 'It calls next(), and the request moves on to the controller.', tag: 'term' },
    { id: 'val-c8', topic: 'validation', front: 'Why is return used before res.status(400)?', back: 'It prevents next() from running, so the controller is never reached after an error reply has been sent.', tag: 'concept' },
    { id: 'val-c9', topic: 'validation', front: 'What are the three error messages?', back: '"Title is required", "Price must be positive", "Category is required".', tag: 'term' },
    { id: 'val-c10', topic: 'validation', front: 'What does an empty body {} return?', back: '400 with three errors in the list: title, price and category all fail.', tag: 'term' },
    { id: 'val-c11', topic: 'validation', front: 'Where does bad data get stopped?', back: 'In the validation middleware, before Firestore is touched.', tag: 'concept' },
    { id: 'val-c12', topic: 'validation', front: 'Does the backend still have to validate if the frontend validates too?', back: 'Yes. The frontend can validate too, but the backend must check every request itself.', tag: 'concept' }
  );
})();
