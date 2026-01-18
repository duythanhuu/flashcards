'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Deck, Card } from '@/types'
import { storage } from '@/utils/storage'
import { createCard } from '@/utils/spacedRepetition'

interface DeckManagerProps {
  deck?: Deck
  cards?: Card[]
}

export default function DeckManager({ deck, cards = [] }: DeckManagerProps) {
  const router = useRouter()
  const [deckName, setDeckName] = useState(deck?.name || '')
  const [deckDescription, setDeckDescription] = useState(deck?.description || '')
  const [newCardFront, setNewCardFront] = useState('')
  const [newCardBack, setNewCardBack] = useState('')
    const isEditing = !!deck

  const handleSaveDeck = () => {
    if (!deckName.trim()) return

    const decks = storage.getDecks()
    let updatedDecks: Deck[]

    if (isEditing && deck) {
      updatedDecks = decks.map(d =>
        d.id === deck.id ? { ...d, name: deckName, description: deckDescription } : d
      )
    } else {
      const newDeck: Deck = {
        id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        name: deckName,
        description: deckDescription,
        cardIds: [],
        createdAt: Date.now(),
        isPreMade: false
      }
      updatedDecks = [...decks, newDeck]
    }

    storage.saveDecks(updatedDecks)
    router.push('/')
  }

  const handleAddCard = () => {
    if (!newCardFront.trim() || !newCardBack.trim() || !deck) return

    const card = createCard(newCardFront, newCardBack, deck.id)
    const allCards = storage.getCards()
    storage.saveCards([...allCards, card])

    const decks = storage.getDecks()
    const updatedDecks = decks.map(d =>
      d.id === deck.id ? { ...d, cardIds: [...d.cardIds, card.id] } : d
    )
    storage.saveDecks(updatedDecks)

    setNewCardFront('')
    setNewCardBack('')
    router.refresh()
  }

  const handleDeleteCard = (cardId: string) => {
    const allCards = storage.getCards().filter(c => c.id !== cardId)
    storage.saveCards(allCards)

    const decks = storage.getDecks()
    const updatedDecks = decks.map(d =>
      d.id === deck?.id ? { ...d, cardIds: d.cardIds.filter(id => id !== cardId) } : d
    )
    storage.saveDecks(updatedDecks)

    router.refresh()
  }

  const handleDeleteDeck = () => {
    if (!deck) return

    const decks = storage.getDecks().filter(d => d.id !== deck.id)
    storage.saveDecks(decks)

    const cardIds = deck.cardIds
    const allCards = storage.getCards().filter(c => !cardIds.includes(c.id))
    storage.saveCards(allCards)

    router.push('/')
  }

  const handleResetProgress = () => {
    if (!deck) return

    const confirmed = confirm('Are you sure you want to reset all card progress? This will reset all cards to their initial state.')
    if (!confirmed) return

    const allCards = storage.getCards()
    const updatedCards = allCards.map(card => {
      if (card.deckId === deck.id) {
        return {
          ...card,
          nextReviewDate: Date.now(),
          interval: 0,
          easeFactor: 2.5,
          reviewCount: 0,
          correctCount: 0
        }
      }
      return card
    })

    storage.saveCards(updatedCards)
    router.refresh()
  }

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => router.push('/')}
          className="mb-6 text-gray-600 hover:text-gray-800"
        >
          ← Back to decks
        </button>

        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h1 className="text-2xl font-bold mb-4">{isEditing ? 'Edit Deck' : 'Create New Deck'}</h1>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Deck Name
              </label>
              <input
                type="text"
                value={deckName}
                onChange={(e) => setDeckName(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter deck name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea
                value={deckDescription}
                onChange={(e) => setDeckDescription(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={3}
                placeholder="Enter deck description"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleSaveDeck}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                {isEditing ? 'Update Deck' : 'Create Deck'}
              </button>
              {isEditing && deck && (
                <>
                  <button
                    onClick={handleResetProgress}
                    className="px-6 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700"
                  >
                    Reset Progress
                  </button>
                  <button
                    onClick={handleDeleteDeck}
                    className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                  >
                    Delete Deck
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {isEditing && deck && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold mb-4">Cards ({cards.length})</h2>
            <div className="mb-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Front
                  </label>
                  <input
                    type="text"
                    value={newCardFront}
                    onChange={(e) => setNewCardFront(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Word or phrase"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Back
                  </label>
                  <input
                    type="text"
                    value={newCardBack}
                    onChange={(e) => setNewCardBack(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Definition or translation"
                  />
                </div>
              </div>
              <button
                onClick={handleAddCard}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                Add Card
              </button>
            </div>

            <div className="space-y-2">
              {cards.map((card) => (
                <div
                  key={card.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                >
                  <div className="flex-1">
                    <p className="font-medium">{card.front}</p>
                    <p className="text-sm text-gray-600">{card.back}</p>
                  </div>
                  <button
                    onClick={() => handleDeleteCard(card.id)}
                    className="px-3 py-1 text-red-600 hover:text-red-800"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}