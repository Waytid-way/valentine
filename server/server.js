import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import quizRoutes from './routes/quiz.js'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

dotenv.config({ path: path.join(__dirname, '.env') })

console.log('Environment check:')
console.log('KIMI_API_KEY:', process.env.KIMI_API_KEY ? 'Set' : 'NOT SET')
console.log('KIMI_API_URL:', process.env.KIMI_API_URL)

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

app.use('/api', quizRoutes)

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Valentine Quiz API is running' })
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
