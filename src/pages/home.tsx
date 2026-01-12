import { Link } from '@tanstack/react-router'
import { Button } from '../ui/button'

export function HomePage() {
  return (
    <main className="min-h-[70vh] flex flex-col items-center justify-center gap-6">
      <h1 className="text-4xl font-bold">🧠 Memory Game</h1>
      <p className="text-gray-600">
        Find all pairs. Icons are randomized each game.
      </p>
      <Link to="/game">
        <Button>Start Game</Button>
      </Link>
      <a
        href="https://lucide.dev/icons/"
        target="_blank"
        rel="noreferrer"
        className="text-sm text-gray-500 underline"
      >
        Icons by Lucide
      </a>
    </main>
  )
}
