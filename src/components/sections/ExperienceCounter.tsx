'use client'

import { useEffect, useState, type ReactNode } from 'react'

import { getYearsOfExperience, type CareerStart } from '@/lib/dates/experience'

type ExperienceCounterProps = Readonly<{
  initialYears: number
  careerStart: CareerStart
}>

const duration = 800

export default function ExperienceCounter({
  initialYears,
  careerStart,
}: ExperienceCounterProps): ReactNode {
  const [years, setYears] = useState(initialYears)
  const [displayed, setDisplayed] = useState(initialYears)

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let startedAt: number | null = null
    const target = getYearsOfExperience(careerStart)

    function animate(timestamp: number): void {
      if (startedAt === null) {
        startedAt = timestamp
        setYears(target)
      }

      if (motion.matches) {
        setDisplayed(target)
        return
      }

      const progress = Math.min((timestamp - startedAt) / duration, 1)
      setDisplayed(Math.floor(progress * target))

      if (progress < 1) {
        frame = window.requestAnimationFrame(animate)
      }
    }

    frame = window.requestAnimationFrame(animate)

    return () => window.cancelAnimationFrame(frame)
  }, [careerStart])

  return (
    <>
      <span className="sr-only">{years}+</span>
      <span aria-hidden="true" className="tabular-nums">
        {displayed}+
      </span>
    </>
  )
}
