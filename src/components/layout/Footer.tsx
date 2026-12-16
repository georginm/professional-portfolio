import type { ReactNode } from 'react'

import Container from '@/components/layout/Container'
import { profile } from '@/config/profile'
import type { Dictionary } from '@/i18n/types'

type FooterProps = Readonly<{
  dictionary: Dictionary['footer']
}>

export default function Footer({ dictionary }: FooterProps): ReactNode {
  return (
    <footer className="border-t border-border/50 py-8">
      <Container>
        <div className="flex flex-col gap-5 text-sm md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-semibold">{profile.name}</p>
            <p className="mt-1 text-muted">{dictionary.tagline}</p>
          </div>
          <a
            href="#home"
            className="inline-flex min-h-11 items-center self-start font-medium text-accent underline-offset-4 hover:underline"
          >
            {dictionary.backToTop}
            <span aria-hidden="true" className="ml-2">
              ↑
            </span>
          </a>
        </div>
      </Container>
    </footer>
  )
}
