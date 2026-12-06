/* Topic: Node.js as a runtime, installing Node and Git Bash, and the first program.
   Source: Backend Development Basics slides 9-11.

   NOTE: the deck's own slide titles carry non-sequential "Stop" numbers
   (slide 9 = Stop 5, slide 10 = Stop 7, slide 11 = Stop 8). The references
   below cite the physical slide numbers, which is what the app shows. */
(function () {
  const M = window.COS209;

  M.topics.push({
    id: 'nodejs-runtime-setup',
    part: 'B',
    order: 160,
    title: 'Node.js, Installing It, and Your First Program',
    deck: 'Backend Basics',
    slides: '9-11',
    icon: '🟩',
    summary: [
      `**Node.js is a JavaScript runtime built on Chrome's V8 engine.** It lets JavaScript run outside the browser, so **one language powers both frontend and backend**. The teaching point in the notes is blunt: **Node.js is not a language and not a framework — it is a runtime.**`,
      `Why teams choose it: **one language across the stack**, **quick to build and easy to grow**, **NPM with thousands of ready packages**, **fast to build, huge community**. What people build with it: **APIs and web servers, real-time apps such as chat, command-line tools, microservices**.`,
      `Setting up is five steps: download **Node.js LTS from nodejs.org** (official site only, **LTS not "Current"**), run the **.msi installer on Windows** and **keep "Add to PATH" ticked**, download **Git from git-scm.com** and keep **"Git Bash Here" ticked**, install Git with default options, then open Git Bash. Then verify with \`node --version\`, \`npm --version\`, the REPL, and \`node app.js\`.`
    ],
    bullets: [
      `**Node.js is a JavaScript runtime built on Chrome's V8 engine.** It lets JavaScript run outside the browser, so one language powers both frontend and backend.`,
      `**Node.js is not a language and not a framework — it is a runtime.**`,
      `Why teams choose it: **one language across the stack; quick to build and easy to grow; NPM — thousands of ready packages; fast to build, huge community**.`,
      `What people build: **APIs and web servers; real-time apps such as chat; command-line tools; microservices**.`,
      `The browser has the **DOM and window**; Node.js has the **file system, network servers and environment access**.`,
      `Install step 1: **Download Node.js LTS from nodejs.org** — official site only, choose **LTS (Long Term Support), the stable release, not "Current"**.`,
      `Install step 2: run the **Node.js installer** — on Windows the **.msi** file; accept the licence, keep the default options, keep **"Add to PATH" ticked**.`,
      `Install step 3: **Download Git from git-scm.com** — choose Git for Windows; it comes with **Git Bash, the command line we use in this course**.`,
      `Install step 4: install Git with the **default options**, keeping **"Git Bash Here" ticked** in the components list.`,
      `Install step 5: **Open Git Bash** — Start menu → Git Bash, or right-click a folder → Open Git Bash here. **Terminal and PowerShell are your backup.**`,
      `**PATH is the list of folders the shell searches for programs.** If Node is not on PATH, typing \`node\` fails.`,
      `**Git Bash** is the command line we use in class **so everyone sees the same commands and prompts**; use Terminal or PowerShell **only if Git Bash will not open**.`,
      `**macOS and Linux learners skip steps 3 and 4** and use their built-in Terminal.`,
      `Verify: \`node --version\`, \`npm --version\`, \`node\` to open the **REPL** then \`.exit\` to leave, make a folder with \`app.js\` inside, and run it with \`node app.js\`.`,
      `Stuck? **"node: command not found"** → reinstall Node with **Add to PATH** ticked, then reopen Git Bash.`,
      `**node alone opens the REPL**, an interactive prompt for trying code line by line. **node app.js runs a whole file.**`,
      `The \`$\` is the Git Bash prompt — **do not type it**. Common errors: wrong folder (use \`cd\`), misspelt file name, or a terminal opened before installing.`
    ],
    keyTerms: [
      { term: 'Node.js', def: 'A JavaScript runtime built on Chrome’s V8 engine, so JavaScript runs outside the browser.' },
      { term: 'Runtime', def: 'The environment that executes your code — Node.js is a runtime, not a language or a framework.' },
      { term: 'V8 engine', def: 'Chrome’s JavaScript engine; the engine Node.js is built on.' },
      { term: 'NPM', def: 'The package manager with thousands of ready-made packages.' },
      { term: 'LTS', def: 'Long Term Support — the stable Node.js release you should choose, not "Current".' },
      { term: 'PATH', def: 'The list of folders the shell searches for programs. If Node is not on PATH, typing node fails.' },
      { term: 'REPL', def: 'The interactive Node.js prompt for trying code line by line; leave it with .exit.' }
    ],
    table: {
      head: ['Install step', 'What to do'],
      rows: [
        ['1', 'Download Node.js LTS from nodejs.org — official site only, LTS not "Current"'],
        ['2', 'Run the Node.js installer — Windows .msi, accept the licence, keep defaults, keep "Add to PATH" ticked'],
        ['3', 'Download Git from git-scm.com — it comes with Git Bash'],
        ['4', 'Install Git with default options — keep "Git Bash Here" ticked'],
        ['5', 'Open Git Bash — Start menu → Git Bash, or right-click a folder → Open Git Bash here']
      ]
    },
    table2: {
      head: ['Browser JavaScript can', 'Node.js can'],
      rows: [
        ['Access the DOM and window', 'Access the file system'],
        ['', 'Run network servers'],
        ['', 'Access the environment']
      ]
    },
    code: {
      lang: 'bash',
      label: 'Verify and run your first program',
      code: `$ node --version
v22.x.x
$ npm --version
10.x.x
$ node
> console.log('Node.js is working!')
Node.js is working!
> .exit
$ mkdir node-first-app
$ cd node-first-app
$ node app.js
Welcome to Node.js!`
    },
    diagram: {
      title: 'Verify and run',
      type: 'flow',
      items: ['node --version', 'npm --version', 'node → REPL → .exit', 'mkdir node-first-app', 'cd node-first-app', 'node app.js'],
      caption: 'The $ is the Git Bash prompt — do not type it. Version numbers on screen will differ from the sample.'
    },
    quick: [
      `**Node.js is a JavaScript runtime built on Chrome's V8 engine** — it lets JavaScript run outside the browser, so one language powers both frontend and backend.`,
      `**Node.js is not a language and not a framework — it is a runtime.**`,
      `Why teams choose it: **one language across the stack, quick to build and easy to grow, NPM thousands of ready packages, fast to build and huge community**.`,
      `Build with it: **APIs and web servers, real-time apps such as chat, command-line tools, microservices**.`,
      `Browser has **DOM and window**; Node.js has **file system, network servers and environment access**.`,
      `Install: **Node.js LTS from nodejs.org** (official site only, LTS not Current) → run the **.msi**, keep **"Add to PATH" ticked** → **Git from git-scm.com** → keep **"Git Bash Here" ticked** → open Git Bash.`,
      `**PATH** = the folders the shell searches for programs. If Node is not on PATH, \`node\` fails.`,
      `**Git Bash** is the class command line so everyone sees the same commands; Terminal/PowerShell only as backup. **macOS and Linux skip steps 3 and 4.**`,
      `Verify: \`node --version\`, \`npm --version\`, \`node\` then \`.exit\`, \`node app.js\`.`,
      `**node alone = REPL** (interactive, line by line); **node app.js = run a whole file**.`,
      `"node: command not found" → reinstall with Add to PATH ticked, reopen Git Bash. Do not type the \`$\` prompt.`
    ],
    src: 'Backend Development Basics · slides 9-11'
  });

  M.questions.push(
    {
      id: 'ns-q1', topic: 'nodejs-runtime-setup', type: 'mcq', likelihood: 'High',
      q: 'What is Node.js?',
      options: [
        'A programming language like JavaScript but for servers',
        'A JavaScript runtime built on Chrome’s V8 engine',
        'A web framework for building user interfaces',
        'A database engine'
      ],
      answer: 1,
      explain: `**Node.js is a JavaScript runtime built on Chrome's V8 engine.** The notes stress the distinction: **it is not a language and not a framework — it is a runtime.**`,
      ref: 'Backend Basics · slide 9'
    },
    {
      id: 'ns-q2', topic: 'nodejs-runtime-setup', type: 'mcq', likelihood: 'High',
      q: 'Which Node.js download should you choose?',
      options: ['The "Current" release', 'The LTS (Long Term Support) release', 'Any nightly build', 'The oldest available version'],
      answer: 1,
      explain: `**Choose LTS (Long Term Support), the stable release, not "Current"** — and use the official site only.`,
      ref: 'Backend Basics · slide 10'
    },
    {
      id: 'ns-q3', topic: 'nodejs-runtime-setup', type: 'mcq', likelihood: 'High',
      q: 'What is the difference between typing "node" and typing "node app.js"?',
      options: [
        'They are the same thing',
        '"node" opens the REPL for trying code line by line; "node app.js" runs a whole file',
        '"node app.js" opens the REPL; "node" runs the file',
        '"node" installs a package; "node app.js" starts a server'
      ],
      answer: 1,
      explain: `**node alone opens the REPL**, an interactive prompt for trying code line by line; **node app.js runs a whole file**.`,
      ref: 'Backend Basics · slide 11'
    },
    {
      id: 'ns-q4', topic: 'nodejs-runtime-setup', type: 'mcq', likelihood: 'High',
      q: 'Git Bash says "node: command not found". What should you do first?',
      options: [
        'Type "npm install node"',
        'Reinstall Node.js with "Add to PATH" ticked, then reopen Git Bash',
        'Delete the app.js file',
        'Install Git again'
      ],
      answer: 1,
      explain: `**Reinstall Node with Add to PATH ticked, then reopen Git Bash.** PATH is the list of folders the shell searches for programs; if Node is not on PATH, typing node fails.`,
      ref: 'Backend Basics · slide 11'
    },
    {
      id: 'ns-q5', topic: 'nodejs-runtime-setup', type: 'mcq', likelihood: 'Medium',
      q: 'Which of these can Node.js do that browser JavaScript cannot?',
      options: [
        'Access the DOM',
        'Access the file system',
        'Run in a browser tab',
        'Use the window object'
      ],
      answer: 1,
      explain: `The browser has the **DOM and window**; Node.js has the **file system, network servers and environment access**.`,
      ref: 'Backend Basics · slide 9'
    },
    {
      id: 'ns-q6', topic: 'nodejs-runtime-setup', type: 'mcq', likelihood: 'Medium',
      q: 'What is NPM?',
      options: [
        'The Node.js package manager with thousands of ready packages',
        'The Node.js command-line prompt',
        'A JavaScript compiler',
        'A Windows path list'
      ],
      answer: 0,
      explain: `**NPM: thousands of ready packages** — one of the four reasons teams choose Node.js.`,
      ref: 'Backend Basics · slide 9'
    },
    {
      id: 'ns-q7', topic: 'nodejs-runtime-setup', type: 'mcq', likelihood: 'Medium',
      q: 'What is Git Bash?',
      options: [
        'A backend framework for Node.js',
        'The command line used in this course, shipped with Git for Windows',
        'A browser-based code editor',
        'A cloud hosting provider'
      ],
      answer: 1,
      explain: `**Git Bash, the command line we use in this course.** It comes with Git for Windows.`,
      ref: 'Backend Basics · slide 10'
    },
    {
      id: 'ns-q8', topic: 'nodejs-runtime-setup', type: 'tf', likelihood: 'High',
      q: 'Node.js is a programming language, separate from JavaScript.',
      options: ['True', 'False'],
      answer: 1,
      explain: `False. **Node.js is not a language and not a framework — it is a runtime.** It is a JavaScript runtime built on Chrome's V8 engine.`,
      ref: 'Backend Basics · slide 9'
    },
    {
      id: 'ns-q9', topic: 'nodejs-runtime-setup', type: 'tf', likelihood: 'High',
      q: 'One reason to choose Node.js is that one language powers both the frontend and the backend.',
      options: ['True', 'False'],
      answer: 0,
      explain: `True. The other three: quick to build and easy to grow; NPM with thousands of ready packages; fast to build and huge community.`,
      ref: 'Backend Basics · slide 9'
    },
    {
      id: 'ns-q10', topic: 'nodejs-runtime-setup', type: 'tf', likelihood: 'Medium',
      q: 'PATH is the list of folders the shell searches for programs.',
      options: ['True', 'False'],
      answer: 0,
      explain: `True — and **if Node is not on PATH, typing node fails.**`,
      ref: 'Backend Basics · slide 10'
    },
    {
      id: 'ns-q11', topic: 'nodejs-runtime-setup', type: 'tf', likelihood: 'Medium',
      q: 'macOS and Linux learners must install Git and Git Bash before starting.',
      options: ['True', 'False'],
      answer: 1,
      explain: `False. **macOS and Linux learners skip steps 3 and 4** and use their built-in Terminal.`,
      ref: 'Backend Basics · slide 10'
    },
    {
      id: 'ns-q12', topic: 'nodejs-runtime-setup', type: 'fill', likelihood: 'High',
      q: 'Node.js is built on Chrome\'s ______ engine.',
      answer: 'V8',
      accept: ['v8'],
      explain: `**Node.js is a JavaScript runtime built on Chrome's V8 engine.**`,
      ref: 'Backend Basics · slide 9'
    },
    {
      id: 'ns-q13', topic: 'nodejs-runtime-setup', type: 'fill', likelihood: 'Medium',
      q: 'The interactive Node.js prompt is called the ______. You leave it by typing .exit.',
      answer: 'REPL',
      accept: ['repl'],
      explain: `**node alone opens the REPL**, an interactive prompt for trying code line by line; **.exit** leaves it.`,
      ref: 'Backend Basics · slide 11'
    },
    {
      id: 'ns-q14', topic: 'nodejs-runtime-setup', type: 'fill', likelihood: 'Medium',
      q: 'On Windows the Node.js installer is the ______ file.',
      answer: '.msi',
      accept: ['msi', '.msi file'],
      explain: `**Windows: the .msi file.** Accept the licence, keep the default options and keep "Add to PATH" ticked.`,
      ref: 'Backend Basics · slide 10'
    },
    {
      id: 'ns-q15', topic: 'nodejs-runtime-setup', type: 'short', likelihood: 'High',
      q: 'What is Node.js, and what can it do that browser JavaScript cannot?',
      answer: 'Node.js is a JavaScript runtime built on Chrome’s V8 engine. It lets JavaScript run outside the browser, so one language powers both frontend and backend. The browser has the DOM and window; Node.js has the file system, network servers and environment access.',
      accept: [
        'a javascript runtime on chrome v8; node has file system, network servers and environment access while the browser has dom and window',
        'node.js is a javascript runtime built on v8, giving file system and server access that the browser does not have'
      ],
      explain: `Slide 9 plus the speaker notes give the runtime framing and the two-sided comparison.`,
      ref: 'Backend Basics · slide 9'
    },
    {
      id: 'ns-q16', topic: 'nodejs-runtime-setup', type: 'short', likelihood: 'Medium',
      q: 'Give the five steps for installing Node.js and Git Bash.',
      answer: '1) Download Node.js LTS from nodejs.org — official site only, LTS not "Current". 2) Run the Node.js installer — the .msi file on Windows, accept the licence, keep defaults, keep "Add to PATH" ticked. 3) Download Git from git-scm.com — it comes with Git Bash. 4) Install Git with default options and keep "Git Bash Here" ticked. 5) Open Git Bash from the Start menu, or right-click a folder → Open Git Bash here. macOS and Linux skip steps 3 and 4.',
      accept: [
        'download node lts from nodejs.org, run the msi keeping add to path ticked, download git from git-scm.com, install git keeping git bash here ticked, then open git bash',
        'node lts from the official site, run the windows installer with add to path, install git for windows, keep git bash here ticked, open git bash'
      ],
      explain: `Slide 10 numbers the five steps exactly like this.`,
      ref: 'Backend Basics · slide 10'
    },
    {
      id: 'ns-q17', topic: 'nodejs-runtime-setup', type: 'code', likelihood: 'Medium',
      q: 'Write the command sequence that checks your Node.js install, tries the REPL, and then runs app.js from a folder called node-first-app.',
      answer: 'node --version, npm --version, node then .exit, mkdir node-first-app, cd node-first-app, node app.js',
      accept: [
        'node --version; npm --version; node; .exit; mkdir node-first-app; cd node-first-app; node app.js',
        'check node --version and npm --version, open the repl with node and leave with .exit, then mkdir node-first-app, cd into it and run node app.js'
      ],
      explain: `Slide 11 shows the exact terminal transcript. The $ is the prompt and must not be typed.`,
      ref: 'Backend Basics · slide 11'
    }
  );

  M.cards.push(
    { id: 'ns-c1', topic: 'nodejs-runtime-setup', front: 'What is Node.js?', back: 'A JavaScript runtime built on Chrome’s V8 engine. It lets JavaScript run outside the browser, so one language powers both frontend and backend.', tag: 'definition' },
    { id: 'ns-c2', topic: 'nodejs-runtime-setup', front: 'Is Node.js a language, a framework, or a runtime?', back: 'A runtime. It is not a language and not a framework.', tag: 'concept' },
    { id: 'ns-c3', topic: 'nodejs-runtime-setup', front: 'Give four reasons teams choose Node.js.', back: 'One language across the stack; quick to build and easy to grow; NPM — thousands of ready packages; fast to build, huge community.', tag: 'term' },
    { id: 'ns-c4', topic: 'nodejs-runtime-setup', front: 'What do people build with Node.js?', back: 'APIs and web servers, real-time apps such as chat, command-line tools, microservices.', tag: 'term' },
    { id: 'ns-c5', topic: 'nodejs-runtime-setup', front: 'Browser JavaScript can do what that Node.js cannot?', back: 'Access the DOM and window.', tag: 'comparison' },
    { id: 'ns-c6', topic: 'nodejs-runtime-setup', front: 'Node.js can do what that browser JavaScript cannot?', back: 'Access the file system, run network servers, and access the environment.', tag: 'comparison' },
    { id: 'ns-c7', topic: 'nodejs-runtime-setup', front: 'Which Node.js release should you download, and from where?', back: 'Node.js LTS from nodejs.org — the official site only. LTS means Long Term Support, the stable release, not "Current".', tag: 'term' },
    { id: 'ns-c8', topic: 'nodejs-runtime-setup', front: 'What is PATH?', back: 'The list of folders the shell searches for programs. If Node is not on PATH, typing node fails.', tag: 'definition' },
    { id: 'ns-c9', topic: 'nodejs-runtime-setup', front: 'Which installer checkbox must stay ticked on Windows?', back: '"Add to PATH" in the Node.js installer.', tag: 'term' },
    { id: 'ns-c10', topic: 'nodejs-runtime-setup', front: 'What is Git Bash and when do you use a backup terminal?', back: 'The command line we use in this course so everyone sees the same commands and prompts. Use Terminal or PowerShell only if Git Bash will not open.', tag: 'definition' },
    { id: 'ns-c11', topic: 'nodejs-runtime-setup', front: 'What does Git for Windows give you?', back: 'Git Bash, the command line used in this course.', tag: 'term' },
    { id: 'ns-c12', topic: 'nodejs-runtime-setup', front: 'macOS and Linux learners — which install steps do they skip?', back: 'Steps 3 and 4 (downloading and installing Git). They use their built-in Terminal.', tag: 'concept' },
    { id: 'ns-c13', topic: 'nodejs-runtime-setup', front: 'What does "node" alone do? What does "node app.js" do?', back: '"node" opens the REPL, an interactive prompt for trying code line by line. "node app.js" runs a whole file.', tag: 'comparison' },
    { id: 'ns-c14', topic: 'nodejs-runtime-setup', front: 'How do you leave the Node.js REPL?', back: 'Type .exit.', tag: 'term' },
    { id: 'ns-c15', topic: 'nodejs-runtime-setup', front: 'Git Bash says "node: command not found". Fix it.', back: 'Reinstall Node with "Add to PATH" ticked, then reopen Git Bash.', tag: 'concept' },
    { id: 'ns-c16', topic: 'nodejs-runtime-setup', front: 'Three common beginner errors in the terminal.', back: 'Wrong folder (use cd), misspelt file name, or a terminal opened before installing.', tag: 'term' }
  );
})();
