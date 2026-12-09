/**
 * Single source of truth for every string and data point on the site.
 *
 * Rules encoded here (design-taste-frontend):
 *  - Zero em-dashes or en-dashes in any user-visible string (SS 9.G).
 *  - No filler verbs, no poetic labels, no micro-meta sentences (SS 9.F).
 *  - Every number here is real and supplied by the candidate. Nothing invented.
 *  - No "tailored" / "curated" resume language. He shares his resume on request.
 *  - Internship is an internship. Practice projects are practice projects.
 */

export const identity = {
  name: 'Manideep Daram',
  nameDisplay: 'MANIDEEP DARAM',
  systemLabel: 'md.sys // fresher',
  initials: 'MD',
  role: 'B.Tech CSE Graduate (2024) | Fresher',
  roleStack: ['Python', 'SQL', 'HTML', 'CSS', 'JavaScript', 'React'],
  location: 'Hyderabad, Telangana, India',
  email: 'manideepdaram@gmail.com',
  phone: '+917386296828',
  phoneHref: 'tel:+917386296828',
  linkedin: 'https://linkedin.com/in/manideep-daram',
  github: 'https://github.com/0535MANIDEEP',
  availableForWork: true,
};

/**
 * The hero identity record. This is a document about a real person, not a
 * pretend terminal session. Every value below is already stated elsewhere on
 * the page or in the linked profiles.
 */
export const identityRecord = {
  file: 'identity/manideep_daram.md',
  status: 'STATUS: OPEN TO WORK',
  idCard: 'ID_CARD // FRESHER',
  fields: [
    { key: 'name', value: identity.nameDisplay },
    { key: 'role', value: identity.role },
    { key: 'stack', value: 'Python / SQL / HTML / CSS / JavaScript / React' },
    { key: 'base', value: 'Hyderabad, India' },
  ],
  manifest: [
    { path: 'mini-store/api.py', note: 'Python API project' },
    { path: 'student_result.py', note: 'Python + SQLite project' },
  ],
};

/** Dated steps. Each one is a fact already on the page or in a public repo. */
export const trajectory = [
  {
    period: '2020 to 2024',
    label: 'B.Tech Computer Science',
    detail: 'Vidya Jyothi Institute of Technology, Hyderabad (CGPA 8.53/10)',
  },
  {
    period: 'Dec 2023 to May 2024',
    label: 'Frontend Developer Intern',
    detail: 'Crystalline Software Technologies, Hyderabad',
  },
  {
    period: '2024 to present',
    label: 'Projects',
    detail: 'Weather App (React) and Student Result Calculator (Python, SQLite)',
  },
  {
    period: 'Now',
    label: 'Open to entry-level roles',
    detail: 'Hyderabad or remote',
  },
];

/** Hero. Max 4 text elements total (SS 4.7): eyebrow, headline, subtext, CTAs. */
export const hero = {
  availability: 'AVAILABLE FOR ENTRY-LEVEL ROLES',
  greetings: ['Hello'],
  eyebrow: 'Open to entry-level roles',
  headlineLines: ['MANIDEEP', 'DARAM'],
  subtext:
    'B.Tech CSE graduate (2024) from Hyderabad. Fresher open to entry-level frontend and software roles. Skills: Python, SQL, HTML, CSS, JavaScript, React, and Git.',
  primaryCta: { label: 'Request Resume', target: '#contact' },
  secondaryCta: { label: 'View Projects', target: '#projects' },
};

/**
 * Hero backdrop only. Re-requested from the supplied Unsplash ID at 1200x800
 * webp; the original was 1.1 MB. It sits at low opacity behind the canvas
 * particle field as texture, so it makes no claim about the work.
 */
export const images = {
  hero: 'images/hero.webp',
};

/**
 * Project visuals.
 *
 * There are no stock photographs here on purpose. Each project is represented
 * by a diagram of the steps that actually happened, drawn only from the real
 * project descriptions and the files in the repositories.
 */
