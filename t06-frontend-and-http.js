/* Topic: The frontend request and what actually travels over the wire.
   Source: Deep Dive slides 2-3. */
(function () {
  const M = window.COS209;

  M.topics.push({
    id: 'frontend-and-http',
    part: 'E',
    order: 60,
    title: 'The Frontend Builds the Request — and the Wire',
    deck: 'Deep Dive',
    slides: '2-3',
    icon: '🌐',
    summary: [
      `Ada taps Post and the browser builds the request. The call to **fetch()** starts the HTTP request and **await** pauses until the server answers. **POST means create** — the method is the verb. The **Content-Type: application/json** header tells Express the body is JSON text.`,
      `The call to **JSON.stringify()** turns Ada's object into text, **the only thing HTTP can carry**. The price stays a number, 1500. The call to **res.json()** then reads the reply body and parses it back into an object.`,
      `On the wire, everything is text: a request line, headers, a blank line, then the body. The **Host** header says which server and port the request is for, and the body sits after the blank line that separates headers from body.`
    ],
    bullets: [
      `This code lives in the **frontend** and runs in the browser, not on our server.`,
      `The call to **fetch()** starts the HTTP request; **await** pauses until the server answers. The url is \`http://localhost:3000/api/listings\`.`,
      `**POST means create.** The method is the verb.`,
      `The **Content-Type: application/json** header tells Express the body is JSON text.`,
      `The call to **JSON.stringify()** turns Ada's object into text — the only thing HTTP can carry. **The price stays a number, 1500.**`,
      `The call to **res.json()** reads the reply body and parses it into an object.`,
      `The request line carries the **method, path and protocol version** — Express uses the method and path to pick a route.`,
      `**Host: localhost:3000** — which server and port the request is for.`,
      `The body is placed **after a blank line** that separates headers from body.`,
      `**Everything in HTTP is text**: a request line, headers, a blank line, then the body.`
    ],
    keyTerms: [
      { term: 'fetch()', def: 'Starts the HTTP request. With await, it pauses until the server answers.' },
      { term: 'await', def: 'Pauses the function until the server answers, so res holds the reply.' },
      { term: 'JSON.stringify()', def: 'Turns Ada’s object into text, the only thing HTTP can carry.' },
      { term: 'Request line', def: 'Method, path and protocol version — POST /api/listings HTTP/1.1.' },
      { term: 'Content-Type', def: 'A header that tells Express the body is JSON text. express.json() checks it.' }
    ],
    table: {
      head: ['Line on the wire', 'What it means'],
      rows: [
        ['POST /api/listings HTTP/1.1', 'Request line: method, path and protocol version. Express uses the method and path to pick a route.'],
        ['Host: localhost:3000', 'Which server and port the request is for.'],
        ['Content-Type: application/json', 'Copied from the fetch headers. express.json() checks it.'],
        ['{"title":"Jollof rice","price":1500,"category":"food"}', 'The body: the stringified object, placed after a blank line that separates headers from body.']
      ]
    },
    code: {
      lang: 'js',
      label: 'Frontend — runs when Ada taps Post',
      code: `const res = await fetch(url, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    title: 'Jollof rice', price: 1500, category: 'food'
  })
});
const result = await res.json();`
    },
    diagram: {
      title: 'What travels over the network',
      type: 'flow',
      items: ['Request line', 'Headers', 'Blank line', 'Body'],
      caption: 'Everything in HTTP is text: a request line, headers, a blank line, then the body.'
    },
    quick: [
      `**fetch()** starts the request; **await** pauses until the server answers. The url is \`http://localhost:3000/api/listings\`.`,
      `**POST means create** — the method is the verb.`,
      `**Content-Type: application/json** tells Express the body is JSON text.`,
      `**JSON.stringify()** turns the object into text, **the only thing HTTP can carry** — the price stays the **number** 1500.`,
      `**res.json()** reads the reply body and parses it into an object.`,
      `The wire format is **text**: request line, headers, blank line, body.`,
      `The body sits **after the blank line** that separates headers from body.`
    ],
    src: 'Deep Dive · slides 2-3'
  });

  M.questions.push(
    {
      id: 'fh-q1', topic: 'frontend-and-http', type: 'mcq', likelihood: 'High',
      q: 'Why does the frontend use JSON.stringify() on the request body?',
      options: [
        'To encrypt the data before it is sent',
        'To turn the object into text, the only thing HTTP can carry',
        'To send the price as a string instead of a number',
        'To compress the payload so it downloads faster'
      ],
      answer: 1,
      explain: `The call to \`JSON.stringify()\` turns Ada's object into text, **the only thing HTTP can carry** — and importantly **the price stays a number, 1500**.`,
      ref: 'Deep Dive · slide 2'
    },
    {
      id: 'fh-q2', topic: 'frontend-and-http', type: 'mcq', likelihood: 'High',
      q: 'What does the await in const res = await fetch(url, {...}) do?',
      options: [
        'It converts the response to a string',
        'It pauses until the server answers, so res holds the reply',
        'It sends the request twice',
        'It validates the body before sending'
      ],
      answer: 1,
      explain: `The call to \`fetch()\` starts the HTTP request and **await pauses until the server answers**. Then \`res\` holds the status and headers.`,
      ref: 'Deep Dive · slide 2'
    },
    {
      id: 'fh-q3', topic: 'frontend-and-http', type: 'mcq', likelihood: 'Medium',
      q: 'What is the purpose of the Content-Type header?',
      options: [
        'To name the file being uploaded',
        'To tell Express the body is JSON text',
        'To carry the auth token',
        'To say how long the server may take'
      ],
      answer: 1,
      explain: `The header tells Express the body is JSON text, and \`express.json()\` checks it when it decides whether to parse the body.`,
      ref: 'Deep Dive · slides 2-3'
    },
    {
      id: 'fh-q4', topic: 'frontend-and-http', type: 'tf', likelihood: 'High',
      q: 'Everything in HTTP is text: a request line, headers, a blank line, then the body.',
      options: ['True', 'False'],
      answer: 0,
      explain: `True. That is exactly the structure shown on the wire, and it is why the body has to be stringified before it is sent.`,
      ref: 'Deep Dive · slide 3'
    },
    {
      id: 'fh-q5', topic: 'frontend-and-http', type: 'tf', likelihood: 'High',
      q: 'After JSON.stringify(), the price travels as the string "1500" rather than the number 1500.',
      options: ['True', 'False'],
      answer: 1,
      explain: `False. The price **stays a number, 1500** — the whole object becomes text, but a JSON number stays a number once parsed. This matters, because the backend validator rejects the string "1500" with a 400.`,
      ref: 'Deep Dive · slides 2, 6'
    },
    {
      id: 'fh-q6', topic: 'frontend-and-http', type: 'tf', likelihood: 'Medium',
      q: 'The frontend code in the fetch() call runs on the server.',
      options: ['True', 'False'],
      answer: 1,
      explain: `False. This code lives in the frontend and runs **in the browser, not on our server**.`,
      ref: 'Deep Dive · slide 2'
    },
    {
      id: 'fh-q7', topic: 'frontend-and-http', type: 'fill', likelihood: 'High',
      q: 'The url Ada\'s frontend posts to is ______.',
      answer: 'http://localhost:3000/api/listings',
      accept: ['localhost:3000/api/listings'],
      explain: `The slide names it directly: **url is http://localhost:3000/api/listings**.`,
      ref: 'Deep Dive · slide 2'
    },
    {
      id: 'fh-q8', topic: 'frontend-and-http', type: 'fill', likelihood: 'Medium',
      q: 'The header that tells Express the body is JSON text is ______.',
      answer: 'Content-Type: application/json',
      accept: ['content-type', 'Content-Type', 'application/json', 'content-type: application/json'],
      explain: `The fetch call sets \`headers: { 'Content-Type': 'application/json' }\` — and it is copied onto the wire.`,
      ref: 'Deep Dive · slides 2-3'
    },
    {
      id: 'fh-q9', topic: 'frontend-and-http', type: 'short', likelihood: 'High',
      q: 'Describe the structure of an HTTP request as it travels over the network.',
      answer: 'Everything in HTTP is text: a request line carrying the method, path and protocol version; then headers; then a blank line; then the body. For Ada it is POST /api/listings HTTP/1.1, Host: localhost:3000, Content-Type: application/json, and the stringified body {"title":"Jollof rice","price":1500,"category":"food"}.',
      accept: [
        'request line, headers, blank line, then the body - all text',
        'a request line with method path and version, headers, a blank line separating them from the body'
      ],
      explain: `Slide 3 walks the wire line by line and ends with the rule: everything in HTTP is text.`,
      ref: 'Deep Dive · slide 3'
    },
    {
      id: 'fh-q10', topic: 'frontend-and-http', type: 'code', likelihood: 'High',
      q: 'A frontend sends body: JSON.stringify({ title: "Jollof rice", price: "1500", category: "food" }). What does the backend do with it, and why?',
      answer: 'The validator rejects it with a 400 — "Price must be positive" — because typeof price is string, not number. The price must be a number above 0.',
      accept: [
        '400 price must be positive because the price is a string not a number',
        'rejected 400 since typeof price is not number'
      ],
      explain: `The check \`typeof price !== 'number' || price <= 0\` — **typeof rejects the string "1500"**, so the request never reaches the controller or Firestore.`,
      ref: 'Deep Dive · slides 6-7'
    },
    {
      id: 'fh-q11', topic: 'frontend-and-http', type: 'code', likelihood: 'Medium',
      q: 'What is on the wire for a POST /api/listings with a Jollof rice listing? Write the request line, the two headers and the body.',
      answer: 'POST /api/listings HTTP/1.1, Host: localhost:3000, Content-Type: application/json, then a blank line, then {"title":"Jollof rice","price":1500,"category":"food"}.',
      accept: [
        'post api listings http 1.1 host localhost 3000 content type application json blank line body jollof rice 1500 food',
        'request line post api listings, host header, content type header, blank line, then the json body'
      ],
      explain: `This is slide 3 verbatim: the request line, the Host header, the Content-Type header, then the body after the blank line.`,
      ref: 'Deep Dive · slide 3'
    }
  );

  M.cards.push(
    { id: 'fh-c1', topic: 'frontend-and-http', front: 'What does fetch() do?', back: 'It starts the HTTP request. With await, the code pauses until the server answers.', tag: 'definition' },
    { id: 'fh-c2', topic: 'frontend-and-http', front: 'What does await do in await fetch(url, {...})?', back: 'It pauses until the server answers, so res holds the status and headers.', tag: 'definition' },
    { id: 'fh-c3', topic: 'frontend-and-http', front: 'Why is JSON.stringify() needed?', back: 'It turns Ada’s object into text, the only thing HTTP can carry.', tag: 'concept' },
    { id: 'fh-c4', topic: 'frontend-and-http', front: 'After JSON.stringify(), is the price 1500 still a number?', back: 'Yes. The price stays the number 1500, which matters because the validator rejects the string "1500".', tag: 'term' },
    { id: 'fh-c5', topic: 'frontend-and-http', front: 'What does the Content-Type header do?', back: 'It tells Express the body is JSON text. express.json() checks it.', tag: 'definition' },
    { id: 'fh-c6', topic: 'frontend-and-http', front: 'What does res.json() do on the frontend?', back: 'It reads the reply body and parses it into an object.', tag: 'definition' },
    { id: 'fh-c7', topic: 'frontend-and-http', front: 'What is the request line?', back: 'Method, path and protocol version — POST /api/listings HTTP/1.1. Express uses the method and path to pick a route.', tag: 'definition' },
    { id: 'fh-c8', topic: 'frontend-and-http', front: 'What does the Host header say?', back: 'Which server and port the request is for — Host: localhost:3000.', tag: 'term' },
    { id: 'fh-c9', topic: 'frontend-and-http', front: 'What is the order of the parts of an HTTP request?', back: 'A request line, headers, a blank line, then the body. Everything in HTTP is text.', tag: 'term' },
    { id: 'fh-c10', topic: 'frontend-and-http', front: 'Where does the body sit in the raw request?', back: 'After the blank line that separates the headers from the body.', tag: 'term' },
    { id: 'fh-c11', topic: 'frontend-and-http', front: 'Where does the frontend fetch() code run?', back: 'In the browser, not on our server.', tag: 'term' },
    { id: 'fh-c12', topic: 'frontend-and-http', front: 'Which method does POST mean here?', back: 'Create. The method is the verb.', tag: 'term' }
  );
})();
