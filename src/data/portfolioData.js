/**
 * Portfolio content mirroring docs/PORTFOLIO_CONTENT.md.
 * Strict anti-fabrication rule: pending dates, URLs, stats, and assets remain
 * explicitly marked pending until Shailesh approves exact details.
 */

export const heroData = {
  greeting: 'Hi there!',
  headline:
    'Building Products. Product Management. Turning Product ideas into reality.',
  headlinePending: false,
  positioning:
    'Product Management  |  Product Building  |  AI Products  |  Growth & Strategy  |  Entrepreneurship',
  intro:
    "I'm a product-focused builder passionate about turning ideas into meaningful products. I enjoy exploring user problems, understanding markets, experimenting with AI, and combining product thinking with business strategy to create impactful solutions.",
  introPending: false,
  profileImage: '/assets/profile/shailesh-tiwari.jpg',
  typingPhrases: [
    'HI THERE!',
    "I'M SHAILESH TIWARI",
    'PRODUCT BUILDER & STRATEGIST',
    'EXPLORING IDEAS, BUILDING PRODUCTS',
  ],
  backgroundSlides: [
    { src: '/assets/hero/bg-slide-1.jpg', alt: 'Minimal architectural slate backdrop' },
    { src: '/assets/hero/bg-slide-2.jpg', alt: 'Soft frosted glass ribbon backdrop' },
    { src: '/assets/hero/bg-slide-3.jpg', alt: 'Warm plaster geometric backdrop' },
    { src: '/assets/hero/bg-slide-4.jpg', alt: 'Graphite topographic mesh backdrop' },
  ],
};

export const aboutData = {
  displayName: 'Shailesh Tiwari',
  subtitle: 'B.Tech, VNIT Nagpur',
  bioLead:
    "I'm a product-focused builder passionate about turning ideas into meaningful products.",
  bioParagraphs: [
    'I enjoy understanding user problems, exploring markets, developing product strategies and leveraging modern technology to bring ideas to life.',
    'My interests lie at the intersection of product management, entrepreneurship, AI, marketing and business strategy. I enjoy taking ownership, working with people, exploring opportunities and transforming ideas into actionable solutions.',
    'I believe in learning by building, staying curious, taking initiative and creating things that solve real problems. My long-term ambition is to build impactful products and ventures while continuously growing as a product thinker and entrepreneur.',
  ],
  bioPending: false,
  highlights: [
    { value: 'VNIT Nagpur', label: 'B.Tech — Metallurgical & Materials Engg.' },
    {
      value: 'Product Building & Strategy',
      label: 'User Problems, AI Exploration & Execution',
    },
    {
      value: 'Leadership & Growth',
      label: 'UNSW · E-Cell VNIT · Hult Prize VNIT',
    },
  ],
  details: [
    { label: 'Name', value: 'Shailesh Tiwari', pending: false },
    { label: 'Institution', value: 'VNIT Nagpur (2024–2028)', pending: false },
    { label: 'Focus', value: 'Product, AI, Growth & Strategy', pending: false },
    { label: 'Location', value: 'Nagpur, Maharashtra, India', pending: false },
    { label: 'Languages', value: 'English, Hindi', pending: false },
    {
      label: 'Availability',
      value: 'Open to PM Internships, Full-Time Roles & Projects',
      pending: false,
    },
  ],
};

export const focusAreasData = [
  {
    title: 'Product Strategy & Discovery',
    icon: 'Target',
    description:
      'Understanding user pain points, mapping market opportunities, prioritizing roadmaps, and framing clear product decisions.',
  },
  {
    title: 'AI Product Building',
    icon: 'Sparkles',
    description:
      'Turning practical AI workflows into usable prototypes and products using modern AI tools and no-code/low-code stacks.',
  },
  {
    title: 'Growth & Partnerships',
    icon: 'TrendingUp',
    description:
      'Building distribution loops, strategic collaborations, and community momentum informed by campus and startup leadership.',
  },
  {
    title: 'Marketing, Brand & Content',
    icon: 'Megaphone',
    description:
      'Translating product value into clear positioning, practical marketing frameworks, and editorial content systems.',
  },
  {
    title: 'Zero-to-One Execution',
    icon: 'Rocket',
    description:
      'Moving quickly from rough concept to structured experiment — learning by shipping, testing, and iterating.',
  },
];

