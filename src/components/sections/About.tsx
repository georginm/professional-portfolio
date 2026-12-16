import type { ReactNode } from 'react'
import Section from '@/components/layout/Section'
import type { Dictionary } from '@/i18n/types'

type AboutProps = Readonly<{ dictionary: Dictionary['about'] }>

export default function About({ dictionary }: AboutProps): ReactNode {
  return (
    <Section id="about" title={dictionary.title}>
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-16">
        <div className="space-y-5">
          {dictionary.paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="text-base leading-relaxed text-muted md:text-lg"
            >
              {paragraph}
            </p>
          ))}
        </div>
        <div className="space-y-7 rounded-card border border-border/60 bg-surface/40 p-6 md:p-8">
          <div>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="mb-3 size-7 text-accent"
            >
              <path d="M2 10 12 5l10 5-10 5-10-5Z" />
              <path d="M6 12v5c3 3 9 3 12 0v-5M22 10v6" />
            </svg>
            <h3 className="font-heading text-base font-semibold">
              {dictionary.educationLabel}
            </h3>
            <p className="mt-2 leading-relaxed text-muted">
              {dictionary.degree}
            </p>
          </div>
          <div className="border-t border-border/60 pt-6">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="mb-3 size-7 text-accent"
            >
              <circle cx="12" cy="12" r="9" />
              <ellipse cx="12" cy="12" rx="4" ry="9" />
              <path d="M3 12h18" />
            </svg>
            <h3 className="font-heading text-base font-semibold">
              {dictionary.languagesLabel}
            </h3>
            <dl className="mt-4 divide-y divide-border/60">
              <div className="flex items-center justify-between gap-3 pb-3">
                <dt className="font-medium">{dictionary.portuguese}</dt>
                <dd className="text-sm text-muted">{dictionary.nativeLevel}</dd>
              </div>
              <div className="flex items-center justify-between gap-3 pt-3">
                <dt className="font-medium">{dictionary.english}</dt>
                <dd className="font-heading text-xl font-bold text-accent">
                  {dictionary.englishLevel}
                </dd>
              </div>
            </dl>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {dictionary.englishAssessment}
            </p>
          </div>
        </div>
      </div>
    </Section>
  )
}
