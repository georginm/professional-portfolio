import type { ReactNode } from 'react'
import {
  ArrowUpRight,
  DownloadSimple,
  EnvelopeSimple,
  FilePdf,
  GithubLogo,
  LinkedinLogo,
  WhatsappLogo,
} from '@phosphor-icons/react/dist/ssr'

import Section from '@/components/layout/Section'
import Reveal from '@/components/layout/Reveal'
import { profile } from '@/config/profile'
import type { Dictionary } from '@/i18n/types'

type ContactProps = Readonly<{
  dictionary: Dictionary['contact']
}>

type ContactLink = Readonly<{
  label: string
  href: string
  icon: ReactNode
  primary?: boolean
}>

function ContactChannel({
  label,
  href,
  icon,
  primary,
}: ContactLink): ReactNode {
  const style = primary
    ? 'border-action bg-action text-white hover:border-action-hover hover:bg-action-hover'
    : 'border-border/60 hover:border-accent/60 hover:bg-surface'

  return (
    <a
      href={href}
      className={`interactive-card-action group flex min-h-14 min-w-0 items-center gap-3 rounded-button border px-4 py-3 text-sm font-semibold ${style}`}
    >
      {icon}
      <span className="flex-1">{label}</span>
      <ArrowUpRight
        aria-hidden="true"
        size={16}
        className="shrink-0 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 motion-reduce:transition-none"
      />
    </a>
  )
}

export default function Contact({ dictionary }: ContactProps): ReactNode {
  const email = profile.contact.email.trim()
  const whatsapp = profile.contact.whatsapp.trim()
  const iconClass = 'size-6 shrink-0'
  const channels: ContactLink[] = [
    {
      label: 'LinkedIn',
      href: profile.links.linkedin,
      icon: <LinkedinLogo aria-hidden="true" className={iconClass} />,
      primary: true,
    },
    {
      label: 'GitHub',
      href: profile.links.github,
      icon: <GithubLogo aria-hidden="true" className={iconClass} />,
    },
  ]

  if (email) {
    channels.push({
      label: dictionary.emailLabel,
      href: `mailto:${email}`,
      icon: <EnvelopeSimple aria-hidden="true" className={iconClass} />,
    })
  }

  if (/^[1-9]\d{7,14}$/.test(whatsapp)) {
    channels.push({
      label: 'WhatsApp',
      href: `https://wa.me/${whatsapp}`,
      icon: <WhatsappLogo aria-hidden="true" className={iconClass} />,
    })
  }

  const resumes = [
    { label: dictionary.resumePortuguese, href: profile.resume.pt },
    { label: dictionary.resumeEnglish, href: profile.resume.en },
  ]

  return (
    <Section id="contact" title={dictionary.title} animateContent={false}>
      <div className="grid items-stretch gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-8">
        <Reveal className="h-full min-w-0">
          <div className="interactive-card flex h-full flex-col justify-between gap-6 rounded-card border border-border/60 p-5 md:p-8">
            <p className="max-w-2xl text-lg leading-relaxed text-muted">
              {dictionary.description}
            </p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {channels.map((channel) => (
                <li key={channel.label} className="min-w-0">
                  <ContactChannel {...channel} />
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal className="h-full min-w-0">
          <div className="interactive-card interactive-card-surface flex h-full flex-col rounded-card border border-border/60 bg-surface p-5 md:p-8">
            <h3 className="font-heading text-lg font-semibold">
              {dictionary.resumeTitle}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {dictionary.resumeDescription}
            </p>
            <ul className="mt-auto space-y-3 pt-6">
              {resumes.map((resume) => (
                <li key={resume.href}>
                  <a
                    href={resume.href}
                    download
                    className="interactive-card-action group flex min-h-14 items-center gap-3 rounded-button border border-border/60 bg-background px-4 py-3 text-sm font-semibold text-accent hover:border-accent/60 hover:bg-surface/30"
                  >
                    <FilePdf
                      aria-hidden="true"
                      size={24}
                      className="shrink-0"
                    />
                    <span className="flex-1">{resume.label}</span>
                    <DownloadSimple
                      aria-hidden="true"
                      size={20}
                      className="shrink-0 transition-transform duration-200 motion-safe:group-hover:translate-y-0.5 motion-reduce:transition-none"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
