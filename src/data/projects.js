
export const projects = [
  {
    id: 1,
    title: 'Vaccination Tracker',
    category: 'Backend Development',
    featured: true,

    description:
      'A vaccination management application designed to help patients track vaccination records and receive reminders, with separate access for patients, doctors and administrators.',

    technologies: [
      'Java',
      'Spring Boot',
      'React.js',
      'JWT Authentication',
      'Tailwind CSS',
    ],

    features: [
      'Role-based access for Patient, Doctor and Admin',
      'Secure authentication using JWT',
      'Vaccination record management',
      'Scheduled vaccination reminders',
    ],

    accent: 'from-indigo-500 to-violet-500',
    github: '',
    demo: '',
  },

  {
    id: 2,
    title: 'Circular Marketplace',
    category: 'Full-Stack Development',
    featured: true,

    description:
      'A full-stack marketplace application that enables users to buy and sell pre-owned products, encouraging reuse and a more sustainable shopping experience.',

    technologies: [
      'JavaScript',
      'Spring Boot',
      'MySQL',
      'JWT',
      'HTTPS',
    ],

    features: [
      'Pre-owned product listings',
      'Buying and selling functionality',
      'Backend application development',
      'Authentication and security improvements',
    ],

    accent: 'from-cyan-500 to-blue-500',
    github: '',
    demo: '',
  },

  {
    id: 3,
    title: 'Parabellum Newspaper',
    category: 'Web Development',

    description:
      'A news web application that integrates NewsAPI to retrieve and present news content, helping users explore current news through a web interface.',

    technologies: [
      'NewsAPI',
      'Web Development',
    ],

    features: [
      'NewsAPI integration',
      'Real-time news retrieval',
      'News content presentation',
    ],

    accent: 'from-orange-500 to-pink-500',
    github: '',
    demo: '',
  },
]
