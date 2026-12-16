'use client'

import { useEffect, useRef, type ReactNode } from 'react'

type RevealProps = Readonly<{
  children: ReactNode
  className?: string
}>

export default function Reveal({
  children,
  className,
}: RevealProps): ReactNode {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = ref.current
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')

    if (
      !element ||
      motion.matches ||
      !('IntersectionObserver' in window) ||
      typeof element.animate !== 'function' ||
      element.getBoundingClientRect().top < window.innerHeight
    ) {
      return
    }

    let animation: Animation | undefined

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return

        observer.disconnect()

        if (motion.matches || element.contains(document.activeElement)) return

        animation = element.animate(
          [
            { opacity: 0.35, transform: 'translateY(12px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ],
          { duration: 420, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
        )
      },
      { rootMargin: '0px 0px -16px 0px', threshold: 0 },
    )

    function cancelMotion(): void {
      if (motion.matches) {
        observer.disconnect()
        animation?.cancel()
      }
    }

    observer.observe(element)
    motion.addEventListener('change', cancelMotion)

    return () => {
      observer.disconnect()
      animation?.cancel()
      motion.removeEventListener('change', cancelMotion)
    }
  }, [])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
