/**
 * Local "brain" for the CV assistant.
 * Answers ONLY from src/app/data/profile.ts — it never invents facts.
 * Works fully in the browser: no server, no API key, no cost.
 * Understands English and Hebrew and replies in the language of the question.
 */
import { PROFILE, Project } from '../../data/profile';

export type Lang = 'he' | 'en';

export interface BotReply {
  text: string;
  suggestions: string[];
}

const P = PROFILE;

export function detectLang(text: string): Lang {
  return /[֐-׿]/.test(text) ? 'he' : 'en';
}

/* ---------------------------------------------------------------- */
/*  Helpers                                                          */
/* ---------------------------------------------------------------- */

function normalize(text: string): string {
  return ` ${text
    .toLowerCase()
    .replace(/[’'`״"]/g, '')
    .replace(/[?!,;:()[\]{}…]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()} `;
}

/** English keywords must match whole words; Hebrew keywords may carry prefixes (ה, ב, ל, ש, ו, מ...). */
function has(norm: string, keyword: string): boolean {
  const k = keyword.toLowerCase();
  if (/[֐-׿]/.test(k)) return norm.includes(k);
  const escaped = k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`(^|[\\s/])${escaped}(?=$|[\\s/.])`).test(norm);
}

function score(norm: string, keywords: string[]): number {
  return keywords.reduce((s, k) => (has(norm, k) ? s + (k.includes(' ') ? 2 : 1) : s), 0);
}

const list = (items: string[]) => items.map((i) => `• ${i}`).join('\n');
const contactLine = (lang: Lang) =>
  lang === 'he'
    ? `📧 ${P.contact.email}\n📱 ${P.contact.phone}`
    : `📧 ${P.contact.email}\n📱 ${P.contact.phone}`;

/* ---------------------------------------------------------------- */
/*  Suggested questions                                              */
/* ---------------------------------------------------------------- */

export const STARTERS: Record<Lang, string[]> = {
  en: ['Tell me about Rut', 'What is her experience?', 'Which technologies does she know?', 'Show me her projects', 'How can I contact her?'],
  he: ['ספר לי על רות', 'מה הניסיון שלה?', 'באילו טכנולוגיות היא עובדת?', 'אילו פרויקטים היא בנתה?', 'איך יוצרים איתה קשר?'],
};

const FOLLOW: Record<string, Record<Lang, string[]>> = {
  about: { en: ['What is her experience?', 'Show me her projects'], he: ['מה הניסיון שלה?', 'אילו פרויקטים היא בנתה?'] },
  experience: { en: ['Which technologies does she know?', 'Is she available?'], he: ['באילו טכנולוגיות היא עובדת?', 'האם היא זמינה לעבודה?'] },
  projects: { en: ['Tell me about Oz Ceramics', 'Tell me about Luxury Auction'], he: ['ספר על פרויקט עוז קרמיקה', 'ספר על המכירה הסינית'] },
  skills: { en: ['Does she know React?', 'What databases does she use?'], he: ['האם היא יודעת React?', 'עם אילו בסיסי נתונים היא עובדת?'] },
  education: { en: ['What is her experience?', 'Which languages does she speak?'], he: ['מה הניסיון שלה?', 'אילו שפות היא דוברת?'] },
  contact: { en: ['Download her CV', 'Is she available?'], he: ['איפה אפשר להוריד קורות חיים?', 'האם היא זמינה לעבודה?'] },
  default: { en: ['Tell me about Rut', 'How can I contact her?'], he: ['ספר לי על רות', 'איך יוצרים איתה קשר?'] },
};

/* ---------------------------------------------------------------- */
/*  Answers                                                          */
/* ---------------------------------------------------------------- */

function about(lang: Lang): string {
  const job = P.jobs[0];
  return lang === 'he'
    ? `${P.nameHe} היא ${P.titleHe}.\n\n${P.summaryHe}\n\nלאחרונה עבדה כ${job.roleHe} ב${job.companyHe} (${job.datesHe}), ובנתה ${P.projects.length} פרויקטים מלאים מקצה לקצה.`
    : `${P.name} is a ${P.title}.\n\n${P.summary}\n\nMost recently she worked as a ${job.role} at the ${job.company} (${job.start} – ${job.end}) and has built ${P.projects.length} end-to-end full-stack projects.`;
}

function experience(lang: Lang): string {
  return P.jobs
    .map((j) =>
      lang === 'he'
        ? `💼 **${j.roleHe} — ${j.companyHe}** (${j.datesHe})\n${list(j.detailsHe)}`
        : `💼 **${j.role} — ${j.company}** (${j.start} – ${j.end})\nProject: ${j.project}\n${list(j.details)}`,
    )
    .join('\n\n');
}

function projectsOverview(lang: Lang): string {
  const rows = P.projects.map((p) =>
    lang === 'he'
      ? `🚀 **${p.title}** — ${p.subtitleHe}\n${p.descriptionHe}\n🛠 ${p.tech.join(', ')}`
      : `🚀 **${p.title}** — ${p.subtitle}\n${p.description}\n🛠 ${p.tech.join(', ')}`,
  );
  const head = lang === 'he' ? `לרות ${P.projects.length} פרויקטים בולטים:` : `Rut has ${P.projects.length} featured projects:`;
  return `${head}\n\n${rows.join('\n\n')}`;
}

function projectDetail(p: Project, lang: Lang): string {
  const links = [
    `GitHub: ${p.githubLink}`,
    ...(p.liveUrl ? [lang === 'he' ? `דמו חי: ${p.liveUrl}` : `Live demo: ${p.liveUrl}`] : []),
  ].join('\n');
  return lang === 'he'
    ? `🚀 **${p.title}** — ${p.subtitleHe}\n${p.descriptionHe}\n\nיכולות עיקריות:\n${list(p.featuresHe)}\n\n🛠 טכנולוגיות: ${p.tech.join(', ')}\n${links}`
    : `🚀 **${p.title}** — ${p.subtitle}\n${p.description}\n\nKey features:\n${list(p.features)}\n\n🛠 Tech: ${p.tech.join(', ')}\n${links}`;
}

function skills(lang: Lang): string {
  const rows = P.skills.map((g) => `• **${lang === 'he' ? g.titleHe : g.title}:** ${g.list.join(', ')}`);
  return (lang === 'he' ? 'הידע הטכנולוגי של רות:\n' : 'Rut’s technical skills:\n') + rows.join('\n');
}

function skillGroup(index: number, lang: Lang): string {
  const g = P.skills[index];
  return lang === 'he' ? `**${g.titleHe}:** ${g.list.join(', ')}` : `**${g.title}:** ${g.list.join(', ')}`;
}

function education(lang: Lang): string {
  return P.education
    .map((e) =>
      lang === 'he'
        ? `🎓 **${e.degreeHe}** — ${e.institutionHe} (${e.period})\n${list(e.detailsHe)}`
        : `🎓 **${e.degree}** — ${e.institution} (${e.period})\n${list(e.details)}`,
    )
    .join('\n\n');
}

function languages(lang: Lang): string {
  return P.languages.map((l) => (lang === 'he' ? `• ${l.nameHe} — ${l.levelHe}` : `• ${l.name} — ${l.level}`)).join('\n');
}

function contact(lang: Lang): string {
  return lang === 'he'
    ? `אפשר ליצור קשר עם רות ישירות:\n${contactLine(lang)}\nLinkedIn: ${P.contact.linkedin}\nGitHub: ${P.contact.github}\n\nאו דרך טופס יצירת הקשר בעמוד Contact.`
    : `You can reach Rut directly:\n${contactLine(lang)}\nLinkedIn: ${P.contact.linkedin}\nGitHub: ${P.contact.github}\n\nOr use the form on the Contact page.`;
}

function availability(lang: Lang): string {
  return lang === 'he'
    ? `${P.availabilityHe}\nהתפקיד האחרון שלה במשרד האוצר הסתיים ב-06.2026.\n\nליצירת קשר:\n${contactLine(lang)}`
    : `${P.availability}\nHer most recent role at the Ministry of Finance ended in June 2026.\n\nTo get in touch:\n${contactLine(lang)}`;
}

function strengths(lang: Lang): string {
  return lang === 'he'
    ? `מה רות מביאה איתה:\n${list(P.strengthsHe)}`
    : `What Rut brings to a team:\n${list(P.strengths)}`;
}

function cv(lang: Lang): string {
  return lang === 'he'
    ? `אפשר להוריד את קורות החיים של רות כאן:\n${P.contact.cvUrl}\n(או בלחיצה על "Download CV" בעמוד הבית)`
    : `You can download Rut’s CV here:\n${P.contact.cvUrl}\n(or click "Download CV" on the home page)`;
}

function aiTools(lang: Lang): string {
  return lang === 'he'
    ? 'רות משתמשת ברמה גבוהה בכלי GenAI כמו GitHub Copilot ו-Amazon Q כדי לייעל את הפיתוח, לשפר את איכות הקוד ולפתור בעיות לוגיות מורכבות.'
    : 'Rut is highly proficient with GenAI development tools such as GitHub Copilot and Amazon Q, using them to speed up development, improve code quality and solve complex logical problems.';
}

function stackSide(side: 'front' | 'back', lang: Lang): string {
  const front = ['Angular', 'React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'NgRx', 'PrimeNG'];
  const back = ['.NET Core', 'C#', 'Web API', 'Node.js', 'Express', 'Spring Boot', 'Django', 'SQL Server', 'Oracle', 'MongoDB', 'Redis'];
  const items = side === 'front' ? front : back;
  if (lang === 'he') {
    return side === 'front'
      ? `בצד הלקוח רות עובדת עם: ${items.join(', ')}.\nבמשרד האוצר בנתה ממשקי Angular דינמיים למערכת הליבה, ובפרויקטים שלה עבדה עם React 19 ו-Angular 19.`
      : `בצד השרת רות עובדת עם: ${items.join(', ')}.\nבמשרד האוצר פיתחה Web API ולוגיקה עסקית ב-C# ו-.NET Core מול Oracle.`;
  }
  return side === 'front'
    ? `On the frontend Rut works with: ${items.join(', ')}.\nAt the Ministry of Finance she built dynamic Angular interfaces for the core system, and her projects use React 19 and Angular 19.`
    : `On the backend Rut works with: ${items.join(', ')}.\nAt the Ministry of Finance she built Web APIs and business logic in C# / .NET Core on top of Oracle.`;
}

