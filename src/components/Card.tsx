import type { PropsWithChildren } from 'react'
import clsx from 'clsx'

export default function Card({
  children,
  className
}: PropsWithChildren<{ className?: string }>) {
  return (
    <div className={clsx('rounded-2xl bg-white p-5 shadow-card ring-1 ring-slate-100', className)}>
      {children}
    </div>
  )
}
