import type { Difficulty } from "./quiz-data"

export interface LeaderboardEntry {
  id: string
  username: string
  score: number
  totalQuestions: number
  difficulty: Difficulty
  date: string
  avgTime: number
}

const LEADERBOARD_KEY = "techquiz_leaderboard"
const MAX_ENTRIES = 50

export function getLeaderboard(): LeaderboardEntry[] {
  if (typeof window === "undefined") return []
  
  try {
    const stored = localStorage.getItem(LEADERBOARD_KEY)
    if (!stored) return []
    return JSON.parse(stored) as LeaderboardEntry[]
  } catch {
    return []
  }
}

export function addToLeaderboard(entry: Omit<LeaderboardEntry, "id" | "date">): LeaderboardEntry {
  const newEntry: LeaderboardEntry = {
    ...entry,
    id: crypto.randomUUID(),
    date: new Date().toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }),
  }

  const leaderboard = getLeaderboard()
  leaderboard.push(newEntry)

  // Sort by score (descending), then by difficulty weight, then by avgTime (ascending)
  const difficultyWeight = { hard: 3, medium: 2, easy: 1 }
  leaderboard.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score
    if (difficultyWeight[b.difficulty] !== difficultyWeight[a.difficulty]) {
      return difficultyWeight[b.difficulty] - difficultyWeight[a.difficulty]
    }
    return a.avgTime - b.avgTime
  })

  // Keep only top entries
  const trimmed = leaderboard.slice(0, MAX_ENTRIES)

  try {
    localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(trimmed))
  } catch {
    // Storage might be full, ignore
  }

  return newEntry
}

export function clearLeaderboard(): void {
  if (typeof window === "undefined") return
  localStorage.removeItem(LEADERBOARD_KEY)
}