/* ---------------------------------------------------------------- */
/*  Technology questions ("Does she know React?")                   */
/* ---------------------------------------------------------------- */

const TECH_ALIASES: Record<string, string[]> = {
  'C#': ['c#', 'csharp', 'c sharp', 'סי שארפ'],
  '.NET Core': ['.net', 'net', 'dotnet', '.net core', 'דוטנט', 'דוט נט'],
  Angular: ['angular', 'אנגולר'],
  React: ['react', 'ריאקט', 'react.js', 'reactjs'],
  'Node.js': ['node', 'node.js', 'nodejs'],
  Java: ['java', "ג'אווה"],
  Python: ['python', 'פייתון'],
  TypeScript: ['typescript', 'ts', 'טייפסקריפט'],
  JavaScript: ['javascript', 'js', "ג'אווהסקריפט", "ג'אווה סקריפט"],
  'SQL Server': ['sql', 'sql server', 'mssql'],
  Oracle: ['oracle', 'אורקל'],
  MongoDB: ['mongo', 'mongodb', 'מונגו'],
  Redis: ['redis', 'רדיס'],
  'Spring Boot': ['spring', 'spring boot'],
  Django: ['django', "ג'נגו"],
  AWS: ['aws', 'amazon web services'],
  Azure: ['azure'],
  Git: ['git', 'גיט'],
  Microservices: ['microservices', 'micro services', 'מיקרו סרוויסים', 'מיקרוסרוויסים'],
  NgRx: ['ngrx'],
  PrimeNG: ['primeng'],
  Express: ['express'],
  Supabase: ['supabase'],
  Salesforce: ['salesforce'],
  Linux: ['linux', 'unix', 'לינוקס'],
  C: ['c'],
};

