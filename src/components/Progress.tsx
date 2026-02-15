export default function ProgressBar({ current, total }: { current: number; total: number }) {
  const pct = Math.max(0, Math.min(100, Math.round((current / total) * 100)))
  return (
    <div aria-label={`진행률 ${pct}%`} className="w-full">
      <div className="mb-1 flex items-center justify-between text-xs text-slate-500">
        <span>
          {current}/{total}
        </span>
        <span>{pct}%</span>
      </div>
      <div className="h-2 w-full rounded-full bg-slate-100">
        <div className="h-2 rounded-full bg-slate-900" style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}
