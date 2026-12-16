'use client'

import {
  MoonIcon,
  SunIcon,
} from '@phosphor-icons/react'
import { useTheme } from '@teispace/next-themes'
import type { ReactNode } from 'react'

type ThemeToggleLabels = Readonly<{
  toggle: string
}>

type ThemeToggleProps = Readonly<{
  labels: ThemeToggleLabels
}>

export default function ThemeToggle({
  labels,
}: ThemeToggleProps): ReactNode {
  const { resolvedTheme, setTheme } = useTheme()

  function handleToggle(): void {
    const nextTheme =
      resolvedTheme === 'dark' ? 'light' : 'dark'

    setTheme(nextTheme)
  }

  return (
    <button
      type="button"
      aria-label={labels.toggle}
      title={labels.toggle}
      onClick={handleToggle}
      className="
        flex
        h-11
        w-11
        items-center
        justify-center
        rounded-button
        border
        border-border
        bg-surface
        text-accent
        transition-colors
        hover:bg-primary/10
        motion-reduce:transition-none
      "
    >
      <span className="dark:hidden">
        <MoonIcon
          size={22}
          weight="duotone"
          aria-hidden="true"
        />
      </span>

      <span className="hidden dark:block text-white">
        <SunIcon
          size={22}
          weight="duotone"
          aria-hidden="true"
        />
      </span>
    </button>
  )
}