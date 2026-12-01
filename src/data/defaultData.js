export const DEFAULT_PROFILE = {
  id: 'default-profile',
  name: 'PARTH RANPARIYA',
  title: 'DATA ANALYST / DATA ANALYTICS ENTHUSIAST',
  hero_statement: 'I turn data into insights that make decisions clearer.',
  bio: 'Currently working as a Data Analyst with practical knowledge of SQL, Excel, and data analysis. Skilled in analysing data, preparing reports, and generating useful insights to support better decision-making. Passionate about learning new tools and continuously improving data analysis skills.',
  profile_image_url: '/parth.png',
  cv_url: '/CV-Parth-Ranpariya.pdf',
  email: 'ranpariya012@gmail.com',
  whatsapp: 'https://wa.me/919723198913',
  location: 'Ahmedabad, Gujarat',
  linkedin_url: '',
  github_url: '',
};

export const DEFAULT_SETTINGS = {
  id: 'default-settings',
  site_title: 'Parth Ranpariya | Data Analyst & Data Analytics Enthusiast',
  seo_description:
    'Portfolio of Parth Ranpariya — Data Analyst & Data Analytics Enthusiast based in Ahmedabad, Gujarat. Specializing in SQL, Excel, Data Cleaning, Data Reporting, and Data Visualization.',
  accent_color: '#22d3ee',
  email: 'ranpariya012@gmail.com',
  whatsapp: 'https://wa.me/919723198913',
  location: 'Ahmedabad, Gujarat',
  linkedin_url: '',
  github_url: '',
  hero_statement: 'I turn data into insights that make decisions clearer.',
  cv_url: '/CV-Parth-Ranpariya.pdf',
};

export const DEFAULT_SKILLS = [
  { id: 'sk-1', name: 'SQL', category: 'Data Analytics', sort_order: 1, is_active: true },
  { id: 'sk-2', name: 'Data Analysis', category: 'Data Analytics', sort_order: 2, is_active: true },
  { id: 'sk-3', name: 'Data Cleaning', category: 'Data Analytics', sort_order: 3, is_active: true },
  { id: 'sk-4', name: 'Reporting', category: 'Data Analytics', sort_order: 4, is_active: true },
  { id: 'sk-5', name: 'Excel Formulas', category: 'Excel', sort_order: 5, is_active: true },
  { id: 'sk-6', name: 'Pivot Tables', category: 'Excel', sort_order: 6, is_active: true },
  { id: 'sk-7', name: 'Charts', category: 'Excel', sort_order: 7, is_active: true },
  { id: 'sk-8', name: 'Data Reporting', category: 'Excel', sort_order: 8, is_active: true },
  { id: 'sk-9', name: 'Shopify', category: 'Other', sort_order: 9, is_active: true },
  { id: 'sk-10', name: 'Customer Communication', category: 'Other', sort_order: 10, is_active: true },
  { id: 'sk-11', name: 'Problem Solving', category: 'Other', sort_order: 11, is_active: true },
];

export const DEFAULT_EXPERIENCE = [
  {
    id: 'exp-1',
    company: 'Ascendum',
    role: 'Customer Care Representative — Inbound',
    start_date: '2026',
    end_date: 'Present',
    description:
      'Delivering clear, structured support and resolving customer inquiries across inbound communication channels.',
    bullets: [
      'Handled customer queries and provided clear and timely support through calls and other communication channels.',
      'Resolved customer issues by understanding their concerns and providing appropriate solutions.',
    ],
    sort_order: 1,
    is_published: true,
  },
  {
    id: 'exp-2',
    company: 'Augmetic Pvt. Ltd.',
    role: 'Internship',
    start_date: '2025',
    end_date: '2026',
    description:
      'Customized e-commerce storefronts and improved user experience and store performance.',
    bullets: [
      'Customised Shopify themes using HTML and CSS to meet specific client requirements',
      'Implemented new features and optimised store speed and user experience',
    ],
    sort_order: 2,
    is_published: true,
  },
];

export const DEFAULT_EDUCATION = [
  {
    id: 'edu-1',
    institution: 'Grras IT Solutions | Ahmedabad',
    degree: 'Data Analytics',
    start_year: '2026',
    end_year: 'Present',
    score: '',
    description: 'Practical training in SQL, Excel, Data Analysis, Data Cleaning, and Reporting.',
    sort_order: 1,
    is_published: true,
  },
  {
    id: 'edu-2',
    institution: 'Lokmanya College | Ahmedabad',
    degree: 'B.C.A',
    start_year: '2023',
    end_year: '2026',
    score: 'CGPA: 6.2',
    description: 'Bachelor of Computer Applications.',
    sort_order: 2,
    is_published: true,
  },
  {
    id: 'edu-3',
    institution: 'SDHS School - Taravda | Amreli',
    degree: 'Class XII Commerce (HSC)',
    start_year: '2021',
    end_year: '2023',
    score: 'Score: 76.96%',
    description: 'Higher Secondary Certificate in Commerce.',
    sort_order: 3,
    is_published: true,
  },
  {
    id: 'edu-4',
    institution: 'SDSS School - Taravda | Amreli',
    degree: 'Class X (SSC)',
    start_year: '2020',
    end_year: '2021',
    score: 'Score: 69.96%',
    description: 'Secondary School Certificate.',
    sort_order: 4,
    is_published: true,
  },
];

export const DEFAULT_PROJECTS = [];

export const DEFAULT_CERTIFICATES = [
  {
    id: 'cert-1',
    name: 'AI Tool Workshop',
    organization: 'BE10X',
    issue_date: '2026',
    image_url: '',
    pdf_url: '',
    verification_url: '',
    description: 'Completed workshop focused on practical AI tools and productivity workflows.',
    is_published: true,
    sort_order: 1,
  },
];

export const DEFAULT_SERVICES = [
  {
    id: 'srv-1',
    title: 'DATA ENTRY',
    description:
      'Accurate, structured data entry and spreadsheet organization with strict attention to consistency and formatting.',
    icon: 'FileSpreadsheet',
    sort_order: 1,
    is_active: true,
  },
  {
    id: 'srv-2',
    title: 'DATA CLEANING',
    description:
      'Identifying and resolving duplicates, missing values, and formatting inconsistencies to prepare reliable datasets.',
    icon: 'Sparkles',
    sort_order: 2,
    is_active: true,
  },
  {
    id: 'srv-3',
    title: 'DATA REPORTING',
    description:
      'Building clear, actionable reports using Excel formulas, Pivot Tables, and structured summaries for decision-making.',
    icon: 'FileBarChart2',
    sort_order: 3,
    is_active: true,
  },
  {
    id: 'srv-4',
    title: 'DATA VISUALIZATION',
    description:
      'Transforming raw tables into clean charts and visual summaries that highlight key patterns and trends.',
    icon: 'LineChart',
    sort_order: 4,
    is_active: true,
  },
  {
    id: 'srv-5',
    title: 'SQL',
    description:
      'Writing structured SQL queries for filtering, aggregating, joining, and extracting meaningful insights from databases.',
    icon: 'Database',
    sort_order: 5,
    is_active: true,
  },
];
