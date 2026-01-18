import { Deck, Card } from '@/types'

export const preMadeDecks: { deck: Deck; cards: Omit<Card, 'id'>[] }[] = [
  {
    deck: {
      id: 'premade-basic-vocab',
      name: 'Basic English Vocabulary',
      description: 'Essential English words for beginners',
      cardIds: [],
      createdAt: Date.now(),
      isPreMade: true
    },
    cards: [
      { front: 'Hello', back: 'Used as a greeting', deckId: 'premade-basic-vocab', nextReviewDate: 0, interval: 0, easeFactor: 2.5, reviewCount: 0, correctCount: 0, createdAt: 0 },
      { front: 'Goodbye', back: 'Used when leaving or saying farewell', deckId: 'premade-basic-vocab', nextReviewDate: 0, interval: 0, easeFactor: 2.5, reviewCount: 0, correctCount: 0, createdAt: 0 },
      { front: 'Thank you', back: 'Used to express gratitude', deckId: 'premade-basic-vocab', nextReviewDate: 0, interval: 0, easeFactor: 2.5, reviewCount: 0, correctCount: 0, createdAt: 0 },
      { front: 'Please', back: 'Used to make a polite request', deckId: 'premade-basic-vocab', nextReviewDate: 0, interval: 0, easeFactor: 2.5, reviewCount: 0, correctCount: 0, createdAt: 0 },
      { front: 'Excuse me', back: 'Used to get attention or apologize', deckId: 'premade-basic-vocab', nextReviewDate: 0, interval: 0, easeFactor: 2.5, reviewCount: 0, correctCount: 0, createdAt: 0 },
      { front: 'Sorry', back: 'Used to express regret or apology', deckId: 'premade-basic-vocab', nextReviewDate: 0, interval: 0, easeFactor: 2.5, reviewCount: 0, correctCount: 0, createdAt: 0 },
      { front: 'Yes', back: 'Used to agree or affirm', deckId: 'premade-basic-vocab', nextReviewDate: 0, interval: 0, easeFactor: 2.5, reviewCount: 0, correctCount: 0, createdAt: 0 },
      { front: 'No', back: 'Used to disagree or deny', deckId: 'premade-basic-vocab', nextReviewDate: 0, interval: 0, easeFactor: 2.5, reviewCount: 0, correctCount: 0, createdAt: 0 }
    ]
  },
  {
    deck: {
      id: 'premade-common-phrases',
      name: 'Common Phrases',
      description: 'Everyday English expressions',
      cardIds: [],
      createdAt: Date.now(),
      isPreMade: true
    },
    cards: [
      { front: 'How are you?', back: 'A greeting asking about wellbeing', deckId: 'premade-common-phrases', nextReviewDate: 0, interval: 0, easeFactor: 2.5, reviewCount: 0, correctCount: 0, createdAt: 0 },
      { front: 'Nice to meet you', back: 'Used when introduced to someone', deckId: 'premade-common-phrases', nextReviewDate: 0, interval: 0, easeFactor: 2.5, reviewCount: 0, correctCount: 0, createdAt: 0 },
      { front: 'What is your name?', back: 'Asking someone\'s name', deckId: 'premade-common-phrases', nextReviewDate: 0, interval: 0, easeFactor: 2.5, reviewCount: 0, correctCount: 0, createdAt: 0 },
      { front: 'Where are you from?', back: 'Asking about someone\'s origin', deckId: 'premade-common-phrases', nextReviewDate: 0, interval: 0, easeFactor: 2.5, reviewCount: 0, correctCount: 0, createdAt: 0 },
      { front: 'I don\'t understand', back: 'Used when confused', deckId: 'premade-common-phrases', nextReviewDate: 0, interval: 0, easeFactor: 2.5, reviewCount: 0, correctCount: 0, createdAt: 0 },
      { front: 'Can you help me?', back: 'Requesting assistance', deckId: 'premade-common-phrases', nextReviewDate: 0, interval: 0, easeFactor: 2.5, reviewCount: 0, correctCount: 0, createdAt: 0 },
      { front: 'How much does it cost?', back: 'Asking about price', deckId: 'premade-common-phrases', nextReviewDate: 0, interval: 0, easeFactor: 2.5, reviewCount: 0, correctCount: 0, createdAt: 0 },
      { front: 'I agree', back: 'Expressing agreement', deckId: 'premade-common-phrases', nextReviewDate: 0, interval: 0, easeFactor: 2.5, reviewCount: 0, correctCount: 0, createdAt: 0 }
    ]
  },
  {
    deck: {
      id: 'premade-daily-activities',
      name: 'Daily Activities',
      description: 'Words related to everyday life',
      cardIds: [],
      createdAt: Date.now(),
      isPreMade: true
    },
    cards: [
      { front: 'Wake up', back: 'To stop sleeping and become awake', deckId: 'premade-daily-activities', nextReviewDate: 0, interval: 0, easeFactor: 2.5, reviewCount: 0, correctCount: 0, createdAt: 0 },
      { front: 'Eat breakfast', back: 'To have the first meal of the day', deckId: 'premade-daily-activities', nextReviewDate: 0, interval: 0, easeFactor: 2.5, reviewCount: 0, correctCount: 0, createdAt: 0 },
      { front: 'Go to work', back: 'To travel to your workplace', deckId: 'premade-daily-activities', nextReviewDate: 0, interval: 0, easeFactor: 2.5, reviewCount: 0, correctCount: 0, createdAt: 0 },
      { front: 'Have lunch', back: 'To have a midday meal', deckId: 'premade-daily-activities', nextReviewDate: 0, interval: 0, easeFactor: 2.5, reviewCount: 0, correctCount: 0, createdAt: 0 },
      { front: 'Go home', back: 'To return to your residence', deckId: 'premade-daily-activities', nextReviewDate: 0, interval: 0, easeFactor: 2.5, reviewCount: 0, correctCount: 0, createdAt: 0 },
      { front: 'Eat dinner', back: 'To have the main evening meal', deckId: 'premade-daily-activities', nextReviewDate: 0, interval: 0, easeFactor: 2.5, reviewCount: 0, correctCount: 0, createdAt: 0 },
      { front: 'Go to bed', back: 'To go to sleep', deckId: 'premade-daily-activities', nextReviewDate: 0, interval: 0, easeFactor: 2.5, reviewCount: 0, correctCount: 0, createdAt: 0 },
      { front: 'Exercise', back: 'Physical activity to stay healthy', deckId: 'premade-daily-activities', nextReviewDate: 0, interval: 0, easeFactor: 2.5, reviewCount: 0, correctCount: 0, createdAt: 0 }
    ]
  }
]

export function initializePreMadeDecks() {
  const existingDecks = localStorage.getItem('flashcard_decks')
  const existingCards = localStorage.getItem('flashcard_cards')

  if (!existingDecks && !existingCards) {
    const decks: Deck[] = []
    const cards: Card[] = []

    preMadeDecks.forEach(({ deck, cards: deckCards }) => {
      const cardIds: string[] = []
      deckCards.forEach((cardData) => {
        const card: Card = {
          ...cardData,
          id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          nextReviewDate: Date.now(),
          createdAt: Date.now()
        }
        cardIds.push(card.id)
        cards.push(card)
      })
      decks.push({ ...deck, cardIds })
    })

    localStorage.setItem('flashcard_decks', JSON.stringify(decks))
    localStorage.setItem('flashcard_cards', JSON.stringify(cards))

    const initialStats = {
      totalDecks: decks.length,
      totalCards: cards.length,
      cardsLearned: 0,
      cardsDueToday: cards.length,
      correctRate: 0,
      studyStreak: 0
    }

    localStorage.setItem('flashcard_stats', JSON.stringify(initialStats))
  }
}