/** Common technologies that are NOT in the CV — so the bot answers honestly. */
const NOT_IN_CV = [
  'docker', 'kubernetes', 'k8s', 'vue', 'svelte', 'php', 'laravel', 'golang', 'rust', 'ruby', 'rails', 'kotlin',
  'swift', 'flutter', 'react native', 'graphql', 'firebase', 'tailwind', 'next.js', 'nextjs', 'nestjs',
  'postgres', 'postgresql', 'mysql', 'kafka', 'rabbitmq', 'jenkins', 'terraform', 'gcp', 'unity', 'c++', 'scala',
  'דוקר', 'קוברנטיס',
];

function whereUsed(tech: string): { job: boolean; projects: string[] } {
  const t = tech.toLowerCase().replace('.net core', '.net');
  const job = P.jobs.some((j) => j.details.join(' ').toLowerCase().includes(t));
  const projects = P.projects.filter((p) => p.tech.some((x) => x.toLowerCase().includes(t))).map((p) => p.title);
  return { job, projects };
}

function techAnswer(norm: string, lang: Lang): string | null {
  const found = Object.entries(TECH_ALIASES)
    .filter(([, aliases]) => aliases.some((a) => has(norm, a)))
    .map(([name]) => name);

  // "c" alone is too ambiguous unless it is the only thing asked about
  const techs = found.length > 1 ? found.filter((t) => t !== 'C') : found;
  const missing = NOT_IN_CV.filter((t) => has(norm, t));

  if (!techs.length && !missing.length) return null;

  const parts: string[] = [];
  for (const tech of techs) {
    const { job, projects } = whereUsed(tech);
    const where: string[] = [];
    if (lang === 'he') {
      if (job) where.push('בעבודתה במשרד האוצר');
      if (projects.length) where.push(`בפרויקטים: ${projects.join(', ')}`);
      parts.push(`✅ כן, ${tech} מופיע בידע המקצועי של רות${where.length ? ` — היא עבדה איתו ${where.join(' ו')}` : ''}.`);
    } else {
      if (job) where.push('in her role at the Ministry of Finance');
      if (projects.length) where.push(`in ${projects.join(', ')}`);
      parts.push(`✅ Yes — ${tech} is part of Rut’s skill set${where.length ? `; she has used it ${where.join(' and ')}` : ''}.`);
    }
  }
  for (const raw of missing) {
    const m = raw.charAt(0).toUpperCase() + raw.slice(1);
    parts.push(
      lang === 'he'
        ? `ℹ️ ${m} לא מופיע בקורות החיים של רות. היא לומדת טכנולוגיות חדשות במהירות — כדאי לשאול אותה ישירות.`
        : `ℹ️ ${m} isn’t listed in Rut’s CV. She picks up new technologies quickly — feel free to ask her directly.`,
    );
  }
  return parts.join('\n');
}

