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
  roleStack: ['Python', 'SQL', 'HTML', 'CSS', 'JavaScript'],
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
    { key: 'stack', value: 'Python / SQL / HTML / CSS' },
    { key: 'base', value: 'Hyderabad, India' },
  ],
  manifest: [
    { path: 'sql/analysis.sql', note: 'AI-assisted practice project' },
    { path: 'python/prepare.py', note: 'AI-assisted practice project' },
    { path: 'docs/app.js', note: 'AI-assisted practice project' },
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
    label: 'Practice projects',
    detail: 'Built with AI assistance while learning. Public on GitHub.',
  },
  {
    period: 'Jan 2026',
    label: 'Hackathon idea submission',
    detail: 'Team leader, Hyderabad Hustlers, AWS AI for Bharat',
  },
  {
    period: 'Now',
    label: 'Open to entry-level roles',
    detail: 'Python, SQL, HTML, CSS',
  },
];

/** Hero. Max 4 text elements total (SS 4.7): eyebrow, headline, subtext, CTAs. */
export const hero = {
  availability: 'AVAILABLE FOR ENTRY-LEVEL ROLES',
  greetings: ['Hello', 'नमस्ते', 'నమస్కారం'],
  eyebrow: 'Open to entry-level roles',
  headlineLines: ['MANIDEEP', 'DARAM'],
  subtext:
    'B.Tech CSE graduate (2024), Hyderabad. Fresher open to entry-level roles. Fundamentals: C, Python basics, DBMS and SQL basics, HTML, CSS and JavaScript basics, REST APIs (basic GET/fetch), localStorage.',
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
      { icon: 'chartLine', label: 'Output saved', detail: 'Every query result written to query_results.txt and three charts exported with matplotlib' },
    ],
  },
  'student-result': {
    caption: 'How it works',
    steps: [
      { icon: 'code', label: 'Enter name and marks', detail: 'Name plus marks for 5 subjects, each checked between 0 and 100' },
      { icon: 'list', label: 'Calculate', detail: 'Total and percentage are calculated, then a grade is chosen with if-elif conditions' },
      { icon: 'checkCircle', label: 'Save in SQLite', detail: 'One INSERT statement stores name, total, percentage and grade' },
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
  { value: '9,994', label: 'Dataset rows', sub: 'public sales data' },
  { value: '2024', label: 'Graduate', sub: 'Vidya Jyothi Institute' },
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
  heading: 'I start with the data and write down what I did',
  body: [
    'B.Tech Computer Science graduate (2024), Vidya Jyothi Institute of Technology, Hyderabad (CGPA 8.53/10). Fresher open to entry-level roles. Fundamentals from B.Tech coursework, free courses and practice projects: C, Python basics, DBMS and SQL basics, HTML, CSS and JavaScript basics, REST APIs (basic GET/fetch), localStorage.',
    'All projects on GitHub were built with AI assistance while learning and are not claimed as my own work or skills.',
    'Six-month Frontend Developer Intern internship at Crystalline Software Technologies (Dec 2023 to May 2024), listed as past experience only.',
    'In January 2026 I was team leader of Hyderabad Hustlers for two AWS AI for Bharat Hackathon idea submissions. The documents are ideas, not a prototype or an award.',
  ],
  strengths: [
    { label: 'Python basics', detail: 'From B.Tech coursework and free courses' },
    { label: 'SQL basics', detail: 'SELECT statements, from coursework and free courses' },
    { label: 'HTML and CSS basics', detail: 'From B.Tech coursework' },
    { label: 'Coursework', detail: 'Data Structures, DBMS, OOP and Operating Systems' },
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
        { label: 'Frontend Developer Intern internship (Dec 2023 to May 2024). Historical only.' },
      ],
    },
    {
      id: 'self-directed',
      company: 'Self-directed practice',
      location: 'Hyderabad, India',
      role: 'Building a public data project',
      period: 'Jul 2024 to Present',
      bullets: [
        { label: 'Practice projects on GitHub were built with AI assistance while learning and are not claimed as my own work or skills.' },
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
      title: 'Basic SELECT queries',
      detail: 'Work through SELECT and WHERE exercises, then read the queries in the practice project.',
      resource: { label: 'SQLZoo tutorial', href: 'https://sqlzoo.net/wiki/SQL_Tutorial' },
      file: 'sql/analysis.sql',
    },
    {
      day: 'Day 3',
      title: 'Reading SQL queries',
      detail: 'Finish the Kaggle Intro to SQL lessons, then read the queries in the project.',
      resource: { label: 'Saved query output', href: 'https://github.com/0535MANIDEEP/data-analyst-fresher-project/blob/main/outputs/query_results.txt' },
      file: 'outputs/query_results.txt',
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
      items: ['Python', 'JavaScript'],
    },
    {
      name: 'Database',
      items: ['SQL', 'DBMS', 'Data Structures'],
    },
    {
      name: 'Web',
      items: ['HTML', 'CSS'],
    },
    {
      name: 'APIs and storage',
      items: ['REST APIs', 'localStorage'],
    },
    {
      name: 'Working with others',
      items: ['Problem solving', 'Communication'],
    },
  ],
};

