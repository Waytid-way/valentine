import express from 'express'
import axios from 'axios'

const router = express.Router()

const KIMI_API_URL = process.env.KIMI_API_URL || 'https://api.moonshot.ai/v1'
const KIMI_API_KEY = process.env.KIMI_API_KEY

router.post('/generate-questions', async (req, res) => {
  // Read env vars at runtime, not at module load time
  const apiKey = process.env.KIMI_API_KEY
  const apiUrl = process.env.KIMI_API_URL || 'https://api.moonshot.ai/v1'
  
  if (!apiKey) {
    console.error('ERROR: KIMI_API_KEY is not set!')
    return res.status(500).json({ error: 'Server configuration error: API key not set' })
  }
  
  try {
    const { mode, count, tone, depth } = req.body

    if (!mode || !count || !tone || !depth) {
      return res.status(400).json({ error: 'Missing required parameters' })
    }

    const prompt = generatePrompt(mode, count, tone, depth)

    const response = await axios.post(
      `${apiUrl}/chat/completions`,
      {
        model: 'kimi-k2-0905-preview',
        messages: [
          {
            role: 'system',
            content: 'You are a helpful assistant that generates conversation questions for couples. Always respond with valid JSON only.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.8,
        max_tokens: 2000
      },
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        }
      }
    )

    const content = response.data.choices[0].message.content
    const questionsData = parseQuestionsResponse(content)

    res.json({
      questions: questionsData,
      mode
    })

  } catch (error) {
    console.error('Error generating questions:', error)
    
    if (error.response) {
      return res.status(error.response.status).json({
        error: 'External API error',
        details: error.response.data
      })
    }

    res.status(500).json({
      error: 'Failed to generate questions',
      message: error.message
    })
  }
})

function generatePrompt(mode, count, tone, depth) {
  const modeDescriptions = {
    deep: 'deep, meaningful conversations about relationships',
    fun: 'mix of fun and deep questions',
    valentine: 'romantic questions perfect for couples'
  }

  const depthDescriptions = {
    1: 'light and fun',
    2: 'moderately deep',
    3: 'deep and meaningful'
  }

  return `Generate ${count} ${modeDescriptions[mode]} questions for couples with a ${tone} tone. 
The questions should be ${depthDescriptions[depth]}.

For each question, provide:
- question: the question text
- type: either "open" for open-ended questions or "mcq" for multiple choice
- choices: array of 4 choices (only if type is "mcq")
- suggested_discussion_note: a helpful note to guide the conversation

Return ONLY valid JSON in this exact format:
{
  "questions": [
    {
      "question": "string",
      "type": "open" | "mcq",
      "choices": ["choice1", "choice2", "choice3", "choice4"],
      "suggested_discussion_note": "string"
    }
  ]
}

Make sure each question is engaging and appropriate for couples.`
}

function parseQuestionsResponse(content) {
  try {
    const jsonMatch = content.match(/\{[\s\S]*\}/)
    if (!jsonMatch) {
      throw new Error('No valid JSON found in response')
    }

    const parsed = JSON.parse(jsonMatch[0])
    
    if (!parsed.questions || !Array.isArray(parsed.questions)) {
      throw new Error('Invalid questions format')
    }

    return parsed.questions
  } catch (error) {
    console.error('Error parsing questions response:', error)
    throw new Error('Failed to parse AI response')
  }
}

export default router
