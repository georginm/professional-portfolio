export const locales = ['pt', 'en'] as const

export type Locale = (typeof locales)[number]

export type LocaleParams = {
  locale?: string[]
}

export const defaultLocale: Locale = 'en'

export function isLocale(value: unknown): value is Locale {
  return value === 'pt' || value === 'en'
}

export function resolveLocale(
  segments: string[] | undefined,
): Locale | null {
  if (
    !segments ||
    segments.length === 0 ||
    (segments.length === 1 && segments[0] === '')
  ) {
    return 'pt'
  }

  if (
    segments.length === 1 &&
    isLocale(segments[0])
  ) {
    return segments[0]
  }

  return null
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

export function getLocaleByCountry(
  country: string | undefined,
): Locale {
  return country === 'BR' ? 'pt' : defaultLocale
}