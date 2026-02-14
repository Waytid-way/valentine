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

console.log('Environment check:')
console.log('API_KEY:', API_KEY ? 'Set (' + API_KEY.substring(0, 10) + '...)' : 'NOT SET')
console.log('BASE URL:', BASE)

// List of endpoints to test
const endpoints = [
  '/chat/completions',
  '/completions',
  '/generate',
  '/models',
  '/'
]

const timeoutMs = 10000

async function tryRequest(url, data, method = 'post') {
  try {
    const res = await axios({
      method,
      url,
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json'
      },
      data,
      timeout: timeoutMs,
      validateStatus: () => true
    })
    return res
  } catch (err) {
    return { error: err }
  }
}

(async () => {
  console.log(`\nTesting Kimi API base: ${BASE}`)
  
  for (const path of endpoints) {
    const url = BASE.replace(/\/+$/, '') + path
    console.log(`\n→ Trying: ${url}`)

    let payload
    if (path.includes('chat')) {
      payload = {
        model: 'kimi-2.5',
        messages: [{ role: 'user', content: 'Say hello in one sentence.' }],
        max_tokens: 20
      }
    } else if (path.includes('completions') || path.includes('generate')) {
      payload = {
        prompt: 'Say hello in one sentence.',
        max_tokens: 20
      }
    } else {
      // Try GET request
      const res = await tryRequest(url, null, 'get')
      if (res.error) {
        console.error('Network/Error:', res.error.message || res.error)
        continue
      }
      console.log(`Status: ${res.status}`)
      if (res.data) console.log('Body preview:', JSON.stringify(res.data).slice(0, 500))
      continue
    }

    const res = await tryRequest(url, payload, 'post')
    if (res.error) {
      console.error('Request error:', res.error.code || res.error.message)
      continue
    }

    console.log('Status:', res.status)
    
    if (res.status >= 200 && res.status < 300) {
      console.log('✅ SUCCESS — API is working!')
      console.log('Response preview:')
      console.log(JSON.stringify(res.data, null, 2).slice(0, 2000))
      console.log('\n=> Use this endpoint:', url)
      process.exit(0)
    }

    // Error analysis
    if (res.status === 401 || res.status === 403) {
      console.error('❌ AUTH ERROR (401/403) — Check your API key')
    } else if (res.status === 404) {
      console.error('❌ NOT FOUND (404) — Path does not exist')
    } else if (res.status === 429) {
      console.error('❌ RATE LIMITED (429) — Too many requests')
    } else if (res.status >= 500) {
      console.error('❌ SERVER ERROR:', res.status)
    } else {
      console.error('❌ Unexpected status:', res.status)
      console.log('Body:', JSON.stringify(res.data).slice(0, 1000))
    }
  }

  console.error('\n⚠️  All endpoints tried. None returned success.')
  console.error('Please check:')
  console.error('1. API key is correct')
  console.error('2. KIMI_API_URL is correct')
  console.error('3. Network connection is working')
  process.exit(1)
})()
