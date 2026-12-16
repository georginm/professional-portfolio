import { describe, expect, it } from 'vitest'

import { onRequestGet } from '../../functions/index'

function createRequest(
  country?: string,
  cookies = '',
  url = 'https://example.com/',
): Request & { cf: { country?: string } } {
  return Object.assign(
    new Request(url, {
      headers: {
        Cookie: cookies,
      },
    }),
    {
      cf: { country },
    },
  )
}

describe('locale redirect', () => {
  it('redirects Brazilian visitors to Portuguese', () => {
    const response = onRequestGet({
      request: createRequest('BR'),
    })

    expect(response.status).toBe(302)
    expect(response.headers.get('Location')).toBe('https://example.com/pt')
  })

  it('redirects international visitors to English', () => {
    const response = onRequestGet({
      request: createRequest('US'),
    })

    expect(response.headers.get('Location')).toBe('https://example.com/en')
  })

  it('respects the saved language preference', () => {
    const response = onRequestGet({
      request: createRequest('BR', 'portfolio-locale=en'),
    })

    expect(response.headers.get('Location')).toBe('https://example.com/en')
  })

  it('defaults to English when the country is unknown', () => {
    const response = onRequestGet({
      request: createRequest(),
    })

    expect(response.headers.get('Location')).toBe('https://example.com/en')
  })

  it('preserves query parameters', () => {
    const response = onRequestGet({
      request: createRequest(
        'BR',
        '',
        'https://example.com/?utm_source=linkedin',
      ),
    })

    expect(response.headers.get('Location')).toBe(
      'https://example.com/pt?utm_source=linkedin',
    )
  })

  it('prevents personalized redirects from being cached', () => {
    const response = onRequestGet({
      request: createRequest('BR'),
    })

    expect(response.headers.get('Cache-Control')).toBe('private, no-store')

    expect(response.headers.get('Vary')).toBe('Cookie')
  })
})
