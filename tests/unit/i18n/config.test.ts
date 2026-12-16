import { describe, expect, it } from 'vitest'

import {
  getAlternativeLocale,
  getHtmlLang,
  getLocaleByCountry,
  getLocalePath,
  getStaticLocaleParams,
  isLocale,
  resolveLocale,
} from '../../../src/i18n/config'

describe('locale configuration', () => {
  describe('isLocale', () => {
    it.each(['pt', 'en'])('accepts supported locale %s', (locale) => {
      expect(isLocale(locale)).toBe(true)
    })

    it.each(['es', 'fr', '', null, undefined, 123])(
      'rejects unsupported locale %s',
      (locale) => {
        expect(isLocale(locale)).toBe(false)
      },
    )
  })

  describe('resolveLocale', () => {
    it('resolves explicit locale paths', () => {
      expect(resolveLocale(['pt'])).toBe('pt')
      expect(resolveLocale(['en'])).toBe('en')
    })

    it('uses Portuguese for the static root fallback', () => {
      expect(resolveLocale()).toBe('pt')
      expect(resolveLocale([])).toBe('pt')
      expect(resolveLocale([''])).toBe('pt')
    })

    it('rejects unsupported routes', () => {
      expect(resolveLocale(['es'])).toBeNull()
      expect(resolveLocale(['en', 'about'])).toBeNull()
    })
  })

  describe('getLocaleByCountry', () => {
    it.each(['BR', 'br'])('selects Portuguese for %s', (country) => {
      expect(getLocaleByCountry(country)).toBe('pt')
    })

    it.each(['US', 'GB', 'PT', 'DE', '', undefined])(
      'selects English for %s',
      (country) => {
        expect(getLocaleByCountry(country)).toBe('en')
      },
    )
  })

  it('generates localized paths', () => {
    expect(getLocalePath('pt')).toBe('/pt')
    expect(getLocalePath('en')).toBe('/en')
  })

  it('returns the alternative locale', () => {
    expect(getAlternativeLocale('pt')).toBe('en')
    expect(getAlternativeLocale('en')).toBe('pt')
  })

  it('returns valid HTML language identifiers', () => {
    expect(getHtmlLang('pt')).toBe('pt-BR')
    expect(getHtmlLang('en')).toBe('en')
  })

  it('generates all supported static routes', () => {
    expect(getStaticLocaleParams()).toEqual([
      { locale: [''] },
      { locale: ['pt'] },
      { locale: ['en'] },
    ])
  })
})
