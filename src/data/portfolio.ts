import type { NavItem, PortfolioData } from '@/types/portfolio';

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'interests', label: 'Interests' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

export const PORTFOLIO_DATA: PortfolioData = {
  profile: {
    name: 'Ajaluxan',
    fullName: 'T. Ajaluxan',
    firstName: 'Ajaluxan',
    role: 'Software Engineering Intern',
    availability: 'Undergraduate · Seeking Software Engineering Internship',
    location: 'Jaffna, Sri Lanka',
    phone: '0773994039',
    timezone: 'UTC+5:30',
    email: 'ajaluxan.t@gmail.com',
    headline: 'Building responsive, user-focused web & mobile apps.',
    subheadline:
      'Undergraduate in Information Systems and Software Engineering at Sabaragamuwa University of Sri Lanka, focused on Software Engineering and Cyber Security.',
    socials: [
      {
        label: 'Email',
        href: 'mailto:ajaluxan.t@gmail.com',
        icon: 'mail',
        handle: 'ajaluxan.t@gmail.com',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/Ajaluxan0211',
        icon: 'github',
        handle: 'github.com/Ajaluxan0211',
      },
      {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/ajaluxan-thavendrarajah',
        icon: 'linkedin',
        handle: 'linkedin.com/in/ajaluxan-thavendrarajah',
      },
    ],
  },
  about: {
    eyebrow: 'About Me',
    title:
      'Undergraduate in Information Systems & Software Engineering building practical software.',
    paragraphs: [
      'I am an undergraduate pursuing Information Systems and Software Engineering at Sabaragamuwa University of Sri Lanka (2024–2028), following a Higher Diploma in Computing and Software Engineering (Merit) from ICBT Campus / Cardiff Metropolitan University.',
      'I enjoy developing responsive web and mobile applications using React.js, TypeScript, JavaScript, Tailwind CSS, Node.js, and Express.js. Alongside full-stack web development, I am actively building my foundation in Software Engineering best practices and Cyber Security.',
    ],
    pillars: [
      {
        title: 'Responsive Frontend Craft',
        description:
          'Building reusable React and TypeScript UI components styled with Tailwind CSS, HTML5, and modern CSS3.',
        icon: 'layers',
      },
      {
        title: 'Full-Stack Foundations',
        description:
          'Developing REST APIs with Node.js and Express.js, JWT authentication, and relational/document databases.',
        icon: 'zap',
      },
      {
        title: 'Team & Git Collaboration',
        description:
          'Contributing to group and individual software projects using Git, GitHub, Postman, and structured workflows.',
        icon: 'sparkles',
      },
      {
        title: 'Security & Deployment Mindset',
        description:
          'Learning secure coding fundamentals, Linux server administration, Docker Compose, and Nginx deployment.',
        icon: 'shield',
      },
    ],
    quickFacts: [
      { label: 'University', value: 'Sabaragamuwa University (2024–2028)' },
      { label: 'Field', value: 'Information Systems & Software Eng.' },
      { label: 'Interests', value: 'Software Engineering · Cyber Security' },
      { label: 'Languages', value: 'English (Proficient) · Tamil (Native)' },
    ],
  },
  skills: {
    eyebrow: 'Technical Skills',
    title: 'Skills & technologies I work with.',
    subtitle:
      'Hands-on tools and technologies across frontend interfaces, backend APIs, databases, and Linux/Docker environments.',
    categories: [
      {
        id: 'frontend',
        title: 'Frontend & Mobile',
        description:
          'Responsive web interfaces, component architecture, and cross-platform mobile UI.',
        icon: 'code',
        skills: [
          { name: 'React.js', tagline: 'Component architecture & state hooks' },
          { name: 'TypeScript & JavaScript', tagline: 'Strict types & modern ES6+' },
          { name: 'Tailwind CSS', tagline: 'Responsive grids & design tokens' },
          { name: 'HTML5 & CSS3', tagline: 'Semantic markup & accessible layouts' },
          { name: 'React Native & Expo', tagline: 'Cross-platform mobile apps' },
        ],
      },
      {
        id: 'backend',
        title: 'Backend & Languages',
        description:
          'Server-side REST APIs, authentication, and core programming languages.',
        icon: 'server',
        skills: [
          { name: 'Node.js & Express.js', tagline: 'MVC REST APIs & middleware' },
          { name: 'JWT Authentication', tagline: 'Protected routes & access control' },
          { name: 'Python', tagline: 'Scripting & problem solving' },
          { name: 'SQL', tagline: 'Queries, joins & schema design' },
        ],
      },
      {
        id: 'data',
        title: 'Databases & DevOps',
        description:
          'Data persistence layers and containerized hosting workflows.',
        icon: 'database',
        skills: [
          { name: 'PostgreSQL & SQLite', tagline: 'Relational data modeling' },
          { name: 'MongoDB', tagline: 'Document-oriented collections' },
          { name: 'Docker & Docker Compose', tagline: 'Containerized dev & deployment' },
          { name: 'Nginx, Linux & VPS', tagline: 'Reverse proxy & server setup' },
          { name: 'Appwrite', tagline: 'Backend services for mobile apps' },
        ],
      },
      {
        id: 'tooling',
        title: 'Workflow & Collaboration',
        description:
          'Everyday engineering tools, API testing, and team practices.',
        icon: 'wrench',
        skills: [
          { name: 'Git & GitHub', tagline: 'Version control & team PR workflows' },
          { name: 'Vite & npm', tagline: 'Fast bundling & package tooling' },
          { name: 'Postman', tagline: 'API endpoint testing & verification' },
          { name: 'VS Code', tagline: 'Debugging & TypeScript tooling' },
        ],
      },
    ],
    toolsStrip: [
      'React.js',
      'TypeScript',
      'JavaScript',
      'Tailwind CSS',
      'HTML5',
      'CSS3',
      'Node.js',
      'Express.js',
      'MongoDB',
      'PostgreSQL',
      'SQLite',
      'Python',
      'SQL',
      'React Native',
      'Expo',
      'Docker',
      'Nginx',
      'Git & GitHub',
      'Vite',
      'Postman',
    ],
  },
  projects: {
    eyebrow: 'Projects',
    title: 'Projects & hands-on engineering work.',
    subtitle:
      'Academic, team, and personal projects—honestly reflecting completed work alongside ongoing initiatives.',
    items: [
      {
        id: 'ecommerce-aurexa',
        title: 'E-Commerce (AUREXA)',
        subtitle: 'Full-Stack Storefront & Admin Console Platform',
        role: 'Full-Stack Developer',
        status: 'Completed',
        category: 'Full-Stack',
        description:
          'Full-stack e-commerce application structured with separate Customer Storefront and Protected Admin Console interfaces connected to a Node.js/Express MVC REST API and SQLite database.',
        longDescription:
          'Built a full-stack e-commerce platform with dedicated customer shopping flows (catalog filtering, cart, checkout, order tracking, profile) and an admin console for product, category, order, customer, and sales management.',
        highlights: [
          'Separated Customer Storefront UI and Protected Admin Console UI on top of a Node.js / Express MVC REST API.',
          'Implemented product browsing, cart & promo codes, checkout flow, and 5-stage order tracking.',
          'Built admin dashboards for product/category CRUD, order verification, customer support, and CSV report exports.',
        ],
        techStack: [
          'React',
          'React Router',
          'Tailwind CSS',
          'Framer Motion',
          'Node.js',
          'Express',
          'SQLite',
        ],
        year: '2026',
        featured: true,
        repoUrl: 'https://github.com/Ajaluxan0211/E-Commerce',
        accentGradient: 'from-indigo-500/20 via-sky-500/10 to-transparent',
      },
      {
        id: 'lankavoyage',
        title: 'LankaVoyage',
        subtitle: 'Sri Lanka Travel Discovery Platform',
        role: 'Frontend Developer',
        status: 'Completed',
        category: 'Frontend',
        description:
          'Explore, Share, Plan — a Sri Lanka travel discovery frontend covering all 25 districts with interactive Leaflet maps, trip itinerary planning, and community travel stories.',
        longDescription:
          'Built a frontend travel discovery platform with React, TypeScript, Vite, and Tailwind CSS featuring district exploration, interactive Leaflet maps, local services, trip planning, and localStorage-backed favorites and demo accounts.',
        highlights: [
          'Implemented searchable district guides with an interactive Leaflet map across Sri Lanka’s 25 districts.',
          'Built trip itinerary planning, cost estimation, community story sharing, and accommodation/guide directories.',
          'Persisted user favorites, saved itineraries, and demo session state cleanly using browser localStorage.',
        ],
        techStack: [
          'React',
          'TypeScript',
          'Vite',
          'Tailwind CSS',
          'Leaflet',
          'Motion',
        ],
        year: '2026',
        featured: true,
        repoUrl: 'https://github.com/Ajaluxan0211/lankavoyage',
        accentGradient: 'from-emerald-500/20 via-teal-500/10 to-transparent',
      },
      {
        id: 'future-path',
        title: 'Future_Path',
        subtitle: 'Visa & Overseas Consultancy Platform',
        role: 'Frontend Developer',
        category: 'Frontend',
        status: 'Completed',
        description:
          'Web platform designed to connect users with overseas visa and consultancy services across study, work, and international travel pathways.',
        longDescription:
          'Developed a React and Tailwind CSS web application presenting overseas consultancy, visa guidance, and travel pathways in a structured, approachable agency interface with multi-page routing.',
        highlights: [
          'Built multi-page navigation with React Router for study, work, and tourism visa services.',
          'Designed clear, accessible service layouts with React, Tailwind CSS, and Recharts visualizations.',
          'Focused on an approachable agency experience for prospective international applicants.',
        ],
        techStack: [
          'React',
          'JavaScript',
          'React Router',
          'Tailwind CSS',
          'Recharts',
          'Vite',
        ],
        year: '2026',
        featured: true,
        repoUrl: 'https://github.com/Ajaluxan0211/Future_Path',
        accentGradient: 'from-cyan-500/20 via-sky-500/10 to-transparent',
      },
      {
        id: 'alertzone-mobile',
        title: 'AlertZone',
        subtitle: 'Cross-Platform Mobile Alert Application',
        role: 'Group Project Contributor',
        status: 'Group Project',
        category: 'Mobile',
        description:
          'Cross-platform mobile application built collaboratively with a student team to manage and deliver user alerts using React Native, Expo, TypeScript, and Appwrite.',
        longDescription:
          'Collaborated as part of a team to build AlertZone—a cross-platform mobile alert application powered by React Native, Expo, TypeScript, and Appwrite backend services.',
        highlights: [
          'Collaborated within a team workflow to develop a cross-platform mobile application for managing and delivering alerts.',
          'Contributed mobile UI and feature modules using React Native, Expo, and TypeScript.',
          'Integrated Appwrite backend services to support application data and alert workflows.',
        ],
        techStack: ['React Native', 'Expo', 'TypeScript', 'Appwrite'],
        year: '2025',
        accentGradient: 'from-amber-500/20 via-orange-500/10 to-transparent',
      },
      {
        id: 'community-project',
        title: 'Community Project',
        subtitle: 'University & Community Software Initiative',
        role: 'Student Contributor',
        status: 'In Progress',
        category: 'In Progress',
        description:
          'Ongoing university-linked community initiative focused on applying software engineering practices to solve practical local community needs.',
        longDescription:
          'Currently in active development as part of undergraduate coursework and community collaboration. Repository and final feature set will be published once the milestone is complete.',
        highlights: [
          'Collaborating on requirements gathering and practical system design for community stakeholders.',
          'Currently in progress—scoped carefully without premature deployment claims.',
        ],
        techStack: ['React', 'TypeScript', 'Node.js', 'Team Collaboration'],
        year: '2026',
        accentGradient: 'from-violet-500/20 via-indigo-500/10 to-transparent',
      },
      {
        id: 'portfolio-website',
        title: 'Personal Portfolio',
        subtitle: 'Developer Portfolio & Print-Ready Resume',
        role: 'Frontend Developer',
        status: 'Completed',
        category: 'Frontend',
        description:
          'Personal developer portfolio featuring a diagonal split hero, theme switching, project case-study modals, and a print-to-PDF resume view.',
        longDescription:
          'Designed and built this portfolio from scratch using React, TypeScript, Vite, Tailwind CSS v4, and Framer Motion with responsive layout testing and a printable CV page.',
        highlights: [
          'Built reusable UI components, spotlight cards, and accessible keyboard-friendly modals.',
          'Implemented a dedicated Resume view formatted cleanly for browser print-to-PDF export.',
          'Configured strict TypeScript checks, SEO metadata, and Vercel SPA routing.',
        ],
        techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion'],
        year: '2026',
        repoUrl: 'https://github.com/Ajaluxan0211/my-portfolio',
        accentGradient: 'from-sky-500/20 via-indigo-500/10 to-transparent',
      },
    ],
  },
  education: {
    eyebrow: 'Education',
    title: 'Academic background & qualifications.',
    subtitle:
      'Undergraduate in Information Systems and Software Engineering at Sabaragamuwa University of Sri Lanka.',
    items: [
      {
        id: 'sabaragamuwa-uni',
        degree: 'Undergraduate – Information Systems & Software Engineering',
        institution: 'Sabaragamuwa University of Sri Lanka',
        location: 'Belihuloya, Sri Lanka',
        period: '2024 — 2028',
        gpaOrGrade: '3rd-Year Undergraduate · Seeking Internship',
        description:
          'Pursuing an undergraduate degree in Information Systems and Software Engineering with a focus on software design, web technologies, databases, and collaborative engineering projects.',
        coursework: [
          'Information Systems',
          'Software Engineering',
          'Web Application Development',
          'Database Management Systems',
          'Data Structures & Algorithms',
          'Computer Networks & Security',
        ],
        achievements: [
          'Collaborated on group software projects using Git, GitHub, and modern frontend/mobile frameworks.',
          'Applied classroom software engineering principles across real web and mobile applications.',
        ],
      },
      {
        id: 'icbt-cardiff',
        degree: 'Higher Diploma in Computing and Software Engineering – Merit',
        institution: 'ICBT Campus / Cardiff Metropolitan University',
        location: 'Sri Lanka',
        period: '2023 — 2024',
        gpaOrGrade: 'Merit Pass',
        description:
          'Completed an intensive computing and software engineering diploma covering programming fundamentals, web technologies, databases, and system design.',
        coursework: [
          'Programming Fundamentals',
          'Web Design & Development',
          'Database Design',
          'Software Development Lifecycle',
        ],
        achievements: [
          'Graduated with Merit classification from Cardiff Metropolitan University through ICBT Campus.',
        ],
      },
    ],
    certifications: [
      {
        title: 'Higher Diploma in Computing and Software Engineering – Merit',
        issuer: 'Cardiff Metropolitan University · ICBT Campus',
        year: '2024',
        credentialId: 'Merit Classification',
      },
    ],
  },
  interests: {
    eyebrow: 'Career Interests',
    title: 'Areas I am actively growing toward.',
    subtitle:
      'Focused on building reliable software systems and understanding how to design, secure, and deploy them responsibly.',
    items: [
      {
        id: 'software-engineering',
        title: 'Software Engineering & Full-Stack Systems',
        subtitle: 'Clean architecture, maintainable TypeScript, and end-to-end product delivery',
        description:
          'I enjoy designing modular frontend interfaces and structured backend APIs—bridging user experience with clean database schemas, predictable state management, and collaborative Git workflows.',
        focusAreas: [
          'React & TypeScript UI Architecture',
          'REST APIs (Node.js / Express)',
          'Relational & NoSQL Modeling',
          'Clean Code & Component Testing',
        ],
        icon: 'code',
      },
      {
        id: 'cyber-security',
        title: 'Cyber Security & Secure Systems',
        subtitle: 'Defensive engineering, application security, and Linux hardening basics',
        description:
          'Alongside software development, I am strongly interested in Cyber Security—learning how authentication, input validation, network protocols, and server configurations protect real-world applications.',
        focusAreas: [
          'Web App Security (OWASP Basics)',
          'Authentication & JWT Best Practices',
          'Linux & Nginx Server Fundamentals',
          'Secure API Design & Access Control',
        ],
        icon: 'shield',
      },
    ],
  },
  resume: {
    summary: [
      'Information Systems and Software Engineering undergraduate at Sabaragamuwa University of Sri Lanka with hands-on experience developing responsive web applications using React.js, JavaScript, TypeScript, HTML, CSS, and Tailwind CSS. Built full-stack and frontend projects including E-Commerce, LankaVoyage, Future_Path, food delivery, and portfolio applications.',
      'Interested in Software Engineering and Cyber Security, with experience collaborating on group projects using Git and GitHub and a strong commitment to building reliable, secure, user-focused applications.',
    ],
    skillGroups: [
      {
        label: 'Frontend',
        items: ['React.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
      },
      {
        label: 'Backend',
        items: ['Node.js', 'Express.js', 'REST APIs', 'JWT Authentication'],
      },
      {
        label: 'Databases',
        items: ['MongoDB', 'PostgreSQL', 'SQLite'],
      },
      {
        label: 'Languages',
        items: ['JavaScript', 'TypeScript', 'Python', 'SQL'],
      },
      {
        label: 'Tools & Tech',
        items: ['Git', 'GitHub', 'Vite', 'npm', 'VS Code', 'Postman'],
      },
      {
        label: 'DevOps & Hosting',
        items: ['Docker', 'Nginx', 'Docker Compose', 'Linux', 'VPS Hosting'],
      },
    ],
    softSkills: [
      'Problem Solving',
      'Teamwork',
      'Communication',
      'Adaptability',
      'Time Management',
      'Collaboration',
      'Quick Learning',
    ],
    languages: [
      { language: 'English', proficiency: 'Professional Working Proficiency' },
      { language: 'Tamil', proficiency: 'Native' },
    ],
  },
  contact: {
    eyebrow: 'Get In Touch',
    title: "Let's connect for internship & engineering opportunities.",
    subtitle:
      'Currently seeking a Software Engineering Internship where I can contribute to real-world software, sharpen my engineering and security skills, and learn from experienced teams.',
    responseTime: 'Typically replies within 24 hours',
  },
};