export const projectFlows = {
  'sales-analysis': {
    caption: 'How the analysis was done',
    steps: [
      { icon: 'drop', label: 'The raw file', detail: '9,994 public Superstore order lines, kept unchanged as superstore.csv' },
      { icon: 'code', label: 'Cleaning in pandas', detail: 'Dates parsed, text trimmed, duplicates checked, derived columns added, negative profits kept' },
      { icon: 'list', label: 'Queries in SQLite', detail: 'Fourteen numbered SQL statements in an AI-assisted practice project' },
      { icon: 'chartLine', label: 'Output saved', detail: 'Results saved in the project and shown on the page' },
    ],
  },
  'student-result': {
    caption: 'How it works',
    steps: [
      { icon: 'code', label: 'Enter name and marks', detail: 'Name plus marks for 5 subjects, each checked between 0 and 100' },
      { icon: 'list', label: 'Calculate', detail: 'Total and percentage are calculated, then a grade is chosen with if-elif conditions' },
      { icon: 'checkCircle', label: 'Save in SQLite', detail: 'One INSERT statement stores name, total, percentage and grade, from the CLI or POST /students' },
      { icon: 'chartLine', label: 'Show all students', detail: 'One SELECT statement prints every student by percentage, highest first' },
    ],
  },
  'weather-app': {
    caption: 'How it works',
    steps: [
      { icon: 'code', label: 'Enter a city name', detail: 'The form submits the city name to the search handler' },
      { icon: 'list', label: 'Get coordinates', detail: 'First GET request asks the geocoding API for latitude and longitude' },
      { icon: 'checkCircle', label: 'Fetch weather', detail: 'Second GET request asks the forecast API using those coordinates' },
      { icon: 'chartLine', label: 'Save and show', detail: 'Result is shown on the page and saved in localStorage for next time' },
    ],
  },
  'mini-store': {
    caption: 'How it works',
    steps: [
      { icon: 'code', label: 'Browse the catalog', detail: 'The page fetches GET /products and renders each product with textContent' },
      { icon: 'userPlus', label: 'Add to cart', detail: 'The cart lives in localStorage, so it survives a reload' },
      { icon: 'sealCheck', label: 'Place the order', detail: 'POST /orders sends only product ids and quantities, never prices' },
      { icon: 'checkCircle', label: 'The server decides', detail: 'It re-reads prices, checks stock, writes the order and decrements stock in one transaction' },
    ],
  },
  'linkedin-badge': {
    caption: 'How it works',
    steps: [
      { icon: 'code', label: 'Fill the form', detail: 'Name, role, event, date, format and style are read on every input event' },
      { icon: 'list', label: 'Build the SVG', detail: 'Nodes are created with createElementNS and textContent, so input cannot inject markup' },
      { icon: 'checkCircle', label: 'Embed the images', detail: 'Photo and background are downscaled on a canvas and stored as data URLs inside the SVG' },
      { icon: 'chartLine', label: 'Export', detail: 'SVG download, 2x PNG through canvas, or PDF through a print stylesheet' },
    ],
  },
  taskflow: {
    caption: 'How it works',
    // Every step here is what the code does. The permission check happens in
    // the service layer, before the SQL is written.
    steps: [
      { icon: 'userPlus', label: 'Someone registers', detail: 'A password is hashed, and the token carries a user id and nothing else' },
      { icon: 'sealCheck', label: 'The rule is read', detail: 'The role comes from the database on each request, not from the token' },
      { icon: 'path', label: 'The service decides', detail: 'Only the service knows who may do what, in one place' },
      { icon: 'list', label: 'The client sees it', detail: 'The interface hides what a role cannot use, and the API refuses it either way' },
    ],
  },
  docvault: {
    caption: 'How it works',
    steps: [
      { icon: 'userPlus', label: 'Someone signs in', detail: 'The first account is the admin, every one after that is a reviewer or a viewer' },
      { icon: 'sealCheck', label: 'The rule is read', detail: 'The same five permissions the interface reads, checked in the route handlers' },
      { icon: 'checkCircle', label: 'The server decides', detail: 'A hidden button is a convenience, a refused request is the security' },
      { icon: 'list', label: 'The button proves it', detail: 'The detail page asks the API what it would decide, so the refusal can be watched' },
    ],
  },
};

/** Metrics band sits directly under the hero, never inside it (SS 4.7). */
export const metrics = [
  { value: '8.53', label: 'B.Tech CGPA', sub: 'out of 10.0' },
  { value: '6 months', label: 'Frontend internship', sub: 'Dec 2023 to May 2024' },
  { value: '2', label: 'Projects', sub: 'Weather App + Student Result Calculator' },
  { value: '2024', label: 'Graduate', sub: 'VJIT, Hyderabad' },
];

