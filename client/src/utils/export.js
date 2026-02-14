import jsPDF from 'jspdf'

export function exportToPDF(questions, userAnswers, mode) {
  const doc = new jsPDF()
  
  doc.setFontSize(20)
  doc.text('Valentine Quiz Results', 20, 20)
  
  doc.setFontSize(12)
  doc.text(`Mode: ${mode}`, 20, 30)
  doc.text(`Date: ${new Date().toLocaleDateString()}`, 20, 38)
  
  let yPosition = 50
  
  questions.forEach((question, index) => {
    if (yPosition > 250) {
      doc.addPage()
      yPosition = 20
    }
    
    doc.setFontSize(14)
    doc.text(`Q${index + 1}: ${question.question}`, 20, yPosition)
    yPosition += 10
    
    doc.setFontSize(10)
    doc.text(`Your Answer: ${userAnswers[index] || 'Skipped'}`, 25, yPosition)
    yPosition += 8
    
    if (question.suggestedDiscussionNote) {
      doc.text(`Note: ${question.suggestedDiscussionNote}`, 25, yPosition)
      yPosition += 8
    }
    
    yPosition += 10
  })
  
  doc.save(`valentine-quiz-${Date.now()}.pdf`)
}

export function exportToJSON(questions, userAnswers, mode) {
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
