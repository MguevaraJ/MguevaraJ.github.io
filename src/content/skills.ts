import type { Localized } from '@/i18n/locale'
import type { SkillGroup } from './types'

/** What I use every day — shown first. */
export const coreSkills = ['TypeScript', 'NestJS', 'Node.js', 'React', 'Angular']

export const coreComment: Localized = {
  en: 'what I work with every day',
  es: 'con lo que trabajo todos los días',
}

export const skillGroups: SkillGroup[] = [
  {
    key: 'languages',
    comment: { en: 'languages', es: 'lenguajes' },
    items: ['TypeScript', 'JavaScript (ES6+)', 'PHP', 'Java', 'Python', 'Go', 'GDScript', 'SQL'],
  },
  {
    key: 'ai',
    comment: {
      en: 'AI engineering: agents, RAG, local models and evaluation',
      es: 'ingeniería de IA: agentes, RAG, modelos locales y evaluación',
    },
    items: [
      'LangGraph',
      'LangChain',
      'Claude API',
      'Ollama (local LLMs)',
      'Multi-agent systems',
      'Structured outputs (Pydantic / Outlines)',
      'RAG / GraphRAG',
      'LangSmith',
      'Prompt engineering',
      'Local vision models (CLIP, transformers.js / ONNX)',
      'Zero-shot classification & embeddings',
      'Model evaluation (precision / coverage)',
      'OpenAI & Gemini APIs',
    ],
  },
  {
    key: 'backend',
    comment: { en: 'APIs, real-time and services', es: 'APIs, tiempo real y servicios' },
    items: [
      'NestJS',
      'Node.js',
      'Express',
      'Colyseus',
      'Socket.IO',
      'WebSockets',
      'REST APIs',
      'JWT / Passport',
      'Laravel',
      'Spring Boot',
      'Gin',
      'WildFly',
    ],
  },
  {
    key: 'frontend',
    comment: { en: 'web interfaces and state', es: 'interfaces web y estado' },
    items: [
      'React 19',
      'Angular 15 / 22',
      'Next.js',
      'Redux',
      'NgRx',
      'Vite',
      'MUI',
      'TailwindCSS',
      'Zustand',
      'Astro',
      'Three.js',
      'WebAudio',
      'MapLibre',
      'next-intl',
      'Figma',
      'HTML5 / CSS',
      'SVG / data viz',
    ],
  },
  {
    key: 'apps',
    comment: { en: 'mobile, desktop and games', es: 'móvil, escritorio y juegos' },
    items: [
      'Android',
      'Material 3',
      'NotificationListenerService',
      'MediaSession',
      'Electron',
      'Godot 4',
    ],
  },
  {
    key: 'databases',
    comment: { en: 'data modeling and search', es: 'modelado de datos y búsqueda' },
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Elasticsearch', 'TypeORM'],
  },
  {
    key: 'infra',
    comment: { en: 'the path to production', es: 'el camino a producción' },
    items: [
      'Linux',
      'Nginx',
      'Docker',
      'Podman',
      'AWS S3',
      'PM2',
      'Nx monorepo',
      'Git (GitHub / GitLab)',
      'GitHub Actions',
      'Vercel',
      'Gradle',
      'OpenAPI / Swagger',
    ],
  },
  {
    key: 'testing',
    comment: { en: 'automated testing', es: 'pruebas automatizadas' },
    items: ['Jest', 'Vitest', 'Playwright'],
  },
  {
    key: 'practices',
    comment: { en: 'how I work', es: 'cómo trabajo' },
    items: [
      'Clean Architecture',
      'Clean Code',
      'Microservices',
      'Multi-tenancy',
      'SaaS',
      'Real-time systems',
      'Design patterns',
      'Code review',
      'CI/CD',
      'Agile',
      'CSP',
    ],
  },
]
