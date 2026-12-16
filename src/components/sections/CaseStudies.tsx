import type { ReactNode } from 'react'

import Section from '@/components/layout/Section'
import Reveal from '@/components/layout/Reveal'
import CaseStudyFlow from './CaseStudyFlow'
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

function FeaturedCaseStudy({
  study,
  dictionary,
}: CaseStudyArticleProps): ReactNode {
  const content = dictionary.entries[study.id]
  const titleId = `${study.id}-title`

  return (
    <article
      aria-labelledby={titleId}
      className="min-w-0 rounded-card border border-border/60 p-5 transition-colors hover:border-accent/60 motion-reduce:transition-none md:p-8"
    >
      <p className="text-sm font-semibold text-accent">{study.company}</p>
      <h3
        id={titleId}
        className="mt-2 font-heading text-xl font-bold tracking-tight md:text-2xl"
      >
        {content.title}
      </h3>
      <div className="mt-6 grid items-start gap-6 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:gap-10">
        <div>
          <div className="border-l-2 border-primary pl-4">
            <p className="font-heading text-3xl font-bold text-accent md:text-4xl">
              {content.highlight}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {content.highlightDetail}
            </p>
          </div>
          <p className="mt-5 leading-relaxed text-muted">
            {content.contribution}
          </p>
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
        </div>
        {content.flow && (
          <CaseStudyFlow label={dictionary.flowLabel} steps={content.flow} />
        )}
      </div>
      <details className="group mt-6 border-t border-border/50 pt-4">
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-button text-sm font-semibold text-accent hover:underline [&::-webkit-details-marker]:hidden">
          <span className="group-open:hidden">{dictionary.expandLabel}</span>
          <span className="hidden group-open:inline">
            {dictionary.collapseLabel}
          </span>
          <svg
            aria-hidden="true"
            className="size-5 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </summary>
        <div className="mt-4 grid gap-5 md:grid-cols-2 md:gap-8">
          <div>
            <h4 className="font-semibold">{dictionary.contextLabel}</h4>
            <p className="mt-2 leading-relaxed text-muted">{content.context}</p>
          </div>
          <div>
            <h4 className="font-semibold">{dictionary.outcomeLabel}</h4>
            <p className="mt-2 leading-relaxed text-muted">{content.outcome}</p>
          </div>
        </div>
      </details>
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
      animateContent={false}
    >
      <div className="space-y-6 md:space-y-8">
        {featuredStudies.map((study) => (
          <Reveal key={study.id}>
            <FeaturedCaseStudy study={study} dictionary={dictionary} />
          </Reveal>
        ))}
      </div>

      <div className="mt-14 border-t border-border/50 pt-10">
        <p className="font-heading text-xl font-semibold md:text-2xl">
          {dictionary.additionalTitle}
        </p>
        <div className="mt-8 grid gap-10 lg:grid-cols-2">
          {additionalStudies.map((study) => (
            <Reveal key={study.id}>
              <CaseStudyArticle study={study} dictionary={dictionary} />
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
