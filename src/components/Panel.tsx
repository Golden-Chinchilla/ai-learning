import type { PropsWithChildren, ReactNode } from 'react'

type PanelProps = PropsWithChildren<{
  title: string
  eyebrow?: string
  aside?: ReactNode
  className?: string
}>

export function Panel({
  title,
  eyebrow,
  aside,
  className = '',
  children,
}: PanelProps) {
  return (
    <section className={`glass-panel p-5 ${className}`}>
      <header className="mb-5 flex items-start justify-between gap-3">
        <div>
          {eyebrow ? (
            <p className="mb-1 text-xs font-bold tracking-[0.18em] text-teal-300/70">
              {eyebrow}
            </p>
          ) : null}
          <h2 className="text-2xl font-bold tracking-tight text-white">
            {title}
          </h2>
        </div>
        {aside}
      </header>
      {children}
    </section>
  )
}
