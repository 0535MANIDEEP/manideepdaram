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


/**
 * Hero backdrop only. Re-requested from the supplied Unsplash ID at 1200x800
 * webp; the original was 1.1 MB. It sits at low opacity behind the canvas
 * particle field as texture, so it makes no claim about the work.
 */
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
export const projectFlows = {'student-result': {
    caption: 'How it works',
    steps: [
      { icon: 'code', label: 'Enter name and marks', detail: 'Name plus marks for 5 subjects, each checked between 0 and 100' },
      { icon: 'list', label: 'Calculate', detail: 'Total and percentage are calculated, then a grade is chosen with if-elif conditions' },
      { icon: 'checkCircle', label: 'Save in SQLite', detail: 'One INSERT statement stores name, total, percentage and grade, from the CLI or POST /students' },
      { icon: 'chartLine', label: 'Show all students', detail: 'One SELECT statement prints every student by percentage, highest first' },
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
  lede: 'Six free course completions, each with a verification link or a certificate ID.',
  items: [
    {
      id: 'kaggle-intro-sql',
      issuer: 'Kaggle Learn',
      title: 'Intro to SQL',
      detail: 'Completed 100%. Free course completion certificate.',
      href: '/manideepdaram/certificates/kaggle-intro-to-sql.png',
      linkLabel: 'View certificate',
    },
    {
      id: 'kaggle-advanced-sql',
      issuer: 'Kaggle Learn',
      title: 'Advanced SQL',
      detail: 'Completed 100%. Free course completion certificate.',
      href: '/manideepdaram/certificates/kaggle-advanced-sql.png',
      linkLabel: 'View certificate',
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
        { label: 'Status codes', value: '201, 400, 404, 409' },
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


/**
 * Contact. No resume download button anywhere on the site.
 * The form is the only conversion path, so it must actually submit.
 */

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
