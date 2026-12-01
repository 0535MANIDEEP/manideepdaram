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
  role: 'B.Tech CSE Fresher (2024)',
  roleStack: ['SQL', 'Python', 'Web'],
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
  file: 'sys://identity/manideep_daram.md',
  status: 'STATUS: OPEN TO WORK',
  idCard: 'ID_CARD // FRESHER',
  fields: [
    { key: 'name', value: identity.nameDisplay },
    { key: 'role', value: identity.role },
    { key: 'stack', value: 'SQL / Python (pandas) / SQLite' },
    { key: 'base', value: 'Hyderabad, India' },
  ],
  manifest: [
    { path: 'sql/analysis.sql', note: '14 answered questions' },
    { path: 'python/prepare.py', note: 'pandas cleaning' },
    { path: 'docs/app.js', note: 'dashboard filters' },
  ],
};

/** Dated steps. Each one is a fact already on the page or in a public repo. */
export const trajectory = [
  {
    period: '2020 to 2024',
    label: 'B.Tech Computer Science',
    detail: 'Vidya Jyothi Institute of Technology, 8.53 CGPA',
  },
  {
    period: 'Dec 2023 to May 2024',
    label: 'Frontend Developer Intern',
    detail: 'Crystalline Software Technologies, Hyderabad',
  },
  {
    period: 'Jul 2024 to present',
    label: 'Public data practice',
    detail: 'SQL, pandas and SQLite, with the output published on GitHub',
  },
  {
    period: 'Jan 2026',
    label: 'Hackathon idea submission',
    detail: 'Team leader, Hyderabad Hustlers, AWS AI for Bharat',
  },
  {
    period: 'Now',
    label: 'Open to entry-level roles',
    detail: 'SQL, Python, Git, HTML and CSS',
  },
];

/** Hero. Max 4 text elements total (SS 4.7): eyebrow, headline, subtext, CTAs. */
export const hero = {
  availability: 'AVAILABLE FOR ENTRY-LEVEL ROLES',
  greetings: ['Hello', 'नमस्ते', 'నమస్కారం'],
  eyebrow: 'Open to entry-level roles',
  headlineLines: ['MANIDEEP', 'DARAM'],
  subtext:
    'B.Tech CSE graduate (2024), Hyderabad. SQL, Python (pandas), SQLite, Git, HTML and CSS. Six-month frontend internship. Public SQL and Python project with 14 queries and a plain HTML, CSS and JavaScript dashboard. Open to entry-level roles.',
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
      { icon: 'list', label: 'Queries in SQLite', detail: 'Fourteen numbered SQL statements with CTEs and window functions, each under a business question' },
      { icon: 'chartLine', label: 'Output saved', detail: 'Every query result written to query_results.txt and three charts exported with matplotlib' },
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
  { value: '9,994', label: 'Rows cleaned', sub: 'public sales data' },
  { value: '2024', label: 'Graduate', sub: 'Vidya Jyothi Institute' },
];

/** Exactly ONE marquee on the page (SS 5). No locale strip inside it (SS 9.F). */
export const marqueeItems = [
  'SQL AND SQLITE',
  'PANDAS AND PYTHON',
  'DATA ANALYSIS',
  'DBMS',
  '9,994 ROWS CLEANED',
  'B.TECH COMPUTER SCIENCE',
  'PROBLEM SOLVING',
];