/** Exactly ONE marquee on the page (SS 5). No locale strip inside it (SS 9.F). */
export const marqueeItems = [
  'PYTHON',
  'SQL',
  'HTML',
  'CSS',
  'DBMS',
  'DATA STRUCTURES',
  'B.TECH COMPUTER SCIENCE',
];

export const about = {
  heading: 'About',
  body: [
    'B.Tech Computer Science graduate (2024), Vidya Jyothi Institute of Technology, Hyderabad (CGPA 8.53/10). Fresher open to entry-level frontend and software roles.',
    'I build with Python, SQL, HTML, CSS, JavaScript and React: a Mini Store (e-commerce) with a tested REST API, a Student Result Calculator in Python and SQLite, and a LinkedIn Badge Generator. I was a Frontend Developer Intern at Crystalline Software Technologies (Dec 2023 to May 2024).',
  ],
  strengths: [
    { label: 'Frontend', detail: 'HTML, CSS, JavaScript, React' },
    { label: 'Programming', detail: 'Python, SQL, SQLite' },
    { label: 'Tools', detail: 'Git, GitHub, VS Code' },
    { label: 'Education', detail: 'B.Tech CSE, CGPA 8.53/10' },
  ],
};

/**
 * Experience.
 *
 * The internship is the entry that carries the work history. It is commercial
 * work, so there is no repository behind it and the only thing that can be
 * offered is an accurate description of it.
 *
 * The role based access control bullet carries a public build of the same idea
 * beside it, because a claim about authorization that cannot be checked is a
 * claim nobody can verify. DocVault is that check: the same permission matrix
 * enforced in the API, in public code.
 */
export const experience = {
  heading: 'Experience',
  entries: [
    {
      id: 'crystalline',
      company: 'Crystalline Software Technologies',
      location: 'Hyderabad, India',
      role: 'Frontend Developer Intern',
      period: 'Dec 2023 to May 2024',
      bullets: [
        { label: 'Built UI components using Vue.js during the internship.' },
        { label: 'Assisted with frontend task tracking and code review work.' },
      ],
    },
  ],
};

export const education = {
  heading: 'Education',
  institution: 'Vidya Jyothi Institute of Technology, Hyderabad',
  degree: 'Bachelor of Technology, Computer Science & Engineering',
  timeline: '2020 - 2024',
  cgpa: '8.53 / 10.0',
  coursework: [
    'DBMS',
    'Data Structures & Algorithms',
    'Software Engineering & Agile',
    'Web Technologies',
    'OOP',
    'Computer Networks',
  ],
};

/**
 * Course completions only. Every link points to the issuer's own verification
 * page. None of these is a proctored exam or a paid credential.
 */
export const credentials = {
  heading: 'Free course credentials',
  lede: 'Five free course completions. Two have issuer verification links and three have certificate PDFs with a Cert ID. No payment and no proctored exam.',
  items: [
    {
      id: 'kaggle-intro-sql',
      issuer: 'Kaggle Learn',
      title: 'Intro to SQL',
      detail: 'Completed 100%. Free course completion certificate.',
      href: 'https://www.kaggle.com/learn/certification/manideepdaram/intro-to-sql',
      linkLabel: 'Verify certificate',
    },
    {
      id: 'ibm-data-fundamentals',
      issuer: 'IBM SkillsBuild',
      title: 'Data Fundamentals',
      detail: 'Completed 100%, 7 of 7 required modules. Free Credly badge.',
      href: 'https://www.credly.com/earner/earned/badge/c6b06d3a-4a57-4044-bf8e-2f3ecf5e3a18',
      linkLabel: 'View badge',
    },
    {
      id: 'cisco-c',
      issuer: 'Cisco Networking Academy',
      title: 'Programming Essentials in C',
      detail: 'Free course completion, 26 July 2021. Cert ID e1e12d04-8c65-472e-b89f-378820d21d4a.',
      href: 'https://github.com/0535MANIDEEP/free-course-certificates/blob/main/cisco-c-programming-2021.pdf',
      linkLabel: 'View certificate PDF',
    },
    {
      id: 'cisco-python',
      issuer: 'Cisco Networking Academy',
      title: 'Programming Essentials in Python',
      detail: 'Free course completion, 26 May 2022. Cert ID 914bb611-47a5-404b-ae77-2ce28d577c13.',
      href: 'https://github.com/0535MANIDEEP/free-course-certificates/blob/main/cisco-python-essentials-2022.pdf',
      linkLabel: 'View certificate PDF',
    },
    {
      id: 'cisco-networking',
      issuer: 'Cisco Networking Academy',
      title: 'Networking Essentials',
      detail: 'Free course completion, 7 July 2023. Cert ID 3d644be9-170c-41f9-9287-b3fadbbe60e9.',
      href: 'https://github.com/0535MANIDEEP/free-course-certificates/blob/main/cisco-networking-essentials-2023.pdf',
      linkLabel: 'View certificate PDF',
    },
  ],
};

