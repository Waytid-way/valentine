import React, { useState } from 'react'
import { ChevronLeft, ChevronRight, SkipForward, RotateCcw, Lightbulb } from 'lucide-react'

function QuizDisplay({ questions, currentIndex, userAnswers, onAnswer, onNext, onPrev, onRestart }) {
  const [showNote, setShowNote] = useState(false)
  const [selectedChoice, setSelectedChoice] = useState(null)
  const [openAnswer, setOpenAnswer] = useState('')

  const currentQuestion = questions[currentIndex]
  const isAnswered = userAnswers[currentIndex] !== null

  const handleChoiceSelect = (choice) => {
    setSelectedChoice(choice)
    onAnswer(choice)
    setShowNote(true)
  }

  const handleOpenAnswer = () => {
    if (openAnswer.trim()) {
      onAnswer(openAnswer)
      setShowNote(true)
    }
  }

  const handleSkip = () => {
    onAnswer('')
    setShowNote(false)
    onNext()
  }

  const handleNextClick = () => {
    setShowNote(false)
    setSelectedChoice(null)
    setOpenAnswer('')
    onNext()
  }

  const handlePrevClick = () => {
    setShowNote(false)
    setSelectedChoice(null)
    setOpenAnswer('')
    onPrev()
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white rounded-2xl shadow-xl p-8 space-y-6">
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-500">
            Question {currentIndex + 1} of {questions.length}
          </div>
          <button
            onClick={onRestart}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-red-500 to-pink-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
          />
        </div>

        <div className="animate-fade-in">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
            {currentQuestion.question}
          </h2>

          {currentQuestion.type === 'mcq' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentQuestion.choices.map((choice, idx) => (
                <button
                  key={idx}
                  onClick={() => !isAnswered && handleChoiceSelect(choice)}
                  disabled={isAnswered}
                  className={`p-4 rounded-xl border-2 transition-all text-left ${
                    selectedChoice === choice
                      ? 'border-red-500 bg-red-50 text-red-700 font-semibold'
                      : isAnswered
                      ? 'border-gray-200 bg-gray-50 text-gray-400'
                      : 'border-gray-200 hover:border-red-300 hover:bg-red-50'
                  }`}
                >
                  {choice}
                </button>
              ))}
            </div>
          ) : (
            <div>
              <textarea
                value={openAnswer}
                onChange={(e) => setOpenAnswer(e.target.value)}
                disabled={isAnswered}
                placeholder="Share your thoughts..."
                className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-red-500 focus:outline-none resize-none h-32 disabled:bg-gray-50 disabled:text-gray-400"
              />
              {!isAnswered && (
                <button
                  onClick={handleOpenAnswer}
                  disabled={!openAnswer.trim()}
                  className="mt-4 bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Submit Answer
                </button>
              )}
            </div>
          )}
        </div>

        {isAnswered && showNote && currentQuestion.suggestedDiscussionNote && (
          <div className="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-6 animate-fade-in">
            <div className="flex items-start gap-3">
              <Lightbulb className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-1" />
              <div>
                <div className="font-semibold text-yellow-800 mb-2">Discussion Note</div>
                <div className="text-yellow-900">{currentQuestion.suggestedDiscussionNote}</div>
              </div>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between pt-4 border-t">
          <button
            onClick={handlePrevClick}
            disabled={currentIndex === 0}
            className="flex items-center gap-2 px-6 py-3 rounded-lg border-2 border-gray-200 hover:border-red-300 hover:bg-red-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-5 h-5" />
            Previous
          </button>

          <button
            onClick={handleSkip}
            className="text-gray-500 hover:text-gray-700 transition-colors flex items-center gap-2"
          >
            <SkipForward className="w-5 h-5" />
            Skip
          </button>

          <button
            onClick={handleNextClick}
            disabled={!isAnswered}
            className="flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-red-500 to-pink-500 text-white hover:from-red-600 hover:to-pink-600 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {currentIndex === questions.length - 1 ? 'See Results' : 'Next'}
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default QuizDisplay
