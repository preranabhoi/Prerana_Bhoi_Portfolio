export const projects = [
  {
    id: 1,
    title: 'LearniX',
    tagline: 'AI Learning Assistant — converting PDFs into interactive learning experiences.',
    category: 'EdTech · Generative AI',
    points: [
      'Developed a full-stack MERN application that converts PDFs into AI-powered interactive learning experiences.',
      'Integrated Google Gemini AI for Q&A, concept explanations, flashcards, and quizzes.',
      'Implemented JWT authentication, progress tracking, quiz analytics, and a responsive user interface.',
    ],
    tech: ['MERN', 'Tailwind CSS', 'Google Gemini AI', 'JWT'],
    live: 'https://learnix-assistant.onrender.com/',
  },
  {
    id: 2,
    title: 'CivicAI',
    tagline: 'AI-Powered Public Grievance Management Platform for transparent civic resolution.',
    category: 'GovTech · AI Analytics',
    points: [
      'Developed an AI-powered platform that analyzes citizen complaints and automatically recommends categories, departments, priorities, and resolution actions.',
      'Connected citizens, field officers, and administrators through complaint tracking, officer assignment, geographical mapping, and duplicate detection.',
      'Implemented analytics to support faster and more transparent civic issue resolution.',
    ],
    tech: ['MERN', 'Tailwind CSS', 'Google Gemini AI'],
    live: 'https://council-foolish-squirrel.abasthan.app/',
  },
  {
    id: 3,
    title: 'LifeLink',
    tagline: 'QR-Based Emergency Healthcare System for instant patient medical access.',
    category: 'HealthTech · PWA',
    points: [
      'Developed a QR-based emergency healthcare system that provides first responders and doctors with instant access to essential patient medical information.',
      'Built patient profiles, emergency QR cards, responder verification, and secure medical data access using MERN and PWA technologies.',
      'Implemented audit logging to enhance healthcare data privacy, security, and accessibility.',
    ],
    tech: ['MERN', 'Tailwind CSS', 'Capacitor', 'PWA', 'Nodemailer', 'HTML5 QR Scanner'],
    live: 'https://life-link-teal.vercel.app/',
  },
  {
    id: 4,
    title: 'TeamUp',
    tagline: 'Student collaboration platform to discover projects and find teammates.',
    category: 'Collaboration · Full Stack',
    points: [
      'Developed a student collaboration platform to help students discover projects and find teammates based on skills and interests.',
      'Built user authentication, project management, search and filtering, and join request workflows.',
      'Implemented JWT authentication, project capacity management, and email notifications.',
    ],
    tech: ['MERN', 'JWT', 'Nodemailer', 'Tailwind CSS'],
    live: 'https://team-up-khaki-six.vercel.app/',
  },
  {
    id: 5,
    title: 'TeamSpark',
    tagline: 'A simple and powerful team productivity and task management tool.',
    category: 'Productivity · MERN Stack',
    points: [
      'Built a team productivity and task management platform using the MERN stack.',
      'Implemented role-based access control for structured team collaboration.',
      'Designed project tracking and a Kanban-style workflow for organizing tasks.',
    ],
    tech: ['MongoDB', 'Express.js', 'React', 'Node.js'],
    live: 'https://team-spark-rust.vercel.app/',
  },
]

export const moreProjects = []
