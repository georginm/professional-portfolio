import type { CaseStudyId } from '@/config/caseStudies'
import type { ExperienceId } from '@/config/experience'
import type { SkillGroup } from '@/config/skills'
import type { ProjectId } from '@/config/projects'

export type CaseStudyContent = Readonly<{
  title: string
  context: string
  contribution: string
  outcome: string
  highlight: string
  highlightDetail: string
  flow?: readonly string[]
}>

export type CaseStudiesDictionary = Readonly<{
  title: string
  description: string
  contextLabel: string
  contributionLabel: string
  outcomeLabel: string
  flowLabel: string
  additionalTitle: string
  expandLabel: string
  collapseLabel: string
  previousContribution: string
  nextContribution: string
  carouselHint: string
  entries: Record<CaseStudyId, CaseStudyContent>
}>

export type Dictionary = Readonly<{
  seo: {
    title: string
    description: string
  }
  navigation: {
    home: string
    about: string
    experience: string
    caseStudies: string
    skills: string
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
  about: {
    title: string
    paragraphs: readonly string[]
    educationLabel: string
    degree: string
    languagesLabel: string
    portuguese: string
    nativeLevel: string
    english: string
    englishLevel: string
    englishAssessment: string
  }
  experience: {
    title: string
    present: string
    entries: Record<
      ExperienceId,
      {
        role: string
        industry: string
        description: string
        highlights: readonly string[]
      }
    >
  }
  caseStudies: CaseStudiesDictionary
  skills: {
    title: string
    description: string
    coreStack: string
    professionalSkills: string
    groups: Record<SkillGroup, string>
    personalProjects: string
    currentlyLearning: string
  }
  projects: {
    title: string
    description: string
    currentTitle: string
    learningTitle: string
    learningDescription: string
    learningStatus: string
    entries: Record<
      ProjectId,
      { description: string; linkLabel: string; status?: string }
    >
  }
  contact: {
    title: string
    description: string
    emailLabel: string
    resumeTitle: string
    resumeDescription: string
    resumePortuguese: string
    resumeEnglish: string
  }
  footer: {
    backToTop: string
    tagline: string
  }
}>
