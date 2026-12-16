import type { ReactNode } from 'react'

import Section from '@/components/layout/Section'
import { profile } from '@/config/profile'
import type { Dictionary } from '@/i18n/types'

type ContactProps = Readonly<{
  dictionary: Dictionary['contact']
}>

export default function Contact({ dictionary }: ContactProps): ReactNode {
  return (
    <Section id="contact" title={dictionary.title}>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div>
          <p className="max-w-2xl text-lg leading-relaxed text-muted">
            {dictionary.description}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={profile.links.linkedin}
              className="inline-flex min-h-12 items-center rounded-button bg-action px-6 py-3 text-sm font-semibold text-white hover:bg-action-hover"
            >
              LinkedIn{' '}
              <span aria-hidden="true" className="ml-2">
                ↗
              </span>
            </a>
            <a
              href={profile.links.github}
              className="inline-flex min-h-12 items-center rounded-button border border-border px-6 py-3 text-sm font-semibold hover:bg-surface"
            >
              GitHub{' '}
              <span aria-hidden="true" className="ml-2">
                ↗
              </span>
            </a>
          </div>
        </div>
        <div className="rounded-card border border-border/60 p-6 md:p-8">
          <h3 className="font-heading text-lg font-semibold">
            {dictionary.resumeTitle}
          </h3>
          <ul className="mt-4 space-y-2">
            <li>
              <a
                href={profile.resume.pt}
                download
                className="inline-flex min-h-11 items-center font-medium text-accent underline-offset-4 hover:underline"
              >
                {dictionary.resumePortuguese}{' '}
                <span aria-hidden="true" className="ml-2">
                  ↓
                </span>
              </a>
            </li>
            <li>
              <a
                href={profile.resume.en}
                download
                className="inline-flex min-h-11 items-center font-medium text-accent underline-offset-4 hover:underline"
              >
                {dictionary.resumeEnglish}{' '}
                <span aria-hidden="true" className="ml-2">
                  ↓
                </span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </Section>
  )
}
