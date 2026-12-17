// All page copy lives here so sections stay presentational.
// Contact links are placeholders until the real addresses are decided.

export const site = {
  name: 'Islam Nwishy',
  url: 'https://islamnwishy.com',
  role: 'Technical Team Lead. Applied AI and full-stack Python.',
  description:
    'Islam Nwishy, Technical Team Lead building model-agnostic AI products: agent harnesses, RAG, evals and observability.',
  location: 'Cairo, Egypt · Open to remote',
  lately: ['agent harnesses', 'RAG pipelines', 'LLM evals', 'a team of six'],
  about:
    'Technical Team Lead at TAM. I architect model-agnostic AI products, from agent harnesses and RAG to evals and observability, and I lead the six engineers who ship them.',
  education: 'B.Sc. Computer Science, The American University in Cairo · Arabic and English',
} as const;

export const links: {
  email: string;
  linkedin: string;
  github: string;
  /** Public Google Drive link to the CV. The CV link is hidden while this is null. */
  cv: string | null;
} = {
  email: 'mailto:islamnwishy@gmail.com',
  linkedin: 'https://www.linkedin.com/in/islamnwishy/',
  github: 'https://github.com/IslamNwishy',
  cv: 'https://drive.google.com/file/d/1ciZu-FxU1ihCErEoa3r0Nvowa-wdXhdV/view',
};

// The two marquee bands. Each band has its own list so they never repeat
// each other; everything here is on the CV.
export const stack = {
  ai: [
    'LangGraph',
    'LangChain',
    'Pydantic AI',
    'Agent harnesses',
    'RAG',
    'OpenAI',
    'Gemini',
    'Self-hosted LLMs',
    'pgvector',
    'Guardrails',
    'Pydantic Evals',
    'Arize Phoenix',
    'AG-UI',
  ],
  code: [
    'Python',
    'FastAPI',
    'Django',
    'TypeScript',
    'React',
    'Vue.js',
    'Node.js',
    'Express',
    'WebSockets',
    'PostgreSQL',
    'MongoDB',
    'Tailwind CSS',
    'AWS',
  ],
} as const;

// The numbers section. Each stat drops into the section as physical digits,
// one wave per stat, while its word changes behind the pile.
export const headline = {
  value: 46,
  suffix: '%',
  caption: "faster. The platform update I led on TAM's AI knowledge suite.",
  stats: [
    { value: '12', label: 'LLMs the suite runs on, Gemini to self-hosted', accent: 'ink' },
    { value: '1,600+', label: 'integrations wired into our agents', accent: 'coral' },
  ],
} as const;

export const numberWaves = [
  { text: `${headline.value}${headline.suffix}`, label: headline.caption, word: 'Faster', tone: 'blue' },
  { text: headline.stats[0].value, label: headline.stats[0].label, word: 'Models', tone: 'ink' },
  { text: headline.stats[1].value, label: headline.stats[1].label, word: 'Integrations', tone: 'coral' },
] as const;

export type Tone = 'ink' | 'blue' | 'paper' | 'coral';

/** A year and month, January = 1. */
export type Month = readonly [year: number, month: number];

// One entry per company, newest first; its roles newest first. Titles and
// dates are from the CV.
export const career: ReadonlyArray<{
  name: string;
  place: string;
  tone: Tone;
  roles: ReadonlyArray<{ title: string; from: Month; to: Month | 'now' }>;
  body: string;
  tags: ReadonlyArray<string>;
  promoted?: string;
}> = [
  {
    name: 'TAM',
    place: 'Riyadh · remote',
    tone: 'ink',
    roles: [
      { title: 'Technical Team Lead', from: [2025, 10], to: 'now' },
      { title: 'Senior Software Engineer', from: [2024, 6], to: [2025, 10] },
    ],
    body: 'Six engineers on a model-agnostic AI knowledge suite: 12 LLMs, 1,600+ integrations, a 46% faster platform.',
    tags: ['AI knowledge suite', 'ALJ Finance super app', 'Green Riyadh LMS'],
    promoted: 'Promoted in 16 months',
  },
  {
    name: 'The Hold Co.',
    place: 'Ontario · remote',
    tone: 'blue',
    roles: [{ title: 'Software Engineer', from: [2023, 5], to: [2024, 6] }],
    body: 'Technical due diligence on acquisitions, an AI workflow builder and an AI note-taker.',
    tags: ['Due diligence', 'AI workflow builder', 'AI note-taker'],
  },
  {
    name: 'Amenli',
    place: 'Cairo',
    tone: 'paper',
    roles: [{ title: 'Software Engineer', from: [2022, 5], to: [2023, 5] }],
    body: 'A Django admin tool 50+ people use daily, with 100% test coverage on every feature.',
    tags: ['Django', 'Insurance', '100% coverage'],
  },
  {
    name: 'DivSystems',
    place: 'Cairo',
    tone: 'coral',
    roles: [
      { title: 'Full Stack Web Developer', from: [2021, 6], to: [2022, 5] },
      { title: 'Software Developer Trainee', from: [2020, 6], to: [2020, 7] },
    ],
    body: 'I-Score apps for the Egyptian Credit Bureau, tree-code.com, and my first team of four.',
    tags: ['I-Score', 'tree-code.com', 'Team of four'],
    promoted: 'Trainee to full stack',
  },
];

// Selected work runs one day: the TAM projects by day, my own after hours.
export const work: ReadonlyArray<{
  title: string;
  body: string;
  when: string;
  tags: ReadonlyArray<string>;
  night?: boolean;
  url?: string;
}> = [
  {
    title: 'AI knowledge suite',
    body: "RAG, document and slide generation, with guardrails that keep decks on each client's template.",
    when: 'TAM · 2025 → now',
    tags: ['RAG', 'Agents', 'Evals'],
  },
  {
    title: 'ALJ Finance super app',
    body: 'Leading the team building a consumer super app.',
    when: 'TAM · 2025 → now',
    tags: ['Team lead', 'Mobile', 'Fintech'],
  },
  {
    title: 'Green Riyadh LMS',
    body: 'The learning platform behind the Green Riyadh programme.',
    when: 'TAM · 2024 – 2025',
    tags: ['Django', 'Vue.js'],
  },
  {
    title: 'Web Notes',
    body: 'Offline-first notes on Cloudflare Workers, synced through Google Drive, with an MCP server Claude can use.',
    when: 'After hours · 2026',
    tags: ['Workers', 'MCP', 'PWA'],
    night: true,
    url: 'https://notes.islamnwishy.com',
  },
  {
    title: 'Web Todo',
    body: 'Repeating tasks, push reminders on Durable Object alarms, AI-sorted grocery lists and an MCP server Claude can use.',
    when: 'After hours · 2026',
    tags: ['Durable Objects', 'Web Push', 'Workers AI'],
    night: true,
    url: 'https://todo.islamnwishy.com',
  },
  {
    title: 'This site',
    body: 'Astro, scroll-driven CSS and a hand-written physics solver for the falling digits.',
    when: 'After hours · 2026',
    tags: ['Astro', 'Physics', 'CSS'],
    night: true,
  },
];
