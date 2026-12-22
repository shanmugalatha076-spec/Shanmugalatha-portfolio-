export type SkillGroupType = 'technical' | 'tools' | 'soft';

export interface SkillCategory {
  id: string;
  title: string;
  group: SkillGroupType;
  iconName: 'code' | 'layout' | 'layers' | 'database' | 'wrench' | 'cpu' | 'sparkles' | 'users';
  items: string[];
}

export interface EducationEntry {
  id: string;
  level: string;
  degree: string;
  department?: string;
  institution: string;
  location: string;
  period: string;
  details: string;
  scoreLabel: string;
  scoreValue: string;
}

export interface TrainingItem {
  title: string;
  status: string;
  category: 'Training' | 'Hackathon';
  detail?: string;
}

export interface SocialLinks {
  linkedin: string;
  github: string;
}

export const PORTFOLIO_PROFILE = {
  name: 'SHANMUGALATHA.M',
  roleHeadline: 'An Aspiring Web Developer and Second-Year Computer Science and Engineering Student.',
  heroDescription:
    'I am passionate about learning new technologies and creating modern, user-friendly websites.',
  college: 'PET Engineering College',
  location: 'Vallioor',
  year: 'Second Year',
  department: 'Computer Science and Engineering',
  degree: 'Bachelor of Engineering (B.E.)',
  aboutParagraphs: [
    'I am SHANMUGALATHA.M, a second-year Computer Science and Engineering student at PET Engineering College, Vallioor. I am passionate about web development and interested in learning new technologies.',
    'I am a hardworking and enthusiastic student with good problem-solving and teamwork skills. My career objective is to become a skilled web developer and gain practical industry experience.',
  ],
  resumeSummary:
    'Second-year B.E. Computer Science and Engineering student at PET Engineering College, Vallioor, currently completing hands-on Web Design Training at IDM Technology. Building strong fundamentals in Java, C, Python, HTML, CSS, and JavaScript while seeking entry-level internship opportunities in web development.',
  defaultPortraitPath: '/src/assets/images/student_profile_portrait_1797592820619.jpg',
};

export const RAW_SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming-languages',
    title: 'Programming Languages',
    group: 'technical',
    iconName: 'code',
    items: ['Java', 'C', 'Python'],
  },
  {
    id: 'web-design-frontend',
    title: 'Web Design & Frontend',
    group: 'technical',
    iconName: 'layout',
    items: ['HTML', 'CSS', 'JavaScript', 'Web Design Tools'],
  },
  {
    id: 'frameworks-libraries',
    title: 'Frameworks & Libraries',
    group: 'technical',
    iconName: 'layers',
    items: [], // Empty by user instruction — hidden automatically
  },
  {
    id: 'databases',
    title: 'Databases',
    group: 'technical',
    iconName: 'database',
    items: [], // Empty by user instruction — hidden automatically
  },
  {
    id: 'tools-platforms',
    title: 'Tools & Platforms',
    group: 'tools',
    iconName: 'wrench',
    items: ['Visual Studio Code', 'GitHub'],
  },
  {
    id: 'core-engineering',
    title: 'Core Engineering Skills',
    group: 'technical',
    iconName: 'cpu',
    items: ['Problem Solving', 'Basic Programming'],
  },
  {
    id: 'ai-tools',
    title: 'AI Tools & Technologies',
    group: 'tools',
    iconName: 'sparkles',
    items: ['ChatGPT', 'Gemini'],
  },
  {
    id: 'professional-soft',
    title: 'Professional & Soft Skills',
    group: 'soft',
    iconName: 'users',
    items: ['Communication', 'Teamwork', 'Time Management', 'Quick Learning'],
  },
];

// Hide empty categories strictly per user instruction
export const VISIBLE_SKILL_CATEGORIES: SkillCategory[] = RAW_SKILL_CATEGORIES.filter(
  (category) => category.items.length > 0
);

// Actual count of technologies & tools explicitly listed by the user:
// Programming Languages (3: Java, C, Python) + Web Technologies (3: HTML, CSS, JavaScript)
// + Tools & Platforms (2: Visual Studio Code, GitHub) + AI Tools (2: ChatGPT, Gemini) = 10
export const TECHNOLOGIES_LEARNED_LIST = [
  'Java',
  'C',
  'Python',
  'HTML',
  'CSS',
  'JavaScript',
  'Visual Studio Code',
  'GitHub',
  'ChatGPT',
  'Gemini',
];

export const ABOUT_METRICS = [
  {
    value: '0',
    label: 'Projects Completed',
    context: 'Practical builds currently in training',
  },
  {
    value: '0',
    label: 'Certifications Earned',
    context: 'Enrolled in active learning programs',
  },
  {
    value: String(TECHNOLOGIES_LEARNED_LIST.length),
    label: 'Technologies Learned',
    context: 'Java, C, Python, HTML, CSS, JS & Tools',
  },
];

export const EDUCATION_TIMELINE: EducationEntry[] = [
  {
    id: 'be-cse',
    level: 'Undergraduate Degree',
    degree: 'Bachelor of Engineering (B.E.)',
    department: 'Computer Science and Engineering',
    institution: 'PET Engineering College',
    location: 'Vallioor',
    period: 'Second Year (Ongoing)',
    details: '4-Year Course Duration',
    scoreLabel: 'CGPA',
    scoreValue: '0',
  },
  {
    id: 'hsc',
    level: 'Higher Secondary (12th)',
    degree: 'Higher Secondary Certificate',
    institution: 'TVS Government Higher Secondary School',
    location: 'Tamil Nadu',
    period: '2023 – 2024',
    details: 'Completed Higher Secondary Education',
    scoreLabel: 'Score',
    scoreValue: '61.8%',
  },
  {
    id: 'sslc',
    level: 'Secondary School (10th)',
    degree: 'Secondary School Leaving Certificate',
    institution: 'TVS Government Higher Secondary School',
    location: 'Tamil Nadu',
    period: '2021 – 2022',
    details: 'Completed Secondary School Education',
    scoreLabel: 'Score',
    scoreValue: '77.6%',
  },
];

export const INTERNSHIP_EXPERIENCE = {
  organization: 'IDM Technology',
  role: 'Web Design Trainee',
  duration: 'Currently Ongoing',
  technologies: ['HTML', 'CSS', 'JavaScript', 'Web Design Tools'],
  responsibilities: [
    'Learning website design principles and responsive page layout.',
    'Creating structured web pages using HTML and CSS.',
    'Practicing frontend development fundamentals with JavaScript.',
    'Working on guided practical exercises and training tasks.',
  ],
  outcomes:
    'Gaining practical knowledge of web design while strengthening technical skills, creativity, and problem-solving abilities.',
};

export const TRAINING_AND_HACKATHONS: TrainingItem[] = [
  {
    title: 'Web Design Boot Camp',
    status: 'Currently Learning',
    category: 'Training',
    detail: 'Focused on frontend structure, styling, and layout fundamentals.',
  },
  {
    title: 'Technical Skills Development',
    status: 'Ongoing',
    category: 'Training',
    detail: 'Building core programming fluency across Java, C, and Python.',
  },
  {
    title: 'Practical Website Design Training',
    status: 'Ongoing',
    category: 'Training',
    detail: 'Hands-on web page design practice at IDM Technology.',
  },
  {
    title: 'AI Sign Care',
    status: 'Hackathon Topic',
    category: 'Hackathon',
    detail: 'Hackathon participation topic focused on AI-assisted sign care concepts.',
  },
];

export const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];
