export type Choice = { value: number; label: string }

export type Question = {
  id: number
  bucket: string
  text: string
}

export type GetQuestionsResponse = {
  sessionSeed: string
  choices: Choice[]
  questions: Question[]
}

export type Answer = { questionId: number; value: number }

export type PostScoreRequest = {
  birthDate: string
  sessionSeed: string
  answers: Answer[]
  extraText?: string
}

export type StrategyCard = {
  cardType: string
  title: string
  body: string
  footer: string
  tags: string[]
}

export type ResultCard = {
  category: string
  title: string
  body: string
}

export type KeywordMatch = {
  keyword: string
  ruleDescription: string
  scoreDelta: number
  tagApplied?: string | null
}

export type Signals = {
  positiveSignals: string[]
  cautionSignals: string[]
  detectedKeywords: string[]
  appliedInteractions: string[]
  axisDetails: Record<string, number>
}

export type Breakdown = {
  positiveSignals: string[]
  cautionSignals: string[]
  keywordMatches: KeywordMatch[]
}

export type PostScoreResponse = {
  actionConclusion: string
  score: number
  grade: string
  tone: string
  stateVector: Record<string, number>
  tags: string[]
  signals: Signals
  strategyCards: StrategyCard[]
  cards: ResultCard[]
  longformText: string
  breakdown: Breakdown
  shareText: string
}
