import type { ReactNode } from 'react'

import type { CaseStudy } from '@/config/caseStudies'
import type { CaseStudiesDictionary } from '@/i18n/types'

type ContributionCardProps = Readonly<{
  study: CaseStudy
  dictionary: CaseStudiesDictionary
}>

export default function ContributionCard({
  study,
  dictionary,
}: ContributionCardProps): ReactNode {
  const content = dictionary.entries[study.id]
  const titleId = `${study.id}-title`

  return (
    <article
      aria-labelledby={titleId}
      className="flex min-w-0 flex-1 flex-col rounded-card border border-border/60 bg-background p-5 transition-colors hover:border-accent/60 motion-reduce:transition-none md:p-6"
    >
      <p className="text-xs font-semibold tracking-wide text-accent">
        {study.company}
      </p>
      <h4
        id={titleId}
        className="mt-3 font-heading text-lg font-bold leading-snug"
      >
        {content.title}
      </h4>
      <p className="mt-4 text-sm leading-relaxed text-muted">
        {content.contribution}
      </p>
      <div className="mt-5 border-l-2 border-primary pl-3">
        <p className="font-heading text-lg font-bold text-accent">
          {content.highlight}
        </p>
        <p className="mt-1 text-xs leading-relaxed text-muted">
          {content.highlightDetail}
        </p>
      </div>
      <ul className="mt-auto flex flex-wrap gap-2 pt-5">
        {study.technologies.map((technology) => (
          <li
            key={technology}
            className="rounded-md bg-surface px-2.5 py-1 text-xs font-medium"
          >
            {technology}
          </li>
        ))}
      </ul>
      <details className="group mt-5 border-t border-border/50 pt-2">
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 text-sm font-semibold text-accent hover:underline [&::-webkit-details-marker]:hidden">
          <span className="group-open:hidden">{dictionary.expandLabel}</span>
          <span className="hidden group-open:inline">
            {dictionary.collapseLabel}
          </span>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-4 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </summary>
        <div className="space-y-4 pb-2 pt-3 text-sm leading-relaxed text-muted">
          <div>
            <h5 className="font-semibold text-foreground">
              {dictionary.contextLabel}
            </h5>
            <p className="mt-1">{content.context}</p>
          </div>
          <div>
            <h5 className="font-semibold text-foreground">
              {dictionary.outcomeLabel}
            </h5>
            <p className="mt-1">{content.outcome}</p>
          </div>
        </div>
      </details>
    </article>
  )
}
