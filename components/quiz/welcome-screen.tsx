"use client"

import { useQuiz } from "@/lib/quiz-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Code2, Cpu, Database, Sparkles } from "lucide-react"

export function WelcomeScreen() {
  const { setCurrentScreen, username, setUsername } = useQuiz()

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4">
      <div className="w-full max-w-md space-y-8 text-center">
        {/* Logo and Title */}
        <div className="space-y-4">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/20 ring-2 ring-primary/30">
            <Cpu className="h-10 w-10 text-primary" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-foreground">
            TechQuiz
          </h1>
          <p className="text-lg text-muted-foreground">
            Test your knowledge in technology and computer science
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-3 gap-4 py-6">
          <div className="flex flex-col items-center gap-2 rounded-xl bg-card p-4 ring-1 ring-border">
            <Code2 className="h-6 w-6 text-primary" />
            <span className="text-xs text-muted-foreground">Programming</span>
          </div>
          <div className="flex flex-col items-center gap-2 rounded-xl bg-card p-4 ring-1 ring-border">
            <Database className="h-6 w-6 text-accent" />
            <span className="text-xs text-muted-foreground">Databases</span>
          </div>
          <div className="flex flex-col items-center gap-2 rounded-xl bg-card p-4 ring-1 ring-border">
            <Sparkles className="h-6 w-6 text-warning" />
            <span className="text-xs text-muted-foreground">Algorithms</span>
          </div>
        </div>

        {/* Username Input */}
        <div className="space-y-4">
          <Input
            type="text"
            placeholder="Enter your username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="h-12 bg-card text-center text-lg placeholder:text-muted-foreground"
          />
          <Button
            onClick={() => setCurrentScreen("difficulty")}
            disabled={!username.trim()}
            className="h-12 w-full text-lg font-semibold"
            size="lg"
          >
            Start Quiz
          </Button>
        </div>

        {/* Leaderboard Link */}
        <button
          onClick={() => setCurrentScreen("leaderboard")}
          className="text-sm text-muted-foreground underline-offset-4 hover:text-primary hover:underline"
        >
          View Leaderboard
        </button>
      </div>
    </div>
  )
}
