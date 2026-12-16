import { getLocaleByCountry } from '../src/i18n/config'

import {
  getLocalePreference,
} from '../src/i18n/preferences'

type CloudflareRequest = Request & {
  cf?: {
    country?: string
  }
}

type RequestContext = {
  request: CloudflareRequest
}

export function onRequestGet({
  request,
}: RequestContext): Response {
  const cookies =
    request.headers.get('Cookie') ?? ''

  const preferredLocale =
    getLocalePreference(cookies)

  const country = request.cf?.country

  const locale =
    preferredLocale ?? getLocaleByCountry(country)

  const url = new URL(request.url)

  url.pathname = `/${locale}`

  return new Response(null, {
    status: 302,
    headers: {
      Location: url.href,
      'Cache-Control': 'private, no-store',
      Vary: 'Cookie',
    },
  })
}