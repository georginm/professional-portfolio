'use client'

import {
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
  type KeyboardEvent,
} from 'react'

type ContributionCarouselProps = Readonly<{
  title: string
  hint: string
  previousLabel: string
  nextLabel: string
  children: ReactNode
}>

export default function ContributionCarousel({
  title,
  hint,
  previousLabel,
  nextLabel,
  children,
}: ContributionCarouselProps): ReactNode {
  const trackRef = useRef<HTMLUListElement>(null)
  const trackId = useId()
  const headingId = useId()
  const hintId = useId()
  const [bounds, setBounds] = useState({ previous: false, next: false })

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    function syncBounds(): void {
      if (!track) return
      const previous = track.scrollLeft > 2
      const next = track.scrollLeft + track.clientWidth < track.scrollWidth - 2
      setBounds((current) =>
        current.previous === previous && current.next === next
          ? current
          : { previous, next },
      )
    }

    const frame = window.requestAnimationFrame(syncBounds)
    track.addEventListener('scroll', syncBounds, { passive: true })
    window.addEventListener('resize', syncBounds)
    const observer =
      typeof ResizeObserver === 'undefined'
        ? undefined
        : new ResizeObserver(syncBounds)
    observer?.observe(track)

    return () => {
      window.cancelAnimationFrame(frame)
      track.removeEventListener('scroll', syncBounds)
      window.removeEventListener('resize', syncBounds)
      observer?.disconnect()
    }
  }, [])

  function move(direction: -1 | 1): void {
    const track = trackRef.current
    if (!track) return
    const first = track.children.item(0)
    const second = track.children.item(1)
    const distance =
      first && second
        ? second.getBoundingClientRect().left -
          first.getBoundingClientRect().left
        : track.clientWidth
    track.scrollBy({ left: direction * distance, behavior: 'auto' })
  }

  function handleKeyDown(event: KeyboardEvent<HTMLUListElement>): void {
    if (event.target !== event.currentTarget) return
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      move(event.key === 'ArrowLeft' ? -1 : 1)
    }
  }

  const buttonClass =
    'inline-flex size-11 items-center justify-center rounded-button border border-border text-accent transition-colors hover:bg-surface disabled:opacity-40 disabled:hover:bg-transparent motion-reduce:transition-none'

  return (
    <section aria-labelledby={headingId} className="min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3
            id={headingId}
            className="font-heading text-xl font-semibold md:text-2xl"
          >
            {title}
          </h3>
          <p id={hintId} className="mt-2 text-sm text-muted">
            {hint}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label={previousLabel}
            aria-controls={trackId}
            disabled={!bounds.previous}
            onClick={() => move(-1)}
            className={buttonClass}
          >
            <svg
              aria-hidden="true"
              className="size-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            aria-label={nextLabel}
            aria-controls={trackId}
            disabled={!bounds.next}
            onClick={() => move(1)}
            className={buttonClass}
          >
            <svg
              aria-hidden="true"
              className="size-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
      <ul
        ref={trackRef}
        id={trackId}
        aria-labelledby={headingId}
        aria-describedby={hintId}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className="-mx-2 mt-4 flex min-w-0 snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-2 scroll-smooth px-2 pb-5 pt-2 motion-reduce:scroll-auto"
      >
        {children}
      </ul>
    </section>
  )
}
