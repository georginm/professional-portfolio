import type { ReactNode } from 'react'

import Section from '@/components/layout/Section'
import { projects, type Project } from '@/config/projects'
import type { Dictionary } from '@/i18n/types'

type ProjectsProps = Readonly<{
  dictionary: Dictionary['projects']
}>

type ProjectCardProps = Readonly<{
  project: Project
  dictionary: Dictionary['projects']
}>

function ProjectCard({ project, dictionary }: ProjectCardProps): ReactNode {
  const content = dictionary.entries[project.id]
  const status =
    project.category === 'learning' ? dictionary.learningStatus : content.status

  return (
    <article className="interactive-card group flex h-full min-w-0 flex-col rounded-card border border-border/60 p-6 md:p-8">
      <h4 className="font-heading text-xl font-bold">{project.name}</h4>
      {status && (
        <p
          className={`mt-2 text-sm font-medium ${project.category === 'learning' ? 'text-muted' : 'text-accent'}`}
        >
          {status}
        </p>
      )}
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
        aria-label={`${content.linkLabel} — ${project.name}`}
        className="mt-6 inline-flex min-h-11 items-center self-start font-semibold text-accent underline-offset-4 hover:underline"
      >
        {content.linkLabel}
        <span
          aria-hidden="true"
          className="ml-2 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 motion-reduce:transition-none"
        >
          ↗
        </span>
      </a>
    </article>
  )
}

export default function Projects({ dictionary }: ProjectsProps): ReactNode {
  const currentProjects = projects.filter(
    (project) => project.category === 'current',
  )
  const learningProjects = projects.filter(
    (project) => project.category === 'learning',
  )

  return (
    <Section
      id="projects"
      title={dictionary.title}
      description={dictionary.description}
    >
      <div>
        <h3 className="font-heading text-lg font-semibold md:text-xl">
          {dictionary.currentTitle}
        </h3>
        <div className="mt-5 grid gap-6 lg:grid-cols-2">
          {currentProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              dictionary={dictionary}
            />
          ))}
        </div>
      </div>
      <div className="mt-12 border-t border-border/50 pt-8 md:mt-16 md:pt-10">
        <h3 className="font-heading text-lg font-semibold md:text-xl">
          {dictionary.learningTitle}
        </h3>
        <p className="mt-3 max-w-3xl leading-relaxed text-muted">
          {dictionary.learningDescription}
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {learningProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              dictionary={dictionary}
            />
          ))}
        </div>
      </div>
    </Section>
  )
}
