import { Route, Routes, Navigate } from 'react-router-dom'
import HomePage from './pages/HomePage'
import InputPage from './pages/InputPage'
import ResultPage from './pages/ResultPage'
import TopDisclaimer from './components/TopDisclaimer'

export default function App() {
  return (
    <div className="min-h-dvh bg-slate-50">
      <TopDisclaimer />
      <div className="mx-auto w-full max-w-[520px] px-4 pb-16">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/input" element={<InputPage />} />
          <Route path="/result" element={<ResultPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </div>
  )
}
