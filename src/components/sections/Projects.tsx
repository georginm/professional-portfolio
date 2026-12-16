import type { ReactNode } from 'react'

import Section from '@/components/layout/Section'
import { projects } from '@/config/projects'
import type { Dictionary } from '@/i18n/types'

type ProjectsProps = Readonly<{
  dictionary: Dictionary['projects']
}>

export default function Projects({ dictionary }: ProjectsProps): ReactNode {
  return (
    <Section
      id="projects"
      title={dictionary.title}
      description={dictionary.description}
    >
      <div className="grid gap-6">
        {projects.map((project) => {
          const content = dictionary.entries[project.id]
          return (
            <article
              key={project.id}
              className="flex min-w-0 flex-col rounded-card border border-border/60 p-6 md:p-8"
            >
              <h3 className="font-heading text-xl font-bold">{project.name}</h3>
              <p className="mt-4 grow leading-relaxed text-muted">
                {content.description}
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <li
                    key={technology}
                    className="rounded-md bg-surface px-3 py-1.5 text-sm"
                  >
                    {technology}
                  </li>
                ))}
              </ul>
              <a
                href={project.href}
                className="mt-6 inline-flex min-h-11 items-center self-start font-semibold text-accent underline-offset-4 hover:underline"
              >
                {content.linkLabel}
                <span aria-hidden="true" className="ml-2">
                  ↗
                </span>
              </a>
            </article>
          )
        })}
      </div>
    </Section>
  )
}
