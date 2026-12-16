import type { ReactNode } from 'react'
import Container from '@/components/layout/Container'
import Reveal from '@/components/layout/Reveal'

type SectionProps = Readonly<{
  id: string
  title: string
  description?: string
  animateContent?: boolean
  children: ReactNode
}>

export default function Section({
  id,
  title,
  description,
  animateContent = true,
  children,
}: SectionProps): ReactNode {
  const titleId = `${id}-title`

  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className="border-t border-border/50 py-(--section-spacing-mobile) md:py-(--section-spacing-tablet) lg:py-(--section-spacing-desktop)"
    >
      <Container>
        <Reveal className="mb-10 md:mb-14">
          <div
            aria-hidden="true"
            className="mb-4 h-1 w-10 rounded-full bg-primary"
          />
          <h2
            id={titleId}
            className="font-heading text-2xl font-bold tracking-tight md:text-4xl"
          >
            {title}
          </h2>
          {description && (
            <p className="mt-4 max-w-2xl leading-relaxed text-muted">
              {description}
            </p>
          )}
        </Reveal>
        {animateContent ? <Reveal>{children}</Reveal> : children}
      </Container>
    </section>
  )
}
