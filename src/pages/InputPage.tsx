import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Card from '../components/Card'
import ProgressBar from '../components/Progress'
import { GhostButton, PrimaryButton } from '../components/Button'
import { getQuestions, postScore } from '../lib/api'
import { useSessionStore } from '../store/useSessionStore'

export default function InputPage() {
  const nav = useNavigate()
  const {
    sessionSeed,
    choices,
    questions,
    birthDate,
    answers,
    extraText,
    setQuestions,
    setBirthDate,
    setAnswer,
    setExtraText,
    setResult
  } = useSessionStore()

  const [loading, setLoading] = useState(false)
  const [loadingQuestions, setLoadingQuestions] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    let mounted = true
    async function run() {
      if (sessionSeed && questions.length === 6) return
      setLoadingQuestions(true)
      setError(null)
      try {
        const res = await getQuestions()
        if (!mounted) return
        setQuestions(res.sessionSeed, res.choices, res.questions)
        setIdx(0)
      } catch (e: any) {
        setError(e?.message ?? '질문을 불러오지 못했어요.')
      } finally {
        setLoadingQuestions(false)
      }
    }
    run()
    return () => {
      mounted = false
    }
  }, [sessionSeed, questions.length, setQuestions])

  const q = questions[idx]
  const selectedValue = q ? answers[q.id] : undefined

  const allAnswered = useMemo(() => {
    return questions.length === 6 && questions.every((qq) => typeof answers[qq.id] === 'number')
  }, [questions, answers])

  async function submit() {
    if (!sessionSeed) return
    setLoading(true)
    setError(null)
    try {
      const payload = {
        birthDate,
        sessionSeed,
        answers: questions.map((qq) => ({ questionId: qq.id, value: answers[qq.id] })),
        extraText: extraText?.trim() ? extraText.trim() : undefined
      }
      const res = await postScore(payload)
      setResult(res)
      nav('/result')
    } catch (e: any) {
      setError(e?.message ?? '제출에 실패했어요.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="pt-6">
      <div className="mb-4">
        <div className="text-xl font-extrabold text-slate-900">입력</div>
        <div className="mt-1 text-sm text-slate-600">6문항은 매번 랜덤으로 출제돼요.</div>
      </div>

      <Card className="mb-4">
        <label className="text-sm font-semibold text-slate-900" htmlFor="birthDate">
          생년월일 (필수)
        </label>
        <input
          id="birthDate"
          type="date"
          value={birthDate}
          onChange={(e) => setBirthDate(e.target.value)}
          className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-slate-200"
          required
        />
        <div className="mt-2 text-xs text-slate-500">월(月)만 살짝 반영되고, 개인정보는 저장하지 않아요.</div>
      </Card>

      {loadingQuestions ? (
        <Card className="mb-4">
          <div className="animate-pulse text-sm text-slate-600">질문을 불러오는 중…</div>
        </Card>
      ) : q ? (
        <Card className="mb-4">
          <ProgressBar current={idx + 1} total={questions.length || 6} />
          <div className="mt-4 text-sm font-semibold text-slate-900">{q.text}</div>

          <div className="mt-3 space-y-2">
            {choices.map((c) => {
              const active = selectedValue === c.value
              return (
                <button
                  key={c.value}
                  type="button"
                  onClick={() => setAnswer(q.id, c.value)}
                  className={[
                    'w-full rounded-2xl px-4 py-3 text-left text-sm ring-1 transition',
                    active
                      ? 'bg-slate-900 text-white ring-slate-900'
                      : 'bg-white text-slate-900 ring-slate-200 hover:bg-slate-50'
                  ].join(' ')}
                  aria-pressed={active}
                >
                  <span className="font-semibold">{c.value}.</span> {c.label}
                </button>
              )
            })}
          </div>

          <div className="mt-4 flex gap-2">
            <GhostButton
              type="button"
              onClick={() => setIdx((v) => Math.max(0, v - 1))}
              disabled={idx === 0}
            >
              이전
            </GhostButton>
            {idx < questions.length - 1 ? (
              <PrimaryButton
                type="button"
                onClick={() => setIdx((v) => Math.min(questions.length - 1, v + 1))}
                disabled={typeof selectedValue !== 'number'}
              >
                다음
              </PrimaryButton>
            ) : (
              <PrimaryButton type="button" onClick={() => {}} disabled>
                마지막 문항
              </PrimaryButton>
            )}
          </div>
        </Card>
      ) : (
        <Card className="mb-4">
          <div className="text-sm text-slate-600">질문이 없습니다. 새로고침해 주세요.</div>
        </Card>
      )}

      <Card className="mb-4">
        <label className="text-sm font-semibold text-slate-900" htmlFor="extraText">
          기타 입력 (선택)
        </label>
        <textarea
          id="extraText"
          value={extraText}
          onChange={(e) => setExtraText(e.target.value)}
          rows={4}
          className="mt-2 w-full resize-none rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-slate-200"
          placeholder="예) 요즘 스트레스가 많고 피곤해요. 그래도 뭔가 기분 전환이 필요해요."
        />
        <div className="mt-2 text-xs text-slate-500">
          입력한 문장에서 키워드를 감지해 리포트 연출에 반영해요(총 영향 -5~+5로 제한).
        </div>
      </Card>

      {error && (
        <div className="mb-4 rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700 ring-1 ring-rose-100">
          {error}
        </div>
      )}

      <PrimaryButton onClick={submit} disabled={!birthDate || !allAnswered || loading || !sessionSeed}>
        {loading ? '리포트 생성 중…' : '제출하고 결과 보기'}
      </PrimaryButton>

      <div className="mt-3 text-center text-xs text-slate-500">
        ※ 이 앱은 재미용이며 무리한 구매를 권하지 않습니다.
      </div>
    </div>
  )
}
