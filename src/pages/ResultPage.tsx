import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Card from '../components/Card'
import ScoreGauge from '../components/Gauge'
import Accordion from '../components/Accordion'
import { GhostButton, PrimaryButton } from '../components/Button'
import { useSessionStore } from '../store/useSessionStore'

function renderLongform(md: string) {
  const lines = md.split('\n')
  const out: { type: 'h' | 'p'; text: string }[] = []
  for (const line of lines) {
    const t = line.trim()
    if (!t) continue
    if (t.startsWith('## ')) out.push({ type: 'h', text: t.replace(/^##\s+/, '') })
    else out.push({ type: 'p', text: t })
  }
  return out
}

export default function ResultPage() {
  const nav = useNavigate()
  const { result, resetAll } = useSessionStore()
  const [copied, setCopied] = useState(false)

  const blocks = useMemo(() => (result ? renderLongform(result.longformText) : []), [result])

  if (!result) {
    return (
      <div className="pt-6">
        <Card>
          <div className="text-sm text-slate-600">결과가 없어요. 다시 시작해 주세요.</div>
          <div className="mt-3">
            <PrimaryButton
              onClick={() => {
                resetAll()
                nav('/')
              }}
            >
              홈으로
            </PrimaryButton>
          </div>
        </Card>
      </div>
    )
  }

  async function share() {
    const text = result.shareText
    try {
      // Web Share API
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const navAny: any = navigator
      if (navAny.share) {
        await navAny.share({ title: '오늘 로또 살까?', text })
        return
      }
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1400)
    } catch {
      // ignore
    }
  }

  return (
    <div className="pt-6">
      <div className="mb-4">
        <div className="text-xl font-extrabold text-slate-900">로또 구매 리포트</div>
        <div className="mt-1 text-sm text-slate-600">결과는 엔터테인먼트용이며 매번 달라질 수 있어요.</div>
      </div>

      <Card className="mb-4">
        <div className="text-[13px] font-semibold text-slate-500">오늘 로또, 사도 될까?</div>
        <div className="mt-2 text-xl font-extrabold leading-snug text-slate-900">{result.actionConclusion}</div>
        <div className="mt-3 rounded-2xl bg-slate-50 p-4">
          <ScoreGauge score={result.score} />
        </div>
        <div className="mt-3 text-sm font-semibold text-slate-900">등급</div>
        <div className="mt-1 text-sm text-slate-700">{result.grade}</div>
      </Card>

      <div className="mb-2 text-sm font-extrabold text-slate-900">로또 전략 카드</div>
      <div className="space-y-3">
        {result.strategyCards.map((c, i) => (
          <Card key={i}>
            <div className="text-[12px] font-semibold text-slate-500">{c.cardType.replaceAll('_', ' ')}</div>
            <div className="mt-1 text-base font-extrabold text-slate-900">{c.title}</div>
            <div className="mt-2 whitespace-pre-line text-sm text-slate-700">{c.body}</div>
            <div className="mt-3 rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-600">{c.footer}</div>
            {c.tags?.length ? (
              <div className="mt-3 flex flex-wrap gap-2">
                {c.tags.slice(0, 6).map((t) => (
                  <span key={t} className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-600">
                    #{t}
                  </span>
                ))}
              </div>
            ) : null}
          </Card>
        ))}
      </div>

      <div className="mt-6 mb-2 text-sm font-extrabold text-slate-900">운세 분석 리포트</div>
      <Card className="mb-4">
        <div className="space-y-3">
          {blocks.map((b, idx) =>
            b.type === 'h' ? (
              <div key={idx} className="text-sm font-extrabold text-slate-900">
                {b.text}
              </div>
            ) : (
              <div key={idx} className="text-sm leading-6 text-slate-700">
                {b.text}
              </div>
            )
          )}
        </div>
      </Card>

      {result.cards?.length ? (
        <>
          <div className="mb-2 text-sm font-extrabold text-slate-900">카드</div>
          <div className="space-y-3">
            {result.cards.map((c, i) => (
              <Card key={i}>
                <div className="text-sm font-extrabold text-slate-900">{c.title}</div>
                <div className="mt-2 text-sm leading-6 text-slate-700">{c.body}</div>
              </Card>
            ))}
          </div>
        </>
      ) : null}

      <div className="mt-6 space-y-3">
        <Accordion title="breakdown: 긍정/주의 신호 + 키워드 + 수치">
          <div className="mb-3">
            <div className="text-xs font-semibold text-slate-500">긍정 신호</div>
            <div className="mt-1 flex flex-wrap gap-2">
              {result.breakdown.positiveSignals.map((s) => (
                <span key={s} className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-100">
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="mb-3">
            <div className="text-xs font-semibold text-slate-500">주의 신호</div>
            <div className="mt-1 flex flex-wrap gap-2">
              {result.breakdown.cautionSignals.map((s) => (
                <span key={s} className="rounded-full bg-rose-50 px-3 py-1 text-[11px] font-semibold text-rose-700 ring-1 ring-rose-100">
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="mb-3">
            <div className="text-xs font-semibold text-slate-500">상태 벡터(6축)</div>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {Object.entries(result.signals.axisDetails).map(([k, v]) => (
                <div key={k} className="rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-700">
                  <div className="font-semibold">{k}</div>
                  <div className="mt-1 tabular-nums">{v}</div>
                </div>
              ))}
            </div>
          </div>

          {result.breakdown.keywordMatches.length ? (
            <div>
              <div className="text-xs font-semibold text-slate-500">감지 키워드</div>
              <div className="mt-2 space-y-2">
                {result.breakdown.keywordMatches.map((k, i) => (
                  <div key={i} className="rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-700">
                    <div className="font-semibold">
                      {k.keyword} <span className="ml-1 text-slate-500">(Δ {k.scoreDelta})</span>
                    </div>
                    <div className="mt-1 text-slate-600">{k.ruleDescription}</div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-xs text-slate-500">감지된 키워드가 없어요.</div>
          )}
        </Accordion>
      </div>

      <div className="mt-6 flex gap-2">
        <GhostButton
          onClick={() => {
            resetAll()
            nav('/input')
          }}
        >
          다시하기
        </GhostButton>
        <PrimaryButton onClick={share}>{copied ? '클립보드에 복사됨!' : '공유하기'}</PrimaryButton>
      </div>

      <div className="mt-3 text-center text-xs text-slate-500">
        ※ 이 앱은 재미용이며 무리한 구매를 권하지 않습니다.
      </div>
    </div>
  )
}
