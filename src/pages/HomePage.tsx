import { useNavigate } from 'react-router-dom'
import Card from '../components/Card'
import { PrimaryButton } from '../components/Button'
import { useSessionStore } from '../store/useSessionStore'

export default function HomePage() {
  const nav = useNavigate()
  const resetAll = useSessionStore((s) => s.resetAll)

  return (
    <div className="pt-6">
      <div className="mb-4 text-center">
        <div className="text-3xl font-extrabold tracking-tight text-slate-900">오늘 로또 살까?</div>
        <div className="mt-2 text-sm text-slate-600">
          생년월일 + 6문항으로 오늘의 ‘구매 리포트’를 만들어드려요.
        </div>
      </div>

      <Card className="mb-4">
        <div className="text-sm font-semibold text-slate-900">중요 안내</div>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
          <li>이 앱은 엔터테인먼트용입니다. 당첨을 예측/보장하지 않습니다.</li>
          <li>무리한 구매는 금물! 항상 책임 소비를 우선합니다.</li>
          <li>결과는 매 실행마다 달라질 수 있어요(연출용 랜덤).</li>
        </ul>
      </Card>

      <PrimaryButton
        onClick={() => {
          resetAll()
          nav('/input')
        }}
      >
        시작하기
      </PrimaryButton>
    </div>
  )
}
