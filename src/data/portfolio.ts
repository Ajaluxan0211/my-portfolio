import type { NavItem, PortfolioData } from '@/types/portfolio';

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

export const PORTFOLIO_DATA: PortfolioData = {
  profile: {
    name: 'Ajaluxan',
    fullName: 'T. Ajaluxan',
    firstName: 'Ajaluxan',
    role: 'Software Engineering Intern',
    availability: '3rd-Year IT Undergraduate · Seeking Internship',
    location: 'Jaffna, Sri Lanka',
    phone: '0773994039',
    timezone: 'UTC+5:30',
    email: 'ajaluxan.t@gmail.com',
    headline: 'Building responsive, user-focused web & mobile apps.',
    subheadline:
      'Computing undergraduate at Sabaragamuwa University of Sri Lanka with hands-on experience in React, TypeScript, Node.js, and modern web tooling—ready to contribute to real-world engineering teams.',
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
    stats: [
      { value: '3rd Year', label: 'B.Sc. Computing' },
      { value: 'Merit', label: 'Higher Diploma' },
      { value: '4+', label: 'Core Projects' },
    ],
    codeSnippet: {
      filename: 'intern.profile.ts',
      lines: [
        'export const candidate = {',
        '  name: "T. Ajaluxan",',
        '  university: "Sabaragamuwa University of Sri Lanka",',
        '  year: "3rd Year IT / Computing Undergraduate",',
        '  stack: ["React", "TypeScript", "Node.js", "Tailwind"],',
        '  seeking: "Software Engineering Internship",',
        '} as const;',
      ],
    },
  },
  about: {
    eyebrow: 'About Me',
    title: '3rd-year Computing undergraduate passionate about full-stack engineering.',
    paragraphs: [
      'I am a Computing / Software Engineering undergraduate at Sabaragamuwa University of Sri Lanka (2024–2028) with a Higher Diploma in Computing and Software Engineering (Merit) from ICBT Campus / Cardiff Metropolitan University.',
      'I have hands-on experience building responsive web and mobile applications using React.js, TypeScript, JavaScript, Tailwind CSS, Node.js, Express.js, MongoDB, and PostgreSQL. I enjoy collaborating in team-based Git workflows, learning new technologies quickly, and applying software engineering principles to practical user-focused products.',
    ],
    pillars: [
      {
        title: 'Responsive Frontend Craft',
        description:
          'Building clean, reusable React and TypeScript UI components styled with Tailwind CSS, HTML5, and modern CSS3.',
        icon: 'layers',
      },
      {
        title: 'Full-Stack Foundations',
        description:
          'Designing REST APIs with Node.js and Express.js, JWT authentication, and data modeling across MongoDB and PostgreSQL.',
        icon: 'zap',
      },
      {
        title: 'Team & Git Collaboration',
        description:
          'Experienced working on group projects using Git, GitHub, Postman, and structured component architecture.',
        icon: 'sparkles',
      },
      {
        title: 'Deployment & Tooling',
        description:
          'Familiar with Docker, Docker Compose, Nginx, Linux, VPS hosting, and fast Vite-based developer workflows.',
        icon: 'shield',
      },
    ],
    quickFacts: [
      { label: 'Current Status', value: '3rd-Year IT Student · Intern Seeker' },
      { label: 'University', value: 'Sabaragamuwa University (2024–2028)' },
      { label: 'Core Stack', value: 'React · TypeScript · Node.js' },
      { label: 'Languages', value: 'English (Proficient) · Tamil (Native)' },
    ],
  },
  skills: {
    eyebrow: 'Technical Skills',
    title: 'Skills & technologies I work with.',
    subtitle:
      'A practical foundation spanning modern frontend interfaces, backend APIs, databases, and Linux/Docker deployment tooling.',
    categories: [
      {
        id: 'frontend',
        title: 'Frontend & Mobile',
        description: 'Responsive UI components, cross-platform mobile apps, and modern styling.',
        icon: 'code',
        skills: [
          { name: 'React.js & Tailwind CSS', level: 90, tagline: 'Reusable UI & responsive layouts' },
          { name: 'TypeScript & JavaScript', level: 88, tagline: 'Type-safe components & ES6+' },
          { name: 'HTML5 & CSS3', level: 92, tagline: 'Semantic markup & Flexbox/Grid' },
          { name: 'React Native & Expo', level: 78, tagline: 'Cross-platform mobile features' },
        ],
      },
      {
        id: 'backend',
        title: 'Backend & Languages',
        description: 'RESTful server logic, authentication, and core programming languages.',
        icon: 'server',
        skills: [
          { name: 'Node.js & Express.js', level: 82, tagline: 'REST APIs & middleware' },
          { name: 'JWT Authentication', level: 80, tagline: 'Token-based auth & route guards' },
          { name: 'Python', level: 76, tagline: 'Problem solving & scripting' },
          { name: 'SQL', level: 80, tagline: 'Relational queries & joins' },
        ],
      },
      {
        id: 'data',
        title: 'Databases & DevOps',
        description: 'Database management and containerized hosting fundamentals.',
        icon: 'database',
        skills: [
          { name: 'MongoDB & PostgreSQL', level: 82, tagline: 'NoSQL & relational storage' },
          { name: 'Docker & Docker Compose', level: 76, tagline: 'Containerized local environments' },
          { name: 'Nginx & Linux', level: 75, tagline: 'Reverse proxy & server basics' },
          { name: 'VPS Hosting & Appwrite', level: 78, tagline: 'Cloud deployment & BaaS' },
        ],
      },
      {
        id: 'tooling',
        title: 'Tools & Soft Skills',
        description: 'Everyday engineering workflow and team collaboration habits.',
        icon: 'wrench',
        skills: [
          { name: 'Git & GitHub', level: 88, tagline: 'Branching, PRs & group collaboration' },
          { name: 'Vite, npm & VS Code', level: 90, tagline: 'Modern build & editor tooling' },
          { name: 'Postman', level: 84, tagline: 'API testing & request debugging' },
          { name: 'Teamwork & Quick Learning', level: 92, tagline: 'Adaptability & communication' },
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
      'Python',
      'SQL',
      'React Native',
      'Docker',
      'Nginx',
      'Git & GitHub',
      'Vite',
      'Postman',
    ],
  },
  projects: {
    eyebrow: 'Projects',
    title: 'Selected academic & personal projects.',
    subtitle:
      'Hands-on web and mobile applications built individually and in team environments.',
    items: [
      {
        id: 'portfolio-website',
        title: 'Portfolio Website',
        subtitle: 'Personal Developer Portfolio & Printable Resume',
        role: 'Frontend Developer',
        category: 'Frontend',
        description:
          'Responsive personal portfolio website built to showcase technical skills, projects, education, and an interactive print-ready resume.',
        longDescription:
          'Developed a responsive personal portfolio website presenting technical skills, featured projects, academic background, and a dedicated print-to-PDF resume view built with reusable React and TypeScript components.',
        highlights: [
          'Developed a responsive personal portfolio website to present technical skills, projects, and professional information.',
          'Built reusable UI components using React and TypeScript with a modern styling system based on Tailwind CSS.',
          'Configured a Vite-based development environment with strict TypeScript checking and modern frontend tooling.',
        ],
        techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
        metrics: 'Responsive & Print-Ready',
        year: '2026',
        featured: true,
        repoUrl: 'https://github.com/Ajaluxan0211',
        accentGradient: 'from-indigo-500/20 via-sky-500/10 to-transparent',
      },
      {
        id: 'future-path',
        title: 'Future Path – Visa & Overseas Consultancy Platform',
        subtitle: 'Agency Web Platform for Study, Work & Tourism',
        role: 'Developer',
        category: 'Web App',
        description:
          'Concept web platform connecting prospective clients with overseas visa and consultancy services for study, work, and tourism.',
        longDescription:
          'Designed and developed a clean agency-style web platform to present international travel, study, work, and visa consultancy services in an approachable and structured layout.',
        highlights: [
          'Developed a website concept for connecting customers with overseas visa and consultancy services for study, work, and tourism.',
          'Designed the platform to present foreign travel and visa-related services in a clear and accessible format for prospective customers.',
          'Focused on creating a professional agency-style web experience for users exploring international opportunities.',
        ],
        techStack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
        metrics: 'Multi-Service Agency UX',
        year: '2025',
        featured: true,
        repoUrl: 'https://github.com/Ajaluxan0211',
        accentGradient: 'from-cyan-500/20 via-teal-500/10 to-transparent',
      },
      {
        id: 'food-delivery-app',
        title: 'Food Delivery Application',
        subtitle: 'Interactive Food Browsing & Ordering Interface',
        role: 'Frontend Developer',
        category: 'Frontend',
        description:
          'Responsive food delivery frontend interface enabling users to browse menus, filter items, and manage orders cleanly.',
        longDescription:
          'Built a component-driven food delivery web application in React.js focused on clean visual hierarchy, mobile-friendly browsing, and smooth ordering interactions.',
        highlights: [
          'Developed a food delivery web application with a responsive frontend interface for browsing and ordering food.',
          'Applied React-based component development and responsive web design principles to organize the application UI.',
        ],
        techStack: ['React.js', 'JavaScript', 'HTML5', 'CSS3'],
        metrics: 'Component-Based UI',
        year: '2025',
        repoUrl: 'https://github.com/Ajaluxan0211',
        accentGradient: 'from-amber-500/20 via-orange-500/10 to-transparent',
      },
      {
        id: 'alertzone-mobile',
        title: 'AlertZone – Mobile Alert Application',
        subtitle: 'Cross-Platform Team Mobile App',
        role: 'Group Project Contributor',
        category: 'Mobile',
        description:
          'Cross-platform mobile application developed collaboratively with a team to manage and deliver real-time alerts to users.',
        longDescription:
          'Collaborated as part of a student engineering team to build AlertZone using React Native, Expo, TypeScript, and Appwrite backend services for alert delivery and user workflows.',
        highlights: [
          'Collaborated as part of a team to develop a cross-platform mobile application for managing and delivering alerts to users.',
          'Contributed to the development of mobile application features using React Native, Expo, and TypeScript.',
          'Worked with Appwrite services to support application data and backend functionality.',
        ],
        techStack: ['React Native', 'Expo', 'TypeScript', 'Appwrite'],
        metrics: 'Team Collaboration Project',
        year: '2025',
        featured: true,
        repoUrl: 'https://github.com/Ajaluxan0211',
        accentGradient: 'from-emerald-500/20 via-teal-500/10 to-transparent',
      },
    ],
  },
  education: {
    eyebrow: 'Education',
    title: 'Academic background & qualifications.',
    subtitle:
      'Currently in my 3rd year studying Computing / Software Engineering and seeking a Software Engineering Internship.',
    items: [
      {
        id: 'sabaragamuwa-uni',
        degree: 'Undergraduate – Computing / Software Engineering',
        institution: 'Sabaragamuwa University of Sri Lanka',
        location: 'Belihuloya, Sri Lanka',
        period: '2024 — 2028',
        gpaOrGrade: '3rd-Year Undergraduate · Seeking Internship',
        description:
          'Pursuing an undergraduate degree in Computing / Software Engineering with a focus on web development, software engineering principles, databases, and collaborative team projects.',
        coursework: [
          'Software Engineering',
          'Web Application Development',
          'Database Management Systems',
          'Data Structures & Algorithms',
          'Object-Oriented Programming',
          'Computer Networks',
        ],
        achievements: [
          'Collaborated on team software projects using Git, GitHub, and modern frontend/mobile frameworks.',
          'Built practical full-stack and frontend projects alongside academic coursework.',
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
  resume: {
    summary: [
      'Computing undergraduate at Sabaragamuwa University of Sri Lanka with hands-on experience developing responsive web applications using React.js, JavaScript, TypeScript, HTML, CSS, and Tailwind CSS. Built frontend projects including social media, hotel booking, food delivery, visa consultancy, and personal portfolio applications.',
      'Interested in software engineering, full-stack development, and building practical user-focused applications. Experienced in collaborating on group projects and contributing to team-based software development using Git and GitHub, with a strong interest in learning new technologies and solving real-world engineering problems.',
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
        items: ['MongoDB', 'PostgreSQL'],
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
      'Currently looking for a Software Engineering Internship where I can contribute to real-world products, learn from experienced engineers, and grow rapidly.',
    responseTime: 'Typically replies within 24 hours',
  },
};
