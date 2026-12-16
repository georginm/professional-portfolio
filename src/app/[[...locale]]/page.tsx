import type { ReactNode } from 'react'
import { notFound } from 'next/navigation'

import Navbar from '@/components/layout/Navbar'
import Hero from '@/components/sections/Hero'

import {
  resolveLocale,
  type LocaleParams,
} from '@/i18n/config'

import { getDictionary } from '@/i18n/getDictionary'

type HomeProps = Readonly<{
  params: Promise<LocaleParams>
}>

export default async function Home({
  params,
}: HomeProps): Promise<ReactNode> {
  const { locale: segments } = await params
  const locale = resolveLocale(segments)

  if (!locale) {
    notFound()
  }

  const dictionary = await getDictionary(locale)

  return (
    <>
      <Navbar
        dictionary={dictionary}
        locale={locale}
      />

      <main id="main-content">
        <Hero
          dictionary={dictionary.hero}
          locale={locale}
        />
      </main>
    </>
  )
}