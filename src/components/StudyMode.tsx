'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card as CardType, CardRating } from '@/types'
import FlashCard from '@/components/FlashCard'
import { calculateNextReview } from '@/utils/spacedRepetition'
import { storage } from '@/utils/storage'

interface StudyModeProps {
  deckId: string
  cards: CardType[]
}

export default function StudyMode({ deckId, cards }: StudyModeProps) {
  const router = useRouter()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [showRating, setShowRating] = useState(false)
  const [currentCards, setCurrentCards] = useState<CardType[]>(cards)
  const [sessionStats, setSessionStats] = useState({
    reviewed: 0,
    correct: 0
  })

  const currentCard = currentCards[currentIndex]
  const progress = ((currentIndex + 1) / currentCards.length) * 100

  const handleFlip = () => {
    setShowRating(true)
  }

  const handleRating = (rating: CardRating) => {
    const updatedCard = calculateNextReview(currentCard, rating)
    const newCards = [...currentCards]
    newCards[currentIndex] = updatedCard

    const isCorrect = rating !== 'again'
    setSessionStats(prev => ({
      reviewed: prev.reviewed + 1,
      correct: isCorrect ? prev.correct + 1 : prev.correct
    }))

    const allCards = storage.getCards()
    const cardIndex = allCards.findIndex(c => c.id === currentCard.id)
    if (cardIndex !== -1) {
      allCards[cardIndex] = updatedCard
      storage.saveCards(allCards)
    }

    if (rating === 'again') {
      newCards.push(updatedCard)
    }

    setCurrentCards(newCards)
    setCurrentIndex(prev => prev + 1)
    setShowRating(false)

    if (currentIndex + 1 >= newCards.length - 1) {
      endSession()
    }
  }

  const endSession = () => {
    const sessions = storage.getSessions()
    const stats = storage.getStats()

    const newSession = {
      deckId,
      cardsReviewed: sessionStats.reviewed,
      correctAnswers: sessionStats.correct,
      startTime: Date.now() - sessionStats.reviewed * 60000,
      endTime: Date.now()
    }

    storage.saveSessions([...sessions, newSession])

    if (stats) {
      const newStats = {
        ...stats,
        correctRate: (stats.correctRate + (sessionStats.correct / Math.max(1, sessionStats.reviewed))) / 2
      }
      storage.saveStats(newStats)
    }

    router.push('/')
  }

  if (!currentCard) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Session Complete!</h2>
          <p className="text-gray-600 mb-2">Cards reviewed: {sessionStats.reviewed}</p>
          <p className="text-gray-600 mb-6">Correct: {sessionStats.correct}</p>
          <button
            onClick={() => router.push('/')}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Back to Decks
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-600">
              Card {currentIndex + 1} of {currentCards.length}
            </span>
            <span className="text-sm text-gray-600">
              {Math.round(progress)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="mb-6">
          <FlashCard card={currentCard} onFlip={handleFlip} />
        </div>

        {showRating && (
          <div className="grid grid-cols-4 gap-2">
            <button
              onClick={() => handleRating('again')}
              className="py-3 px-4 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors font-medium"
            >
              Again
            </button>
            <button
              onClick={() => handleRating('hard')}
              className="py-3 px-4 bg-orange-100 text-orange-700 rounded-lg hover:bg-orange-200 transition-colors font-medium"
            >
              Hard
            </button>
            <button
              onClick={() => handleRating('good')}
              className="py-3 px-4 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors font-medium"
            >
              Good
            </button>
            <button
              onClick={() => handleRating('easy')}
              className="py-3 px-4 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors font-medium"
            >
              Easy
            </button>
          </div>
        )}

        <button
          onClick={() => router.push('/')}
          className="mt-6 text-gray-600 hover:text-gray-800"
        >
          ← Back to decks
        </button>
      </div>
    </div>
  )
}