/**
 * The learning path, written so a visitor can repeat it. Every resource below
 * is free to use and was checked in November 2026. No paid course, no proctored
 * exam and no answer key is linked here.
 */
export const learningPath = {
  heading: 'How I learned, and how to follow it',
  lede: 'Seven days of free material, mapped to the exact files in the public project. The order is the order I would use again.',
  file: 'learning_path.md',
  status: 'LEARNING IN PUBLIC',
  phases: [
    {
      day: 'Day 1',
      title: 'SQL foundations',
      detail: 'Watch the full beginner course once, then run the first SQLZoo exercises until SELECT and WHERE feel ordinary.',
      resource: { label: 'freeCodeCamp SQL tutorial', href: 'https://www.youtube.com/watch?v=HXV3zeQKqGY' },
      file: 'schema.sql',
    },
    {
      day: 'Day 2',
      title: 'Basic SELECT queries',
      detail: 'Work through SELECT and WHERE exercises, then read the queries in the practice project.',
      resource: { label: 'SQLZoo tutorial', href: 'https://sqlzoo.net/wiki/SQL_Tutorial' },
      file: 'schema.sql',
    },
    {
      day: 'Day 3',
      title: 'Reading SQL queries',
      detail: 'Finish the Kaggle Intro to SQL lessons, then read the queries in the project.',
      resource: { label: 'GitHub profile', href: 'https://github.com/0535MANIDEEP' },
      file: 'student_result.py',
    },
    {
      day: 'Day 4',
      title: 'Reading a Python file',
      detail: 'Read student_result.py line by line and run it. Change one mark and see which number moves.',
      resource: { label: 'GitHub profile', href: 'https://github.com/0535MANIDEEP' },
      file: 'student_result.py',
    },
    {
      day: 'Day 5',
      title: 'Querying SQLite',
      detail: 'Open the SQLite language reference and look up SELECT, INSERT and CREATE TABLE before running schema.sql.',
      resource: { label: 'SQLite language docs', href: 'https://sqlite.org/lang.html' },
      file: 'schema.sql',
    },
    {
      day: 'Day 6',
      title: 'Running the project',
      detail: 'Run student_result.py, enter one student, and check the saved result appears in the printed list.',
      resource: { label: 'GitHub profile', href: 'https://github.com/0535MANIDEEP' },
      file: 'student_result.py',
    },
    {
      day: 'Day 7',
      title: 'Reproduce and explain',
      detail: 'Run the program again with a new student and explain the total, percentage and grade out loud.',
      resource: { label: 'GitHub profile', href: 'https://github.com/0535MANIDEEP' },
      file: 'student_result.py',
    },
  ],
  resources: [
    {
      label: 'SQL Tutorial - Full Database Course for Beginners',
      issuer: 'freeCodeCamp on YouTube',
      use: 'A complete first pass through SQL before touching a dataset.',
      href: 'https://www.youtube.com/watch?v=HXV3zeQKqGY',
    },
    {
      label: 'SQL Tutorial',
      issuer: 'SQLZoo',
      use: 'Browser exercises for SQL basics.',
      href: 'https://sqlzoo.net/wiki/SQL_Tutorial',
    },
    {
      label: 'Intro to SQL',
      issuer: 'Kaggle Learn',
      use: 'Short lessons and a free completion certificate.',
      href: 'https://www.kaggle.com/learn/intro-to-sql',
    },
    {
      label: 'SQL As Understood By SQLite',
      issuer: 'SQLite documentation',
      use: 'The reference for the syntax used in the local database.',
      href: 'https://sqlite.org/lang.html',
    },
  ],
  pipeline: [
    'Practice project',
    'Public source on GitHub',
  ],
  repoFiles: [
    { path: 'schema.sql', href: 'https://github.com/0535MANIDEEP/student-result-calculator/blob/main/schema.sql' },
    { path: 'student_result.py', href: 'https://github.com/0535MANIDEEP/student-result-calculator/blob/main/student_result.py' },
    { path: 'weather-app-react/src/App.jsx', href: 'https://github.com/0535MANIDEEP/weather-app-react/blob/main/src/App.jsx' },
    { path: 'weather-app-react/index.html', href: 'https://github.com/0535MANIDEEP/weather-app-react/blob/main/index.html' },
  ],
};

