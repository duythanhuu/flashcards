import { Card, Deck, StudySession, ProgressStats } from '@/types'

const STORAGE_KEYS = {
  DECKS: 'flashcard_decks',
  CARDS: 'flashcard_cards',
  SESSIONS: 'flashcard_sessions',
  STATS: 'flashcard_stats'
}

export const storage = {
  getDecks: (): Deck[] => {
    if (typeof window === 'undefined') return []
    const data = localStorage.getItem(STORAGE_KEYS.DECKS)
    return data ? JSON.parse(data) : []
  },

  saveDecks: (decks: Deck[]): void => {
    localStorage.setItem(STORAGE_KEYS.DECKS, JSON.stringify(decks))
  },

  getCards: (): Card[] => {
    if (typeof window === 'undefined') return []
    const data = localStorage.getItem(STORAGE_KEYS.CARDS)
    return data ? JSON.parse(data) : []
  },

  saveCards: (cards: Card[]): void => {
    localStorage.setItem(STORAGE_KEYS.CARDS, JSON.stringify(cards))
  },

  getSessions: (): StudySession[] => {
    if (typeof window === 'undefined') return []
    const data = localStorage.getItem(STORAGE_KEYS.SESSIONS)
    return data ? JSON.parse(data) : []
  },

  saveSessions: (sessions: StudySession[]): void => {
    localStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(sessions))
  },

  getStats: (): ProgressStats | null => {
    if (typeof window === 'undefined') return null
    const data = localStorage.getItem(STORAGE_KEYS.STATS)
    return data ? JSON.parse(data) : null
  },

  saveStats: (stats: ProgressStats): void => {
    localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(stats))
  },

  clearAll: (): void => {
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key)
    })
  }
}