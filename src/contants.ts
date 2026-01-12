const ONE_SECOND = 1000
export const TIME_TO_REMEMBER = ONE_SECOND * 3
export const TIME_TO_HIDE_WRONG_CARDS = ONE_SECOND

export const DIFFICULTY_KEY = {
  easy: 'easy',
  medium: 'medium',
  hard: 'hard',
} as const

export const DIFFICULTY_CONFIG = {
  [DIFFICULTY_KEY.easy]: { pairs: 6, columns: 3 }, // 3x4 = 12 карт
  [DIFFICULTY_KEY.medium]: { pairs: 8, columns: 4 }, // 4x4 = 16 карт
  [DIFFICULTY_KEY.hard]: { pairs: 10, columns: 5 },
}
