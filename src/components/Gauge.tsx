import clsx from 'clsx'

export default function ScoreGauge({ score }: { score: number }) {
  const pct = Math.max(0, Math.min(100, score))
  return (
    <div className="w-full">
      <div className="mb-2 flex items-end justify-between">
        <div className="text-sm font-semibold text-slate-900">오늘의 로또 구매 적합도</div>
        <div className="text-2xl font-extrabold tabular-nums text-slate-900">
          {score}
          <span className="text-sm font-semibold text-slate-500">/100</span>
        </div>
      </div>
      <div className="h-4 w-full rounded-full bg-slate-100">
        <div
          className={clsx('h-4 rounded-full bg-slate-900 transition-all')}
          style={{ width: `${pct}%` }}
          aria-label={`점수 ${pct}점`}
        />
      </div>
      <div className="mt-2 text-xs text-slate-500">
        ※ 점수는 엔터테인먼트용 연출이며 당첨을 예측/보장하지 않습니다.
      </div>
    </div>
  )
}
