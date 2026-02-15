import type { GetQuestionsResponse, PostScoreRequest, PostScoreResponse } from './types'

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? ''

async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(init?.headers ?? {}) },
    ...init
  })
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(text || `Request failed: ${res.status}`)
  }
  return res.json() as Promise<T>
}

export function getQuestions(): Promise<GetQuestionsResponse> {
  return apiFetch<GetQuestionsResponse>('/api/questions')
}

export function postScore(payload: PostScoreRequest): Promise<PostScoreResponse> {
  return apiFetch<PostScoreResponse>('/api/score', {
    method: 'POST',
    body: JSON.stringify(payload)
  })
}
