export type Dictionary = Readonly<{
  seo: {
    title: string
    description: string
  }
  navigation: {
    home: string
    experience: string
    caseStudies: string
    projects: string
    contact: string
    language: string
    openMenu: string
    closeMenu: string
    accessibilityLabel: string
    skipToContent: string
  }
  theme: {
    toggle: string
  }
  hero: {
    role: string
    description: string
    viewWork: string
    downloadResume: string
    experienceLabel: string
    industriesLabel: string
    industries: string
  }
}>
