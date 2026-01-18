import { Card, CardRating } from '@/types'

export function calculateNextReview(card: Card, rating: CardRating): Card {
  const MIN_EASE = 1.3
  const now = Date.now()
  const ONE_DAY = 24 * 60 * 60 * 1000

  const { interval, easeFactor, reviewCount, correctCount } = card
  let newInterval = interval
  let newEaseFactor = easeFactor
  let newCorrectCount = correctCount

  const isCorrect = rating !== 'again'

  if (isCorrect) {
    newCorrectCount++
  }

  switch (rating) {
    case 'again':
      newInterval = 1
      newEaseFactor = Math.max(MIN_EASE, easeFactor - 0.2)
      break
    case 'hard':
      newInterval = Math.max(1, interval * 1.2)
      newEaseFactor = Math.max(MIN_EASE, easeFactor - 0.15)
      break
    case 'good':
      if (reviewCount === 0) {
        newInterval = 1
      } else if (reviewCount === 1) {
        newInterval = 6
      } else {
        newInterval = interval * easeFactor
      }
      break
    case 'easy':
      if (reviewCount === 0) {
        newInterval = 4
      } else if (reviewCount === 1) {
        newInterval = 6
      } else {
        newInterval = interval * easeFactor * 1.3
      }
      newEaseFactor += 0.15
      break
  }

  newInterval = Math.max(1, Math.round(newInterval))
  newEaseFactor = Math.max(MIN_EASE, newEaseFactor)

  return {
    ...card,
    nextReviewDate: now + newInterval * ONE_DAY,
    interval: newInterval,
    easeFactor: newEaseFactor,
    reviewCount: reviewCount + 1,
    correctCount: newCorrectCount
  }
}

export function getDueCards(cards: Card[]): Card[] {
  const now = Date.now()
  return cards.filter(card => card.nextReviewDate <= now)
}

export function createCard(front: string, back: string, deckId: string): Card {
  const now = Date.now()
  return {
    id: `${now}-${Math.random().toString(36).substr(2, 9)}`,
    front,
    back,
    deckId,
    nextReviewDate: now,
    interval: 0,
    easeFactor: 2.5,
    reviewCount: 0,
    correctCount: 0,
    createdAt: now
  }
}