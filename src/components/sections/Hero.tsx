import type { ReactNode } from 'react'
import Image from 'next/image'

import Container from '@/components/layout/Container'
import ExperienceCounter from '@/components/sections/ExperienceCounter'

import { profile } from '@/config/profile'
import { getYearsOfExperience } from '@/lib/dates/experience'

import type { Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/types'

type HeroProps = Readonly<{
  dictionary: Dictionary['hero']
  locale: Locale
}>

export default function Hero({ dictionary, locale }: HeroProps): ReactNode {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="py-12 md:py-16 lg:py-20"
    >
      <Container>
        <div className="grid items-center gap-10 md:gap-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-16">
          <div className="hero-enter flex min-w-0 flex-col items-start">
            <p className="mb-5 flex items-center gap-3 text-sm font-semibold text-accent md:text-base">
              <span aria-hidden="true" className="h-0.5 w-8 bg-primary" />
              {dictionary.role}
            </p>

            <h1
              id="hero-title"
              className="font-heading text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-[clamp(3rem,4.6vw,4rem)]"
            >
              {profile.name}
              <span className="text-primary">.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
              {dictionary.description}
            </p>

            <ul className="mt-7 flex flex-wrap gap-2">
              {profile.coreTechnologies.map((technology) => (
                <li
                  key={technology}
                  className="rounded-md bg-surface px-3 py-2 text-sm font-medium"
                >
                  {technology}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a
                href="#case-studies"
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-button bg-action px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-action-hover motion-reduce:transition-none"
              >
                {dictionary.viewWork}
                <span aria-hidden="true">↓</span>
              </a>

              <a
                href={profile.resume[locale]}
                download
                className="inline-flex min-h-12 items-center justify-center rounded-button border border-border px-6 py-3 text-sm font-semibold transition-colors duration-200 hover:bg-surface motion-reduce:transition-none"
              >
                {dictionary.downloadResume}
              </a>
            </div>
          </div>

          <div className="hero-enter hero-enter-portrait mx-auto w-full max-w-88 px-3 pb-3 lg:max-w-100">
            <div className="relative isolate">
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 translate-x-2 translate-y-2 rounded-card border border-primary/60 md:translate-x-3 md:translate-y-3"
              />
              <div className="overflow-hidden rounded-card bg-surface">
                <Image
                  src="/images/georginis-nascimento.webp"
                  alt={profile.name}
                  width={960}
                  height={1200}
                  loading="eager"
                  fetchPriority="high"
                  className="block h-auto w-full"
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute -left-2 top-8 h-16 w-1.5 rounded-full bg-primary"
              />
            </div>
          </div>
        </div>

        <dl className="hero-enter hero-enter-metrics mt-10 grid gap-5 border-t border-border/60 pt-7 sm:grid-cols-2 sm:gap-8 lg:mt-14">
          <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-5">
            <dt className="order-2 max-w-56 text-sm leading-relaxed text-muted">
              {dictionary.experienceLabel}
            </dt>
            <dd className="order-1 font-heading text-4xl font-bold text-accent md:text-5xl">
              <ExperienceCounter
                initialYears={getYearsOfExperience(profile.careerStart)}
                careerStart={profile.careerStart}
              />
            </dd>
          </div>
          <div className="flex flex-col items-start gap-2 sm:border-l sm:border-border/60 sm:pl-8">
            <dt className="order-2 text-sm text-muted">
              {dictionary.industriesLabel}
            </dt>
            <dd className="order-1 font-heading text-xl font-semibold md:text-2xl">
              {dictionary.industries}
            </dd>
          </div>
        </dl>
      </Container>
    </section>
  )
}