/* ---------------------------------------------------------------- */
/*  Intents                                                          */
/* ---------------------------------------------------------------- */

interface Intent {
  id: string;
  follow: keyof typeof FOLLOW;
  keywords: string[];
  weight?: number;
  answer: (lang: Lang) => string;
}

const INTENTS: Intent[] = [
  {
    id: 'about',
    follow: 'about',
    weight: 0.5, // generic words — any more specific topic wins
    keywords: ['who', 'yourself', 'herself', 'summary', 'background', 'introduce', 'profile', 'overview',
      'מי היא', 'מי זו', 'עלייך', 'עליה', 'רקע', 'תקציר', 'סקירה'],
    answer: about,
  },
  {
    id: 'experience',
    follow: 'experience',
    weight: 0.8,
    keywords: ['experience', 'work', 'worked', 'working', 'job', 'jobs', 'employer', 'employment', 'career', 'ministry', 'finance',
      'capital market', 'position', 'role', 'company',
      'ניסיון', 'עבדה', 'תעסוקתי', 'ניסיון בעבודה', 'משרד האוצר', 'אוצר', 'שוק ההון', 'תפקיד', 'מעסיק', 'חברה', 'קריירה'],
    answer: experience,
  },
  {
    id: 'projects',
    follow: 'projects',
    keywords: ['project', 'projects', 'portfolio', 'built', 'build', 'apps', 'websites', 'demo',
      'פרויקט', 'פרויקטים', 'פרוייקט', 'פרוייקטים', 'בנתה', 'פיתחה', 'תיק עבודות', 'אתרים', 'מערכות'],
    answer: projectsOverview,
  },
  {
    id: 'skills',
    follow: 'skills',
    keywords: ['skills', 'skill', 'technologies', 'technology', 'tech', 'stack', 'tools', 'programming', 'programming languages',
      'frameworks', 'know', 'expertise',
      'כישורים', 'טכנולוגיות', 'טכנולוגיה', 'שפות תכנות', 'תכנות', 'יודעת', 'מכירה', 'סטאק', 'כלים', 'ידע מקצועי', 'מומחיות'],
    answer: skills,
  },
  {
    id: 'databases',
    follow: 'skills',
    keywords: ['database', 'databases', 'db', 'בסיס נתונים', 'בסיסי נתונים', 'מסד נתונים', 'מסדי נתונים', 'דאטה'],
    answer: (l) => skillGroup(2, l),
  },
  {
    id: 'cloud',
    follow: 'skills',
    keywords: ['cloud', 'devops', 'ענן'],
    answer: (l) => skillGroup(4, l),
  },
  {
    id: 'frontend',
    follow: 'skills',
    keywords: ['frontend', 'front-end', 'front end', 'client side', 'ui', 'צד לקוח', 'פרונט', 'פרונטאנד', 'ממשק משתמש'],
    answer: (l) => stackSide('front', l),
  },
  {
    id: 'backend',
    follow: 'skills',
    keywords: ['backend', 'back-end', 'back end', 'server side', 'server', 'api', 'צד שרת', 'בקאנד', 'שרת'],
    answer: (l) => stackSide('back', l),
  },
  {
    id: 'education',
    follow: 'education',
    keywords: ['education', 'study', 'studied', 'studies', 'degree', 'college', 'school', 'diploma', 'university', 'graduate',
      'certificate', 'mahat', 'course', 'courses',
      'השכלה', 'לימודים', 'למדה', 'לומדת', 'תואר', 'מכללה', 'בגרות', 'הנדסאית', 'הנדסאות', 'מהט', 'קורס', 'תעודה', 'סמינר'],
    answer: education,
  },
  {
    id: 'languages',
    follow: 'education',
    keywords: ['speak', 'spoken', 'english', 'hebrew', 'languages', 'דוברת', 'אנגלית', 'עברית', 'שפות'],
    answer: languages,
  },
  {
    id: 'contact',
    follow: 'contact',
    keywords: ['contact', 'email', 'mail', 'phone', 'call', 'reach', 'number', 'linkedin', 'github', 'whatsapp', 'touch',
      'טלפון', 'מייל', 'אימייל', 'קשר', 'מספר', 'לינקדאין', 'גיטהאב', 'להתקשר', 'וואטסאפ', 'פרטים'],
    answer: contact,
  },
  {
    id: 'availability',
    follow: 'contact',
    keywords: ['available', 'availability', 'hire', 'hiring', 'open to', 'looking for', 'start', 'free', 'opportunities', 'recruit',
      'זמינה', 'פנויה', 'מחפשת', 'להתחיל', 'לגייס', 'גיוס', 'הזדמנויות', 'משרה', 'להעסיק'],
    answer: availability,
  },
  {
    id: 'strengths',
    follow: 'about',
    keywords: ['strength', 'strengths', 'why hire', 'why should', 'soft skills', 'personality', 'team', 'qualities', 'good at',
      'advantages', 'fit',
      'חוזקות', 'יתרונות', 'למה', 'מתאימה', 'אופי', 'צוות', 'תכונות', 'טובה ב', 'מיוחדת'],
    answer: strengths,
  },
  {
    id: 'cv',
    follow: 'contact',
    keywords: ['cv', 'resume', 'résumé', 'download', 'pdf', 'קורות חיים', 'קוח', 'להוריד', 'הורדה'],
    answer: cv,
  },
  {
    id: 'ai',
    follow: 'skills',
    keywords: ['ai', 'copilot', 'amazon q', 'genai', 'chatgpt', 'artificial intelligence', 'בינה מלאכותית', 'בינה'],
    answer: aiTools,
  },
];

