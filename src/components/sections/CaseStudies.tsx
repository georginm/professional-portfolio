import type { ReactNode } from 'react'

import Section from '@/components/layout/Section'
import { caseStudies, type CaseStudy } from '@/config/caseStudies'
import type { CaseStudiesDictionary } from '@/i18n/types'

type CaseStudiesProps = Readonly<{
  dictionary: CaseStudiesDictionary
}>

type CaseStudyArticleProps = Readonly<{
  study: CaseStudy
  dictionary: CaseStudiesDictionary
}>

function CaseStudyArticle({
  study,
  dictionary,
}: CaseStudyArticleProps): ReactNode {
  const content = dictionary.entries[study.id]
  const titleId = `${study.id}-title`

  return (
    <article aria-labelledby={titleId} className="min-w-0">
      <p className="text-sm font-semibold text-accent">{study.company}</p>
      <h3
        id={titleId}
        className="mt-2 font-heading text-xl font-bold tracking-tight md:text-2xl"
      >
        {content.title}
      </h3>

      <div
        className={
          study.featured
            ? 'mt-6 grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]'
            : 'mt-5 space-y-5'
        }
      >
        <div className="space-y-5">
          <div>
            <h4 className="font-semibold">{dictionary.contextLabel}</h4>
            <p className="mt-2 leading-relaxed text-muted">{content.context}</p>
          </div>
          <div>
            <h4 className="font-semibold">{dictionary.contributionLabel}</h4>
            <p className="mt-2 leading-relaxed text-muted">
              {content.contribution}
            </p>
          </div>
          <div>
            <h4 className="font-semibold">{dictionary.outcomeLabel}</h4>
            <p className="mt-2 leading-relaxed text-muted">{content.outcome}</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-card border border-border/50 bg-surface p-5 md:p-6">
            <p className="font-heading text-2xl font-bold text-accent">
              {content.highlight}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {content.highlightDetail}
            </p>
          </div>

          {content.flow && (
            <div>
              <h4 className="text-sm font-semibold">{dictionary.flowLabel}</h4>
              <ol className="mt-3 space-y-2 border-l border-border pl-4">
                {content.flow.map((step, index) => (
                  <li key={step} className="flex items-baseline gap-3 text-sm">
                    <span aria-hidden="true" className="font-mono text-accent">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </div>

      <ul className="mt-6 flex flex-wrap gap-2">
        {study.technologies.map((technology) => (
          <li
            key={technology}
            className="rounded-md bg-surface px-3 py-1.5 text-sm font-medium"
          >
            {technology}
          </li>
        ))}
      </ul>
    </article>
  )
}

export default function CaseStudies({
  dictionary,
}: CaseStudiesProps): ReactNode {
  const featuredStudies = caseStudies.filter((study) => study.featured)
  const additionalStudies = caseStudies.filter((study) => !study.featured)

  return (
    <Section
      id="case-studies"
      title={dictionary.title}
      description={dictionary.description}
    >
      <div className="divide-y divide-border/50">
        {featuredStudies.map((study) => (
          <div key={study.id} className="py-10 first:pt-0 last:pb-0 md:py-12">
            <CaseStudyArticle study={study} dictionary={dictionary} />
          </div>
        ))}
      </div>

      <div className="mt-14 border-t border-border/50 pt-10">
        <p className="font-heading text-xl font-semibold md:text-2xl">
          {dictionary.additionalTitle}
        </p>
        <div className="mt-8 grid gap-10 lg:grid-cols-2">
          {additionalStudies.map((study) => (
            <CaseStudyArticle
              key={study.id}
              study={study}
              dictionary={dictionary}
            />
          ))}
        </div>
      </div>
    </Section>
  )
}
