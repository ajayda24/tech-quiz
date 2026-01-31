import { QuizProvider } from "@/lib/quiz-context"
import { QuizApp } from "@/components/quiz/quiz-app"

export default function Home() {
  return (
    <QuizProvider>
      <QuizApp />
    </QuizProvider>
  )
}
