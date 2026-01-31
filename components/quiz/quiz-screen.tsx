"use client"

import { useState, useEffect, useCallback } from "react"
import { useQuiz } from "@/lib/quiz-context"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import { Clock } from "lucide-react"

const TIMER_DURATION = 10

export function QuizScreen() {
  const {
    currentQuestionIndex,
    currentQuestions,
    difficulty,
    totalQuestions,
    submitAnswer,
    nextQuestion,
  } = useQuiz()

  const [timeLeft, setTimeLeft] = useState(TIMER_DURATION)
  const [selectedOption, setSelectedOption] = useState<number | null>(null)
  const [isAnswered, setIsAnswered] = useState(false)

  const currentQuestion = currentQuestions[currentQuestionIndex]

  const handleAnswer = useCallback(
    (optionIndex: number) => {
      if (isAnswered) return
      setSelectedOption(optionIndex)
      setIsAnswered(true)
      submitAnswer(optionIndex, TIMER_DURATION - timeLeft)

      // Auto-proceed after 1.5 seconds
      setTimeout(() => {
        nextQuestion()
        setSelectedOption(null)
        setIsAnswered(false)
        setTimeLeft(TIMER_DURATION)
      }, 1500)
    },
    [isAnswered, submitAnswer, nextQuestion, timeLeft]
  )

  const handleTimeout = useCallback(() => {
    if (!isAnswered) {
      setIsAnswered(true)
      submitAnswer(-1, TIMER_DURATION) // -1 indicates no answer
      setTimeout(() => {
        nextQuestion()
        setSelectedOption(null)
        setIsAnswered(false)
        setTimeLeft(TIMER_DURATION)
      }, 1500)
    }
  }, [isAnswered, submitAnswer, nextQuestion])

  useEffect(() => {
    if (isAnswered) return

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [isAnswered])

  // Handle timeout separately when timeLeft reaches 0
  useEffect(() => {
    if (timeLeft === 0 && !isAnswered) {
      handleTimeout()
    }
  }, [timeLeft, isAnswered, handleTimeout])

  // Reset timer when question changes
  useEffect(() => {
    setTimeLeft(TIMER_DURATION)
    setSelectedOption(null)
    setIsAnswered(false)
  }, [currentQuestionIndex])

  const getOptionStyles = (index: number) => {
    if (!isAnswered) {
      return "bg-card ring-1 ring-border hover:ring-2 hover:ring-primary"
    }

    if (index === currentQuestion.correctAnswer) {
      return "bg-success/20 ring-2 ring-success text-success"
    }

    if (index === selectedOption && index !== currentQuestion.correctAnswer) {
      return "bg-destructive/20 ring-2 ring-destructive text-destructive"
    }

    return "bg-card/50 ring-1 ring-border opacity-50"
  }

  const timerProgress = (timeLeft / TIMER_DURATION) * 100
  const questionProgress =
    ((currentQuestionIndex + 1) / currentQuestions.length) * 100

  return (
    <div className="flex min-h-screen flex-col px-4 py-6">
      {/* Header */}
      <div className="space-y-4">
        {/* Progress and Question Counter */}
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium capitalize text-primary">
            {difficulty} Mode
          </span>
          <span className="text-muted-foreground">
            Question {currentQuestionIndex + 1} of {totalQuestions}
          </span>
        </div>
        <Progress value={questionProgress} className="h-2" />

        {/* Timer */}
        <div className="flex items-center justify-center gap-2">
          <div
            className={cn(
              "flex items-center gap-2 rounded-full px-4 py-2",
              timeLeft <= 3
                ? "bg-destructive/20 text-destructive"
                : "bg-primary/20 text-primary"
            )}
          >
            <Clock className="h-4 w-4" />
            <span className="font-mono text-lg font-bold">{timeLeft}s</span>
          </div>
        </div>

        {/* Timer Progress Ring */}
        <div className="flex justify-center">
          <div className="relative h-24 w-24">
            <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="45"
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                className="text-muted"
              />
              <circle
                cx="50"
                cy="50"
                r="45"
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 45}`}
                strokeDashoffset={`${2 * Math.PI * 45 * (1 - timerProgress / 100)}`}
                className={cn(
                  "transition-all duration-1000",
                  timeLeft <= 3 ? "text-destructive" : "text-primary"
                )}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span
                className={cn(
                  "font-mono text-2xl font-bold",
                  timeLeft <= 3 ? "text-destructive" : "text-primary"
                )}
              >
                {timeLeft}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Question */}
      <div className="flex flex-1 flex-col justify-center py-8">
        <div className="mx-auto w-full max-w-2xl space-y-6">
          <h2 className="text-balance text-center text-xl font-semibold leading-relaxed text-foreground md:text-2xl">
            {currentQuestion.question}
          </h2>

          {/* Options */}
          <div className="grid gap-3">
            {currentQuestion.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(index)}
                disabled={isAnswered}
                className={cn(
                  "w-full rounded-xl p-4 text-left text-foreground transition-all duration-200",
                  "focus:outline-none focus:ring-2 focus:ring-primary",
                  getOptionStyles(index),
                  !isAnswered && "cursor-pointer active:scale-[0.98]"
                )}
              >
                <div className="flex items-center gap-4">
                  <span
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-semibold",
                      isAnswered && index === currentQuestion.correctAnswer
                        ? "bg-success text-success-foreground"
                        : isAnswered &&
                            index === selectedOption &&
                            index !== currentQuestion.correctAnswer
                          ? "bg-destructive text-destructive-foreground"
                          : "bg-muted text-muted-foreground"
                    )}
                  >
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span className="text-sm md:text-base">{option}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
