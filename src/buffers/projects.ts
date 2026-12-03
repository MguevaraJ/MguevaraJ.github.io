import { projects as items } from '@/content/projects'
import type { BufferSource } from '@/editor/model/types'
import type { Locale } from '@/i18n/locale'

const copy = {
  en: {
    title: 'Projects',
    intro: 'Selected client work and personal projects, with links where available.',
    challenge: 'Challenge',
    approach: 'Approach',
    outcome: 'Outcome',
    stack: 'Stack',
  },
  es: {
    title: 'Proyectos',
    intro:
      'Una selección de trabajos para clientes y proyectos propios, con sus enlaces cuando están disponibles.',
    challenge: 'Reto',
    approach: 'Enfoque',
    outcome: 'Resultado',
    stack: 'Stack',
  },
} satisfies Record<Locale, unknown>

export function projects(locale: Locale): BufferSource {
  const t = copy[locale]

  return {
    id: 'projects',
    name: 'projects.md',
    filetype: 'markdown',
    lines: [
      `# ${t.title}`,
      '',
      `_${t.intro}_`,
      '',
      ...items.flatMap((project, index) => [
        `## ${index + 1}. ${project.name[locale]}`,
        `> ${project.context[locale]}`,
        '',
        `**${t.challenge}** — ${project.challenge[locale]}`,
        '',
        `**${t.approach}**`,
        ...project.approach[locale].map((item) => `- ${item}`),
        '',
        `**${t.outcome}**`,
        ...project.outcome[locale].map((item) => `- ${item}`),
        '',
        `**${t.stack}:** ${project.stack.map((tech) => `\`${tech}\``).join(' ')}`,
        ...(project.links ?? []).map((link) => `→ [${link.label}](${link.href})`),
        '',
        '---',
        '',
      ]),
    ].slice(0, -2),
  }
}
