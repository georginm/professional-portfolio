import type { ReactNode } from 'react'

import Container from '@/components/layout/Container'
import CopyrightYear from '@/components/layout/CopyrightYear'
import { profile } from '@/config/profile'
import type { Dictionary } from '@/i18n/types'

type FooterProps = Readonly<{
  dictionary: Dictionary['footer']
}>

export default function Footer({ dictionary }: FooterProps): ReactNode {
  return (
    <footer className="border-t border-border/50 bg-surface/35 py-8 md:py-10">
      <Container>
        <div className="flex flex-col gap-5 text-sm md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-heading text-base font-bold">
              {profile.name}
              <span aria-hidden="true" className="text-primary">
                .
              </span>
            </p>
            <p className="mt-1 text-muted">{dictionary.tagline}</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href={profile.links.linkedin}
              className="inline-flex min-h-11 items-center font-medium text-muted transition-colors hover:text-accent motion-reduce:transition-none"
            >
              LinkedIn
            </a>
            <a
              href={profile.links.github}
              className="inline-flex min-h-11 items-center font-medium text-muted transition-colors hover:text-accent motion-reduce:transition-none"
            >
              GitHub
            </a>
            <a
              href="#home"
              className="inline-flex min-h-11 items-center gap-2 rounded-button border border-border/60 px-4 font-medium text-accent transition-colors hover:bg-surface motion-reduce:transition-none"
            >
              {dictionary.backToTop}
              <span aria-hidden="true">↑</span>
            </a>
          </div>
        </div>
        <p className="mt-6 border-t border-border/50 pt-5 text-xs text-muted">
          © <CopyrightYear initialYear={new Date().getFullYear()} />{' '}
          {profile.name}
        </p>
      </Container>
    </footer>
  )
}
