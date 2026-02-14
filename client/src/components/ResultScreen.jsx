import React, { useState } from 'react'
import { Download, Share2, RotateCcw, Heart, FileText, Link as LinkIcon } from 'lucide-react'

function ResultScreen({ questions, userAnswers, onRestart, mode }) {
  const [exportFormat, setExportFormat] = useState('pdf')

  const handleExport = () => {
    if (exportFormat === 'pdf') {
      exportToPDF()
    } else {
      exportToJSON()
    }
  }

  const exportToPDF = () => {
    alert('PDF export functionality - In production, this would generate a PDF using jsPDF')
  }

  const exportToJSON = () => {
    const data = {
      mode,
      timestamp: new Date().toISOString(),
      questions: questions.map((q, i) => ({
        question: q.question,
        type: q.type,
        userAnswer: userAnswers[i],
        suggestedNote: q.suggestedDiscussionNote
      }))
    }
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `valentine-quiz-${Date.now()}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleShare = () => {
    const shareData = {
      mode,
      questions: questions.map((q, i) => ({
        question: q.question,
        userAnswer: userAnswers[i]
      }))
    }
    
    const encoded = btoa(JSON.stringify(shareData))
    const shareUrl = `${window.location.origin}?share=${encoded}`
    
    navigator.clipboard.writeText(shareUrl).then(() => {
      alert('Share link copied to clipboard!')
    })
  }

  const answerCount = userAnswers.filter(a => a !== null && a !== '').length

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white rounded-2xl shadow-xl p-8 text-center animate-fade-in">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Heart className="w-8 h-8 text-red-500 fill-red-500" />
          <h1 className="text-3xl font-bold text-gray-800">Quiz Complete!</h1>
          <Heart className="w-8 h-8 text-red-500 fill-red-500" />
        </div>
        <p className="text-gray-600 text-lg">
          You answered {answerCount} out of {questions.length} questions
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-xl p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Your Conversation</h2>
          <div className="flex gap-2">
            <select
              value={exportFormat}
              onChange={(e) => setExportFormat(e.target.value)}
              className="px-3 py-2 border-2 border-gray-200 rounded-lg focus:border-red-500 focus:outline-none"
            >
              <option value="pdf">PDF</option>
              <option value="json">JSON</option>
            </select>
            <button
              onClick={handleExport}
              className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
            >
              <Download className="w-4 h-4" />
              Export
            </button>
            <button
              onClick={handleShare}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-lg hover:from-red-600 hover:to-pink-600 transition-colors"
            >
              <Share2 className="w-4 h-4" />
              Share
            </button>
          </div>
        </div>

        <div className="space-y-6">
          {questions.map((question, index) => (
            <div key={index} className="border-b-2 border-gray-100 pb-6 last:border-0">
              <div className="flex items-start gap-3 mb-3">
                <div className="bg-red-100 text-red-600 rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800 mb-2">{question.question}</h3>
                  
                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <FileText className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="text-sm font-medium text-gray-500">Your Answer:</div>
                        <div className="text-gray-700 bg-gray-50 p-3 rounded-lg">
                          {userAnswers[index] || <span className="text-gray-400 italic">Skipped</span>}
                        </div>
                      </div>
                    </div>

                    {question.suggestedDiscussionNote && (
                      <div className="flex items-start gap-2">
                        <Heart className="w-5 h-5 text-pink-400 flex-shrink-0 mt-0.5" />
                        <div>
                          <div className="text-sm font-medium text-gray-500">Discussion Note:</div>
                          <div className="text-gray-700 bg-pink-50 p-3 rounded-lg">
                            {question.suggestedDiscussionNote}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center">
        <button
          onClick={onRestart}
          className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-xl font-semibold text-lg hover:from-red-600 hover:to-pink-600 transition-all shadow-lg hover:shadow-xl"
        >
          <RotateCcw className="w-5 h-5" />
          Start New Quiz
        </button>
      </div>
    </div>
  )
}

export default ResultScreen
