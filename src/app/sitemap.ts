import type { MetadataRoute } from 'next'

import { getLocaleUrl } from '@/config/site'
import { locales } from '@/i18n/config'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.map((locale) => ({
    url: getLocaleUrl(locale),
    alternates: {
      languages: {
        'pt-BR': getLocaleUrl('pt'),
        en: getLocaleUrl('en'),
      },
    },
  }))
}
