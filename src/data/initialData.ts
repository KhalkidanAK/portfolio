import { PortfolioData } from '../types/portfolio';

export const INITIAL_PORTFOLIO_DATA: PortfolioData = {
  profile: {
    name: 'Khalkidan',
    title: '3rd-Year Information Science Student',
    university: 'Haramaya University',
    department: 'Department of Information Science',
    location: 'Haramaya, Ethiopia',
    bio: '3rd-year Information Science student at Haramaya University focused on Information Systems, Data & Databases, and Full-Stack Web Development.',
    aboutLong: `I am Khalkidan, a 3rd-year Information Science student at Haramaya University. My focus areas span Information Systems, Data & Databases, Full-Stack Web Development, and Research & Collaboration.

My tech stack includes Python, JavaScript, Java, SQL, HTML5, and CSS3; React, Tailwind CSS, Node.js, Express.js, and REST APIs; MySQL, PostgreSQL, and MongoDB; and Git, GitHub, VS Code, and Linux.`,
    graduationYear: '2026',
    status: '3rd Year · Information Science',
    avatarUrl: 'https://avatars.githubusercontent.com/u/286082918?v=4',
    resumeUrl: '',
    backgroundBio: 'Khalkidan is a 3rd-year Information Science student at Haramaya University focused on Information Systems, Data & Databases, Full-Stack Web Development, and Research & Collaboration.',
    academicBackground: 'Enrolled in the B.Sc. Information Science program at Haramaya University (3rd Year). Focused on Information Systems, Data & Databases, Full-Stack Web Development, and Research & Collaboration.',
    personalJourney: 'Building practical foundations in databases, programming, and modern web engineering through coursework, labs, and independent learning.',
    philosophy: 'Built with curiosity — @KhalkidanAK, Haramaya University.',
    futureGoals: 'Upcoming focus areas: Information Management System, Full-Stack Web Application, Data Analysis & Visualization, and Coursework & Labs Archive.',
    socials: {
      github: 'https://github.com/KhalkidanAK',
      linkedin: 'https://www.linkedin.com/in/kalkidan-digafe',
      telegram: 'https://t.me/kalkidandigafe',
      twitter: 'https://x.com/kalkidandigafe',
      email: 'khalkidandigafe@gmail.com',
      phone: '',
      website: 'https://portfolio-khalkidan.vercel.app',
    },
  },
  githubUsername: 'KhalkidanAK',
  adminPasscode: 'admin123',
  backgroundTheme: 'pink',
  projects: [],
  skills: [
    {
      category: 'Programming & Markup Languages',
      description: 'Core languages listed in the @KhalkidanAK GitHub profile README.',
      skills: [
        { name: 'Python', level: 85, highlight: 'Scripting & data analysis' },
        { name: 'JavaScript', level: 85, highlight: 'Frontend & backend web logic' },
        { name: 'Java', level: 80, highlight: 'Object-oriented programming' },
        { name: 'SQL', level: 85, highlight: 'Relational queries & schema design' },
        { name: 'HTML5 & CSS3', level: 88, highlight: 'Semantic structure & responsive styling' },
      ],
    },
    {
      category: 'Full-Stack Web Development',
      description: 'Modern client-side, server-side, and API technologies.',
      skills: [
        { name: 'React', level: 84, highlight: 'Component-driven user interfaces' },
        { name: 'Tailwind CSS', level: 86, highlight: 'Utility-first responsive UI' },
        { name: 'Node.js', level: 82, highlight: 'Server-side JavaScript runtime' },
        { name: 'Express.js', level: 80, highlight: 'Web server & routing framework' },
        { name: 'REST APIs', level: 82, highlight: 'Structured HTTP API design' },
      ],
    },
    {
      category: 'Data & Databases',
      description: 'Relational and document database systems.',
      skills: [
        { name: 'MySQL', level: 85, highlight: 'Relational database management' },
        { name: 'PostgreSQL', level: 84, highlight: 'Relational schema & queries' },
        { name: 'MongoDB', level: 78, highlight: 'Document-oriented NoSQL storage' },
      ],
    },
    {
      category: 'Tools & Environment',
      description: 'Daily development, version control, and operating system tools.',
      skills: [
        { name: 'Git', level: 86, highlight: 'Version control & branching' },
        { name: 'GitHub', level: 86, highlight: 'Repositories & collaboration' },
        { name: 'VS Code', level: 88, highlight: 'Primary development environment' },
        { name: 'Linux', level: 80, highlight: 'Command-line & system workflow' },
      ],
    },
  ],
  timeline: [
    {
      id: 'edu-1',
      title: 'B.Sc. in Information Science (3rd Year)',
      organization: 'Haramaya University',
      location: 'Haramaya, Ethiopia',
      period: '3rd Year · Current',
      type: 'education',
      description: 'Undergraduate studies focused on Information Systems, Data & Databases, Full-Stack Web Development, and Research & Collaboration.',
      highlights: [
        'Core Focus Areas: Information Systems, Data & Databases, Full-Stack Web Development, Research & Collaboration',
        'Tech Stack: Python, JavaScript, Java, SQL, HTML5, CSS3, React, Tailwind CSS, Node.js, Express.js, MySQL, PostgreSQL, MongoDB',
      ],
    },
    {
      id: 'roadmap-1',
      title: 'Upcoming Projects Roadmap',
      organization: 'GitHub (@KhalkidanAK)',
      location: 'Open Source',
      period: 'Planned / In Progress',
      type: 'experience',
      description: 'Planned projects listed in the @KhalkidanAK GitHub profile README.',
      highlights: [
        'Information Management System',
        'Full-Stack Web Application',
        'Data Analysis & Visualization',
        'Coursework & Labs Archive',
      ],
    },
  ],
  messages: [],
};
