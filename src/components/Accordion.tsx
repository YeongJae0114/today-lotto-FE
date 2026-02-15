import { useState, type PropsWithChildren } from 'react'
import clsx from 'clsx'

export default function Accordion({
  title,
  children,
  defaultOpen = false
}: PropsWithChildren<{ title: string; defaultOpen?: boolean }>) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="rounded-2xl bg-white ring-1 ring-slate-100">
      <button
        type="button"
        className="flex w-full items-center justify-between px-5 py-4 text-left"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <span className="text-sm font-semibold text-slate-900">{title}</span>
        <span className={clsx('text-slate-400 transition-transform', open && 'rotate-180')}>⌄</span>
      </button>
      {open && <div className="px-5 pb-5">{children}</div>}
    </div>
  )
}
