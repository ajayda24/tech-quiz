"use client"

import { useQuiz } from "@/lib/quiz-context"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Trophy, Clock, Target, RotateCcw, Home, Check, X } from "lucide-react"
import confetti from "canvas-confetti"
import { useEffect, useRef } from "react"
import { addToLeaderboard } from "@/lib/leaderboard"

export function ResultScreen() {
  const {
    score,
    totalTime,
    totalQuestions,
    answers,
    difficulty,
    resetQuiz,
    setCurrentScreen,
    username,
  } = useQuiz()

  const percentage = (score / totalQuestions) * 100
  const avgTime = totalTime / totalQuestions
  const hasSavedRef = useRef(false)

  // Save to leaderboard when result screen loads
  useEffect(() => {
    if (!hasSavedRef.current && difficulty && username) {
      hasSavedRef.current = true
      addToLeaderboard({
        username,
        score,
        totalQuestions,
        difficulty,
        avgTime,
      })
    }
  }, [difficulty, username, score, totalQuestions, avgTime])

  // Trigger confetti for high scores
  useEffect(() => {
    if (percentage >= 80) {
      const duration = 2000
      const end = Date.now() + duration

      const frame = () => {
        confetti({
          particleCount: 3,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ["#6366f1", "#22c55e", "#f59e0b"],
        })
        confetti({
          particleCount: 3,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ["#6366f1", "#22c55e", "#f59e0b"],
        })

        if (Date.now() < end) {
          requestAnimationFrame(frame)
        }
      }

      frame()
    }
  }, [percentage])

  const getScoreMessage = () => {
    if (percentage === 100) return "Perfect Score!"
    if (percentage >= 80) return "Excellent!"
    if (percentage >= 60) return "Good Job!"
    if (percentage >= 40) return "Keep Practicing!"
    return "Don't Give Up!"
  }

  const getScoreColor = () => {
    if (percentage >= 80) return "text-success"
    if (percentage >= 60) return "text-warning"
    return "text-destructive"
  }

  return (
    <div className="flex min-h-screen flex-col px-4 py-8">
      {/* Header */}
      <div className="text-center">
        <div
          className={cn(
            "mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full",
            percentage >= 80
              ? "bg-success/20"
              : percentage >= 60
                ? "bg-warning/20"
                : "bg-destructive/20"
          )}
        >
          <Trophy
            className={cn(
              "h-10 w-10",
              percentage >= 80
                ? "text-success"
                : percentage >= 60
                  ? "text-warning"
                  : "text-destructive"
            )}
          />
        </div>
        <h1 className={cn("text-3xl font-bold", getScoreColor())}>
          {getScoreMessage()}
        </h1>
        <p className="mt-2 text-muted-foreground capitalize">
          {difficulty} Mode Completed
        </p>
      </div>

      {/* Score Display */}
      <div className="mx-auto mt-8 w-full max-w-md">
        <div className="rounded-2xl bg-card p-6 ring-1 ring-border">
          <div className="text-center">
            <div className={cn("text-6xl font-bold", getScoreColor())}>
              {score}/{totalQuestions}
            </div>
            <p className="mt-2 text-muted-foreground">
              {percentage.toFixed(0)}% Correct
            </p>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3 rounded-xl bg-muted p-4">
              <Target className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Accuracy</p>
                <p className="font-semibold text-foreground">
                  {percentage.toFixed(0)}%
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl bg-muted p-4">
              <Clock className="h-5 w-5 text-accent" />
              <div>
                <p className="text-xs text-muted-foreground">Avg Time</p>
                <p className="font-semibold text-foreground">
                  {avgTime.toFixed(1)}s
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Answer Summary */}
        <div className="mt-6 rounded-2xl bg-card p-4 ring-1 ring-border">
          <h3 className="mb-4 font-semibold text-foreground">Answer Summary</h3>
          <div className="grid grid-cols-5 gap-2">
            {answers.map((answer, index) => (
              <div
                key={index}
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-lg",
                  answer.isCorrect
                    ? "bg-success/20 text-success"
                    : "bg-destructive/20 text-destructive"
                )}
              >
                {answer.isCorrect ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <X className="h-4 w-4" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-col gap-3">
          <Button
            onClick={() => {
              resetQuiz()
              setCurrentScreen("difficulty")
            }}
            className="h-12 w-full"
            size="lg"
          >
            <RotateCcw className="mr-2 h-4 w-4" />
            Play Again
          </Button>
          <Button
            variant="outline"
            onClick={resetQuiz}
            className="h-12 w-full bg-transparent"
            size="lg"
          >
            <Home className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
          <Button
            variant="ghost"
            onClick={() => setCurrentScreen("leaderboard")}
            className="text-muted-foreground"
          >
            View Leaderboard
          </Button>
        </div>
      </div>
    </div>
  )
}
