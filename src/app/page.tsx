'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Deck, Card, ProgressStats } from '@/types'
import { storage } from '@/utils/storage'
import { getDueCards } from '@/utils/spacedRepetition'
import { updateProgressStats } from '@/utils/progress'
import { initializePreMadeDecks } from '@/data/preMadeDecks'

export default function Home() {
  const router = useRouter()
  const [decks, setDecks] = useState<Deck[]>([])
  const [cards, setCards] = useState<Card[]>([])
  const [stats, setStats] = useState<ProgressStats | null>(null)

  useEffect(() => {
    initializePreMadeDecks()

    const loadData = () => {
      const loadedDecks = storage.getDecks()
      const loadedCards = storage.getCards()
      const loadedStats = storage.getStats()

      setDecks(loadedDecks)
      setCards(loadedCards)
      setStats(loadedStats)

      const updatedStats = updateProgressStats()
      setStats(updatedStats)
    }

    requestAnimationFrame(() => {
      loadData()
    })

    const handleStorageChange = () => {
      loadData()
    }

    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])

  const handleStudy = (deckId: string) => {
    const deckCards = cards.filter(card => card.deckId === deckId)
    const dueCards = getDueCards(deckCards)

    if (dueCards.length === 0) {
      alert('No cards due for review in this deck!')
      return
    }

    router.push(`/study/${deckId}`)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            English Flashcards
          </h1>
          <p className="text-gray-600">
            Learn English vocabulary with spaced repetition
          </p>
        </header>

        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="text-3xl font-bold text-blue-600 mb-1">
                {stats.totalCards}
              </div>
              <div className="text-sm text-gray-600">Total Cards</div>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="text-3xl font-bold text-green-600 mb-1">
                {stats.cardsDueToday}
              </div>
              <div className="text-sm text-gray-600">Cards Due Today</div>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="text-3xl font-bold text-purple-600 mb-1">
                {Math.round(stats.correctRate * 100)}%
              </div>
              <div className="text-sm text-gray-600">Correct Rate</div>
            </div>
          </div>
        )}

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-gray-900">
            Your Decks ({decks.length})
          </h2>
          <Link
            href="/deck/new"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            + Create Deck
          </Link>
        </div>

        {decks.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <p className="text-gray-600 mb-4">No decks yet. Create your first deck!</p>
            <Link
              href="/deck/new"
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Create Deck
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {decks.map((deck) => {
              const deckCards = cards.filter(card => card.deckId === deck.id)
              const dueCards = getDueCards(deckCards)

              return (
                <div
                  key={deck.id}
                  className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow p-6"
                >
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {deck.name}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">
                    {deck.description}
                  </p>
                  <div className="flex items-center justify-between mb-4 text-sm text-gray-500">
                    <span>{deckCards.length} cards</span>
                    <span className="text-blue-600 font-medium">
                      {dueCards.length} due
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleStudy(deck.id)}
                      disabled={dueCards.length === 0}
                      className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                    >
                      Study
                    </button>
                    <Link
                      href={`/deck/${deck.id}`}
                      className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Edit
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}