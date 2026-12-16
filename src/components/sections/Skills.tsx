import type { ReactNode } from 'react'
import Image from 'next/image'
import Section from '@/components/layout/Section'
import Reveal from '@/components/layout/Reveal'
import { profile } from '@/config/profile'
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
  icon: SkillGroup | 'projects' | 'learning'
}>

const coreLogos = {
  'Node.js': 'nodejs',
  TypeScript: 'typescript',
  React: 'react',
  'Next.js': 'nextjs',
  AWS: 'aws',
} satisfies Record<(typeof profile.coreTechnologies)[number], string>

const groupIcons: Record<SkillListProps['icon'], string> = {
  backend: 'm8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18',
  frontend: 'M3 4h18v16H3zM3 9h18M6 6.5h.01M9 6.5h.01',
  cloud: 'M6 18a4 4 0 0 1-1-7.87A6 6 0 0 1 16.7 9 4.5 4.5 0 0 1 18 18H6Z',
  databases:
    'M4 6c0-2.2 3.6-4 8-4s8 1.8 8 4-3.6 4-8 4-8-1.8-8-4Zm0 0v6c0 2.2 3.6 4 8 4s8-1.8 8-4V6M4 12v6c0 2.2 3.6 4 8 4s8-1.8 8-4v-6',
  architecture: 'M12 2 3 6v6c0 5 4 8 9 10 5-2 9-5 9-10V6l-9-4Zm-4 10 3 3 5-6',
  telecommunications:
    'M3 3h5l2 6-3 2c1 3 3 5 6 6l2-3 6 2v5h-3C9 21 3 15 3 6V3Z',
  projects: 'M3 7h7l2 2h9v11H3V7Z',
  learning: 'M4 5h6l2 2 2-2h6v14h-6l-2 2-2-2H4V5Zm8 2v14',
}

function SkillList({ title, skills, icon }: SkillListProps): ReactNode {
  return (
    <div className="h-full rounded-card border border-border/60 p-5 md:p-6">
      <div className="flex items-center gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-surface text-accent">
          <svg
            aria-hidden="true"
            className="size-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d={groupIcons[icon]} />
          </svg>
        </span>
        <h3 className="font-heading text-base font-semibold">{title}</h3>
      </div>
      <ul className="mt-5 flex flex-wrap gap-2">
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
      animateContent={false}
    >
      <Reveal>
        <h3 className="font-heading text-lg font-semibold">
          {dictionary.coreStack}
        </h3>
        <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {profile.coreTechnologies.map((technology) => (
            <li
              key={technology}
              className="flex min-w-0 flex-col items-center gap-3 rounded-card border border-border/60 bg-surface p-4 text-center transition-colors hover:border-accent/60 motion-reduce:transition-none md:p-6"
            >
              <span className="grid size-16 place-items-center rounded-xl bg-white p-3">
                <Image
                  src={`/images/technologies/${coreLogos[technology]}.svg`}
                  alt=""
                  width={40}
                  height={40}
                  unoptimized
                  className="size-10 object-contain"
                />
              </span>
              <span className="font-heading text-sm font-semibold md:text-base">
                {technology}
              </span>
            </li>
          ))}
        </ul>
      </Reveal>
      <Reveal className="mt-12">
        <h3 className="font-heading text-lg font-semibold">
          {dictionary.professionalSkills}
        </h3>
      </Reveal>
      <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {groups.map((group) => (
          <Reveal key={group} className="h-full min-w-0">
            <SkillList
              title={dictionary.groups[group]}
              skills={skillGroups[group]}
              icon={group}
            />
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-10 grid gap-4 border-t border-border/50 pt-8 md:grid-cols-2">
        <SkillList
          title={dictionary.personalProjects}
          skills={personalProjectSkills}
          icon="projects"
        />
        <SkillList
          title={dictionary.currentlyLearning}
          skills={learningSkills}
          icon="learning"
        />
      </Reveal>
    </Section>
  )
}
