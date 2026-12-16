import type { Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/types'

const dictionaries: Record<
  Locale,
  () => Promise<Dictionary>
> = {
  pt: async () =>
    import('@/i18n/dictionaries/pt').then(
      (module): Dictionary => module.default,
    ),

  en: async () =>
    import('@/i18n/dictionaries/en').then(
      (module): Dictionary => module.default,
    ),
}

export async function getDictionary(
  locale: Locale,
): Promise<Dictionary> {
  return dictionaries[locale]()
}