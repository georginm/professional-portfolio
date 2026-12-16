import {
  getLocaleByCountry,
  isLocale,
  type Locale,
} from './config'

import {
  getCookieValue,
  setCookie,
} from '../lib/storage/cookies'

export const localeCookieName = 'portfolio-locale'

const localeCookieMaxAge = 60 * 60 * 24 * 365

export function getLocalePreference(
  cookies: string,
): Locale | null {
  const value = getCookieValue(
    cookies,
    localeCookieName,
  )

  return isLocale(value) ? value : null
}

export function setLocalePreference(
  locale: Locale,
): void {
  setCookie(
    localeCookieName,
    locale,
    localeCookieMaxAge,
  )
}

export function resolveVisitorLocale(
  cookies: string,
  country?: string,
): Locale {
  return (
    getLocalePreference(cookies) ??
    getLocaleByCountry(country)
  )
}