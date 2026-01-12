import * as Icons from 'lucide-react'

export type CardProps = {
  id: number
  icon: keyof typeof Icons
  flipped: boolean
  matched: boolean
  onFlip: () => void
}
