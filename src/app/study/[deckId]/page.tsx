'use client'

import { useEffect, useState, use } from 'react'
import { useRouter } from 'next/navigation'
import { Card } from '@/types'
import { storage } from '@/utils/storage'
import { getDueCards } from '@/utils/spacedRepetition'
import StudyMode from '@/components/StudyMode'

export default function StudyPage({
  params,
}: {
  params: Promise<{ deckId: string }>
}) {
  const router = useRouter()
  const { deckId } = use(params)
  const [cards, setCards] = useState<Card[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    requestAnimationFrame(() => {
      if (!deckId) {
        router.push('/')
        return
      }

      const allCards = storage.getCards()
      const deckCards = allCards.filter(card => card.deckId === deckId)
      const dueCards = getDueCards(deckCards)

      if (dueCards.length === 0) {
        router.push('/')
        return
      }

      setCards(dueCards)
      setIsLoaded(true)
    })
  }, [deckId, router])

  if (!isLoaded) {
    return null
  }

  return <StudyMode deckId={deckId} cards={cards} />
}