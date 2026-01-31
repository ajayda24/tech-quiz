"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"
import { type Difficulty, type ShuffledQuestion, getRandomQuestions, QUESTIONS_PER_QUIZ } from "./quiz-data"

export type Screen = "welcome" | "difficulty" | "quiz" | "result" | "leaderboard"

interface Answer {
  questionId: number
  selectedOption: number
  isCorrect: boolean
  timeTaken: number
}

interface QuizContextType {
  currentScreen: Screen
  setCurrentScreen: (screen: Screen) => void
  difficulty: Difficulty | null
  setDifficulty: (difficulty: Difficulty) => void
  currentQuestionIndex: number
  currentQuestions: ShuffledQuestion[]
  answers: Answer[]
  score: number
  totalTime: number
  totalQuestions: number
  startQuiz: (difficulty: Difficulty) => void
  submitAnswer: (selectedOption: number, timeTaken: number) => void
  nextQuestion: () => void
  resetQuiz: () => void
  username: string
  setUsername: (name: string) => void
}

const QuizContext = createContext<QuizContextType | undefined>(undefined)

export function QuizProvider({ children }: { children: ReactNode }) {
  const [currentScreen, setCurrentScreen] = useState<Screen>("welcome")
  const [difficulty, setDifficulty] = useState<Difficulty | null>(null)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [currentQuestions, setCurrentQuestions] = useState<ShuffledQuestion[]>([])
  const [answers, setAnswers] = useState<Answer[]>([])
  const [totalTime, setTotalTime] = useState(0)
  const [username, setUsername] = useState("")

  const score = answers.filter((a) => a.isCorrect).length
  const totalQuestions = QUESTIONS_PER_QUIZ

  const startQuiz = useCallback((selectedDifficulty: Difficulty) => {
    setDifficulty(selectedDifficulty)
    // Get random questions with shuffled options
    const randomQuestions = getRandomQuestions(selectedDifficulty, QUESTIONS_PER_QUIZ)
    setCurrentQuestions(randomQuestions)
    setCurrentQuestionIndex(0)
    setAnswers([])
    setTotalTime(0)
    setCurrentScreen("quiz")
  }, [])

  const submitAnswer = useCallback(
    (selectedOption: number, timeTaken: number) => {
      const currentQuestion = currentQuestions[currentQuestionIndex]
      const isCorrect = selectedOption === currentQuestion.correctAnswer

      setAnswers((prev) => [
        ...prev,
        {
          questionId: currentQuestion.id,
          selectedOption,
          isCorrect,
          timeTaken,
        },
      ])
      setTotalTime((prev) => prev + timeTaken)
    },
    [currentQuestions, currentQuestionIndex]
  )

  const nextQuestion = useCallback(() => {
    if (currentQuestionIndex < currentQuestions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1)
    } else {
      setCurrentScreen("result")
    }
  }, [currentQuestionIndex, currentQuestions.length])

  const resetQuiz = useCallback(() => {
    setCurrentScreen("welcome")
    setDifficulty(null)
    setCurrentQuestionIndex(0)
    setCurrentQuestions([])
    setAnswers([])
    setTotalTime(0)
  }, [])

  return (
    <QuizContext.Provider
      value={{
        currentScreen,
        setCurrentScreen,
        difficulty,
        setDifficulty,
        currentQuestionIndex,
        currentQuestions,
        answers,
        score,
        totalTime,
        totalQuestions,
        startQuiz,
        submitAnswer,
        nextQuestion,
        resetQuiz,
        username,
        setUsername,
      }}
    >
      {children}
    </QuizContext.Provider>
  )
}

export function useQuiz() {
  const context = useContext(QuizContext)
  if (!context) {
    throw new Error("useQuiz must be used within a QuizProvider")
  }
  return context
}
