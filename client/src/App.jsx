import React, { useState } from 'react'
import { Heart, Sparkles } from 'lucide-react'
import HomeForm from './components/HomeForm'
import QuizDisplay from './components/QuizDisplay'
import ResultScreen from './components/ResultScreen'

function App() {
  const [quizState, setQuizState] = useState('home')
  const [quizData, setQuizData] = useState(null)
  const [userAnswers, setUserAnswers] = useState([])
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)

  const handleStartQuiz = (data) => {
    setQuizData(data)
    setUserAnswers(new Array(data.questions.length).fill(null))
    setCurrentQuestionIndex(0)
    setQuizState('quiz')
  }

  const handleAnswer = (answer) => {
    const newAnswers = [...userAnswers]
    newAnswers[currentQuestionIndex] = answer
    setUserAnswers(newAnswers)
  }

  const handleNext = () => {
    if (currentQuestionIndex < quizData.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    } else {
      setQuizState('results')
    }
  }

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1)
    }
  }

  const handleRestart = () => {
    setQuizState('home')
    setQuizData(null)
    setUserAnswers([])
    setCurrentQuestionIndex(0)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-red-50 to-rose-100">
      <div className="container mx-auto px-4 py-8">
        {quizState === 'home' && (
          <div className="animate-fade-in">
            <div className="text-center mb-8">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Heart className="w-8 h-8 text-red-500 fill-red-500" />
                <h1 className="text-4xl font-bold text-gray-800">Valentine's Quiz</h1>
                <Heart className="w-8 h-8 text-red-500 fill-red-500" />
              </div>
              <p className="text-gray-600 text-lg">Deep conversations for couples, powered by AI</p>
              <Sparkles className="w-6 h-6 text-yellow-500 mx-auto mt-2" />
            </div>
            <HomeForm onStartQuiz={handleStartQuiz} />
          </div>
        )}

        {quizState === 'quiz' && quizData && (
          <QuizDisplay
            questions={quizData.questions}
            currentIndex={currentQuestionIndex}
            userAnswers={userAnswers}
            onAnswer={handleAnswer}
            onNext={handleNext}
            onPrev={handlePrev}
            onRestart={handleRestart}
          />
        )}

        {quizState === 'results' && quizData && (
          <ResultScreen
            questions={quizData.questions}
            userAnswers={userAnswers}
            onRestart={handleRestart}
            mode={quizData.mode}
          />
        )}
      </div>
    </div>
  )
}

export default App
