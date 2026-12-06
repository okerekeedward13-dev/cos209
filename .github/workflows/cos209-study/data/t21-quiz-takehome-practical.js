/* Topic: the deck quiz, the take-home assignment and the practical activity.
   Source: Backend Development Basics slides 13-15.

   NOTE: the speaker notes for slide 14 say "Source for part 2: popular backend
   technologies list" — no such separate file exists in the course folder; the
   list itself is printed on slide 14, so that is what is used here. */
(function () {
  const M = window.COS209;

  M.topics.push({
    id: 'quiz-takehome-practical',
    part: 'E',
    order: 210,
    title: 'The Quiz, the Take-Home and the Practical Activity',
    deck: 'Backend Basics',
    slides: '13-15',
    icon: '🎓',
    summary: [
      `**Quiz time — five questions with model answers.** 1) **Name three responsibilities of a backend developer** — any three from the responsibilities slide. 2) **What is the difference between authentication and authorization?** — *who you are* versus *what you may do*. 3) **What does middleware do in a request's journey?** — runs checkpoints (logging, login check, validation) before the main logic. 4) **What is an API, in one sentence?** — a contract for what the frontend may ask the backend and what comes back. 5) **What does LTS stand for, and why do we use it?** — Long Term Support: the stable release, best for class and real projects. Bonus: **retell the CampusConnect journey to a partner in 30 seconds.**`,
      `**The take-home has three parts, all about CampusConnect.** 1) *Plan it on paper* — pick a feature (rate a business, post an event or order food), draw its journey from student to database and back, list the backend responsibilities it needs, sketch the 3 database tables you would use. 2) *Research the tech* — choose two frameworks and compare them, say what each is known for, then say which you would pick for CampusConnect and why. 3) *Code a first step* — \`npm init -y\`, make app.js print your name, programme and a welcome message, run it with \`node app.js\`. Submit: your diagram, your comparison and a screenshot of your terminal output.`,
      `**The practical activity (25 min)** is the same first step, live: verify node and npm, make a folder \`student-node-app\`, run \`npm init -y\`, app.js prints name, course and welcome, run \`node app.js\`, and the extension is \`npm install express\`. The check is to show your terminal output to a partner and explain each step.`
    ],
    bullets: [
      `**Quiz 1: Name three responsibilities of a backend developer** — answer: any three from the responsibilities slide.`,
      `**Quiz 2: What is the difference between authentication and authorization?** — answer: **who you are versus what you may do**.`,
      `**Quiz 3: What does middleware do in a request's journey?** — answer: **runs checkpoints (logging, login check, validation) before the main logic**.`,
      `**Quiz 4: What is an API, in one sentence?** — answer: **a contract for what the frontend may ask the backend and what comes back**.`,
      `**Quiz 5: What does LTS stand for, and why do we use it?** — answer: **Long Term Support: the stable release, best for class and real projects**.`,
      `**Bonus: retell the CampusConnect journey to a partner in 30 seconds.**`,
      `Take-home part 1 — **Plan it on paper**: pick a feature (rate a business, post an event or order food), draw its journey from student to database and back, list the backend responsibilities it needs, sketch the 3 database tables you would use.`,
      `Take-home part 2 — **Research the tech**: choose two and compare them; say what each is known for, then which you would pick for CampusConnect and why.`,
      `The framework list: **Python — Django, Flask, FastAPI. Node.js — Express, NestJS. Java — Spring Boot. PHP — Laravel. Go — Gin, Echo. .NET — ASP.NET Core.**`,
      `Take-home part 3 — **Code a first step**: create \`student-node-app\` with \`npm init -y\`, make app.js print your name, programme and a welcome message, run it with \`node app.js\`.`,
      `Submit: **your diagram, your comparison and a screenshot of your terminal output.**`,
      `Grading: **a clear journey diagram, sensible responsibilities, a reasoned technology choice and a working app.js.**`,
      `Practical activity, 25 minutes: **1 Verify node and npm, 2 make a folder student-node-app, 3 run npm init -y, 4 app.js prints name, course, welcome, 5 run node app.js.** Extension: **npm install express.**`,
      `Check: **show your terminal output to a partner and explain each step.**`
    ],
    keyTerms: [
      { term: 'LTS', def: 'Long Term Support — the stable release, best for class and real projects.' },
      { term: 'npm init -y', def: 'Creates the package.json for a new Node.js project without asking questions.' }
    ],
    table: {
      head: ['Take-home part', 'What to do'],
      rows: [
        ['1 — Plan it on paper', 'Pick a feature, draw its journey from student to database and back, list the backend responsibilities it needs, sketch the 3 database tables you would use'],
        ['2 — Research the tech', 'Choose two frameworks and compare them; say what each is known for, then which you would pick for CampusConnect and why'],
        ['3 — Code a first step', 'Create student-node-app with npm init -y, make app.js print your name, programme and a welcome message, run it with node app.js']
      ]
    },
    table2: {
      head: ['Language', 'Frameworks to compare'],
      rows: [
        ['Python', 'Django, Flask, FastAPI'],
        ['Node.js', 'Express, NestJS'],
        ['Java', 'Spring Boot'],
        ['PHP', 'Laravel'],
        ['Go', 'Gin, Echo'],
        ['.NET', 'ASP.NET Core']
      ]
    },
    code: {
      lang: 'bash',
      label: 'The practical activity, start to finish',
      code: 'node --version\nnpm --version\nmkdir student-node-app\ncd student-node-app\nnpm init -y\nnode app.js\n# extension:\nnpm install express'
    },
    diagram: {
      title: 'Quiz — the five questions and their model answers',
      type: 'grid',
      items: [
        'Name three backend responsibilities — any three from the slide',
        'Authentication vs authorization — who you are vs what you may do',
        'Middleware — runs checkpoints before the main logic',
        'API — a contract for what the frontend may ask and what comes back',
        'LTS — Long Term Support, the stable release',
        'Bonus — retell the CampusConnect journey in 30 seconds'
      ],
      caption: 'Every answer is on slide 13 of the deck.'
    },
    quick: [
      `**Quiz answers:** three responsibilities — any three from the slide. **Authentication vs authorization — who you are vs what you may do.** **Middleware — runs checkpoints (logging, login check, validation) before the main logic.** **API — a contract for what the frontend may ask the backend and what comes back.** **LTS — Long Term Support, the stable release, best for class and real projects.**`,
      `**Bonus: retell the CampusConnect journey to a partner in 30 seconds.**`,
      `Take-home 1 — **plan it on paper**: pick a feature, draw its journey from student to database and back, list the backend responsibilities it needs, sketch the **3 database tables** you would use.`,
      `Take-home 2 — **research the tech**: choose two and compare them; say what each is known for, then which you would pick for CampusConnect and why.`,
      `Frameworks: **Python — Django, Flask, FastAPI. Node.js — Express, NestJS. Java — Spring Boot. PHP — Laravel. Go — Gin, Echo. .NET — ASP.NET Core.**`,
      `Take-home 3 — **code a first step**: \`student-node-app\`, \`npm init -y\`, app.js prints name, programme and welcome, run with \`node app.js\`.`,
      `**Submit: diagram, comparison and a screenshot of your terminal output.** Grade on **a clear journey diagram, sensible responsibilities, a reasoned technology choice and a working app.js.**`,
      `Practical (25 min): **verify node and npm → folder student-node-app → npm init -y → app.js prints name, course, welcome → node app.js.** Extension: **npm install express.**`,
      `**Show your terminal output to a partner and explain each step.**`
    ],
    src: 'Backend Development Basics · slides 13-15'
  });

  M.questions.push(
    {
      id: 'qz-q1', topic: 'quiz-takehome-practical', type: 'mcq', likelihood: 'High',
      q: 'What does LTS stand for, and why do we use it?',
      options: [
        'Long Term Support — the stable release, best for class and real projects',
        'Latest Technical Standard — the newest release, best for experiments',
        'Lightweight Terminal Setup — a smaller installer',
        'Long Term Storage — for keeping data longer'
      ],
      answer: 0,
      explain: `**Long Term Support: the stable release, best for class and real projects.** The install slide agrees — choose LTS, not "Current".`,
      ref: 'Backend Basics · slides 10, 13'
    },
    {
      id: 'qz-q2', topic: 'quiz-takehome-practical', type: 'mcq', likelihood: 'High',
      q: 'In one sentence, what is an API?',
      options: [
        'A contract for what the frontend may ask the backend and what comes back',
        'A database that stores the app’s files',
        'The styling rules for the user interface',
        'A script that runs the tests'
      ],
      answer: 0,
      explain: `**A contract for what the frontend may ask the backend and what comes back** — the quiz model answer on slide 13.`,
      ref: 'Backend Basics · slide 13'
    },
    {
      id: 'qz-q3', topic: 'quiz-takehome-practical', type: 'mcq', likelihood: 'High',
      q: 'What does middleware do in a request\'s journey?',
      options: [
        'Runs checkpoints (logging, login check, validation) before the main logic',
        'Stores the finished data in Firestore',
        'Renders the screen the user sees',
        'Chooses which framework the team will use'
      ],
      answer: 0,
      explain: `**Runs checkpoints (logging, login check, validation) before the main logic** — the quiz model answer on slide 13.`,
      ref: 'Backend Basics · slide 13'
    },
    {
      id: 'qz-q4', topic: 'quiz-takehome-practical', type: 'mcq', likelihood: 'Medium',
      q: 'Which of these is NOT a framework listed in the take-home technology comparison?',
      options: ['Express', 'NestJS', 'FastAPI', 'React'],
      answer: 3,
      explain: `The list is **Python — Django, Flask, FastAPI. Node.js — Express, NestJS. Java — Spring Boot. PHP — Laravel. Go — Gin, Echo. .NET — ASP.NET Core.** React is not on it.`,
      ref: 'Backend Basics · slide 14'
    },
    {
      id: 'qz-q5', topic: 'quiz-takehome-practical', type: 'mcq', likelihood: 'Medium',
      q: 'How many database tables does the take-home ask you to sketch?',
      options: ['2', '3', '5', 'No specific number'],
      answer: 1,
      explain: `**Sketch the 3 database tables you would use.**`,
      ref: 'Backend Basics · slide 14'
    },
    {
      id: 'qz-q6', topic: 'quiz-takehome-practical', type: 'tf', likelihood: 'High',
      q: 'The quiz model answer for authentication vs authorization is "who you are versus what you may do".',
      options: ['True', 'False'],
      answer: 0,
      explain: `True. That is exactly the answer printed in the notes on slide 13.`,
      ref: 'Backend Basics · slide 13'
    },
    {
      id: 'qz-q7', topic: 'quiz-takehome-practical', type: 'tf', likelihood: 'Medium',
      q: 'The take-home requires you to submit a diagram, a comparison and a screenshot of your terminal output.',
      options: ['True', 'False'],
      answer: 0,
      explain: `True. **Submit: your diagram, your comparison and a screenshot of your terminal output.**`,
      ref: 'Backend Basics · slide 14'
    },
    {
      id: 'qz-q8', topic: 'quiz-takehome-practical', type: 'tf', likelihood: 'Medium',
      q: 'The practical activity asks you to run npm init -y in a folder called student-node-app.',
      options: ['True', 'False'],
      answer: 0,
      explain: `True. **Make a folder student-node-app, run npm init -y**, then app.js prints name, course and welcome, and you run it with node app.js.`,
      ref: 'Backend Basics · slide 15'
    },
    {
      id: 'qz-q9', topic: 'quiz-takehome-practical', type: 'fill', likelihood: 'High',
      q: 'The command that creates a Node.js project file without prompting is ______ -y.',
      answer: 'npm init',
      accept: ['npm init', 'npm'],
      explain: `**Create student-node-app with npm init -y.**`,
      ref: 'Backend Basics · slides 14, 15'
    },
    {
      id: 'qz-q10', topic: 'quiz-takehome-practical', type: 'fill', likelihood: 'Medium',
      q: 'The extension for early finishers in the practical activity is npm install ______.',
      answer: 'express',
      accept: ['express'],
      explain: `**Extension: npm install express.** The notes add: early finishers do the Express extension.`,
      ref: 'Backend Basics · slide 15'
    },
    {
      id: 'qz-q11', topic: 'quiz-takehome-practical', type: 'fill', likelihood: 'Medium',
      q: 'The bonus quiz question asks you to retell the CampusConnect journey to a partner in ______ seconds.',
      answer: '30',
      accept: ['30'],
      explain: `**Bonus: retell the CampusConnect journey to a partner in 30 seconds.**`,
      ref: 'Backend Basics · slide 13'
    },
    {
      id: 'qz-q12', topic: 'quiz-takehome-practical', type: 'short', likelihood: 'High',
      q: 'List the five quiz questions from the Backend Basics quiz slide.',
      answer: '1) Name three responsibilities of a backend developer. 2) What is the difference between authentication and authorization? 3) What does middleware do in a request’s journey? 4) What is an API, in one sentence? 5) What does LTS stand for, and why do we use it? Bonus: retell the CampusConnect journey to a partner in 30 seconds.',
      accept: [
        'name three backend responsibilities, authentication vs authorization, what middleware does in a request, what an api is in one sentence, and what lts stands for and why we use it',
        'three responsibilities, authentication and authorization, middleware checkpoints, api in one sentence, lts'
      ],
      explain: `Slide 13 is the whole quiz, and the bonus line.`,
      ref: 'Backend Basics · slide 13'
    },
    {
      id: 'qz-q13', topic: 'quiz-takehome-practical', type: 'short', likelihood: 'High',
      q: 'Describe the three parts of the take-home assignment and what you must submit.',
      answer: '1) Plan it on paper — pick a feature (rate a business, post an event or order food), draw its journey from student to database and back, list the backend responsibilities it needs, and sketch the 3 database tables you would use. 2) Research the tech — choose two frameworks and compare them, say what each is known for, then say which you would pick for CampusConnect and why. 3) Code a first step — create student-node-app with npm init -y, make app.js print your name, programme and a welcome message, and run it with node app.js. Submit your diagram, your comparison and a screenshot of your terminal output.',
      accept: [
        'plan the journey on paper, compare two frameworks and pick one with reasons, then code a first node app; submit the diagram the comparison and a terminal screenshot',
        'part one paper diagram and tables, part two compare two technologies, part three npm init and an app.js; submit diagram comparison and screenshot'
      ],
      explain: `Slide 14 sets the three parts and the submission line.`,
      ref: 'Backend Basics · slide 14'
    },
    {
      id: 'qz-q14', topic: 'quiz-takehome-practical', type: 'short', likelihood: 'Medium',
      q: 'What is the practical activity, step by step?',
      answer: 'Verify node and npm. Make a folder called student-node-app. Run npm init -y. Make app.js print your name, course and a welcome message. Run it with node app.js. The extension is npm install express. The check is to show your terminal output to a partner and explain each step.',
      accept: [
        'verify node and npm, make student-node-app folder, npm init -y, app.js prints name course and welcome, run node app.js, extension npm install express',
        'check node and npm, create the folder, initialise the project, write app.js, run it, then show the terminal output to a partner'
      ],
      explain: `Slide 15 numbers the five steps and adds the extension and the check.`,
      ref: 'Backend Basics · slide 15'
    },
    {
      id: 'qz-q15', topic: 'quiz-takehome-practical', type: 'short', likelihood: 'Medium',
      q: 'What four things is the take-home graded on?',
      answer: 'A clear journey diagram, sensible responsibilities, a reasoned technology choice and a working app.js.',
      accept: [
        'a clear journey diagram, sensible responsibilities, a reasoned technology choice and a working app.js',
        'diagram, responsibilities, technology choice with reasoning, and a working app.js'
      ],
      explain: `The notes on slide 14 give the grading criteria exactly.`,
      ref: 'Backend Basics · slide 14'
    },
    {
      id: 'qz-q16', topic: 'quiz-takehome-practical', type: 'code', likelihood: 'Medium',
      q: 'Write the command sequence for the practical activity, from checking your install to running the app.',
      answer: 'node --version, npm --version, mkdir student-node-app, cd student-node-app, npm init -y, node app.js (extension: npm install express)',
      accept: [
        'node --version; npm --version; mkdir student-node-app; cd student-node-app; npm init -y; node app.js',
        'verify node and npm, make and enter the student-node-app folder, npm init -y, then node app.js'
      ],
      explain: `Slide 15 lists the steps in that order; the extension is npm install express.`,
      ref: 'Backend Basics · slide 15'
    }
  );

  M.cards.push(
    { id: 'qz-c1', topic: 'quiz-takehome-practical', front: 'Quiz — name three responsibilities of a backend developer.', back: 'Any three from the responsibilities slide: business logic, authentication, authorization, database operations, API development, file processing, payments, notifications, security, performance and scalability.', tag: 'term' },
    { id: 'qz-c2', topic: 'quiz-takehome-practical', front: 'Quiz — authentication vs authorization?', back: 'Who you are versus what you may do.', tag: 'term' },
    { id: 'qz-c3', topic: 'quiz-takehome-practical', front: 'Quiz — what does middleware do in a request’s journey?', back: 'Runs checkpoints (logging, login check, validation) before the main logic.', tag: 'term' },
    { id: 'qz-c4', topic: 'quiz-takehome-practical', front: 'Quiz — what is an API, in one sentence?', back: 'A contract for what the frontend may ask the backend and what comes back.', tag: 'term' },
    { id: 'qz-c5', topic: 'quiz-takehome-practical', front: 'Quiz — what does LTS stand for, and why do we use it?', back: 'Long Term Support: the stable release, best for class and real projects.', tag: 'term' },
    { id: 'qz-c6', topic: 'quiz-takehome-practical', front: 'What is the bonus quiz question?', back: 'Retell the CampusConnect journey to a partner in 30 seconds.', tag: 'term' },
    { id: 'qz-c7', topic: 'quiz-takehome-practical', front: 'Take-home part 1 — plan it on paper.', back: 'Pick a feature (rate a business, post an event or order food), draw its journey from student to database and back, list the backend responsibilities it needs, and sketch the 3 database tables you would use.', tag: 'term' },
    { id: 'qz-c8', topic: 'quiz-takehome-practical', front: 'Take-home part 2 — research the tech.', back: 'Choose two frameworks and compare them, say what each is known for, then say which you would pick for CampusConnect and why.', tag: 'term' },
    { id: 'qz-c9', topic: 'quiz-takehome-practical', front: 'Take-home part 3 — code a first step.', back: 'Create student-node-app with npm init -y, make app.js print your name, programme and a welcome message, run it with node app.js.', tag: 'term' },
    { id: 'qz-c10', topic: 'quiz-takehome-practical', front: 'List the frameworks in the take-home comparison.', back: 'Python — Django, Flask, FastAPI. Node.js — Express, NestJS. Java — Spring Boot. PHP — Laravel. Go — Gin, Echo. .NET — ASP.NET Core.', tag: 'term' },
    { id: 'qz-c11', topic: 'quiz-takehome-practical', front: 'What do you submit for the take-home?', back: 'Your diagram, your comparison and a screenshot of your terminal output.', tag: 'term' },
    { id: 'qz-c12', topic: 'quiz-takehome-practical', front: 'What is the take-home graded on?', back: 'A clear journey diagram, sensible responsibilities, a reasoned technology choice and a working app.js.', tag: 'term' },
    { id: 'qz-c13', topic: 'quiz-takehome-practical', front: 'What are the five steps of the practical activity?', back: 'Verify node and npm; make a folder student-node-app; run npm init -y; app.js prints name, course and welcome; run node app.js.', tag: 'term' },
    { id: 'qz-c14', topic: 'quiz-takehome-practical', front: 'What is the extension for early finishers?', back: 'npm install express.', tag: 'term' },
    { id: 'qz-c15', topic: 'quiz-takehome-practical', front: 'How is the practical activity checked?', back: 'Show your terminal output to a partner and explain each step.', tag: 'term' }
  );
})();
