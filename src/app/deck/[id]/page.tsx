'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { Deck, Card } from '@/types'
import { storage } from '@/utils/storage'
import DeckManager from '@/components/DeckManager'

export default function DeckPage() {
  const params = useParams() as { id: string }
  const deckId = params.id
  const [deck, setDeck] = useState<Deck | undefined>()
  const [cards, setCards] = useState<Card[]>([])

  useEffect(() => {
    requestAnimationFrame(() => {
      if (!deckId) return

      const allDecks = storage.getDecks()
      const foundDeck = allDecks.find(d => d.id === deckId)

      if (!foundDeck) return

      const allCards = storage.getCards()
      const deckCards = allCards.filter(card => card.deckId === deckId)

      setDeck(foundDeck)
      setCards(deckCards)
    })
  }, [deckId])

  if (!deck) {
    return null
  }

  return <DeckManager deck={deck} cards={cards} />
}