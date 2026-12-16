import type { ReactNode } from 'react'
import Reveal from '@/components/layout/Reveal'
import Section from '@/components/layout/Section'
import { experiences } from '@/config/experience'
import { getHtmlLang, type Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/types'

type ExperienceProps = Readonly<{
  dictionary: Dictionary['experience']
  locale: Locale
}>

function formatExperienceDate(date: string, locale: Locale): string {
  return new Intl.DateTimeFormat(getHtmlLang(locale), {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${date}-01T00:00:00Z`))
}

export default function Experience({
  dictionary,
  locale,
}: ExperienceProps): ReactNode {
  return (
    <Section id="experience" title={dictionary.title} animateContent={false}>
      <ol className="ml-2 space-y-10 border-l border-border/70 md:space-y-14">
        {experiences.map((experience) => {
          const content = dictionary.entries[experience.id]
          const titleId = `experience-${experience.id}-title`

          return (
            <li key={experience.id} className="relative pl-5 sm:pl-8 lg:pl-12">
              <span
                aria-hidden="true"
                className="absolute -left-[7px] top-7 size-[13px] rounded-full border-2 border-background bg-primary ring-4 ring-primary/15"
              />
              <Reveal>
                <article
                  aria-labelledby={titleId}
                  className="grid min-w-0 gap-6 rounded-card border border-border/50 p-5 transition-colors duration-300 hover:border-accent/60 motion-reduce:transition-none sm:p-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-10 lg:p-8"
                >
                  <header className="min-w-0">
                    <div className="flex items-start gap-4 lg:flex-col lg:gap-5">
                      <span
                        aria-hidden="true"
                        className="flex size-14 shrink-0 items-center justify-center rounded-xl border border-border/50 bg-surface font-heading text-2xl font-bold text-accent"
                      >
                        {experience.company.slice(0, 1)}
                      </span>
                      <div className="min-w-0">
                        <h3
                          id={titleId}
                          className="font-heading text-xl font-bold tracking-tight md:text-2xl"
                        >
                          {experience.company}
                        </h3>
                        <p className="mt-1 text-sm text-muted">
                          {content.industry}
                        </p>
                      </div>
                    </div>
                    <p className="mt-5 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm font-medium text-muted">
                      <time dateTime={experience.startDate}>
                        {formatExperienceDate(experience.startDate, locale)}
                      </time>
                      <span aria-hidden="true">—</span>
                      {experience.endDate ? (
                        <time dateTime={experience.endDate}>
                          {formatExperienceDate(experience.endDate, locale)}
                        </time>
                      ) : (
                        <span className="rounded-full bg-surface px-2.5 py-1 text-accent">
                          {dictionary.present}
                        </span>
                      )}
                    </p>
                  </header>

                  <div className="min-w-0 border-t border-border/50 pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                    <p className="font-heading text-lg font-semibold text-accent md:text-xl">
                      {content.role}
                    </p>
                    <p className="mt-3 leading-relaxed text-muted">
                      {content.description}
                    </p>
                    <ul className="mt-5 space-y-3 text-muted">
                      {content.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-baseline gap-3 leading-relaxed"
                        >
                          <span
                            aria-hidden="true"
                            className="size-1.5 shrink-0 rounded-full bg-primary"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                    <ul className="mt-6 flex flex-wrap gap-2 border-t border-border/50 pt-5">
                      {experience.technologies.map((technology) => (
                        <li
                          key={technology}
                          className="rounded-md bg-surface px-3 py-1.5 text-sm font-medium"
                        >
                          {technology}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
