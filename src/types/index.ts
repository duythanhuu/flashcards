export interface Card {
  id: string
  front: string
  back: string
  deckId: string
  nextReviewDate: number
  interval: number
  easeFactor: number
  reviewCount: number
  correctCount: number
  createdAt: number
}

export interface Deck {
  id: string
  name: string
  description: string
  cardIds: string[]
  createdAt: number
  isPreMade: boolean
}

export interface StudySession {
  deckId: string
  cardsReviewed: number
  correctAnswers: number
  startTime: number
  endTime?: number
}

export interface ProgressStats {
  totalDecks: number
  totalCards: number
  cardsLearned: number
  cardsDueToday: number
  correctRate: number
  studyStreak: number
}

export type CardRating = 'again' | 'hard' | 'good' | 'easy'