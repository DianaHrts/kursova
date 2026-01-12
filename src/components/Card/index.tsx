import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import * as Icons from 'lucide-react'
import type { CardProps } from './types'

export const Card: React.FC<CardProps> = ({
  matched,
  flipped,
  onFlip,
  icon,
}) => {
  const Icon = Icons[icon] as LucideIcon

  return (
    <div
      onClick={!flipped && !matched ? onFlip : undefined}
      className={`w-[100px] h-[140px] perspective cursor-pointer ${
        matched ? 'opacity-50 pointer-events-none' : ''
      }`}
    >
      <motion.div
        className="relative w-full h-full preserve-3d"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="absolute inset-0 bg-[hsl(var(--muted))] border border-[hsl(var(--border))] rounded-xl flex items-center justify-center backface-hidden text-2xl">
          ❓
        </div>

        <div className="absolute inset-0 bg-[hsl(var(--card))] text-[hsl(var(--card-foreground))] border border-[hsl(var(--border))] rounded-xl flex items-center justify-center rotate-y-180 backface-hidden">
          <Icon className="w-10 h-10 text-[hsl(var(--primary))]" />
        </div>
      </motion.div>
    </div>
  )
}
