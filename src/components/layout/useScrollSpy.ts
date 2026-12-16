'use client'

import { useEffect, useState, type RefObject } from 'react'

type ScrollSpyState = Readonly<{
  activeHref: string
  isScrolled: boolean
}>

export default function useScrollSpy(
  rowRef: RefObject<HTMLDivElement | null>,
): ScrollSpyState {
  const [state, setState] = useState<ScrollSpyState>({
    activeHref: '#home',
    isScrolled: false,
  })

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('main > section[id]'),
    )
    let frame: number | null = null

    function update(): void {
      frame = null
      const offset = Math.max(
        120,
        (rowRef.current?.getBoundingClientRect().height ?? 80) + 28,
      )
      let active = sections[0]?.id ?? 'home'

      for (const section of sections) {
        if (section.getBoundingClientRect().top <= offset) {
          active = section.id
        } else {
          break
        }
      }

      const root = document.documentElement
      if (
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >= root.scrollHeight - 2
      ) {
        active = sections.at(-1)?.id ?? active
      }

      const activeHref = `#${active}`
      setState((previous) => {
        // Hysteresis avoids oscillation as the sticky header changes height.
        const isScrolled = window.scrollY > (previous.isScrolled ? 24 : 80)
        return previous.activeHref === activeHref &&
          previous.isScrolled === isScrolled
          ? previous
          : { activeHref, isScrolled }
      })
    }

    function schedule(): void {
      if (frame === null) frame = window.requestAnimationFrame(update)
    }

    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    window.addEventListener('hashchange', schedule)
    const observer =
      typeof ResizeObserver === 'undefined'
        ? null
        : new ResizeObserver(schedule)
    for (const section of sections) observer?.observe(section)
    if (rowRef.current) observer?.observe(rowRef.current)
    schedule()

    return () => {
      if (frame !== null) window.cancelAnimationFrame(frame)
      observer?.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      window.removeEventListener('hashchange', schedule)
    }
  }, [rowRef])

  return state
}
