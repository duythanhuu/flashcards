'use client'

import { useState, useEffect } from 'react'
import { Card as CardType } from '@/types'

interface FlashCardProps {
  card: CardType
  onFlip?: () => void
}

export default function FlashCard({ card, onFlip }: FlashCardProps) {
  const [isFlipped, setIsFlipped] = useState(false)

  useEffect(() => {
    requestAnimationFrame(() => {
      setIsFlipped(false)
    })
  }, [card.id])

  const handleFlip = () => {
    setIsFlipped(!isFlipped)
    onFlip?.()
  }

  return (
    <div className="perspective-1000 w-full max-w-2xl">
      <div
        className={`relative h-80 cursor-pointer transition-transform duration-500 transform-style-3d ${
          isFlipped ? 'rotate-y-180' : ''
        }`}
        onClick={handleFlip}
        style={{
          transformStyle: 'preserve-3d',
          transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
        }}
      >
        <div
          className="absolute inset-0 w-full h-full backface-hidden rounded-lg shadow-lg flex items-center justify-center p-8 bg-white"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="text-center">
            <p className="text-sm text-gray-500 mb-2">Front</p>
            <p className="text-2xl font-bold text-gray-800">{card.front}</p>
          </div>
        </div>

        <div
          className="absolute inset-0 w-full h-full backface-hidden rounded-lg shadow-lg flex items-center justify-center p-8 bg-blue-50"
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)'
          }}
        >
          <div className="text-center">
            <p className="text-sm text-blue-600 mb-2">Back</p>
            <p className="text-2xl font-bold text-gray-800">{card.back}</p>
          </div>
        </div>
      </div>
      <p className="text-center text-gray-500 mt-4 text-sm">Click to flip</p>
    </div>
  )
}