export const skills = {
  heading: 'Skills',
  categories: [
    {
      name: 'Programming',
      items: ['Python', 'JavaScript', 'React'],
    },
    {
      name: 'Database',
      items: ['SQL', 'SQLite', 'DBMS'],
    },
    {
      name: 'Web',
      items: ['HTML', 'CSS'],
    },
    {
      name: 'Tools',
      items: ['Git', 'GitHub', 'VS Code'],
    },
  ],
};

export const projects = {
  heading: 'Projects',
  items: [
    {
      id: 'student-result',
      title: 'Student Result Calculator',
      cardLabel: 'PYTHON + SQLITE + API',
      kicker: 'Project',
      result: 'Enter marks, get total, percentage and grade. CLI and REST API.',
      body: 'Python project that takes a student name and marks for 5 subjects, calculates total, percentage, and grade, and saves results in SQLite. Exposes the same data through a small REST API (http.server + sqlite3, standard library only) with input validation and unit tests.',
      stack: ['Python', 'SQLite', 'SQL', 'REST API'],
      repo: 'https://github.com/0535MANIDEEP/student-result-calculator',
      actions: [
        {
          label: 'View code',
          href: 'https://github.com/0535MANIDEEP/student-result-calculator',
          kind: 'external',
          detail: 'View the Python and SQLite source code on GitHub.',
        },
        {
          label: 'API source',
          href: 'https://github.com/0535MANIDEEP/student-result-calculator/blob/main/api.py',
          kind: 'external',
          detail: 'Read api.py: GET, POST and DELETE endpoints with validation.',
        },
      ],
      facts: [
        { label: 'Stack', value: 'Python, SQLite' },
        { label: 'API', value: 'GET, POST, DELETE /students' },
        { label: 'Output', value: 'Total, percentage, grade' },
        { label: 'Tests', value: 'unittest, 6 cases' },
      ],
      note: '',
    },
    {
      id: 'linkedin-badge',
      title: 'LinkedIn Badge Generator',
      cardLabel: 'HTML + CSS + JAVASCRIPT',
      kicker: 'Project',
      result: 'Generate a badge from a form and download it as SVG, PNG or PDF.',
      body: 'Plain HTML, CSS and JavaScript tool: builds the badge as SVG with DOM APIs, embeds an uploaded photo or background image as data URLs, and exports SVG, a 2x PNG through canvas, or a print-to-PDF page. Deployed on GitHub Pages.',
      stack: ['HTML', 'CSS', 'JavaScript', 'SVG'],
      repo: 'https://github.com/0535MANIDEEP/linkedin-badge-generator',
      live: {
        href: 'https://0535manideep.github.io/linkedin-badge-generator/',
        label: 'Live demo',
      },
      actions: [
        {
          label: 'Live demo',
          href: 'https://0535manideep.github.io/linkedin-badge-generator/',
          kind: 'external',
          detail: 'Open the deployed generator and make a badge.',
        },
        {
          label: 'View code',
          href: 'https://github.com/0535MANIDEEP/linkedin-badge-generator',
          kind: 'external',
          detail: 'Read the HTML, CSS and JavaScript source on GitHub.',
        },
      ],
      facts: [
        { label: 'Stack', value: 'HTML, CSS, JavaScript' },
        { label: 'Output', value: 'SVG, PNG, PDF' },
        { label: 'Options', value: 'Photo, colors, styles' },
        { label: 'Deploy', value: 'GitHub Pages' },
      ],
      note: '',
    },
    {
      id: 'mini-store',
      title: 'Mini Store',
      cardLabel: 'PYTHON + SQLITE + JAVASCRIPT',
      kicker: 'Project',
      result: 'A working store: catalog, cart and orders with server-side pricing.',
      body: 'Small e-commerce demo with a Python standard-library REST API (http.server, sqlite3) and a vanilla JavaScript storefront. The server validates the order, recomputes the total from database prices and decrements stock inside one transaction. Seven unittest cases run against a real HTTP server and a temporary database.',
      stack: ['Python', 'SQLite', 'REST API', 'JavaScript', 'HTML', 'CSS'],
      repo: 'https://github.com/0535MANIDEEP/mini-store',
      actions: [
        {
          label: 'View code',
          href: 'https://github.com/0535MANIDEEP/mini-store',
          kind: 'external',
          detail: 'Read the API, the tests and the storefront on GitHub.',
        },
        {
          label: 'API source',
          href: 'https://github.com/0535MANIDEEP/mini-store/blob/main/api.py',
          kind: 'external',
          detail: 'Read api.py: products, orders, stock transaction.',
        },
      ],
      facts: [
        { label: 'Backend', value: 'Python, SQLite' },
        { label: 'Frontend', value: 'Vanilla JavaScript' },
        { label: 'Tests', value: '7 unittest cases' },
        { label: 'Status codes', value: '201, 204, 400, 404, 409' },
      ],
      note: '',
    },
  ],
};