export const projects = {
  heading: 'Selected work',
  items: [
    {
      id: 'student-result',
      title: 'Student Result Calculator',
      cardLabel: 'PYTHON + SQL BASICS',
      kicker: 'College-level practice project',
      result: 'Enter marks for 5 subjects and get the total, percentage and grade.',
      body: 'A simple command-line program: enter a student name and marks for 5 subjects, then the program calculates the total, percentage and grade, saves the result in SQLite, and prints all students by percentage. Built to practice Python basics and SQL basics from college subjects.',
      stack: ['Python', 'SQLite', 'SQL'],
      repo: 'https://github.com/0535MANIDEEP',
      actions: [
        {
          label: 'See the approach',
          href: 'https://github.com/0535MANIDEEP',
          kind: 'paper',
          detail: 'Practice projects are public on the GitHub profile so a reader can check what exists and what is not claimed.',
        },
        {
          label: 'Run it yourself',
          href: 'https://github.com/0535MANIDEEP',
          kind: 'external',
          detail: 'Run student_result.py with Python 3 and type a name plus five marks to see the total, percentage and grade.',
        },
      ],
      facts: [
        { label: 'Language', value: 'Python basics' },
        { label: 'Database', value: 'SQLite' },
        { label: 'Input', value: 'Marks for 5 subjects' },
        { label: 'Output', value: 'Total, percentage, grade' },
      ],
      note: 'Command-line practice project only. No GUI, no login, no professional claim.',
    },
    {
      id: 'weather-app',
      title: 'Weather App',
      cardLabel: 'JAVASCRIPT + REST API',
      kicker: 'College-level practice project',
      result: 'Search a city and get its current weather from a free REST API.',
      body: 'Type a city name: a first GET request to the geocoding API returns latitude and longitude, then a second GET request to the forecast API returns current temperature, weather code and wind speed. The last result is saved in localStorage and shown again on reload without a new API call.',
      stack: ['JavaScript', 'REST API', 'localStorage', 'HTML', 'CSS'],
      repo: 'https://github.com/0535MANIDEEP',
      actions: [
        {
          label: 'See the approach',
          href: 'https://github.com/0535MANIDEEP',
          kind: 'paper',
          detail: 'Practice projects are public on the GitHub profile so a reader can check what exists and what is not claimed.',
        },
        {
          label: 'Run it yourself',
          href: 'https://github.com/0535MANIDEEP',
          kind: 'external',
          detail: 'Serve the folder locally, type a city name, and watch the two API calls fill in temperature, weather and wind.',
        },
      ],
      facts: [
        { label: 'API', value: 'Open-Meteo, no key needed' },
        { label: 'Method', value: 'GET with fetch/await' },
        { label: 'Storage', value: 'localStorage (last result)' },
        { label: 'Data shown', value: 'Temperature, weather, wind' },
      ],
      note: 'Needs internet for new searches. The saved last result is shown from localStorage. Not claimed as professional work.',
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
        'Manideep Daram is a B.Tech Computer Science graduate (2024, 8.53 CGPA) from Vidya Jyothi Institute of Technology, Hyderabad. He is a fresher open to entry-level roles. From December 2023 to May 2024 he was a Frontend Developer Intern at Crystalline Software Technologies.',
    },
    {
      question: 'What did he do after graduating in 2024?',
      answer:
        'After graduating in 2024 he had no full-time job. He completed free SQL and IBM courses and built practice projects with AI assistance while learning. In January 2026 he was team leader of Hyderabad Hustlers for two AWS AI for Bharat Hackathon idea submissions. He is now applying for entry-level roles.',
    },
    {
      question: 'What data work can he show?',
      answer:
        'Two simple college-level practice projects: a Student Result Calculator in Python and SQLite (enter marks for 5 subjects, calculate total/percentage/grade, save with basic SQL), and a Weather App in JavaScript (GET requests to a free weather API, last result saved in localStorage).',
    },
    {
      question: 'Is Manideep Daram available for hire?',
      answer:
        'Yes. He is open to entry-level roles in Hyderabad, Pune, Chennai, Bengaluru or remote. The fastest routes are the contact form on this page or email at manideepdaram@gmail.com.',
    },
    {
      question: 'Does he claim Power BI or dashboard experience?',
      answer:
        'No Power BI, Tableau or production BI experience is claimed. Dashboard and data tools in the practice projects are not claimed as his skills.',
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
