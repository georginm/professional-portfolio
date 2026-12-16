import type { ReactNode } from 'react'
import Section from '@/components/layout/Section'
import type { Dictionary } from '@/i18n/types'

type AboutProps = Readonly<{ dictionary: Dictionary['about'] }>

export default function About({ dictionary }: AboutProps): ReactNode {
  return (
    <Section id="about" title={dictionary.title}>
      <div className="max-w-3xl">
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
        <div className="mt-8 border-l-2 border-primary pl-5">
          <p className="text-sm font-medium text-muted">
            {dictionary.educationLabel}
          </p>
          <p className="mt-2 font-semibold">{dictionary.degree}</p>
        </div>
      </div>
    </Section>
  )
}