export const projectCategories = [
  'Show All',
  'AI Products',
  'Case Study',
  'Mobile App',
  'Media & Content',
];

export const projectsData = [
  {
    id: 'ai-ats-resume-scanner',
    title: 'AI ATS Resume Scanner',
    category: 'AI Products',
    ratio: 'landscape',
    accentBg: 'linear-gradient(135deg, #dff8ed 0%, #bce70c 140%)',
    shortDesc:
      'AI-powered resume analysis app featuring PDF resume upload, job description matching, ATS scoring, missing skills, keyword gaps, weaknesses, and actionable improvement suggestions.',
    status: 'Live (deployed on Vercel)',
    problem:
      'Students and job seekers need fast, clear feedback on how well their resume matches a target job description — covering ATS score, missing skills, keyword gaps, and formatting weaknesses.',
    contribution:
      'Owned the end-to-end product lifecycle from problem identification and product design to Gemini API integration, testing, deployment, and launch.',
    process:
      'Resume PDF upload → Job description analysis → Gemini API evaluation → ATS score, gaps & improvement suggestions.',
    tools: ['Gemini API (Gemini 3.1 Flash Lite)', 'GitHub', 'Vercel'],
    outcomes:
      'Key learnings: working with AI APIs, prompt engineering, handling model response issues, integrating AI into a practical product, and deploying an AI-powered application.',
    liveUrl: 'https://ats-resume-scanner-lilac.vercel.app/',
    liveUrlLabel: 'Open Live App',
    repoUrl: '',
    screenshot: '/assets/projects/ats-resume-scanner.jpg',
  },
  {
    id: 'flipkart-app-teardown',
    title: 'Flipkart Mobile App — Product Teardown',
    category: 'Case Study',
    ratio: 'landscape',
    accentBg: 'linear-gradient(135deg, #fff6d6 0%, #ffd24d 120%)',
    shortDesc:
      'Independent product teardown and analytical case study of the Flipkart mobile app (not affiliated with or developed by Flipkart), focused on user experience, product flows, feature analysis, and improvement opportunities.',
    status: 'Completed Case Study',
    problem:
      'Independent analytical exercise examining user experience friction points, product flows, and potential feature improvements across the mobile shopping journey.',
    contribution:
      'Conducted the end-to-end product teardown covering user personas, customer journey, UX friction points, feature analysis, and proposed UI & instant add-to-cart improvements.',
    process:
      'User persona & flow analysis → UX friction mapping → Feature critique → Product improvement opportunities.',
    tools: ['Product Teardown', 'UX & Flow Analysis', 'Case Study Deck'],
    outcomes:
      'Documented product analysis and improvement recommendations in a shareable presentation (view and download below).',
    liveUrl: 'https://drive.google.com/file/d/1854Sh2MZlp3dehmJn2rNM6NbzOXusezv/view?usp=sharing',
    liveUrlLabel: 'View / Download Case Study',
    repoUrl: '',
    screenshot: '/assets/projects/flipkart-teardown.jpg',
  },
  {
    id: 'birdverse',
    title: 'BirdVerse',
    category: 'Mobile App',
    ratio: 'square',
    accentBg: 'linear-gradient(135deg, #e5f3ff 0%, #c8ddff 100%)',
    shortDesc:
      'Mobile application project currently in development. Full purpose, features, audience, and screenshots will be added once shared.',
    status: 'In Development',
    problem: 'Details to be added as development progresses.',
    contribution: 'Details to be added as development progresses.',
    process: 'In development — details pending.',
    tools: ['In Development'],
    outcomes: 'Currently in development — details and previews will be published as milestones are reached.',
    liveUrl: '',
    repoUrl: '',
    screenshot: '',
  },
  {
    id: 'the-indian-junction',
    title: 'The Indian Junction',
    category: 'Media & Content',
    ratio: 'landscape',
    accentBg: 'linear-gradient(135deg, #fff5d6 0%, #ffdb59 140%)',
    shortDesc:
      'Automated Instagram news publishing platform in development — focused on news discovery, source verification, content generation, editorial governance, and publishing automation.',
    status: 'In Development',
    problem:
      'Exploring structured, verifiable, AI-assisted workflows for discovering, verifying, drafting, and managing news content for Instagram.',
    contribution:
      'Designing and building the automated editorial concept and AI-assisted publishing workflow under @the.indian.junction.',
    process:
      'Focus areas: news discovery, source verification, content generation, editorial governance, and publishing automation (currently in development).',
    tools: [
      'Antigravity',
      'Gemini API',
      'RSS / Official News Sources',
      'AI-Assisted Content Workflows',
    ],
    outcomes:
      'Currently in development — verified workflows and brand creatives will be shared once ready.',
    liveUrl: 'https://www.instagram.com/the.indian.junction/',
    liveUrlLabel: 'Instagram (@the.indian.junction)',
    repoUrl: '',
    screenshot: '',
  },
];

