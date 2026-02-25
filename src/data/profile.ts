// ================================================================
//  📋 PORTFOLIO PROFILE — SINGLE SOURCE OF TRUTH
//
//  This file mirrors your LinkedIn profile.
//  Update any section here and your entire portfolio updates too.
//
//  Sections:
//    1. Personal Info & Social Links
//    2. Hero Roles (typing animation)
//    3. About (bio, stats, highlights)
//    4. Work Experience
//    5. Skills
//    6. Education
//    7. Certifications
//    8. Projects (manual fallback if GitHub is unavailable)
//    9. Core Strengths
//   10. Languages
//   11. Volunteering
// ================================================================

export const profile = {

    // ── 1. Personal Info ─────────────────────────────────────────
    name: 'Sivanth M',
    tagline: 'Information Science Engineer',
    location: 'Bangalore, India',
    email: 'sivanthm3@gmail.com',
    gmailLink: 'https://mail.google.com/mail/?view=cm&fs=1&to=sivanthm3@gmail.com&su=Hello%20from%20your%20Portfolio',
    phone: '',            // e.g. '+91 9876543210'
    website: '',          // e.g. 'https://sivanthm.dev'
    resumeLink: '/Sivanth_M_Resume.pdf',

    // ── Social Links (update these when your LinkedIn changes) ──
    social: {
        github: 'https://github.com/Sivanthsiv',
        linkedin: 'https://www.linkedin.com/in/sivanthm',
        twitter: '',        // e.g. 'https://twitter.com/yourhandle'
        instagram: '',
    },

    // ── 2. Hero Typing Roles ─────────────────────────────────────
    roles: [
        'Java Developer',
        'Python Programmer',
        'React Developer',
        'Full Stack Engineer',
    ],

    // ── 3. About ─────────────────────────────────────────────────
    bio: [
        "I'm an Information Science Engineering student at Maharaja Institute of Technology, Mysore, with a deep passion for creating innovative and scalable software solutions.",
        'My journey in software development has equipped me with strong problem-solving abilities and a commitment to writing clean, efficient code. I thrive in collaborative environments and am always eager to learn new technologies and best practices.',
        'With a solid foundation in full-stack development and a certification in Web Application Security Testing, I bring both technical expertise and security consciousness to every project.',
    ],

    stats: [
        { value: '2027', label: 'Expected Graduation' },
        { value: '2', label: 'Internships' },
        { value: '10+', label: 'Technologies' },
    ],

    highlights: [
        {
            icon: 'Code2',
            title: 'Problem Solver',
            description: 'Strong analytical skills with a passion for tackling complex technical challenges',
        },
        {
            icon: 'Lightbulb',
            title: 'Quick Learner',
            description: 'Rapidly adapt to new technologies and development methodologies',
        },
        {
            icon: 'Rocket',
            title: 'Scalable Solutions',
            description: 'Focus on building efficient, maintainable, and production-ready applications',
        },
        {
            icon: 'Shield',
            title: 'Security Aware',
            description: 'Certified in Web Application Security Testing with strong security principles',
        },
    ],

    // ── 4. Work Experience ───────────────────────────────────────
    // Add internships, part-time jobs, freelance work here.
    experience: [
        {
            role: 'Web Developer Intern',
            company: 'Rasient Technohub Private Limited',
            location: 'Gurugram, Haryana, India · Remote',
            duration: 'Feb 2026 - Present',
            current: true,
            description: [
                'Building NeuroHire — an AI-powered recruitment platform that automates the end-to-end candidate selection process, enabling HR managers to replace manual hiring workflows with intelligent AI-driven evaluation',
                'Developing the full-stack web application using React.js for a dynamic, responsive frontend and MySQL for structured candidate data management and query optimization',
                'Implementing AI-driven features that replicate real-world hiring stages — resume screening, candidate scoring, interview shortlisting, and automated decision-making — reducing time-to-hire significantly',
                'Designing scalable UI components and dashboards for HR managers to track, filter, and evaluate candidates through an intuitive, data-driven interface',
                'Collaborating in a remote agile team using Vibe Coding & Rapid Prototyping methodologies to deliver production-ready features iteratively',
            ],
            skills: ['React.js', 'MySQL', 'JavaScript', 'HTML', 'CSS', 'AI Integration', 'Agile', 'Rapid Prototyping'],
        },
        {
            role: 'Generative AI Intern',
            company: 'Prodigy InfoTech',
            location: 'Remote',
            duration: 'Feb 2026 - Mar 2026',
            current: false,
            description: [
                'Task 1: Fine-tuned GPT-2 (OpenAI transformer model) on a custom dataset to generate coherent, contextually relevant text — implemented full ML pipeline including data preprocessing, tokenization, fine-tuning and evaluation using HuggingFace Transformers',
                'Task 2: Built an AI image generation pipeline using pre-trained models (DALL-E Mini & Stable Diffusion) to synthesize high-quality images from natural language text prompts',
                'Task 3: Implemented a Text Generation algorithm using Markov Chains — built a statistical model predicting character/word probability based on prior context for coherent text generation',
                'Task 4: Implemented an Image-to-Image Translation model using pix2pix — a Conditional Generative Adversarial Network (cGAN) — enabling paired image transformation across visual domains',
                'Task 5: Applied Neural Style Transfer to blend the artistic style of famous paintings onto content images using deep neural networks, combining content and style representations via CNN feature extraction',
                'Applied Prompt Engineering techniques across all tasks to optimize inputs to LLMs and generative models for maximum accuracy and relevance',
                'Strengthened understanding of AI architectures including transformers, diffusion models, GANs, CNNs, and probabilistic text generation through hands-on project execution',
            ],
            skills: ['Python', 'GPT-2', 'HuggingFace Transformers', 'DALL-E Mini', 'Stable Diffusion', 'Markov Chains', 'cGAN', 'pix2pix', 'Neural Style Transfer', 'CNN', 'Prompt Engineering', 'NLP', 'Generative AI'],
        },
    ] as {
        role: string;
        company: string;
        location: string;
        duration: string;
        current: boolean;
        description: string[];
        skills: string[];
    }[],

    // ── 5. Skills ────────────────────────────────────────────────
    skills: [
        {
            title: 'Programming Languages',
            icon: 'Code',
            items: ['Java', 'Python', 'C', 'C++'],
            color: 'from-blue-500 to-cyan-500',
        },
        {
            title: 'Web Technologies',
            icon: 'Globe',
            items: ['HTML', 'CSS', 'JavaScript'],
            color: 'from-violet-500 to-purple-500',
        },
        {
            title: 'Databases',
            icon: 'Database',
            items: ['MySQL', 'MongoDB'],
            color: 'from-green-500 to-emerald-500',
        },
        {
            title: 'Tools & Platforms',
            icon: 'Wrench',
            items: ['VS Code', 'Git', 'BlueJ'],
            color: 'from-orange-500 to-red-500',
        },
    ],

    // ── 6. Education ─────────────────────────────────────────────
    education: [
        {
            degree: 'B.E. in Information Science and Engineering',
            institution: 'Maharaja Institute of Technology, Mysore',
            location: 'Mysore, India',
            duration: '2023 - 2027',
            score: 'CGPA: 6.7',
            description:
                'Specializing in software development, data structures, algorithms, and full-stack technologies',
        },
        {
            degree: 'Pre-University College (PUC)',
            institution: 'Pre-University College',
            location: 'India',
            duration: '2021 - 2023',
            score: 'Percentage: 85%',
            description:
                'Focused on Science stream with strong foundation in Mathematics and Computer Science',
        },
        {
            degree: 'Secondary School (SSLC)',
            institution: 'Secondary School',
            location: 'India',
            duration: '2020 - 2021',
            score: 'Percentage: 92%',
            description: 'Completed secondary education with excellent academic performance',
        },
    ],

    // ── 7. Certifications ────────────────────────────────────────
    // Add every certification from LinkedIn here.
    certifications: [
        {
            title: 'Web Application Security Testing with Google Hacking',
            issuer: 'Coursera',
            date: '2024',
            credentialLink: 'https://coursera.org',
            description:
                'Comprehensive course on identifying and mitigating web application security vulnerabilities',
        },
        // Add more:
        // {
        //   title: 'React - The Complete Guide',
        //   issuer: 'Udemy',
        //   date: '2025',
        //   credentialLink: 'https://udemy.com/certificate/...',
        //   description: 'In-depth React.js including hooks, Redux, and Next.js',
        // },
    ],

    // ── 8. Featured Projects (manual list) ──────────────────────
    // These are always pinned at the TOP of the Projects section.
    // The site also auto-fetches your GitHub repos below these.
    featuredProjects: [
        {
            title: 'NeuroHire',
            description: 'An AI-powered recruitment platform that automates the end-to-end candidate selection process. Built for HR managers and hiring teams, NeuroHire replicates real-world hiring stages — resume screening, candidate scoring, interview shortlisting, and automated decision-making — replacing manual workflows with intelligent AI evaluation.',
            techStack: ['React.js', 'MySQL', 'JavaScript', 'AI Integration', 'CSS'],
            githubLink: 'https://github.com/Sivanthsiv',   // 🔁 Update when repo goes public
            liveLink: '',                                   // 🔁 Update when deployed
        },
        {
            title: 'EasyKitchen',
            description: 'A food e-commerce startup that sells ready-to-cook and instant products — dishes prepared effortlessly within 10–15 minutes. Product range includes instant meal kits, masala items, chutney powders, and more. Built and deployed as a real-world startup with end-to-end e-commerce functionality.',
            techStack: ['React.js', 'JavaScript', 'HTML', 'CSS', 'Vercel'],
            githubLink: 'https://github.com/Sivanthsiv',   // 🔁 Update with actual repo link
            liveLink: 'https://easykitchen.vercel.app/',
        },
    ] as {
        title: string;
        description: string;
        techStack: string[];
        githubLink: string;
        liveLink: string;
    }[],

    // ── 9. Core Strengths ────────────────────────────────────────
    strengths: [
        {
            icon: 'Brain',
            title: 'Strong Problem-Solving',
            description:
                'Analytical mindset with ability to break down complex problems into manageable solutions',
        },
        {
            icon: 'Zap',
            title: 'Quick Learner',
            description: 'Rapidly adapt to new technologies, frameworks, and development methodologies',
        },
        {
            icon: 'Target',
            title: 'Highly Adaptable',
            description: 'Thrive in dynamic environments and quickly adjust to changing requirements',
        },
        {
            icon: 'TrendingUp',
            title: 'Scalable Systems',
            description:
                'Passionate about building efficient, maintainable, and production-ready applications',
        },
    ],

    // ── 10. Languages ────────────────────────────────────────────
    languages: [
        { name: 'English', proficiency: 'Professional Working Proficiency' },
        { name: 'Kannada', proficiency: 'Native or Bilingual Proficiency' },
        { name: 'Hindi', proficiency: 'Elementary Proficiency' },
        // Add more languages as needed
    ],

    // ── 11. Volunteering ─────────────────────────────────────────
    volunteering: [
        // {
        //   role: 'Event Coordinator',
        //   organization: 'College Tech Fest',
        //   duration: 'Jan 2024',
        //   description: 'Coordinated technical events and workshops for 500+ students',
        // },
    ] as {
        role: string;
        organization: string;
        duration: string;
        description: string;
    }[],
};
