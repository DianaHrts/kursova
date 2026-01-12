import { useCallback, useMemo, useState } from 'react'
import * as Icons from 'lucide-react'
import type { CardProps } from './Card/types'
import { Card } from './Card'
import { AnimatePresence, motion } from 'framer-motion'
import { Button } from '../ui/button'
import {
  DIFFICULTY_CONFIG,
  DIFFICULTY_KEY,
  TIME_TO_HIDE_WRONG_CARDS,
  TIME_TO_REMEMBER,
} from '../contants'

export const MemoryGame = () => {
  const [cards, setCards] = useState<Omit<CardProps, 'onFlip'>[]>([])
  const [difficulty, setDifficulty] = useState<keyof typeof DIFFICULTY_KEY>(
    DIFFICULTY_KEY.easy
  )

  const [selectedCards, setSelectedCards] = useState<{
    firstCard: Omit<CardProps, 'onFlip'> | null
    secondCard: Omit<CardProps, 'onFlip'> | null
  }>({
    firstCard: null,
    secondCard: null,
  })

  const [wrongTries, setWrongTries] = useState(0)

  const randomIcons = useMemo(
    () =>
      Object.keys(Icons).sort(
        () => 0.5 - Math.random()
      ) as (keyof typeof Icons)[],
    []
  )

  const initializeGame = useCallback(
    (difficulty: keyof typeof DIFFICULTY_KEY) => {
      const pairs = DIFFICULTY_CONFIG[difficulty].pairs

      const selected = randomIcons.slice(0, pairs)

      const shuffled = [...selected, ...selected]
        .map((icon, index) => ({
          id: index,
          icon,
          flipped: true,
          matched: false,
        }))
        .sort(() => 0.5 - Math.random())

      setCards(shuffled)
      setSelectedCards({ firstCard: null, secondCard: null })
      setWrongTries(0)

      setTimeout(() => {
        setCards((prev) => prev.map((card) => ({ ...card, flipped: false })))
      }, TIME_TO_REMEMBER)
    },
    [randomIcons]
  )

  const handleFlip = useCallback(
    (newCard: Omit<CardProps, 'onFlip'>) => {
      const { firstCard, secondCard } = selectedCards
      if (firstCard && secondCard) return

      const newCards = cards.map((c) =>
        c.id === newCard.id ? { ...c, flipped: true } : c
      )
      setCards(newCards)

      if (!firstCard) {
        setSelectedCards({ firstCard: newCard, secondCard: null })
        return
      }

      if (firstCard && !secondCard && newCard.id !== firstCard.id) {
        const first = firstCard
        const second = newCard
        setSelectedCards({ firstCard: first, secondCard: second })

        if (first.icon === second.icon) {
          setCards(
            newCards.map((card) =>
              card.id === first.id || card.id === second.id
                ? { ...card, flipped: true, matched: true }
                : card
            )
          )
          setSelectedCards({ firstCard: null, secondCard: null })
        } else {
          setWrongTries((n) => n + 1)
          setTimeout(() => {
            setCards((prev) =>
              prev.map((card) =>
                card.id === first.id || card.id === second.id
                  ? { ...card, flipped: false }
                  : card
              )
            )
            setSelectedCards({ firstCard: null, secondCard: null })
          }, TIME_TO_HIDE_WRONG_CARDS)
        }
      }
    },
    [cards, selectedCards]
  )

  const onDifficultyChange = useCallback(
    (difficulty: keyof typeof DIFFICULTY_KEY) => {
      setDifficulty(difficulty)

      initializeGame(difficulty)
    },
    [initializeGame]
  )

  const isWin = useMemo(
    () => Boolean(cards.length) && cards.every((c) => c.matched),
    [cards]
  )

  const columns = DIFFICULTY_CONFIG[difficulty].columns

  return (
    <div className="flex flex-col items-center gap-4">
      <h1 className="text-3xl font-semibold">🧠 Memory Game</h1>

      {/* 🔧 Вибір складності */}
      <div className="flex items-center gap-3">
        <label className="text-sm font-medium text-gray-600">Difficulty:</label>
        <select
          value={difficulty}
          onChange={(e) =>
            onDifficultyChange(e.target.value as keyof typeof DIFFICULTY_KEY)
          }
          className="border border-gray-300 rounded-md px-2 py-1 text-sm"
        >
          <option value={DIFFICULTY_KEY.easy}>Easy (3x4)</option>
          <option value={DIFFICULTY_KEY.medium}>Medium (4x4)</option>
          <option value={DIFFICULTY_KEY.hard}>Hard (5x4)</option>
        </select>
      </div>

      <div className="flex gap-4 text-sm text-gray-700">
        <p>
          Wrong tries: <b className="text-red-600">{wrongTries}</b>
        </p>
      </div>

      <div
        className="grid gap-4"
        style={{
          gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
        }}
      >
        {cards.map((card) => (
          <Card key={card.id} {...card} onFlip={() => handleFlip(card)} />
        ))}
      </div>

      <Button onClick={() => initializeGame(difficulty)} className="mt-4">
        {cards.length ? 'Restart Game' : 'Start Game'}
      </Button>

      <AnimatePresence>
        {isWin && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="bg-white rounded-2xl shadow-xl p-8 text-center"
            >
              <h2 className="text-2xl font-bold mb-2">🎉 You Win!</h2>
              <p className="text-gray-600 mb-6">
                You made <b className="text-red-600">{wrongTries}</b> wrong
                tries.
              </p>

              <Button onClick={() => initializeGame(difficulty)}>
                Play again
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
