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

export const career: ReadonlyArray<{
  period: string;
  title: string;
  body: string;
  tone: Tone;
  tilt: string;
}> = [
  {
    period: '2025 → now · Riyadh, remote',
    title: 'TAM · Team Lead',
    body: 'Six engineers on a model-agnostic AI knowledge suite: 12 LLMs, 1,600+ integrations, a 46% faster platform.',
    tone: 'ink',
    tilt: '-2deg',
  },
  {
    period: '2024 – 2025 · Riyadh, remote',
    title: 'TAM · Senior engineer',
    body: 'Saudi government training platform, AI research tools, Green Riyadh LMS. Promoted in 16 months.',
    tone: 'blue',
    tilt: '1.5deg',
  },
  {
    period: '2023 – 2024 · Ontario, remote',
    title: 'The Hold Co.',
    body: 'Technical due diligence on acquisitions, an AI workflow builder and an AI note-taker.',
    tone: 'paper',
    tilt: '-1deg',
  },
  {
    period: '2020 – 2023 · Cairo',
    title: 'Amenli · DivSystems',
    body: 'A Django admin tool 50+ people use daily, I-Score apps, tree-code.com, and my first team of four.',
    tone: 'coral',
    tilt: '2deg',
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
