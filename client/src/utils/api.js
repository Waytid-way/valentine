import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

export async function generateQuestions({ mode, count, tone, depth }) {
  try {
    const response = await axios.post(`${API_BASE_URL}/api/generate-questions`, {
      mode,
      count,
      tone,
      depth
    })
    return response.data
  } catch (error) {
    console.error('Error generating questions:', error)
    throw new Error('Failed to generate questions. Please try again.')
  }
}

export async function validateResponse(data) {
  if (!data || !Array.isArray(data.questions)) {
    throw new Error('Invalid response format')
  }

  const validatedQuestions = data.questions.map((q, index) => {
    if (!q.question || !q.type) {
      throw new Error(`Question ${index + 1} is missing required fields`)
    }

    if (q.type === 'mcq' && (!q.choices || !Array.isArray(q.choices))) {
      throw new Error(`Question ${index + 1} is missing choices`)
    }

    return {
      question: q.question,
      type: q.type,
      choices: q.choices || [],
      suggestedDiscussionNote: q.suggestedDiscussionNote || ''
    }
  })

  return {
    questions: validatedQuestions,
    mode: data.mode || 'deep'
  }
}
