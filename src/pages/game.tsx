import { MemoryGame } from '../components/MemoryGame'

export function GamePage() {
  return (
    <main className="min-h-[70vh] flex flex-col items-center justify-center gap-6">
      <MemoryGame />
    </main>
  )
}
