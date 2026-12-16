import type { ReactNode } from 'react'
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
    <Section id="experience" title={dictionary.title}>
      <ol className="ml-2 space-y-12 border-l border-border">
        {experiences.map((experience) => {
          const content = dictionary.entries[experience.id]
          return (
            <li key={experience.id} className="relative pl-7 md:pl-10">
              <span
                aria-hidden="true"
                className="absolute -left-[7px] top-1 size-[13px] rounded-full border-2 border-background bg-primary"
              />
              <p className="text-sm font-medium text-muted">
                <time dateTime={experience.startDate}>
                  {formatExperienceDate(experience.startDate, locale)}
                </time>
                {' — '}
                {experience.endDate ? (
                  <time dateTime={experience.endDate}>
                    {formatExperienceDate(experience.endDate, locale)}
                  </time>
                ) : (
                  dictionary.present
                )}
              </p>
              <h3 className="mt-3 font-heading text-xl font-bold md:text-2xl">
                {experience.company}
              </h3>
              <p className="mt-2 font-semibold text-accent">{content.role}</p>
              <p className="mt-1 text-sm text-muted">{content.industry}</p>
              <p className="mt-5 max-w-3xl leading-relaxed text-muted">
                {content.description}
              </p>
              <ul className="mt-5 max-w-3xl list-disc space-y-3 pl-5 text-muted">
                {content.highlights.map((highlight) => (
                  <li key={highlight} className="leading-relaxed">
                    {highlight}
                  </li>
                ))}
              </ul>
              <ul className="mt-6 flex flex-wrap gap-2">
                {experience.technologies.map((technology) => (
                  <li
                    key={technology}
                    className="rounded-md bg-surface px-3 py-1.5 text-sm font-medium"
                  >
                    {technology}
                  </li>
                ))}
              </ul>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
