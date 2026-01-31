"use client"

import { useQuiz } from "@/lib/quiz-context"
import { WelcomeScreen } from "./welcome-screen"
import { DifficultyScreen } from "./difficulty-screen"
import { QuizScreen } from "./quiz-screen"
import { ResultScreen } from "./result-screen"
import { LeaderboardScreen } from "./leaderboard-screen"

export function QuizApp() {
  const { currentScreen } = useQuiz()

  return (
    <main className="min-h-screen bg-background">
      {currentScreen === "welcome" && <WelcomeScreen />}
      {currentScreen === "difficulty" && <DifficultyScreen />}
      {currentScreen === "quiz" && <QuizScreen />}
      {currentScreen === "result" && <ResultScreen />}
      {currentScreen === "leaderboard" && <LeaderboardScreen />}
    </main>
  )
}
