import type { ButtonHTMLAttributes, PropsWithChildren } from 'react'
import clsx from 'clsx'

export function PrimaryButton({
  children,
  className,
  ...props
}: PropsWithChildren<ButtonHTMLAttributes<HTMLButtonElement>>) {
  return (
    <button
      {...props}
      className={clsx(
        'w-full rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-sm',
        'disabled:cursor-not-allowed disabled:opacity-40',
        'focus:outline-none focus:ring-4 focus:ring-slate-200',
        className
      )}
    >
      {children}
    </button>
  )
}

export function GhostButton({
  children,
  className,
  ...props
}: PropsWithChildren<ButtonHTMLAttributes<HTMLButtonElement>>) {
  return (
    <button
      {...props}
      className={clsx(
        'w-full rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-slate-900 ring-1 ring-slate-200',
        'disabled:cursor-not-allowed disabled:opacity-40',
        'focus:outline-none focus:ring-4 focus:ring-slate-200',
        className
      )}
    >
      {children}
    </button>
  )
}
