import type { ReactNode } from 'react'

import Container from '@/components/layout/Container'

import { profile } from '@/config/profile'

import type { Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/types'

type HeroProps = Readonly<{
  dictionary: Dictionary['hero']
  locale: Locale
}>

export default function Hero({
  dictionary,
  locale,
}: HeroProps): ReactNode {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="py-16 md:py-20 lg:py-28"
    >
      <Container>
        <div
          className="
            grid items-center gap-12
            lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]
            lg:gap-20
          "
        >
          <div className="flex flex-col items-start">
            <p
              className="
                mb-5 text-sm font-semibold
                text-accent md:text-base
              "
            >
              {dictionary.role}
            </p>

            <h1
              id="hero-title"
              className="
                max-w-3xl font-heading
                text-4xl font-bold leading-tight
                tracking-tight sm:text-5xl lg:text-6xl
              "
            >
              {profile.name}
              <span className="text-primary">.</span>
            </h1>

            <p
              className="
                mt-6 max-w-2xl text-base
                leading-relaxed text-muted md:text-lg
              "
            >
              {dictionary.description}
            </p>

            <ul
              className="
                mt-7 flex flex-wrap gap-2
              "
            >
              {profile.coreTechnologies.map(
                (technology) => (
                  <li
                    key={technology}
                    className="
                      rounded-md bg-surface
                      px-3 py-2 text-sm font-medium
                    "
                  >
                    {technology}
                  </li>
                ),
              )}
            </ul>

            <div
              className="
                mt-8 flex w-full flex-col gap-3
                sm:w-auto sm:flex-row
              "
            >
              <a
                href="#case-studies"
                className="
                  inline-flex min-h-12 items-center
                  justify-center rounded-button
                  bg-action px-6 py-3
                  text-sm font-semibold text-white
                  transition-colors hover:bg-action-hover
                  motion-reduce:transition-none
                "
              >
                {dictionary.viewWork}
              </a>

              <a
                href={profile.resume[locale]}
                download
                className="
                  inline-flex min-h-12 items-center
                  justify-center rounded-button
                  border border-border px-6 py-3
                  text-sm font-semibold
                  transition-colors hover:bg-surface
                  motion-reduce:transition-none
                "
              >
                {dictionary.downloadResume}
              </a>
            </div>
          </div>

          <div
            className="
              grid gap-8 border-t border-border
              pt-8 sm:grid-cols-2
              lg:grid-cols-1 lg:border-l lg:border-t-0
              lg:pl-12 lg:pt-0
            "
          >
            <div>
              <p
                className="
                  font-heading text-5xl
                  font-bold text-accent
                  lg:text-6xl
                "
              >
                {profile.yearsOfExperience}
              </p>

              <p
                className="
                  mt-2 max-w-56 text-sm
                  leading-relaxed text-muted
                "
              >
                {dictionary.experienceLabel}
              </p>
            </div>

            <div>
              <p
                className="
                  font-heading text-xl
                  font-semibold md:text-2xl
                "
              >
                {dictionary.industries}
              </p>

              <p className="mt-2 text-sm text-muted">
                {dictionary.industriesLabel}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}