/**
 * The published paper, as it actually appears.
 *
 * The full journal title is "International Journal of Emerging Technologies and
 * Innovative Research" and the ISSN is 2349-9162. Both were checked against
 * the PDF at https://www.jetir.org/papers/JETIR2404570.pdf.
 *
 * The FoodForward project itself is not on this site. The paper is a
 * different claim, and it stands on its own.
 */
export const research = {
  heading: 'Publication',
  paperTitle: 'FoodForward: An Initiative to Reduce Food Wastage',
  journal: 'JETIR',
  approval: '',
  volumeIssue: 'April 2024',
  issn: 'ISSN 2349-9162',
  paperId: 'JETIR2404570',
  paperUrl: 'https://www.jetir.org/papers/JETIR2404570.pdf',
  role: 'Co-author',
  authors: 'RVN Vijayanand, D Manideep, B Mohari, D Pramod, K. Spandana Kumari',
  body: 'Co-authored paper on a platform concept to connect surplus food sources with people in need.',
};

export const milestones = {
  heading: 'Milestones I am proud of',
  items: [
    {
      title: 'Public sales analysis project',
      detail: '9,994 rows cleaned in pandas, 14 SQL queries in SQLite, and the saved query output published on GitHub.',
    },
    {
      title: 'Hackathon idea submission, January 2026',
      detail: 'Team leader of Hyderabad Hustlers for two AWS AI for Bharat Hackathon idea submissions. Both documents are public.',
    },
    {
      title: 'Paper published in JETIR',
      detail: "Co-author of 'FoodForward: An Initiative to Reduce Food Wastage', International Journal of Emerging Technologies and Innovative Research, April 2024.",
    },
    {
      title: '8.53 CGPA',
      detail: 'Graduated Computer Science from Vidya Jyothi Institute of Technology.',
    },
    {
      title: 'Six months in a product team',
      detail: 'Worked on screens for a production risk-management application as a frontend intern.',
    },
  ],
};

/**
 * Contact. No resume download button anywhere on the site.
 * The form is the only conversion path, so it must actually submit.
 */
