'use client'

import { useSyncExternalStore, type ReactNode } from 'react'

function subscribe(onChange: () => void): () => void {
  window.addEventListener('focus', onChange)
  document.addEventListener('visibilitychange', onChange)
  const timer = window.setInterval(onChange, 60_000)

  return () => {
    window.removeEventListener('focus', onChange)
    document.removeEventListener('visibilitychange', onChange)
    window.clearInterval(timer)
  }
}

function getYear(): number {
  return new Date().getFullYear()
}

export default function CopyrightYear({
  initialYear,
}: Readonly<{ initialYear: number }>): ReactNode {
  return useSyncExternalStore(subscribe, getYear, () => initialYear)
}
