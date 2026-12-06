/* Topic: Controller and Model — coordinating the request, saving the document.
   Source: Deep Dive slides 8-9; Team Practical slides 5-6. */
(function () {
  const M = window.COS209;

  M.topics.push({
    id: 'controller-model',
    part: 'E',
    order: 40,
    title: 'The Controller and the Model',
    deck: 'Deep Dive',
    slides: '8-9',
    icon: '🗄️',
    summary: [
      `The **controller** is five lines that coordinate the request: \`await Listing.create(req.body)\`, then \`res.status(201).json({ success: true, data })\`, all inside a \`try\`/\`catch\` that hands failures to \`next(err)\`. There is **no Firebase code in the controller**.`,
      `The **model** is the only file that touches Firestore. \`col.add(data)\` saves a new document and returns a reference; the model returns \`{ id: ref.id, ...data }\`. The model takes **plain data, with no \`req\` or \`res\`**, and returns plain objects — or \`null\` when a listing is not found.`,
      `In Firestore, the document holds only title, price and category. **The ID is the document's name, not a field.**`
    ],
    bullets: [
      `Controller: \`exports.create = async (req, res, next) => {\` — \`async\` allows \`await\` inside.`,
      `\`try { ... } catch (err) { next(err); }\` — if the model fails, the error goes to \`error.js\` instead of crashing the server.`,
      `\`const data = await Listing.create(req.body);\` — the body is already validated at this point.`,
      `\`res.status(201).json({ success: true, data });\` — 201 means created; \`json()\` sets the Content-Type and sends the object as text.`,
      `Model: \`const col = db.collection('listings');\` then \`await col.add(data)\` saves with an auto-generated ID.`,
      `\`return { id: ref.id, ...data };\` — \`...data\` copies title, price and category so the controller gets the full listing.`,
      `Model rules: **no req or res**, return plain objects or null when not found, and **the controller decides the status code**.`,
      `The five model functions: \`create\`, \`findAll\`, \`findById\`, \`update\`, \`remove\`.`
    ],
    keyTerms: [
      { term: 'try / catch', def: 'If anything inside the controller fails, execution jumps to catch, which calls next(err) and hands the error to error.js.' },
      { term: 'next(err)', def: 'Passes an error to the error-handling middleware instead of crashing the server.' },
      { term: 'ref.id', def: 'The auto-generated ID Firestore gives the new document. It is the document name, not a field inside it.' },
      { term: '...data', def: 'Spread syntax that copies title, price and category onto the returned object, so the controller gets the full listing.' }
    ],
    table: {
      head: ['Model function', 'What it does'],
      rows: [
        ['create', 'adds a new document and returns { id: ref.id, ...data }'],
        ['findAll', 'gets the collection and maps every doc to { id: d.id, ...d.data() }'],
        ['findById', 'gets one doc, or returns null when it does not exist'],
        ['update', 'updates a document then returns findById(id)'],
        ['remove', 'deletes the document']
      ]
    },
    code: {
      lang: 'js',
      label: 'controllers/listing.controller.js',
      code: `exports.create = async (req, res, next) => {
  try {
    const data = await Listing.create(req.body);
    res.status(201).json({ success: true, data });
  } catch (err) {
    next(err);
  }
};`
    },
    diagram: {
      title: 'The saved Firestore document',
      type: 'grid',
      items: [
        'listings (collection)',
        '7xQ2kLm9PaZ1 (document, auto ID)',
        'title: "Jollof rice"',
        'price: 1500',
        'category: "food"'
      ],
      caption: 'The saved document holds only title, price and category. The ID is the document’s name, not a field.'
    },
    quick: [
      `The **controller** receives \`req\`, sends \`res\`, and contains **no Firebase code**.`,
      `\`try\` / \`catch\` → \`next(err)\` hands failures to \`error.js\` instead of crashing the server.`,
      `\`res.status(201).json({ success: true, data })\` — **201 means created**; \`json()\` sets the Content-Type.`,
      `The **model** is the only file that talks to Firestore: \`col.add(data)\` then \`return { id: ref.id, ...data }\`.`,
      `Model rules: **no req or res**, plain objects or **null** when not found, **the controller decides the status code**.`,
      `Five model functions: **create, findAll, findById, update, remove**.`,
      `In Firestore the **ID is the document’s name, not a field**.`
    ],
    src: 'Deep Dive · slides 8-9; Team Practical · slides 5-6'
  });

  M.questions.push(
    {
      id: 'cm-q1', topic: 'controller-model', type: 'mcq', likelihood: 'High',
      q: 'What status does the controller send after a successful create?',
      options: ['200', '201', '400', '404'],
      answer: 1,
      explain: `\`res.status(201).json({ success: true, data })\` — **201 means created**, and the listing comes back as JSON.`,
      ref: 'Deep Dive · slide 8'
    },
    {
      id: 'cm-q2', topic: 'controller-model', type: 'mcq', likelihood: 'High',
      q: 'What happens inside the controller if the model call throws an error?',
      options: [
        'The server crashes and restarts',
        'The catch block calls next(err) and the error goes to error.js',
        'The controller sends a 200 with an empty body',
        'The request is sent back to the validator'
      ],
      answer: 1,
      explain: `The controller wraps its work in \`try\`/\`catch\`. On failure \`next(err)\` hands the error to error.js **instead of crashing the server**.`,
      ref: 'Deep Dive · slide 8'
    },
    {
      id: 'cm-q3', topic: 'controller-model', type: 'mcq', likelihood: 'High',
      q: 'Where is the Firestore document ID stored?',
      options: [
        'As a field called id inside the document',
        'As the name of the document itself',
        'In the listing title',
        'In the collection name'
      ],
      answer: 1,
      explain: `The slide is explicit: the saved document holds only title, price and category. **The ID is the document’s name, not a field.** The model copies it onto the returned object as \`id: ref.id\`.`,
      ref: 'Deep Dive · slide 9'
    },
    {
      id: 'cm-q4', topic: 'controller-model', type: 'mcq', likelihood: 'Medium',
      q: 'What does the model return when findById is given an ID that does not exist?',
      options: ['An empty object', 'null', 'undefined', 'It throws a 404 error'],
      answer: 1,
      explain: `The model rules say to **return plain objects, or null when not found**. The controller decides the status code — in \`getOne\` that is a 404 with "Listing not found".`,
      ref: 'Team Practical · slides 6-7'
    },
    {
      id: 'cm-q5', topic: 'controller-model', type: 'tf', likelihood: 'High',
      q: 'The controller contains no Firebase code — it calls the model instead.',
      options: ['True', 'False'],
      answer: 0,
      explain: `True. The controller calls \`Listing.create(req.body)\` and waits for Firestore. **No Firebase code in the controller** — the model is the only part that talks to Firestore.`,
      ref: 'Deep Dive · slide 8'
    },
    {
      id: 'cm-q6', topic: 'controller-model', type: 'tf', likelihood: 'High',
      q: 'The model is allowed to use req and res to decide what to send back.',
      options: ['True', 'False'],
      answer: 1,
      explain: `False. The model rules are: **no req or res in here**, return plain objects or null when not found, and **the controller decides the status code**.`,
      ref: 'Team Practical · slide 6'
    },
    {
      id: 'cm-q7', topic: 'controller-model', type: 'tf', likelihood: 'Medium',
      q: 'The ...data spread in the model is what gives the controller the full listing, not just the ID.',
      options: ['True', 'False'],
      answer: 0,
      explain: `True. \`...data\` copies title, price and category onto the returned object, so the controller gets the full listing.`,
      ref: 'Deep Dive · slide 9'
    },
    {
      id: 'cm-q8', topic: 'controller-model', type: 'fill', likelihood: 'High',
      q: 'The five model functions are create, findAll, findById, update and ______.',
      answer: 'remove',
      accept: ['remove', 'delete'],
      explain: `\`exports.remove = (id) => col.doc(id).delete();\` — the fifth function.`,
      ref: 'Team Practical · slide 6'
    },
    {
      id: 'cm-q9', topic: 'controller-model', type: 'fill', likelihood: 'High',
      q: 'In the model, the object returned after a create is built as { id: ref.______, ...data }.',
      answer: 'id',
      accept: ['Id'],
      explain: `\`return { id: ref.id, ...data };\` — \`ref.id\` is the auto-generated document ID.`,
      ref: 'Deep Dive · slide 9'
    },
    {
      id: 'cm-q10', topic: 'controller-model', type: 'short', likelihood: 'High',
      q: 'What are the three model rules?',
      answer: 'No req or res in the model. Return plain objects, or null when not found. The controller decides the status code.',
      accept: [
        'no req or res, return plain objects or null when not found, the controller decides the status code',
        'no req or res in here, return plain objects or null, controller decides the status'
      ],
      explain: `These three rules keep the model free of HTTP concerns and keep status codes in one place.`,
      ref: 'Team Practical · slide 6'
    },
    {
      id: 'cm-q11', topic: 'controller-model', type: 'code', likelihood: 'High',
      q: 'What does this model function return?  exports.create = async (data) => { const ref = await col.add(data); return { id: ref.id, ...data }; };',
      answer: 'An object with the new Firestore document ID as id, plus the title, price and category that were passed in — for example { id: "7xQ2kLm9PaZ1", title: "Jollof rice", price: 1500, category: "food" }.',
      accept: [
        'the id and the data fields, id ref id plus title price category',
        'an object with id ref.id and the copied data fields'
      ],
      explain: `\`col.add(data)\` saves the document and returns a reference; \`ref.id\` is the new auto-generated ID and \`...data\` copies the three fields across.`,
      ref: 'Deep Dive · slide 9'
    },
    {
      id: 'cm-q12', topic: 'controller-model', type: 'code', likelihood: 'Medium',
      q: 'A teammate writes the Firestore code directly inside the controller. Which rule of the project does that break, and what should the code look like instead?',
      answer: 'It breaks the rule that the model is the only part that talks to Firestore. The controller should call the model — const data = await Listing.create(req.body); — and the model should own the col.add(data) call.',
      accept: [
        'the model should be the only file that talks to firestore, the controller should call listing.create',
        'firestore code belongs in the model, the controller calls the model'
      ],
      explain: `Slide 6: the model is the only file that touches Firestore. Slide 8: **no Firebase code in the controller**.`,
      ref: 'Team Practical · slides 6, 8'
    }
  );

  M.cards.push(
    { id: 'cm-c1', topic: 'controller-model', front: 'Which status does the controller send on a successful create?', back: '201 Created, with { success: true, data } as JSON.', tag: 'term' },
    { id: 'cm-c2', topic: 'controller-model', front: 'What does next(err) do in the controller?', back: 'It hands the error to error.js instead of crashing the server.', tag: 'definition' },
    { id: 'cm-c3', topic: 'controller-model', front: 'What is the controller forbidden from containing?', back: 'Firebase code. It calls the model; the model is the only part that talks to Firestore.', tag: 'term' },
    { id: 'cm-c4', topic: 'controller-model', front: 'What does the model return when a listing is not found?', back: 'null. The controller then decides the status code — 404 with "Listing not found".', tag: 'term' },
    { id: 'cm-c5', topic: 'controller-model', front: 'What are the three model rules?', back: 'No req or res in the model. Return plain objects, or null when not found. The controller decides the status code.', tag: 'term' },
    { id: 'cm-c6', topic: 'controller-model', front: 'What are the five model functions?', back: 'create, findAll, findById, update, remove.', tag: 'term' },
    { id: 'cm-c7', topic: 'controller-model', front: 'In Firestore, where is the document ID stored?', back: 'It is the name of the document, not a field inside it.', tag: 'concept' },
    { id: 'cm-c8', topic: 'controller-model', front: 'What does the spread ...data do in the model?', back: 'It copies title, price and category onto the returned object so the controller receives the full listing.', tag: 'term' },
    { id: 'cm-c9', topic: 'controller-model', front: 'What Firestore method saves a new document?', back: 'col.add(data) — it saves with an auto-generated ID and returns a reference.', tag: 'term' },
    { id: 'cm-c10', topic: 'controller-model', front: 'What are the fields stored in the saved Firestore document?', back: 'title, price and category only. The ID is the document name, not a field.', tag: 'term' },
    { id: 'cm-c11', topic: 'controller-model', front: 'Why is the controller function declared async?', back: 'So it can await the model call and wait for Firestore before sending the reply.', tag: 'concept' },
    { id: 'cm-c12', topic: 'controller-model', front: 'What does res.json() do?', back: 'It sets the Content-Type and sends the object as text.', tag: 'definition' }
  );
})();
