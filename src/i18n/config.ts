export const locales = ['pt', 'en'] as const

export type Locale = (typeof locales)[number]

export type LocaleParams = Readonly<{
  locale?: string[]
}>

export const defaultLocale: Locale = 'en'

export function isLocale(value: unknown): value is Locale {
  return value === 'pt' || value === 'en'
}

export function resolveLocale(
  segments?: string[],
): Locale | null {
  // The static root is a fallback for environments
  // where the Cloudflare redirect is unavailable.
  if (
    !segments?.length ||
    (segments.length === 1 && segments[0] === '')
  ) {
    return 'pt'
  }

  if (segments.length === 1 && isLocale(segments[0])) {
    return segments[0]
  }

  return null
}

export function getLocalePath(locale: Locale): `/${Locale}` {
  return `/${locale}`
}

export function getAlternativeLocale(locale: Locale): Locale {
  return locale === 'pt' ? 'en' : 'pt'
}

export function getHtmlLang(locale: Locale): string {
  return locale === 'pt' ? 'pt-BR' : 'en'
}

export function getStaticLocaleParams(): LocaleParams[] {
  return [
    { locale: [''] },
    ...locales.map((locale) => ({
      locale: [locale],
    })),
  ]
}

export function getLocaleByCountry(country?: string): Locale {
  return country?.toUpperCase() === 'BR'
    ? 'pt'
    : defaultLocale
}