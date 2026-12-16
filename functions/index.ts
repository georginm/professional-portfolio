import { getLocalePath } from '../src/i18n/config'
import { resolveVisitorLocale } from '../src/i18n/preferences'

type CloudflareRequest = Request & {
  cf?: {
    country?: string
  }
}

type RequestContext = Readonly<{
  request: CloudflareRequest
}>

export function onRequestGet({
  request,
}: RequestContext): Response {
  const cookies =
    request.headers.get('Cookie') ?? ''

  const locale = resolveVisitorLocale(
    cookies,
    request.cf?.country,
  )

  const url = new URL(request.url)

  url.pathname = getLocalePath(locale)

  return new Response(null, {
    status: 302,
    headers: {
      Location: url.href,
      'Cache-Control': 'private, no-store',
      Vary: 'Cookie',
    },
  })
}