/* ---------------------------------------------------------------- */
/*  Small talk and out-of-scope                                      */
/* ---------------------------------------------------------------- */

const GREETINGS = ['hi', 'hello', 'hey', 'good morning', 'good evening', 'שלום', 'היי', 'הי', 'בוקר טוב', 'ערב טוב', 'אהלן'];
const THANKS = ['thanks', 'thank you', 'thx', 'great', 'תודה', 'מעולה', 'יופי', 'אחלה'];
const PRIVATE = ['salary', 'age', 'how old', 'married', 'address', 'where does she live', 'born', 'family', 'religion', 'שכר', 'משכורת',
  'בת כמה', 'נשואה', 'כתובת', 'איפה היא גרה', 'נולדה', 'משפחה', 'מגורים', 'גיל '];

export function greeting(lang: Lang): BotReply {
  return {
    text:
      lang === 'he'
        ? `שלום! 👋 אני העוזר הווירטואלי של ${P.nameHe}.\nאפשר לשאול אותי כל שאלה על הניסיון, הפרויקטים, הטכנולוגיות וההשכלה שלה — אני עונה רק לפי קורות החיים שלה.`
        : `Hi! 👋 I'm ${P.firstName}'s virtual assistant.\nAsk me anything about her experience, projects, skills or education — I answer strictly from her CV.`,
    suggestions: STARTERS[lang],
  };
}

