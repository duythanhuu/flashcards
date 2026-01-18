import { Deck, Card, ProgressStats, StudySession } from '@/types'
import { getDueCards } from './spacedRepetition'
import { storage } from './storage'

export function calculateProgressStats(
  decks: Deck[],
  cards: Card[],
  sessions: StudySession[]
): ProgressStats {
  const dueCards = getDueCards(cards)
  const totalCards = cards.length

  const learnedCards = cards.filter(card => {
    return card.reviewCount >= 3 && card.correctCount / card.reviewCount >= 0.7
  }).length

  const totalCorrect = cards.reduce((sum, card) => sum + card.correctCount, 0)
  const totalReviews = cards.reduce((sum, card) => sum + card.reviewCount, 0)
  const correctRate = totalReviews > 0 ? totalCorrect / totalReviews : 0

  const studyStreak = calculateStudyStreak(sessions)

  return {
    totalDecks: decks.length,
    totalCards,
    cardsLearned: learnedCards,
    cardsDueToday: dueCards.length,
    correctRate,
    studyStreak
  }
}

function calculateStudyStreak(sessions: StudySession[]): number {
  if (sessions.length === 0) return 0

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const sortedSessions = sessions
    .filter(session => session.endTime)
    .sort((a, b) => b.startTime - a.startTime)

  let streak = 0
  let currentDate = today

  for (const session of sortedSessions) {
    const sessionDate = new Date(session.startTime)
    sessionDate.setHours(0, 0, 0, 0)

    const diffDays = Math.floor(
      (currentDate.getTime() - sessionDate.getTime()) / (24 * 60 * 60 * 1000)
    )

    if (diffDays === 0 || diffDays === 1) {
      if (diffDays === 1) {
        currentDate = new Date(sessionDate)
      }
      streak++
    } else {
      break
    }
  }

  return streak
}

export function updateProgressStats() {
  const decks = storage.getDecks()
  const cards = storage.getCards()
  const sessions = storage.getSessions()

  const stats = calculateProgressStats(decks, cards, sessions)
  storage.saveStats(stats)

  return stats
}