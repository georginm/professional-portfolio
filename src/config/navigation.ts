import type { Dictionary } from '@/i18n/types'

type NavigationItem = Readonly<{
  href: string
  label: string
}>

export function getNavigationItems(
  navigation: Dictionary['navigation'],
): NavigationItem[] {
  return [
    {
      href: '#experience',
      label: navigation.experience,
    },
    {
      href: '#case-studies',
      label: navigation.caseStudies,
    },
    {
      href: '#projects',
      label: navigation.projects,
    },
    {
      href: '#contact',
      label: navigation.contact,
    },
  ]
}