export const about = {
  heading: 'I start with the data and write down what I did',
  body: [
    'I am a 2024 Computer Science graduate from Vidya Jyothi Institute of Technology in Hyderabad, with 8.53 CGPA. I am open to entry-level roles. My core skills are SQL, Python (pandas), SQLite, Git, HTML and CSS.',
    'I cleaned 9,994 public Superstore order lines with pandas, loaded them into SQLite and wrote 14 SQL queries about sales, profit, discounting and repeat customers. The repository contains the queries and the saved output, so every number I quote can be checked.',
    'I also spent six months as a Frontend Developer Intern at Crystalline Software Technologies, working on screens for a production risk-management application. That was frontend work, and I describe it as an internship, not as data experience.',
    'After graduating in 2024 I had no full-time job. I kept working with tech: free SQL and IBM courses, the public Superstore analysis, and two hobby projects I explored with AI help. In January 2026 I led Hyderabad Hustlers for two AWS AI for Bharat Hackathon idea submissions. The documents are public, and the figures inside them are proposal targets, not results.',
  ],
  strengths: [
    { label: 'SQL and SQLite', detail: 'CTEs, window functions and joins, with the saved result of every query' },
    { label: 'Python for data', detail: 'pandas cleaning, derived columns and matplotlib charts' },
    { label: 'DBMS base', detail: 'Relational tables and keys from coursework, used to design the local database' },
    { label: 'Working style', detail: 'Git, problem solving, communication and teamwork' },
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
        { label: 'Worked on screens for a production risk-management application.' },
        {
          label: 'Implemented role based access control authorization logic for document management, controlling document access by user role.',
          proof: {
            label: 'Public build',
            href: 'https://github.com/0535MANIDEEP/docvault',
            live: 'https://docvault-blond-rho.vercel.app',
            note: 'The same permission model, in public code.',
          },
        },
        { label: 'Supported the migration of legacy JavaScript files to TypeScript.' },
        { label: 'Integrated REST API responses into frontend components and investigated application issues.' },
      ],
    },
    {
      id: 'self-directed',
      company: 'Self-directed practice',
      location: 'Hyderabad, India',
      role: 'Building a public data project',
      period: 'Jul 2024 to Present',
      bullets: [
        { label: 'Cleaned 9,994 public Superstore order lines with pandas, loaded them into SQLite and wrote 14 SQL queries with the output saved as evidence.' },
        { label: 'Continued with Git, SQL and problem solving while applying for entry-level roles.' },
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
  lede: 'Six free course completions. Three have issuer verification links and three have certificate PDFs with a Cert ID. No payment and no proctored exam.',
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
      id: 'kaggle-advanced-sql',
      issuer: 'Kaggle Learn',
      title: 'Advanced SQL',
      detail: 'Completed 100%. Free course completion certificate.',
      href: 'https://www.kaggle.com/learn/certification/manideepdaram/advanced-sql',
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
  file: 'sys://learning_path.md',
  status: 'STATUS: LEARNING IN PUBLIC',
  phases: [
    {
      day: 'Day 1',
      title: 'SQL foundations',
      detail: 'Watch the full beginner course once, then run the first SQLZoo exercises until SELECT and WHERE feel ordinary.',
      resource: { label: 'freeCodeCamp SQL tutorial', href: 'https://www.youtube.com/watch?v=HXV3zeQKqGY' },
      file: 'sql/analysis.sql',
    },
    {
      day: 'Day 2',
      title: 'Joins and aggregation',
      detail: 'Work through JOIN and GROUP BY on SQLZoo, then repeat the same questions against the Superstore tables.',
      resource: { label: 'SQLZoo tutorial', href: 'https://sqlzoo.net/wiki/SQL_Tutorial' },
      file: 'sql/analysis.sql',
    },
    {
      day: 'Day 3',
      title: 'CTEs and window functions',
      detail: 'Finish the Kaggle Intro and Advanced SQL lessons, then read the ranked and running total queries in the project.',
      resource: { label: 'Kaggle Advanced SQL', href: 'https://www.kaggle.com/learn/advanced-sql' },
      file: 'outputs/query_results.txt',
    },
    {
      day: 'Day 4',
      title: 'Cleaning with pandas',
      detail: 'Read prepare.py line by line and run it. Change one cleaning decision and see which number moves.',
      resource: { label: 'prepare.py source', href: 'https://github.com/0535MANIDEEP/data-analyst-fresher-project/blob/main/python/prepare.py' },
      file: 'python/prepare.py',
    },
    {
      day: 'Day 5',
      title: 'Querying SQLite',
      detail: 'Open the SQLite language reference and look up each clause used in analysis.sql before running the file.',
      resource: { label: 'SQLite language docs', href: 'https://sqlite.org/lang.html' },
      file: 'sql/analysis.sql',
    },
    {
      day: 'Day 6',
      title: 'Building the dashboard',
      detail: 'Read docs/app.js and trace how a filter changes the rendered KPIs. The dashboard is plain HTML and JavaScript.',
      resource: { label: 'Dashboard source', href: 'https://github.com/0535MANIDEEP/data-analyst-fresher-project/blob/main/docs/app.js' },
      file: 'docs/app.js',
    },
    {
      day: 'Day 7',
      title: 'Reproduce and explain',
      detail: 'Hide the saved output, answer the 14 questions yourself, then compare with query_results.txt and explain two findings out loud.',
      resource: { label: 'Saved query output', href: 'https://github.com/0535MANIDEEP/data-analyst-fresher-project/blob/main/outputs/query_results.txt' },
      file: 'outputs/query_results.txt',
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
      use: 'Browser exercises from simple SELECT to window functions.',
      href: 'https://sqlzoo.net/wiki/SQL_Tutorial',
    },
    {
      label: 'Intro to SQL',
      issuer: 'Kaggle Learn',
      use: 'Short lessons and a free completion certificate.',
      href: 'https://www.kaggle.com/learn/intro-to-sql',
    },
    {
      label: 'Advanced SQL',
      issuer: 'Kaggle Learn',
      use: 'Joins, window functions and cleaner query structure.',
      href: 'https://www.kaggle.com/learn/advanced-sql',
    },
    {
      label: 'SQL As Understood By SQLite',
      issuer: 'SQLite documentation',
      use: 'The reference for the syntax used in the local database.',
      href: 'https://sqlite.org/lang.html',
    },
  ],
  pipeline: [
    'superstore.csv',
    'pandas',
    'SQLite',
    '14 SQL queries',
    'query_results.txt',
    'HTML/JS dashboard',
  ],
  repoFiles: [
    { path: 'sql/analysis.sql', href: 'https://github.com/0535MANIDEEP/data-analyst-fresher-project/blob/main/sql/analysis.sql' },
    { path: 'outputs/query_results.txt', href: 'https://github.com/0535MANIDEEP/data-analyst-fresher-project/blob/main/outputs/query_results.txt' },
    { path: 'python/prepare.py', href: 'https://github.com/0535MANIDEEP/data-analyst-fresher-project/blob/main/python/prepare.py' },
    { path: 'docs/app.js', href: 'https://github.com/0535MANIDEEP/data-analyst-fresher-project/blob/main/docs/app.js' },
  ],
};

export const skills = {
  heading: 'Skills',
  categories: [
    {
      name: 'Programming',
      items: ['SQL', 'Python', 'Java', 'JavaScript'],
    },
    {
      name: 'Data and databases',
      // Only what the public project, the coursework or the internship expose.
      // No BI platform is listed: the dashboard is plain HTML/CSS/JavaScript.
      items: ['pandas', 'SQLite', 'DBMS', 'Data Analysis', 'matplotlib', 'Data Structures'],
    },
    {
      name: 'Web and tools',
      items: ['Git', 'HTML', 'CSS'],
    },
    {
      name: 'Working with others',
      items: ['Problem solving', 'Communication', 'Teamwork'],
    },
  ],
};

export const projects = {
  heading: 'Selected work',
  items: [
    {
      id: 'sales-analysis',
      title: 'Sales Analysis using SQL and Python',
      cardLabel: 'SOURCE + SQL + DASHBOARD',
      kicker: 'Public SQL and Python project',
      result: 'A public 9,994-row sales file becomes a SQLite database and 14 answered business questions, with the query output saved as evidence.',
      body: 'I used the public Sample - Superstore dataset. prepare.py cleans the CSV and loads SQLite; the notebook shows each cleaning decision; analysis.sql holds 14 numbered queries, each under the business question it answers. run_analysis.py writes the actual results to query_results.txt, and make_charts.py exports three charts. I also built a small filterable dashboard in plain HTML, CSS and JavaScript so a reader can cut the same rows by region, discount band, year and sub-category without SQL. The findings in the README are taken from that output file, not from memory.',
      stack: ['Python', 'pandas', 'SQLite', 'SQL', 'matplotlib', 'HTML', 'JavaScript'],
      repo: 'https://github.com/0535MANIDEEP/data-analyst-fresher-project',
      actions: [
        {
          label: 'Read the saved output',
          href: 'https://github.com/0535MANIDEEP/data-analyst-fresher-project/blob/main/outputs/query_results.txt',
          kind: 'paper',
          detail: 'The result of all 14 queries, including the sales, margin and discount figures quoted on this page.',
        },
        {
          label: 'Open the dashboard',
          href: 'https://0535manideep.github.io/data-analyst-fresher-project/',
          kind: 'external',
          detail: 'A filterable HTML/JavaScript dashboard computed from the same cleaned rows, published with GitHub Pages.',
        },
      ],
      facts: [
        { label: 'Rows', value: '9,994' },
        { label: 'SQL queries', value: '14, with CTEs and window functions' },
        { label: 'Sales', value: '$2,297,200.86' },
        { label: 'Margin', value: '12.47%' },
      ],
      note: 'Public sample data, not company data. The dashboard is a small HTML/JavaScript view of the same rows, not a BI platform build. No claim of business impact.',
    },
    {
      id: 'taskflow',
      title: 'TaskFlow',
      cardLabel: 'HOBBY PROJECT + AI HELP',
      kicker: 'AI-assisted hobby project',
      result: 'An admin and a member sign in to different projects, and every rule about who can do what is enforced by the API.',
      body: 'A layered API on Node and Express 5 over PostgreSQL: route, service, repository. Express 5 forwards a rejected handler promise straight to the error middleware, so no handler wraps queries in try/catch. The service layer decides project visibility instead of the roles alone: a member always sees projects they have a task assigned in, because the answer lives in the query, and no member can delete a project at all, because deletion checks the role and ownership at the service layer.',
      stack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'JWT', 'Vitest'],
      repo: 'https://github.com/0535MANIDEEP/taskflow',
      live: { label: 'Live demo', href: 'https://taskflow-web-rosy.vercel.app' },
      screenshot: { src: 'projects/taskflow-board.png', alt: 'The TaskFlow task board, with one task in progress' },
      actions: [
        {
          label: 'See it working',
          href: 'https://taskflow-web-rosy.vercel.app',
          kind: 'demo',
          detail: 'No account needed to look at it. Register, and the account you make becomes the admin.',
        },
      ],
      facts: [
        { label: 'Roles', value: 'Admin and member' },
        { label: 'Auth', value: 'Bcrypt and JWT, 7-day expiry' },
        { label: 'Tests', value: '44 against pg-mem, production SQL, in CI' },
        { label: 'Storage', value: 'PostgreSQL on Neon, free tier' },
      ],
      note: 'The test database is an in-memory Postgres (pg-mem), not SQLite or a mocked repository: every query the suite runs is the same SQL the app runs in production, enforced by CI on every push and pull request. The first request after an idle period takes a few seconds because Neon puts the free database to sleep, and the tier costs nothing at any traffic a demo sees. I wrote the code and used AI to understand errors, explain patterns and try ideas. This is a hobby project, not employment and not data analysis work.',
    },
    {
      id: 'docvault',
      title: 'DocVault',
      cardLabel: 'HOBBY PROJECT + AI HELP',
      kicker: 'AI-assisted hobby project',
      result: 'An admin, a reviewer and a viewer see the same page and can do different things, and the page can show you the server refusing.',
      body: 'A document management app built to demonstrate one failure mode precisely: permissions scattered across the UI and never enforced on the server. One matrix defines five permissions across viewer, reviewer and admin, the UI gates rendering from it, and every route handler enforces it. It fails closed: a role the matrix does not know gets zero permissions instead of an exception. Demo logins are printed on the login page because the reviewer is supposed to watch the refusal happen.',
      stack: ['Next.js', 'React', 'TypeScript', 'Zustand', 'Zod', 'Vitest'],
      repo: 'https://github.com/0535MANIDEEP/docvault',
      live: { label: 'Live demo', href: 'https://docvault-blond-rho.vercel.app' },
      screenshot: { src: 'projects/docvault-register.png', alt: 'The DocVault register, listing documents with their statuses' },
      actions: [
        {
          label: 'See it working',
          href: 'https://docvault-blond-rho.vercel.app',
          kind: 'demo',
          detail: 'Sign in as the admin, the reviewer or the viewer from the login page, and the demo fills the credentials in for you.',
        },
      ],
      facts: [
        { label: 'Roles', value: 'Admin, reviewer, viewer' },
        { label: 'Permissions', value: 'Five, one per action, fail-closed' },
        { label: 'Tests', value: '15 on every push and pull request' },
        { label: 'The point', value: 'The server refuses, not the interface' },
      ],
      note: 'Fail-closed by construction: unknown roles get nothing, tokens expire after eight hours and the cookie is httpOnly with SameSite lax, and the message for an expired token is identical to the message for a tampered one, so a caller learns nothing about which was wrong. The store is in-memory on purpose; swapping it for Postgres touches the repository layer, not the route handlers. I wrote the code and used AI to understand errors, explain patterns and try ideas. This is a hobby project, not employment and not data analysis work.',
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
  journal: 'International Journal of Emerging Technologies and Innovative Research',
  approval: 'UGC Approved',
  volumeIssue: 'Vol. 11, Issue 4, pp. f645-f647, April 2024',
  issn: 'ISSN 2349-9162',
  paperId: 'JETIR2404570',
  paperUrl: 'https://www.jetir.org/papers/JETIR2404570.pdf',
  role: 'Co-author and core researcher',
  authors: 'RVN Vijayanand, D Manideep, B Mohari, D Pramod, K. Spandana Kumari',
  body: 'Research and implementation of a platform to move surplus food from commercial sources to people who need it, reducing waste at the point of generation rather than after it. The prototype was built in HTML, CSS, JavaScript, Node.js and MySQL.',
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
        'Manideep Daram is a B.Tech Computer Science graduate (2024, 8.53 CGPA) from Vidya Jyothi Institute of Technology, Hyderabad. He is a fresher open to entry-level roles. From December 2023 to May 2024 he was a Frontend Developer Intern at Crystalline Software Technologies, working on screens for a production risk-management application.',
    },
    {
      question: 'What did he do after graduating in 2024?',
      answer:
        'After graduating in 2024 he had no full-time job. He kept working with tech. He completed free SQL and IBM courses, built and published a 14-query Superstore analysis with a plain HTML/JavaScript dashboard, and used AI help to explore two hobby web projects. In January 2026 he was team leader of Hyderabad Hustlers for two AWS AI for Bharat Hackathon idea submissions. Public GitHub commits in November 2026 show the work. He is now applying for entry-level roles.',
    },
    {
      question: 'What data work can he show?',
      answer:
        'A public sales analysis project on 9,994 Superstore order lines. He cleaned the data with pandas, loaded it into SQLite and wrote 14 SQL queries with CTEs and window functions. The repository includes the queries and the saved output, which reports $2,297,200.86 in sales, a 12.47% margin and a -48.16% margin at discounts of 31% and above.',
    },
    {
      question: 'Is Manideep Daram available for hire?',
      answer:
        'Yes. He is open to entry-level roles in Hyderabad, Pune, Chennai, Bengaluru or remote. The fastest routes are the contact form on this page or email at manideepdaram@gmail.com.',
    },
    {
      question: 'Does he claim Power BI or dashboard experience?',
      answer:
        'No Power BI, Tableau or production BI experience is claimed. He built a small filterable dashboard in plain HTML, CSS and JavaScript from the same public Superstore rows and published it with GitHub Pages. The repository states exactly what the project does and does not cover.',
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
  heading: 'Want to hire me? Request my resume.',
  body: 'Tell me the role you are hiring for and I will send you my resume, along with anything relevant to that position.',
  channels: [
    { name: 'LinkedIn', value: 'linkedin.com/in/manideep-daram', href: identity.linkedin, testId: 'contact-channel-linkedin' },
    { name: 'GitHub', value: 'github.com/0535MANIDEEP', href: identity.github, testId: 'contact-channel-github' },
    { name: 'Email', value: identity.email, href: `mailto:${identity.email}`, testId: 'contact-channel-email' },
    { name: 'Phone', value: identity.phone, href: identity.phoneHref, testId: 'contact-channel-phone' },
  ],
  fields: {
    name: { label: 'Full name', placeholder: 'Priya Sharma', testId: 'contact-form-name' },
    email: { label: 'Email address', placeholder: 'priya@company.com', testId: 'contact-form-email' },
    role: {
      label: 'Role you are hiring for',
      placeholder: 'Entry-level role',
      testId: 'contact-form-role',
      required: true,
    },
    company: { label: 'Company', placeholder: 'Company name', testId: 'contact-form-company' },
    message: {
      label: 'Job description or message',
      placeholder: 'Role, team, and what you are looking for.',
      testId: 'contact-form-message',
      optional: true,
    },
  },
  submitLabel: 'Request Resume',
  successTitle: 'Request received',
  successBody: 'Thank you. I will respond with my resume shortly.',
  errors: {
    name: 'Please enter your name.',
    email: 'Please enter a valid email address.',
    role: 'Please enter the role you are hiring for.',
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