export const experienceData = [
  {
    role: 'Head of Product',
    organization: 'E-Cell VNIT Nagpur',
    duration: 'May 2026 – Present',
    description:
      'Leading the Product vertical by designing and executing initiatives to promote Product Management through workshops, competitions, and hands-on learning programs. Driving the in-house product development program by mentoring managers, coordinating cross-functional teams, and overseeing product strategy from ideation to execution.',
    pending: false,
  },
  {
    role: 'Campus Director',
    organization: 'Hult Prize Foundation (VNIT Nagpur)',
    duration: 'July 2026 – Present',
    description:
      'Leading campus-wide outreach and awareness initiatives for the Hult Prize, promoting participation in global entrepreneurship competitions. Organizing and managing end-to-end execution of on-campus Hult Prize events.',
    pending: false,
  },
  {
    role: 'Introduction to Entrepreneurship (ITE) Course Mentor',
    organization: 'VNIT Nagpur',
    duration: 'May 2026 – Present',
    description:
      'Guiding student startup teams in identifying business challenges, evaluating solutions, validating ideas, refining business strategies, and improving execution through structured mentoring sessions.',
    pending: false,
  },
  {
    role: 'Research Intern',
    organization: 'Marketing AI Lab, UNSW Business School (Sydney, Australia)',
    duration: '14 Oct 2025 – 22 Jan 2026',
    description:
      'Supported applied AI and marketing research across culturally diverse markets. Conducted secondary research, web data extraction, dataset curation, and content analysis representing geographies, cultures, cuisines, environments, and city-level reports, translating findings into actionable business insights with an international research team.',
    certificateUrl: '/assets/certificates/unsw-research-intern-confirmation.pdf',
    certificateLabel: 'View Confirmation Letter',
    pending: false,
  },
  {
    role: 'Growth & Partnerships Manager',
    organization: 'E-Cell VNIT Nagpur',
    duration: 'August 2025 – March 2026',
    description:
      'Led strategic outreach and partnership initiatives to grow engagement across entrepreneurship programs and campus events. Managed stakeholder communication, event planning, operational execution, and targeted marketing efforts.',
    certificateUrl: '/assets/certificates/ecell-vnit-manager-certificate-2025-26.pdf',
    certificateLabel: 'View Appreciation Certificate',
    pending: false,
  },
];

export const educationData = [
  {
    degree: 'B.Tech in Metallurgical and Materials Engineering',
    institution: 'Visvesvaraya National Institute of Technology (VNIT), Nagpur',
    duration: '2024 – 2028',
    description:
      'Active across product management, entrepreneurship, and campus leadership — Head of Product at E-Cell VNIT, Campus Director at Hult Prize VNIT, ITE Course Mentor, and department Cricket representative.',
    pending: false,
  },
  {
    degree: 'Class XII (Science)',
    institution: 'P.K.B.D International Inter College · U.P. Board',
    duration: '2023 · 82.4%',
    description: 'Higher secondary education in Science stream.',
    pending: false,
  },
  {
    degree: 'Class X (General)',
    institution: 'Ishan Public School · CBSE',
    duration: '2021 · 86.4%',
    description: 'Secondary school foundation.',
    pending: false,
  },
];

