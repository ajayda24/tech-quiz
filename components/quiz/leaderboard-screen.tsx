"use client"

import { useQuiz } from "@/lib/quiz-context"
import { getLeaderboard, type LeaderboardEntry } from "@/lib/leaderboard"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { ArrowLeft, Trophy, Medal, Award, Users } from "lucide-react"
import { useEffect, useState } from "react"

export function LeaderboardScreen() {
  const { setCurrentScreen } = useQuiz()
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setLeaderboard(getLeaderboard())
    setIsLoading(false)
  }, [])

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-5 w-5 text-yellow-500" />
      case 2:
        return <Medal className="h-5 w-5 text-gray-400" />
      case 3:
        return <Award className="h-5 w-5 text-amber-600" />
      default:
        return null
    }
  }

  const getDifficultyBadge = (difficulty: string) => {
    const styles = {
      easy: "bg-success/20 text-success",
      medium: "bg-warning/20 text-warning",
      hard: "bg-destructive/20 text-destructive",
    }
    return styles[difficulty as keyof typeof styles] || ""
  }

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    )
  }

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
          <h2 className="text-xl font-semibold text-foreground">Leaderboard</h2>
          <p className="text-sm text-muted-foreground">
            {leaderboard.length} {leaderboard.length === 1 ? "entry" : "entries"} recorded
          </p>
        </div>
      </div>

      {leaderboard.length === 0 ? (
        /* Empty State */
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted">
            <Users className="h-10 w-10 text-muted-foreground" />
          </div>
          <h3 className="mt-6 text-xl font-semibold text-foreground">
            No Scores Yet
          </h3>
          <p className="mt-2 max-w-xs text-muted-foreground">
            Be the first to complete a quiz and get on the leaderboard!
          </p>
          <Button
            onClick={() => setCurrentScreen("difficulty")}
            className="mt-8 h-12 px-8"
            size="lg"
          >
            Start a Quiz
          </Button>
        </div>
      ) : (
        <>
          {/* Top 3 Podium */}
          {leaderboard.length >= 3 && (
            <div className="mt-8 flex items-end justify-center gap-4">
              {/* 2nd Place */}
              <div className="flex flex-col items-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gray-400/20 ring-2 ring-gray-400">
                  <span className="text-lg font-bold text-gray-400">2</span>
                </div>
                <div className="mt-3 text-center">
                  <p className="max-w-[80px] truncate font-semibold text-foreground">
                    {leaderboard[1]?.username}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {leaderboard[1]?.score}/{leaderboard[1]?.totalQuestions}
                  </p>
                </div>
                <div className="mt-2 h-16 w-20 rounded-t-lg bg-gray-400/20" />
              </div>

              {/* 1st Place */}
              <div className="flex flex-col items-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-yellow-500/20 ring-2 ring-yellow-500">
                  <Trophy className="h-7 w-7 text-yellow-500" />
                </div>
                <div className="mt-3 text-center">
                  <p className="max-w-[80px] truncate font-semibold text-foreground">
                    {leaderboard[0]?.username}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {leaderboard[0]?.score}/{leaderboard[0]?.totalQuestions}
                  </p>
                </div>
                <div className="mt-2 h-24 w-20 rounded-t-lg bg-yellow-500/20" />
              </div>

              {/* 3rd Place */}
              <div className="flex flex-col items-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-600/20 ring-2 ring-amber-600">
                  <span className="text-lg font-bold text-amber-600">3</span>
                </div>
                <div className="mt-3 text-center">
                  <p className="max-w-[80px] truncate font-semibold text-foreground">
                    {leaderboard[2]?.username}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {leaderboard[2]?.score}/{leaderboard[2]?.totalQuestions}
                  </p>
                </div>
                <div className="mt-2 h-12 w-20 rounded-t-lg bg-amber-600/20" />
              </div>
            </div>
          )}

          {/* Full Leaderboard List */}
          <div className="mt-8 flex-1">
            <div className="rounded-2xl bg-card ring-1 ring-border">
              {leaderboard.map((entry, index) => (
                <div
                  key={entry.id}
                  className={cn(
                    "flex items-center gap-4 p-4",
                    index !== leaderboard.length - 1 && "border-b border-border"
                  )}
                >
                  {/* Rank */}
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted">
                    {getRankIcon(index + 1) || (
                      <span className="text-sm font-semibold text-muted-foreground">
                        {index + 1}
                      </span>
                    )}
                  </div>

                  {/* User Info */}
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-foreground">
                      {entry.username}
                    </p>
                    <p className="text-xs text-muted-foreground">{entry.date}</p>
                  </div>

                  {/* Difficulty Badge */}
                  <span
                    className={cn(
                      "rounded-full px-2 py-1 text-xs font-medium capitalize",
                      getDifficultyBadge(entry.difficulty)
                    )}
                  >
                    {entry.difficulty}
                  </span>

                  {/* Score */}
                  <div className="text-right">
                    <p className="font-bold text-primary">
                      {entry.score}/{entry.totalQuestions}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="mt-6">
            <Button
              onClick={() => setCurrentScreen("difficulty")}
              className="h-12 w-full"
              size="lg"
            >
              Start a Quiz
            </Button>
          </div>
        </>
      )}
    </div>
  )
}
