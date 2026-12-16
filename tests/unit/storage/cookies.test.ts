import { describe, expect, it } from 'vitest'

import { getCookieValue, setCookie } from '../../../src/lib/storage/cookies'

describe('cookie storage', () => {
  describe('getCookieValue', () => {
    it('reads a cookie by its exact name', () => {
      expect(
        getCookieValue(
          'theme=dark; portfolio-locale=pt; session=123',
          'portfolio-locale',
        ),
      ).toBe('pt')
    })

    it('does not match partial cookie names', () => {
      expect(
        getCookieValue('other-portfolio-locale=en', 'portfolio-locale'),
      ).toBeNull()
    })

    it('returns null when the cookie is missing', () => {
      expect(getCookieValue('', 'theme')).toBeNull()
    })

    it('decodes URL-encoded values', () => {
      expect(getCookieValue('name=hello%20world', 'name')).toBe('hello world')
    })

    it('preserves equals signs in cookie values', () => {
      expect(getCookieValue('token=abc==', 'token')).toBe('abc==')
    })

    it('returns null for malformed encoded values', () => {
      expect(getCookieValue('name=%ZZ', 'name')).toBeNull()
    })

    it('handles surrounding whitespace', () => {
      expect(getCookieValue('theme=dark;  locale=pt', 'locale')).toBe('pt')
    })
  })

  describe('setCookie', () => {
    it('does not throw outside the browser', () => {
      expect(() => {
        setCookie('locale', 'pt', 3600)
      }).not.toThrow()
    })
  })
})
