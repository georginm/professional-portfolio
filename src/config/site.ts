import type { Locale } from '@/i18n/config'
import { getLocalePath } from '@/config/navigation'

export const siteUrl = new URL(
  process.env.SITE_URL ?? 'http://localhost:3000',
)

export const isIndexable =
  process.env.SITE_INDEXABLE === 'true'

export function getLocaleUrl(locale: Locale): string {
  return new URL(getLocalePath(locale), siteUrl).href
}