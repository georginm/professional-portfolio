import { describe, expect, it } from 'vitest'

import {
  getLocalePreference,
  resolveVisitorLocale,
} from '../../../src/i18n/preferences'

describe('locale preferences', () => {
  describe('getLocalePreference', () => {
    it.each(['pt', 'en'])('reads a valid locale preference: %s', (locale) => {
      expect(getLocalePreference(`portfolio-locale=${locale}`)).toBe(locale)
    })

    it.each([
      '',
      'theme=dark',
      'portfolio-locale=es',
      'portfolio-locale=',
      'portfolio-locale=%ZZ',
    ])('ignores missing or invalid preferences: %s', (cookies) => {
      expect(getLocalePreference(cookies)).toBeNull()
    })
  })

  describe('resolveVisitorLocale', () => {
    it('prioritizes English preference over Brazilian location', () => {
      expect(resolveVisitorLocale('portfolio-locale=en', 'BR')).toBe('en')
    })

    it('prioritizes Portuguese preference over foreign location', () => {
      expect(resolveVisitorLocale('portfolio-locale=pt', 'US')).toBe('pt')
    })

    it('uses the country when no preference exists', () => {
      expect(resolveVisitorLocale('', 'BR')).toBe('pt')
      expect(resolveVisitorLocale('', 'US')).toBe('en')
    })

    it('uses the country when the preference is invalid', () => {
      expect(resolveVisitorLocale('portfolio-locale=es', 'BR')).toBe('pt')
    })

    it('defaults to English when the country is unknown', () => {
      expect(resolveVisitorLocale('')).toBe('en')
    })
  })
})
