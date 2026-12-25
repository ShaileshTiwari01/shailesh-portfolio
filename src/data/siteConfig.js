/**
 * Central feature flags & navigation config.
 * Optional sections stay hidden until Shailesh provides real, approved content
 * (zero fabricated testimonials, awards, pricing plans, or blog posts).
 */
export const siteConfig = {
  brandName: 'Shailesh Tiwari',
  brandMonogram: 'ST',
  brandRole: 'Product Builder & Strategist',
  resumeApproved: true,
  resumeUrl: '/assets/resume/Shailesh-Tiwari-Resume.pdf',
  contactFormEndpoint: '', // Optional Web3Forms / Formspree URL

  features: {
    focusAreas: true, // Adapted from reference Services section
    achievements: true, // Enabled with verified UNSW & E-Cell VNIT certificates
    testimonials: false, // Enable only when real recommendations are supplied
    writing: true, // Approved: The Marketing Playbook & content initiatives
    pricing: false, // Permanently hidden per Shailesh's decision
  },

  navItems: [
    { id: 'home', label: 'Home', icon: 'Home' },
    { id: 'about', label: 'About Me', icon: 'User' },
    { id: 'focus', label: 'How I Build', icon: 'Layers', flag: 'focusAreas' },
    { id: 'portfolio', label: 'Projects', icon: 'Briefcase' },
    { id: 'experience', label: 'Experience', icon: 'Compass' },
    { id: 'education', label: 'Education', icon: 'GraduationCap' },
    { id: 'skills', label: 'Skills', icon: 'Sparkles' },
    { id: 'writing', label: 'Writing', icon: 'BookOpen', flag: 'writing' },
    { id: 'achievements', label: 'Achievements', icon: 'Award', flag: 'achievements' },
    { id: 'contact', label: 'Contact', icon: 'Mail' },
  ],
};
