import dotenv from 'dotenv'
import axios from 'axios'
import { fileURLToPath } from 'url'
import path from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

dotenv.config({ path: path.join(__dirname, '.env') })

const API_KEY = process.env.KIMI_API_KEY
const BASE = process.env.KIMI_API_URL || 'https://api.moonshot.ai/v1'

if (!API_KEY) {
  console.error('ERROR: KIMI_API_KEY not set in .env')
  process.exit(2)
}

console.log('Testing chat/completions with correct model...')
console.log('BASE URL:', BASE)
console.log('API KEY:', API_KEY.substring(0, 15) + '...')

const testPayload = {
  model: 'kimi-k2-0905-preview',
  messages: [
    { role: 'system', content: 'You are a helpful assistant.' },
    { role: 'user', content: 'Say hello in one sentence.' }
  ],
  max_tokens: 50,
  temperature: 0.7
}

async function testChat() {
  try {
    const res = await axios.post(
      `${BASE}/chat/completions`,
      testPayload,
      {
        headers: {
          'Authorization': `Bearer ${API_KEY}`,
          'Content-Type': 'application/json'
        },
        timeout: 30000
      }
    )
    
    console.log('\n✅ SUCCESS! Status:', res.status)
    console.log('\nResponse:')
    console.log(JSON.stringify(res.data, null, 2))
    
    if (res.data.choices && res.data.choices[0]) {
      console.log('\n📝 Generated text:')
      console.log(res.data.choices[0].message.content)
    }
    
    return true
  } catch (err) {
    console.error('\n❌ FAILED')
    if (err.response) {
      console.error('Status:', err.response.status)
      console.error('Error:', err.response.data)
    } else {
      console.error('Error:', err.message)
    }
    return false
  }
}

testChat()
