import type { ReactNode } from 'react'
import { notFound } from 'next/navigation'

import Navbar from '@/components/layout/Navbar'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Experience from '@/components/sections/Experience'
import CaseStudies from '@/components/sections/CaseStudies'
import Skills from '@/components/sections/Skills'
import Projects from '@/components/sections/Projects'
import Contact from '@/components/sections/Contact'
import Footer from '@/components/layout/Footer'

import { resolveLocale, type LocaleParams } from '@/i18n/config'

import { getDictionary } from '@/i18n/getDictionary'

type HomeProps = Readonly<{
  params: Promise<LocaleParams>
}>

export default async function Home({ params }: HomeProps): Promise<ReactNode> {
  const { locale: segments } = await params
  const locale = resolveLocale(segments)

  if (!locale) {
    notFound()
  }

  const dictionary = await getDictionary(locale)

  return (
    <>
      <a
        href="#main-content"
        className="
          fixed top-4 left-4 z-[60]
          -translate-y-[200%]
          rounded-button bg-foreground
          px-4 py-3 text-sm font-semibold
          text-background
          focus:translate-y-0
        "
      >
        {dictionary.navigation.skipToContent}
      </a>

      <Navbar
        navigation={dictionary.navigation}
        theme={dictionary.theme}
        locale={locale}
      />

      <main id="main-content" tabIndex={-1}>
        <Hero dictionary={dictionary.hero} locale={locale} />
        <About dictionary={dictionary.about} />
        <Experience dictionary={dictionary.experience} locale={locale} />
        <CaseStudies dictionary={dictionary.caseStudies} />
        <Skills dictionary={dictionary.skills} />
        <Projects dictionary={dictionary.projects} />
        <Contact dictionary={dictionary.contact} />
      </main>

      <Footer dictionary={dictionary.footer} />
    </>
  )
}