export const skillsData = {
  categories: [
    {
      name: 'Product Management',
      accent: 'var(--accent-mint)',
      items: [
        'Product Strategy',
        'Product Management',
        'User Research',
        'Market Research',
        'Product Development',
        'Product Thinking',
        'Product Roadmapping',
      ],
    },
    {
      name: 'Business & Strategy',
      accent: 'var(--accent-yellow)',
      items: [
        'Business Strategy',
        'Entrepreneurship',
        'Growth Strategy',
        'Partnerships',
        'Strategic Planning',
      ],
    },
    {
      name: 'Marketing',
      accent: 'var(--accent-pink)',
      items: [
        'Marketing Strategy',
        'Branding',
        'Content Strategy',
        'Social Media',
        'Go-to-Market Strategy',
      ],
    },
    {
      name: 'Technology & AI',
      accent: 'var(--accent-purple)',
      items: [
        'AI Product Building',
        'AI Tools',
        'No-code & Low-code',
        'Firebase',
        'Replit',
        'Bubble.io',
        'Gemini API',
      ],
    },
  ],
  tools: [
    { name: 'Canva', color: '#ff61f6', bg: 'var(--accent-magenta-soft)' },
    { name: 'Notion', color: '#31a8ff', bg: 'var(--accent-blue-soft)' },
    { name: 'Google Workspace', color: '#c48f00', bg: 'var(--accent-yellow-soft)' },
    { name: 'GitHub', color: '#5f6368', bg: 'var(--primary-color)' },
    { name: 'Vercel', color: '#00a87e', bg: 'var(--accent-mint-soft)' },
    { name: 'Antigravity', color: '#6f39fd', bg: 'var(--accent-purple-soft)' },
    { name: 'Figma', color: '#d94877', bg: 'var(--accent-pink-soft)' },
  ],
};

export const writingData = [
  {
    id: 'the-marketing-playbook',
    title: 'The Marketing Playbook',
    format: '50-Episode Educational Series Vision',
    status: 'In Development',
    description:
      'A planned 50-episode beginner-to-practical marketing education series breaking down core marketing concepts through real-world company and brand examples. Currently in development.',
    url: '',
    urlLabel: '',
    pending: false,
  },
  {
    id: 'the-indian-junction-editorial',
    title: 'The Indian Junction',
    format: 'Automated News Platform (@the.indian.junction)',
    status: 'In Development',
    description:
      'AI-assisted Instagram news publishing initiative focused on news discovery, source verification, content generation, editorial governance, and publishing automation.',
    url: 'https://www.instagram.com/the.indian.junction/',
    urlLabel: 'Visit @the.indian.junction',
    pending: false,
  },
];

export const achievementsData = [
  {
    year: '2025 – 2026',
    title: 'UNSW Research Internship Completion',
    subtitle: 'Marketing AI Lab · UNSW Business School, Sydney',
    detail:
      'Official confirmation letter issued 6 May 2026 by Junbum Kwon, Ph.D., recognizing Shailesh’s contribution to applied AI and culturally diverse marketing research (14 Oct 2025 – 22 Jan 2026).',
    url: '/assets/certificates/unsw-research-intern-confirmation.pdf',
    urlLabel: 'View / Download Letter',
  },
  {
    year: '2025 – 2026',
    title: 'Certificate of Appreciation — Manager',
    subtitle: 'The Entrepreneurship Cell, VNIT Nagpur',
    detail:
      'Recognized for excellent performance, dedication, and efforts as a Manager of E-Cell VNIT Nagpur for 2025–26. Signed by the President, Vice-President, and Professor in Charge.',
    url: '/assets/certificates/ecell-vnit-manager-certificate-2025-26.pdf',
    urlLabel: 'View / Download Certificate',
  },
];

export const contactData = {
  heading: 'Have an interesting idea or opportunity? Let’s connect.',
  subtitle:
    'Open to product discussions, collaborations, leadership initiatives, and meaningful opportunities. Send a message below to reach me directly on WhatsApp.',
  email: 'shailesh9565824542@gmail.com',
  phone: '+91 9792509438',
  phoneHref: '+919792509438',
  whatsappNumber: '919792509438',
  location: 'Nagpur, Maharashtra, India',
  preferredMethod: 'WhatsApp / Phone, Email or LinkedIn',
  socials: [
    {
      key: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/shailesh-tiwari-607190314',
      icon: 'Linkedin',
    },
    {
      key: 'instagram',
      label: 'Instagram (@shailesh___tiwari)',
      url: 'https://www.instagram.com/shailesh___tiwari/',
      icon: 'Instagram',
    },
  ],
};
