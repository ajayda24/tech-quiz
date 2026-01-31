"use client"

import { useQuiz } from "@/lib/quiz-context"
import { Button } from "@/components/ui/button"
import { type Difficulty } from "@/lib/quiz-data"
import { ArrowLeft, Zap, Flame, Skull } from "lucide-react"
import { cn } from "@/lib/utils"

const difficulties: {
  id: Difficulty
  label: string
  description: string
  icon: typeof Zap
  color: string
  bgColor: string
}[] = [
  {
    id: "easy",
    label: "Easy",
    description: "Basic computer knowledge and fundamentals",
    icon: Zap,
    color: "text-success",
    bgColor: "bg-success/20 ring-success/30",
  },
  {
    id: "medium",
    label: "Medium",
    description: "Programming concepts, logic, and data structures",
    icon: Flame,
    color: "text-warning",
    bgColor: "bg-warning/20 ring-warning/30",
  },
  {
    id: "hard",
    label: "Hard",
    description: "Advanced algorithms and system design",
    icon: Skull,
    color: "text-destructive",
    bgColor: "bg-destructive/20 ring-destructive/30",
  },
]

export function DifficultyScreen() {
  const { setCurrentScreen, startQuiz, username } = useQuiz()

  return (
    <div className="flex min-h-screen flex-col px-4 py-8">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCurrentScreen("welcome")}
          className="shrink-0"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h2 className="text-xl font-semibold text-foreground">
            Welcome, {username}!
          </h2>
          <p className="text-sm text-muted-foreground">
            Choose your difficulty level
          </p>
        </div>
      </div>

      {/* Difficulty Cards */}
      <div className="flex flex-1 flex-col items-center justify-center gap-4 py-8">
        {difficulties.map((diff) => {
          const Icon = diff.icon
          return (
            <button
              key={diff.id}
              onClick={() => startQuiz(diff.id)}
              className={cn(
                "group w-full max-w-md rounded-2xl bg-card p-6 ring-1 ring-border",
                "transition-all duration-200 hover:ring-2 hover:ring-primary",
                "focus:outline-none focus:ring-2 focus:ring-primary"
              )}
            >
              <div className="flex items-center gap-4">
                <div
                  className={cn(
                    "flex h-14 w-14 items-center justify-center rounded-xl ring-2",
                    diff.bgColor
                  )}
                >
                  <Icon className={cn("h-7 w-7", diff.color)} />
                </div>
                <div className="flex-1 text-left">
                  <h3 className="text-lg font-semibold text-foreground">
                    {diff.label}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {diff.description}
                  </p>
                </div>
                <ArrowLeft className="h-5 w-5 rotate-180 text-muted-foreground transition-transform group-hover:translate-x-1" />
              </div>
            </button>
          )
        })}
      </div>

      {/* Info */}
      <p className="text-center text-sm text-muted-foreground">
        10 questions • 10 seconds each • Good luck!
      </p>
    </div>
  )
}
