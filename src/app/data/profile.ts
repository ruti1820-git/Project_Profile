/**
 * ============================================================
 *  PROFILE — the single source of truth for the whole site.
 * ============================================================
 *  Everything shown on the pages AND everything the chatbot
 *  knows comes from this file. To update the site or the bot,
 *  edit only this file.
 */

export interface Job {
  company: string;
  companyHe: string;
  role: string;
  roleHe: string;
  start: string;
  end: string;
  datesHe: string;
  project: string;
  projectHe: string;
  details: string[];
  detailsHe: string[];
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  subtitleHe: string;
  description: string;
  descriptionHe: string;
  features: string[];
  featuresHe: string[];
  tech: string[];
  image: string;
  githubLink: string;
  liveUrl?: string;
  /** extra words that help the bot recognise questions about this project */
  keywords: string[];
}

export interface SkillGroup {
  title: string;
  titleHe: string;
  list: string[];
}

export interface Education {
  period: string;
  degree: string;
  degreeHe: string;
  institution: string;
  institutionHe: string;
  details: string[];
  detailsHe: string[];
}

export const PROFILE = {
  name: 'Rut Kav',
  nameHe: 'רות קב',
  firstName: 'Rut',
  firstNameHe: 'רות',
  title: 'Software Engineer | Full Stack Developer',
  titleHe: 'הנדסאית תוכנה | מפתחת Full Stack',

  summary:
    'Results-driven Full Stack Developer with strong analytical thinking and a proven ability to master new technologies quickly and independently. Experienced in building end-to-end web systems while using AI tools to streamline workflows and improve performance. A collaborative team player who thrives in dynamic, high-pressure environments and delivers clean, maintainable code.',
  summaryHe:
    'מפתחת Full Stack בעלת חשיבה אנליטית ויכולת למידה עצמאית ומהירה של טכנולוגיות חדשות. בעלת ניסיון בפיתוח מערכות Web מקצה לקצה, תוך שימוש בכלי AI לייעול העבודה ולשיפור הביצועים. עובדת צוות עם יחסי אנוש מעולים, מצטיינת בפתרון בעיות לוגיות מורכבות בסביבה דינמית, ומקפידה על קוד איכותי ברמה מקצועית גבוהה.',

  contact: {
    email: 'r0527631820@gmail.com',
    phone: '052-7631820',
    phoneIntl: '+972527631820',
    github: 'https://github.com/ruti1820-git',
    linkedin: 'https://www.linkedin.com/in/ruti-kav-151610411',
    cvUrl:
      'https://docs.google.com/document/export?format=pdf&id=1QC9JZhWqPq5YdIGWsSq0uVam4Sg8BNHisGOIaMzrm_E',
  },

  /** Rotating titles in the home page headline (typing effect) */
  roles: ['Full Stack Developer', 'Angular & React Developer', '.NET Core & C# Developer', 'Software Practical Engineer'],
  rolesHe: ['מפתחת Full Stack', 'מפתחת Angular ו-React', 'מפתחת ‎.NET Core ו-C#', 'הנדסאית תוכנה'],

  availability: 'Open to new opportunities and happy to talk about full-stack roles.',
  availabilityHe: 'פתוחה להזדמנויות חדשות ושמחה לשוחח על משרות פיתוח Full Stack.',

  jobs: [
    {
      company: 'Ministry of Finance — Capital Market Authority',
      companyHe: 'משרד האוצר — רשות שוק ההון',
      role: 'Software Developer',
      roleHe: 'מפתחת תוכנה',
      start: 'Feb 2026',
      end: 'Jun 2026',
      datesHe: '02.2026 – 06.2026',
      project: 'Core Organizational System',
      projectHe: 'מערכת הליבה הארגונית',
      details: [
        'Full-stack, end-to-end development of new screens and features in the organization’s core system (Angular + .NET Core).',
        'Backend engineering in C#: built Web APIs and implemented complex business logic.',
        'Database integration with Oracle: Stored Procedures and query optimization.',
        'Built dynamic Angular interfaces for displaying complex data.',
        'Team development with Git/TFS under strict coding standards.',
      ],
      detailsHe: [
        'פיתוח Full Stack מקצה לקצה של מסכים ורכיבים חדשים במערכת הליבה הארגונית (Angular + ‎.NET Core).',
        'פיתוח צד שרת ב-C#: בניית Web API ומימוש לוגיקה עסקית מורכבת.',
        'אינטגרציה עם בסיס נתונים Oracle: כתיבת Stored Procedures ושיפור שאילתות.',
        'בניית ממשקי משתמש דינמיים ב-Angular להצגת נתונים מורכבים.',
        'עבודת צוות וניהול גרסאות ב-Git/TFS תוך הקפדה על סטנדרטים מחמירים.',
      ],
    },
  ] as Job[],

  projects: [
    {
      id: 'oz',
      title: 'Oz Ceramics',
      subtitle: 'E-Commerce Store',
      subtitleHe: 'חנות אונליין',
      description:
        'An end-to-end online store for a ceramics company — product catalog, search and filtering, a real-time shopping cart, order management and customer emails, plus a full admin panel.',
      descriptionHe:
        'חנות אונליין מקצה לקצה לחברת קרמיקה — קטלוג מוצרים, חיפוש וסינון, עגלת קניות בזמן אמת, ניהול הזמנות ושליחת מיילים ללקוחות, ופאנל ניהול מלא.',
      features: [
        'Dynamic product catalog with search and filtering',
        'Real-time shopping cart and order management',
        'APIs for inventory, orders and user authentication',
        'Admin panel with full CRUD and user management',
        'Responsive UI with a focus on UX and performance',
      ],
      featuresHe: [
        'קטלוג מוצרים דינמי עם חיפוש וסינון',
        'עגלת קניות בזמן אמת וניהול הזמנות',
        'API לניהול מלאי, הזמנות ומשתמשים',
        'פאנל ניהול (Admin) עם פעולות CRUD וניהול משתמשים',
        'ממשק רספונסיבי עם דגש על חוויית משתמש וביצועים',
      ],
      tech: ['React 19', 'JavaScript', 'Node.js', 'C# Web API', 'SQL Server', 'MongoDB', 'HTML5', 'CSS3'],
      image: '/oz.webp',
      githubLink: 'https://github.com/ruti1820-git/Project-React-Node',
      liveUrl: 'https://my-project-react-c6kt0hamq-rut-s-projects.vercel.app/',
      keywords: ['oz', 'ceramic', 'ceramics', 'ecommerce', 'e-commerce', 'online store', 'shop', 'קרמיקה', 'פרויקט עוז', 'חנות', 'קניות', 'איקומרס'],
    },
    {
      id: 'auction',
      title: 'Luxury Auction',
      subtitle: 'Chinese Auction Management',
      subtitleHe: 'מערכת לניהול מכירה סינית',
      description:
        'A full-stack system for running a Chinese auction — a gift catalog with search and filters, donors, customers, ticket purchasing and winners management.',
      descriptionHe:
        'מערכת Full Stack לניהול מכירה סינית — קטלוג מתנות עם חיפוש וסינון, ניהול תורמים, לקוחות, רכישת כרטיסים והגרלת זוכים.',
      features: [
        'Gift catalog with search and filtering',
        'Donor, customer and purchase management',
        'Lottery / winners management',
        'State management with NgRx and UI with PrimeNG',
      ],
      featuresHe: [
        'קטלוג מתנות עם חיפוש וסינון',
        'ניהול תורמים, לקוחות ורכישות',
        'ניהול הגרלות וזוכים',
        'ניהול State עם NgRx וממשק עם PrimeNG',
      ],
      tech: ['Angular 19', 'TypeScript', 'PrimeNG', 'NgRx', '.NET 8', 'C#'],
      image: '/luxury.webp',
      githubLink: 'https://github.com/ruti1820-git/Project-Angular-NetCore',
      keywords: ['luxury', 'auction', 'chinese auction', 'raffle', 'lottery', 'מכירה סינית', 'סינית', 'הגרלה', 'לאקשרי', 'מכרז'],
    },
    {
      id: 'matchmaking',
      title: 'Matchmaking Site',
      subtitle: 'Matchmaking Management Platform',
      subtitleHe: 'פלטפורמה לניהול שידוכים',
      description:
        'A full-stack platform for managing candidate profiles — advanced filtering, image and resume uploads, email-based authentication and a modern responsive UI.',
      descriptionHe:
        'פלטפורמת Full Stack לניהול פרופילים של מועמדים — סינון מתקדם, העלאת תמונות וקורות חיים, הזדהות באמצעות מייל וממשק מודרני ורספונסיבי.',
      features: [
        'Candidate profile management',
        'Advanced filtering',
        'Image and resume uploads',
        'Email-based authentication',
      ],
      featuresHe: ['ניהול פרופילי מועמדים', 'סינון מתקדם', 'העלאת תמונות וקורות חיים', 'הזדהות באמצעות מייל'],
      tech: ['Angular', 'TypeScript', 'Node.js', 'Express', 'Supabase', 'SCSS'],
      image: '/matchmaking.webp',
      githubLink: 'https://github.com/ruti1820-git/Matchmaking-site',
      keywords: ['matchmaking', 'shidduch', 'shidduchim', 'שידוכים', 'שידוך'],
    },
  ] as Project[],

  skills: [
    { title: 'Programming Languages', titleHe: 'שפות תכנות', list: ['C#', 'Java', 'C', 'Python', 'TypeScript', 'JavaScript'] },
    {
      title: 'Web & Frameworks',
      titleHe: 'פיתוח Web ו-Frameworks',
      list: ['Angular', 'React', 'Node.js', '.NET Core', 'Web API', 'Spring Boot', 'Django', 'HTML5', 'CSS3'],
    },
    { title: 'Databases', titleHe: 'בסיסי נתונים', list: ['SQL Server', 'Oracle', 'MongoDB', 'Redis', 'Hadoop', 'BI'] },
    {
      title: 'Architecture & Methodologies',
      titleHe: 'ארכיטקטורה ומתודולוגיות',
      list: ['OOP', 'Design Patterns', 'Microservices', 'Clean Code'],
    },
    {
      title: 'Tools & Cloud',
      titleHe: 'כלים וענן',
      list: ['Git', 'TFS', 'AWS', 'Azure', 'Postman', 'Visual Studio', 'VS Code', 'Eclipse', 'PyCharm', 'Salesforce'],
    },
    {
      title: 'AI Development Tools',
      titleHe: 'כלי פיתוח AI',
      list: ['GitHub Copilot', 'Amazon Q', 'GenAI-assisted development'],
    },
    { title: 'Operating Systems', titleHe: 'מערכות הפעלה', list: ['Linux / Unix', 'Windows'] },
  ] as SkillGroup[],

  education: [
    {
      period: '2024 — 2026',
      degree: 'Software Practical Engineering',
      degreeHe: 'הנדסאות תוכנה (מטעם מה"ט)',
      institution: '"Ha-Chadash" College, Jerusalem',
      institutionHe: 'מכללת "החדש", ירושלים',
      details: [
        'Software Engineering studies certified by MAHAT (Israel’s National Institute for Technological Training)',
        'Ultra Code program — advanced coursework in Algorithms, Data Structures, Graph Algorithms and Operating Systems',
        'Teaching studies toward a "Senior Teacher" qualification',
        'Certificate of Excellence in English — "Kivun" College',
      ],
      detailsHe: [
        'לימודי הנדסאות תוכנה מטעם מה"ט',
        'קורס Ultra Code — תוכנית הרחבה במקצועות הייטק: אלגוריתמים, מבני נתונים, אלגוריתמים על גרפים ומערכות הפעלה',
        'לימודי הוראה לקראת תואר "מורה בכירה"',
        'תעודת הצטיינות באנגלית מטעם מכללת "כוון"',
      ],
    },
    {
      period: '2020 — 2024',
      degree: 'High School Diploma with Honors',
      degreeHe: 'בגרות מלאה בהצטיינות',
      institution: '"Ha-Chadash" High School, Jerusalem',
      institutionHe: 'בית הספר "החדש", ירושלים',
      details: ['Graduated with honors (Szold Institute accredited)', 'Mathematics — 5 units (highest level)'],
      detailsHe: ['סיום בהצטיינות (תואם מכון סאלד)', 'מתמטיקה ברמת 5 יחידות'],
    },
  ] as Education[],

  languages: [
    { name: 'Hebrew', nameHe: 'עברית', level: 'Native', levelHe: 'שפת אם' },
    { name: 'English', nameHe: 'אנגלית', level: 'Highly proficient (technical and spoken)', levelHe: 'רמה גבוהה מאוד (טכנית ומדוברת)' },
  ],

  strengths: [
    'Analytical thinking and complex logical problem-solving',
    'Fast, independent learner of new technologies',
    'Collaborative team player with excellent interpersonal skills',
    'Works well in dynamic, high-pressure environments',
    'Clean, maintainable code and high professional standards',
    'Uses AI tools (GitHub Copilot, Amazon Q) to work faster and better',
  ],
  strengthsHe: [
    'חשיבה אנליטית ופתרון בעיות לוגיות מורכבות',
    'למידה עצמאית ומהירה של טכנולוגיות חדשות',
    'עובדת צוות עם יחסי אנוש מעולים',
    'עבודה טובה בסביבה דינמית ותחת לחץ',
    'קוד נקי, קריא ואיכותי ברמה מקצועית גבוהה',
    'שימוש מתקדם בכלי AI (GitHub Copilot, Amazon Q) לייעול הפיתוח',
  ],
};

export type Profile = typeof PROFILE;