export const faq = {
  heading: 'Questions recruiters and engineers actually ask',
  lede: 'Short, honest answers. Every claim here is backed by a link you can click.',
  items: [
    {
      question: 'Who is Manideep Daram?',
      answer:
        'Manideep Daram is a B.Tech Computer Science graduate (2024, 8.53 CGPA) from Vidya Jyothi Institute of Technology, Hyderabad. He is a fresher open to entry-level roles. From December 2023 to May 2024 he was a Frontend Developer Intern at Crystalline Software Technologies.',
    },
    {
      question: 'What did he do after graduating in 2024?',
      answer:
        'After graduating in 2024 he had no full-time job. He completed free SQL and IBM courses and worked on practice projects while learning. In January 2026 he was team leader of Hyderabad Hustlers for two AWS AI for Bharat Hackathon idea submissions. He is now applying for entry-level roles.',
    },
    {
      question: 'What data work can he show?',
      answer:
        'Two simple practice projects: a Student Result Calculator in Python and SQLite (enter marks for 5 subjects, calculate total/percentage/grade, save with basic SQL), and a Weather App in React (GET requests to a free weather API, last result saved in localStorage).',
    },
    {
      question: 'Is Manideep Daram available for hire?',
      answer:
        'Yes. He is open to entry-level roles in Hyderabad, Pune, Chennai, Bengaluru or remote. The fastest routes are the contact form on this page or email at manideepdaram@gmail.com.',
    },
    {
      question: 'Does he claim Power BI or dashboard experience?',
      answer:
        'No Power BI or Tableau experience. Practice projects use HTML, CSS, JavaScript, Python and SQL basics.',
    },
    {
      question: 'Has Manideep Daram published research?',
      answer:
        'Yes. FoodForward was published in the International Journal of Emerging Technologies and Innovative Research (JETIR), April 2024. The citation and link are in the research section of this page and on his GitHub and LinkedIn profiles.',
    },
    {
      question: 'Where is the source code?',
      answer:
        'Everything is public on GitHub under github.com/0535MANIDEEP. The sales analysis, TaskFlow, DocVault, this portfolio, the January 2026 hackathon idea documents and the free course certificate PDFs are all in public repositories.',
    },
    {
      question: 'What is this site built with?',
      answer:
        'Vite, React 19 and Tailwind CSS v4, statically built and deployed on GitHub Pages. No tracking scripts, no external fonts or CDNs, and structured data (JSON-LD) plus Open Graph metadata for search engines.',
    },
  ],
};

export const contact = {
  heading: 'Contact',
  body: 'For entry-level frontend or software roles, reach out by email or LinkedIn. I can share my resume and project details.',
  channels: [
    { name: 'Email', value: identity.email, href: `mailto:${identity.email}`, testId: 'contact-channel-email' },
    { name: 'LinkedIn', value: 'linkedin.com/in/manideep-daram', href: identity.linkedin, testId: 'contact-channel-linkedin' },
    { name: 'GitHub', value: 'github.com/0535MANIDEEP', href: identity.github, testId: 'contact-channel-github' },
  ],
  fields: {
    name: { label: 'Full name', placeholder: 'Your name', testId: 'contact-form-name' },
    email: { label: 'Email address', placeholder: 'you@company.com', testId: 'contact-form-email' },
    role: {
      label: 'Role',
      placeholder: 'Entry-level frontend developer',
      testId: 'contact-form-role',
      required: true,
    },
    company: { label: 'Company', placeholder: 'Company name', testId: 'contact-form-company' },
    message: {
      label: 'Message',
      placeholder: 'Role details or message.',
      testId: 'contact-form-message',
      optional: true,
    },
  },
  submitLabel: 'Send Message',
  successTitle: 'Message sent',
  successBody: 'Thank you. I will respond shortly.',
  errors: {
    name: 'Please enter your name.',
    email: 'Please enter a valid email address.',
    role: 'Please enter the role.',
    network: 'Could not reach the server. Please try again.',
    generic: 'Something went wrong. Please try again.',
  },
};

export const footer = {
  note: 'Built and maintained by Manideep Daram.',
  socials: [
    { name: 'LinkedIn', href: identity.linkedin, icon: 'linkedinLogo', testId: 'social-linkedin-link' },
    { name: 'GitHub', href: identity.github, icon: 'githubLogo', testId: 'social-github-link' },
    { name: 'Email', href: `mailto:${identity.email}`, icon: 'envelopeSimple', testId: 'social-email-link' },
    { name: 'Phone', href: identity.phoneHref, icon: 'phone', testId: 'social-phone-link' },
  ],
};

/**
 * Primary navigation.
 *
 * Six items. Education and Milestones are still real sections and are still
 * reachable by scrolling, but seven links plus the brand do not fit on one
 * line at 1024px. A test asserts a single row at every desktop width, so
 * adding an item without checking that fails the build rather than shipping
 * a broken header.
 *
 * Projects is a real section again, so its nav link stays.
 */
export const nav = [
  { label: 'About', target: '#about', testId: 'nav-link-about' },
  { label: 'Skills', target: '#skills', testId: 'nav-link-skills' },
  { label: 'Experience', target: '#experience', testId: 'nav-link-experience' },
  { label: 'Projects', target: '#projects', testId: 'nav-link-projects' },
  { label: 'Publication', target: '#research', testId: 'nav-link-research' },
  { label: 'Request Resume', target: '#contact', testId: 'nav-link-contact', cta: true },
];
