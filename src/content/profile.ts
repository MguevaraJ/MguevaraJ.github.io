import type { Profile } from './types'

const base = import.meta.env.BASE_URL

export const profile: Profile = {
  name: 'Moisés Guevara',
  role: { en: 'Fullstack Developer', es: 'Desarrollador Fullstack' },
  headline: 'TypeScript · NestJS · React · Angular',
  location: {
    en: 'Anzoátegui, Venezuela · Remote (UTC-4)',
    es: 'Anzoátegui, Venezuela · Remoto (UTC-4)',
  },
  availability: {
    en: 'Open to remote fullstack / backend roles and contract work.',
    es: 'Disponible para roles fullstack / backend remotos y proyectos por contrato.',
  },
  summary: {
    en: [
      'I have spent more than six years building and shipping fullstack systems in TypeScript while working remotely from Venezuela. My backend work spans Node.js, NestJS, Spring Boot and Go/Gin, including multi-tenant SaaS, REST and WebSocket APIs, and real-time state synchronization.',
      'On the frontend I work with React, Next.js and Angular. I led an AngularJS → Angular 15 migration that cut load time by about 90%, and maintained microservices with 99.9% uptime. I also handle SQL and NoSQL data modeling, Linux infrastructure and automated deployments.',
      'Lately I have been going deep into AI engineering. I designed and built a multi-agent coding system with LangGraph (Supervisor pattern) that pairs Claude with local models served by Ollama: structured output end to end, graph-based code retrieval (my own GraphRAG), sandboxed execution of generated code and tracing with LangSmith. In production, I shipped an AI-assisted 360° content generator at VR Academy.',
      'I also ship my own products. F2+F3 is an open-source desktop app (Electron, React) with a Java game mod and an Astro site, where a local vision model (CLIP, running on the user’s machine) reads screenshots. I measured its reliability against a labelled dataset and published the numbers, and it can also plug into Claude, OpenAI, Gemini or Ollama.',
    ],
    es: [
      'Llevo más de seis años construyendo y llevando a producción sistemas fullstack en TypeScript desde Venezuela, de forma remota. Mi trabajo de backend abarca Node.js, NestJS, Spring Boot y Go/Gin, con SaaS multi-tenant, APIs REST y WebSocket y sincronización de estado en tiempo real.',
      'En el frontend trabajo con React, Next.js y Angular. Lideré una migración de AngularJS a Angular 15 que redujo el tiempo de carga cerca de un 90 % y mantuve microservicios con un 99,9 % de disponibilidad. También me encargo del modelado de datos SQL y NoSQL, la infraestructura Linux y los despliegues automatizados.',
      'Últimamente me he metido a fondo en ingeniería de IA. Diseñé y construí un sistema multiagente de programación con LangGraph (patrón Supervisor) que combina Claude con modelos locales servidos por Ollama: salida estructurada de extremo a extremo, recuperación de contexto basada en un grafo del código (un GraphRAG propio), ejecución aislada del código generado y trazas con LangSmith. En producción, entregué un generador de contenido 360° asistido por IA en VR Academy.',
      'También publico mis propios productos. F2+F3 es una app de escritorio open source (Electron, React) con un mod del juego en Java y un sitio en Astro, donde un modelo de visión local (CLIP, corriendo en el equipo del usuario) lee las capturas. Medí su fiabilidad contra un conjunto de datos etiquetado y publiqué las cifras, y además se integra con Claude, OpenAI, Gemini u Ollama.',
    ],
  },
  strengths: {
    en: [
      '**Backend that holds up in production** — multi-tenancy, REST & WebSocket APIs, real-time sync.',
      '**Frontend at scale** — React and Angular, including legacy migrations.',
      '**AI engineering** — multi-agent systems with LangGraph, Claude and local LLMs, structured outputs, RAG and measured evaluation.',
      '**Architecture that survives growth** — Clean Architecture, Nx monorepos, shared libraries.',
      '**Ownership end to end** — Linux, Nginx, Docker and automated deploys.',
    ],
    es: [
      '**Backend que aguanta en producción** — multi-tenancy, APIs REST y WebSocket, sincronización en tiempo real.',
      '**Frontend a escala** — React y Angular, incluyendo migraciones de sistemas legacy.',
      '**Ingeniería de IA** — sistemas multiagente con LangGraph, Claude y LLMs locales, salida estructurada, RAG y evaluación medida.',
      '**Arquitectura que sobrevive al crecimiento** — Clean Architecture, monorepos Nx, librerías compartidas.',
      '**Responsabilidad de punta a punta** — Linux, Nginx, Docker y despliegues automatizados.',
    ],
  },
  email: 'mguevaraj27@gmail.com',
  links: {
    github: { label: 'github.com/MguevaraJ', href: 'https://github.com/MguevaraJ' },
    linkedin: {
      label: 'linkedin.com/in/moisesguevara',
      href: 'https://www.linkedin.com/in/moisesguevara/',
    },
    source: {
      label: 'github.com/MguevaraJ/MguevaraJ.github.io',
      href: 'https://github.com/MguevaraJ/MguevaraJ.github.io',
    },
  },
  languages: [
    { name: { en: 'Spanish', es: 'Español' }, level: { en: 'Native', es: 'Nativo' } },
    { name: { en: 'English', es: 'Inglés' }, level: { en: 'Basic', es: 'Básico' } },
  ],
  // TODO: fill in and uncomment once the CV has the real data.
  // education: {
  //   degree: { en: 'B.Sc. Computer Engineering', es: 'Ingeniería en Informática' },
  //   institution: 'University name',
  //   year: '2020',
  // },
  cv: {
    en: `${base}cv/Moises-Guevara-CV-EN.pdf`,
    es: `${base}cv/Moises-Guevara-CV-ES.pdf`,
  },
}
