import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import { ThemeProvider } from '@teispace/next-themes'
import { notFound } from 'next/navigation'

import '@/app/globals.css'

import { inter, montserrat } from '@/config/fonts'
import { profile } from '@/config/profile'

import { siteUrl, isIndexable, getLocaleUrl } from '@/config/site'

import {
  getHtmlLang,
  getStaticLocaleParams,
  resolveLocale,
  type LocaleParams,
} from '@/i18n/config'

import { getDictionary } from '@/i18n/getDictionary'

export const dynamicParams = false

export function generateStaticParams(): LocaleParams[] {
  return getStaticLocaleParams()
}

type RootLayoutProps = Readonly<{
  children: ReactNode
  params: Promise<LocaleParams>
}>

export async function generateMetadata({
  params,
}: {
  params: Promise<LocaleParams>
}): Promise<Metadata> {
  const { locale: segments } = await params
  const locale = resolveLocale(segments)

  if (!locale) {
    return {}
  }

  const dictionary = await getDictionary(locale)
  const { title, description } = dictionary.seo
  const socialImage = `/social/portfolio-${locale}.png`

  return {
    metadataBase: siteUrl,

    title,
    description,

    authors: [{ name: profile.name }],
    icons: { icon: '/portfolio-icon.svg' },

    robots: {
      index: isIndexable,
      follow: isIndexable,
    },

    alternates: {
      canonical: getLocaleUrl(locale),
      languages: {
        'pt-BR': getLocaleUrl('pt'),
        en: getLocaleUrl('en'),
        'x-default': siteUrl.href,
      },
    },

    openGraph: {
      type: 'website',
      siteName: profile.name,
      url: getLocaleUrl(locale),
      title,
      description,
      locale: locale === 'pt' ? 'pt_BR' : 'en_US',
      alternateLocale: [locale === 'pt' ? 'en_US' : 'pt_BR'],
      images: [{ url: socialImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [socialImage],
    },
  }
}

export default async function RootLayout({
  children,
  params,
}: RootLayoutProps): Promise<ReactNode> {
  const { locale: segments } = await params
  const locale = resolveLocale(segments)

  if (!locale) {
    notFound()
  }

  return (
    <html
      lang={getHtmlLang(locale)}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className={`${inter.variable} ${montserrat.variable}`}>
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="system"
          enableSystem
          enableColorScheme
          storageKey="portfolio-theme"
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
