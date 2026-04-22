import type { ReactNode } from 'react'

type LayoutProps = {
  left: ReactNode
  center: ReactNode
  right: ReactNode
}

export function Layout({ left, center, right }: LayoutProps) {
  return (
    <div className="mx-auto max-w-[1360px] px-3 py-2 lg:px-4 lg:py-3">
      <div className="grid gap-3 lg:h-[calc(100vh-1.5rem)] lg:grid-cols-[200px_minmax(0,1fr)_280px] lg:gap-4">
        {left}
        {center}
        {right}
      </div>
    </div>
  )
}
