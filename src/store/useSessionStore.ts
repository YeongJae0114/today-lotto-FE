import { create } from 'zustand'
import type { Choice, Question, PostScoreResponse } from '../lib/types'

type State = {
  sessionSeed: string | null
  choices: Choice[]
  questions: Question[]
  birthDate: string
  answers: Record<number, number> // questionId -> value
  extraText: string
  result: PostScoreResponse | null

  setQuestions: (seed: string, choices: Choice[], questions: Question[]) => void
  setBirthDate: (birthDate: string) => void
  setAnswer: (questionId: number, value: number) => void
  setExtraText: (extraText: string) => void
  setResult: (result: PostScoreResponse | null) => void
  resetAll: () => void
}

export const useSessionStore = create<State>((set) => ({
  sessionSeed: null,
  choices: [],
  questions: [],
  birthDate: '',
  answers: {},
  extraText: '',
  result: null,

  setQuestions: (seed, choices, questions) =>
    set({ sessionSeed: seed, choices, questions, answers: {}, result: null }),

  setBirthDate: (birthDate) => set({ birthDate }),
  setAnswer: (questionId, value) => set((s) => ({ answers: { ...s.answers, [questionId]: value } })),
  setExtraText: (extraText) => set({ extraText }),
  setResult: (result) => set({ result }),

  resetAll: () =>
    set({ sessionSeed: null, choices: [], questions: [], birthDate: '', answers: {}, extraText: '', result: null })
}))
