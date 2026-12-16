import type { ReactNode } from 'react'
import Section from '@/components/layout/Section'
import {
  skillGroups,
  personalProjectSkills,
  learningSkills,
  type SkillGroup,
} from '@/config/skills'
import type { Dictionary } from '@/i18n/types'

type SkillsProps = Readonly<{ dictionary: Dictionary['skills'] }>

type SkillListProps = Readonly<{
  title: string
  skills: readonly string[]
}>

function SkillList({ title, skills }: SkillListProps): ReactNode {
  return (
    <div>
      <h3 className="border-b border-border pb-3 font-heading text-base font-semibold">
        {title}
      </h3>
      <ul className="mt-4 flex flex-wrap gap-2">
        {skills.map((skill) => (
          <li
            key={skill}
            className="rounded-md bg-surface px-3 py-1.5 text-sm font-medium"
          >
            {skill}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Skills({ dictionary }: SkillsProps): ReactNode {
  const groups = Object.keys(skillGroups) as SkillGroup[]

  return (
    <Section
      id="skills"
      title={dictionary.title}
      description={dictionary.description}
    >
      <div className="grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
        {groups.map((group) => (
          <SkillList
            key={group}
            title={dictionary.groups[group]}
            skills={skillGroups[group]}
          />
        ))}
      </div>
      <div className="mt-12 grid gap-8 border-t border-border/50 pt-8 md:grid-cols-2">
        <SkillList
          title={dictionary.personalProjects}
          skills={personalProjectSkills}
        />
        <SkillList
          title={dictionary.currentlyLearning}
          skills={learningSkills}
        />
      </div>
    </Section>
  )
}
