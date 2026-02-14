import React, { useState } from 'react'
import { Heart, Sparkles, ArrowRight, Loader2 } from 'lucide-react'

const MODES = [
  { id: 'deep', label: 'Deep Talk', description: 'Meaningful conversations about your relationship', color: 'bg-purple-500' },
  { id: 'fun', label: 'Fun + Deep', description: 'Mix of fun questions and deep topics', color: 'bg-pink-500' },
  { id: 'valentine', label: "Valentine's", description: 'Romantic questions perfect for couples', color: 'bg-red-500' }
]

const TONES = ['Playful', 'Serious', 'Romantic', 'Thoughtful', 'Casual']

const DEPTH_LEVELS = [
  { value: 1, label: 'Light & Fun' },
  { value: 2, label: 'Moderate' },
  { value: 3, label: 'Deep & Meaningful' }
]

function HomeForm({ onStartQuiz }) {
  const [selectedMode, setSelectedMode] = useState('deep')
  const [questionCount, setQuestionCount] = useState(5)
  const [tone, setTone] = useState('Thoughtful')
  const [depth, setDepth] = useState(2)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      const response = await fetch('/api/generate-questions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          mode: selectedMode,
          count: questionCount,
          tone,
          depth
        })
      })

      if (!response.ok) {
        throw new Error('Failed to generate questions')
      }

      const data = await response.json()
      onStartQuiz({ ...data, mode: selectedMode })
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-8 space-y-8">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        <div>
          <label className="block text-lg font-semibold text-gray-800 mb-4">
            Choose Your Mode
          </label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {MODES.map((mode) => (
              <button
                key={mode.id}
                type="button"
                onClick={() => setSelectedMode(mode.id)}
                className={`p-4 rounded-xl border-2 transition-all ${
                  selectedMode === mode.id
                    ? `border-red-500 ${mode.color} text-white shadow-lg transform scale-105`
                    : 'border-gray-200 hover:border-red-300 bg-gray-50'
                }`}
              >
                <div className="text-center">
                  <Heart className={`w-6 h-6 mx-auto mb-2 ${selectedMode === mode.id ? 'text-white' : 'text-red-500'}`} />
                  <div className="font-semibold">{mode.label}</div>
                  <div className="text-xs mt-1 opacity-90">{mode.description}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-lg font-semibold text-gray-800 mb-2">
            Number of Questions
          </label>
          <input
            type="range"
            min="1"
            max="20"
            value={questionCount}
            onChange={(e) => setQuestionCount(parseInt(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-red-500"
          />
          <div className="text-center text-2xl font-bold text-red-600 mt-2">
            {questionCount}
          </div>
        </div>

        <div>
          <label className="block text-lg font-semibold text-gray-800 mb-2">
            Conversation Tone
          </label>
          <select
            value={tone}
            onChange={(e) => setTone(e.target.value)}
            className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-red-500 focus:outline-none"
          >
            {TONES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-lg font-semibold text-gray-800 mb-2">
            Depth Level
          </label>
          <div className="grid grid-cols-3 gap-4">
            {DEPTH_LEVELS.map((level) => (
              <button
                key={level.value}
                type="button"
                onClick={() => setDepth(level.value)}
                className={`p-3 rounded-lg border-2 transition-all ${
                  depth === level.value
                    ? 'border-red-500 bg-red-50 text-red-700 font-semibold'
                    : 'border-gray-200 hover:border-red-300'
                }`}
              >
                {level.label}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-gradient-to-r from-red-500 to-pink-500 text-white py-4 px-6 rounded-xl font-semibold text-lg hover:from-red-600 hover:to-pink-600 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Generating Questions...
            </>
          ) : (
            <>
              Start Quiz
              <ArrowRight className="w-5 h-5" />
            </>
          )}
        </button>
      </form>
    </div>
  )
}

export default HomeForm
