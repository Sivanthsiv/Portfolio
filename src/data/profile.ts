type ExperienceItem = {
  role: string;
  company: string;
  location: string;
  duration: string;
  current: boolean;
  description: string[];
  skills: string[];
};

type SkillCategory = {
  title: string;
  icon: string;
  items: string[];
  color: string;
};

type EducationItem = {
  degree: string;
  institution: string;
  location: string;
  duration: string;
  score: string;
  description: string;
};

type FeaturedProject = {
  title: string;
  description: string;
  techStack: string[];
  githubLink: string;
  liveLink: string;
};

type CertificationItem = {
  title: string;
  issuer: string;
  date: string;
  credentialLink: string;
  description: string;
};

type StrengthItem = {
  icon: string;
  title: string;
  description: string;
};

export const profile = {
  name: 'Sivanth M',
  tagline: 'Information Science and Engineering Undergraduate',
  location: 'Bengaluru, Karnataka, India',
  email: 'sivanthm3@gmail.com',
  gmailLink:
    'https://mail.google.com/mail/?view=cm&fs=1&to=sivanthm3@gmail.com&su=Hello%20from%20your%20Portfolio',
  phone: '+91 8722641378',
  phoneLink: 'tel:+918722641378',
  website: 'https://sivanthportfolio.onrender.com',
  resumeLink: '/Sivanth_M_Resume.pdf',
  heroBlurb:
    'Full stack and Python developer building production-ready web apps, REST APIs, and AI-assisted software solutions through internships and hands-on projects.',
  footerTagline: 'Building practical software that solves real-world problems.',

  social: {
    github: 'https://github.com/Sivanthsiv',
    linkedin: 'https://www.linkedin.com/in/sivanthm',
    twitter: '',
    instagram: '',
  },

  roles: [
    'Full Stack Developer',
    'Python Developer',
    'React.js Builder',
    'Generative AI Explorer',
  ],

  bio: [
    'Information Science and Engineering undergraduate with hands-on experience in Full Stack Development, Python Development, and Generative AI applications.',
    'I have worked on production-ready web applications, REST APIs, AI-powered recruitment systems, and cloud-hosted platforms through internships and personal projects.',
    'My core stack includes React.js, Python, JavaScript, Node.js, MySQL, and MongoDB, and I enjoy using software engineering to solve practical business problems.',
  ],

  stats: [
    { value: '7.35', label: 'Current CGPA' },
    { value: '3', label: 'Internships' },
    { value: '3', label: 'Featured Projects' },
  ],

  highlights: [
    {
      icon: 'Code2',
      title: 'Full Stack Delivery',
      description: 'Comfortable shipping frontend, backend, API, and deployment work end to end.',
    },
    {
      icon: 'Lightbulb',
      title: 'AI-Driven Building',
      description: 'Interested in applying Generative AI and prompt engineering to useful products.',
    },
    {
      icon: 'Rocket',
      title: 'Production Mindset',
      description: 'Focus on scalable, maintainable, and user-friendly applications that work in practice.',
    },
    {
      icon: 'Shield',
      title: 'Reliable Execution',
      description: 'Used to testing APIs, debugging issues, and iterating quickly in team environments.',
    },
  ],

  experience: [
    {
      role: 'Python Developer Intern',
      company: 'Labmentix',
      location: 'Remote',
      duration: 'March 2026 - Present',
      current: true,
      description: [
        'Developing Python-based applications and automation solutions.',
        'Writing, testing, and debugging Python programs.',
        'Collaborating on software development tasks and project implementations.',
      ],
      skills: ['Python', 'Automation', 'Debugging', 'Testing'],
    },
    {
      role: 'Full Stack Developer Intern',
      company: 'Rasient Technohub Pvt. Ltd.',
      location: 'Remote',
      duration: 'February 2026 - April 2026',
      current: false,
      description: [
        'Developed APIs for the NeuroHire recruitment platform.',
        'Performed API testing and validation using Postman.',
        'Developed frontend modules for ValleyPeak using React.js.',
        'Worked with Git-based development workflows and team collaboration.',
      ],
      skills: ['React.js', 'JavaScript', 'REST APIs', 'Postman', 'Git'],
    },
    {
      role: 'Generative AI Intern',
      company: 'Prodigy InfoTech',
      location: 'Remote',
      duration: 'February 2026 - March 2026',
      current: false,
      description: [
        'Developed projects involving Generative AI and Large Language Models.',
        'Applied prompt engineering techniques for AI-powered applications.',
        'Explored practical AI-assisted software development workflows.',
      ],
      skills: ['Python', 'Generative AI', 'Prompt Engineering', 'LLMs'],
    },
  ] as ExperienceItem[],

  skills: [
    {
      title: 'Programming Languages',
      icon: 'Code',
      items: ['Java', 'Python', 'JavaScript', 'C'],
      color: 'from-sky-500 to-cyan-500',
    },
    {
      title: 'Frontend',
      icon: 'Globe',
      items: ['React.js', 'HTML5', 'CSS3', 'Responsive Web Design'],
      color: 'from-indigo-500 to-violet-500',
    },
    {
      title: 'Backend',
      icon: 'Server',
      items: ['Node.js', 'Express.js', 'REST API Development'],
      color: 'from-emerald-500 to-green-500',
    },
    {
      title: 'Databases',
      icon: 'Database',
      items: ['MySQL', 'MongoDB Atlas'],
      color: 'from-teal-500 to-emerald-500',
    },
    {
      title: 'Tools & Platforms',
      icon: 'Wrench',
      items: ['Git', 'GitHub', 'Postman', 'Vercel', 'VS Code'],
      color: 'from-amber-500 to-orange-500',
    },
    {
      title: 'AI & Emerging Tech',
      icon: 'Sparkles',
      items: [
        'Generative AI',
        'Prompt Engineering',
        'AI-Assisted Development',
        'API Integration',
      ],
      color: 'from-fuchsia-500 to-pink-500',
    },
  ] as SkillCategory[],

  education: [
    {
      degree: 'Bachelor of Engineering (B.E.) - Information Science and Engineering',
      institution: 'Maharaja Institute of Technology Mysore',
      location: 'Mysore, Karnataka, India',
      duration: 'Expected Graduation: 2027',
      score: 'CGPA: 7.35/10',
      description:
        'Coursework and project experience centered on software engineering, full stack development, and practical problem solving.',
    },
  ] as EducationItem[],

  certifications: [] as CertificationItem[],

  featuredProjects: [
    {
      title: 'NeuroHire - AI Recruitment Platform',
      description:
        'Developed APIs for resume screening and job-description matching, helping automate candidate evaluation workflows for recruitment use cases.',
      techStack: ['Python', 'REST APIs', 'Postman'],
      githubLink: 'https://github.com/Sivanthsiv/matchingapi',
      liveLink: '',
    },
    {
      title: 'ValleyPeak - Business Management Platform',
      description:
        'Built responsive frontend interfaces and reusable React components, then integrated the modules with backend services for maintainable delivery.',
      techStack: ['React.js', 'JavaScript', 'HTML', 'CSS'],
      githubLink: 'https://github.com/Sivanthsiv/valley-peak-frontend-main',
      liveLink: '',
    },
    {
      title: 'EasyKitchen - Full Stack Food Ordering Platform',
      description:
        'Designed and developed a full-stack food ordering platform with MongoDB Atlas and production deployment on a custom domain.',
      techStack: ['React.js', 'Node.js', 'MongoDB Atlas', 'Vercel'],
      githubLink: 'https://github.com/Sivanthsiv/EasyKitchen',
      liveLink: 'https://easykitchen.co.in',
    },
  ] as FeaturedProject[],

  strengths: [
    {
      icon: 'Brain',
      title: 'Problem Solving',
      description: 'Break complex problems into practical engineering steps and deliver workable solutions.',
    },
    {
      icon: 'MessageSquare',
      title: 'Communication',
      description: 'Explain ideas clearly, document work, and stay aligned with teammates and stakeholders.',
    },
    {
      icon: 'Users',
      title: 'Team Collaboration',
      description: 'Comfortable working in shared codebases, internship teams, and Git-based workflows.',
    },
    {
      icon: 'RefreshCw',
      title: 'Adaptability',
      description: 'Adjust quickly to new tools, requirements, and technologies across web and AI work.',
    },
    {
      icon: 'BookOpen',
      title: 'Continuous Learning',
      description: 'Consistently explore new frameworks, APIs, and engineering practices to improve delivery.',
    },
    {
      icon: 'Clock3',
      title: 'Time Management',
      description: 'Balance academic work, internships, and project execution with a steady delivery rhythm.',
    },
  ] as StrengthItem[],

  languages: [
    { name: 'English', proficiency: 'Professional proficiency' },
    { name: 'Kannada', proficiency: 'Native proficiency' },
  ],

  careerObjective:
    'Motivated Information Science and Engineering student seeking an internship opportunity to apply and enhance my skills in Full Stack Development, Python Programming, and emerging technologies. Eager to contribute to real-world projects, gain industry experience, and build a strong foundation for a successful career in software engineering.',

  objectiveFocus: [
    'Full Stack Development',
    'Python Programming',
    'Emerging Technologies',
  ],

  volunteering: [] as {
    role: string;
    organization: string;
    duration: string;
    description: string;
  }[],
};
