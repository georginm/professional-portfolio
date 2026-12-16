import type { ReactNode } from 'react'

type CaseStudyFlowProps = Readonly<{
  label: string
  steps: readonly string[]
}>

export default function CaseStudyFlow({
  label,
  steps,
}: CaseStudyFlowProps): ReactNode {
  return (
    <figure className="rounded-card border border-border/50 bg-surface/50 p-5 md:p-6">
      <figcaption className="text-sm font-semibold text-muted">
        {label}
      </figcaption>
      <ol className="mx-auto mt-5 max-w-64">
        {steps.map((step, index) => (
          <li key={`${index}-${step}`} className="flex flex-col items-center">
            {index > 0 && (
              <svg
                aria-hidden="true"
                className="h-7 w-5 text-accent"
                viewBox="0 0 20 28"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M10 1v24m-4-4 4 4 4-4" />
              </svg>
            )}
            <div
              className={`flex min-h-14 w-full items-center gap-3 rounded-button border px-4 py-3 text-sm font-medium ${
                index === steps.length - 1
                  ? 'border-action bg-action text-white'
                  : 'border-border/60 bg-background text-foreground'
              }`}
            >
              <span aria-hidden="true" className="font-mono text-xs opacity-80">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span>{step}</span>
            </div>
          </li>
        ))}
      </ol>
    </figure>
  )
}