function fallback(lang: Lang): BotReply {
  return {
    text:
      lang === 'he'
        ? `אני עונה רק על סמך קורות החיים של רות, ואין לי מידע על זה. 🙂\nאפשר לשאול אותה ישירות:\n${contactLine(lang)}\n\nאו לשאול אותי על הניסיון, הפרויקטים, הטכנולוגיות או ההשכלה שלה.`
        : `I only answer from Rut’s CV, and I don’t have that information. 🙂\nYou’re welcome to ask her directly:\n${contactLine(lang)}\n\nOr ask me about her experience, projects, skills or education.`,
    suggestions: STARTERS[lang].slice(0, 3),
  };
}

/* ---------------------------------------------------------------- */
/*  Main entry                                                       */
/* ---------------------------------------------------------------- */

export function answer(question: string): BotReply {
  const lang = detectLang(question);
  const norm = normalize(question);
  const words = norm.trim().split(' ').filter(Boolean);

  // 1. Specific project
  const project = P.projects
    .map((p) => ({ p, s: score(norm, [p.title.toLowerCase(), ...p.keywords]) }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s)[0];

  // 2. Intents
  const ranked = INTENTS.map((i) => ({ i, s: score(norm, i.keywords) * (i.weight ?? 1) }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s);
  const top = ranked[0];

  // A project name wins unless the question is clearly about something else
  if (project && (!top || project.s >= top.s || ['projects', 'about', 'skills'].includes(top.i.id))) {
    return { text: projectDetail(project.p, lang), suggestions: FOLLOW['projects'][lang] };
  }

  // 3. Specific technology ("Does she know React?") — unless a stronger topic matched
  const tech = techAnswer(norm, lang);
  if (tech && (!top || top.s <= 1 || ['skills', 'about', 'frontend', 'backend', 'databases', 'cloud'].includes(top.i.id))) {
    return { text: tech, suggestions: FOLLOW['skills'][lang] };
  }

  // 4. Personal questions that are not in the CV
  if (score(norm, PRIVATE) > 0 && (!top || top.s < 2)) {
    return {
      text:
        lang === 'he'
          ? `אני מכיר רק את הפרופיל המקצועי של רות, כפי שהוא מופיע בקורות החיים. לשאלות נוספות אפשר לפנות אליה ישירות:\n${contactLine(lang)}`
          : `I only know Rut’s professional profile as it appears in her CV. For anything else, please reach out to her directly:\n${contactLine(lang)}`,
      suggestions: FOLLOW['default'][lang],
    };
  }

  if (top) {
    // combine two strong, different topics ("experience and education")
    const second = ranked[1];
    let text = top.i.answer(lang);
    if (second && second.s >= top.s && second.i.answer !== top.i.answer) {
      text += `\n\n${second.i.answer(lang)}`;
    }
    return { text, suggestions: FOLLOW[top.i.follow][lang] };
  }

  // 5. Vague "tell me about her" questions
  if (['about', 'tell me', 'rut', 'ruti', 'ספר', 'ספרי', 'רות', 'רותי', 'הציגי', 'הצג'].some((k) => has(norm, k)) && !has(norm, 'מספר')) {
    return { text: about(lang), suggestions: FOLLOW['about'][lang] };
  }

  // 6. Small talk
  if (score(norm, THANKS) > 0) {
    return {
      text: lang === 'he' ? 'בשמחה! 😊 יש עוד משהו שתרצו לדעת על רות?' : 'You’re welcome! 😊 Anything else you’d like to know about Rut?',
      suggestions: FOLLOW['default'][lang],
    };
  }
  if (score(norm, GREETINGS) > 0 && words.length <= 4) {
    return greeting(lang);
  }

  return fallback(lang);
}
