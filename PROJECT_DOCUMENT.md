# Valentine Quiz App - Project Documentation

## 📋 Project Overview

A **Full Stack AI-Powered Couples Quiz System** that generates personalized relationship questions using Kimi2.5 AI. The application allows couples to answer questions, receive insights, and export/share their results.

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Frontend (React)                       │
│  ┌─────────────┐  ┌──────────────┐  ┌─────────────────────┐   │
│  │ HomeForm    │  │ QuizDisplay  │  │    ResultScreen     │   │
│  │ (Quiz Init) │  │ (Q&A Flow)   │  │  (Export/Share)     │   │
│  └──────┬──────┘  └──────┬───────┘  └──────────┬──────────┘   │
└─────────┼────────────────┼─────────────────────┼────────────┘
          │                │                     │
          └────────────────┼─────────────────────┘
                           │
                    ┌──────▼──────┐
                    │ Express API │
                    └──────┬──────┘
                           │
                    ┌──────▼──────┐
                    │  Kimi2.5 AI │
                    │   (LLM)     │
                    └─────────────┘
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18 + Vite |
| Styling | Tailwind CSS |
| Backend | Node.js + Express |
| AI Service | Moonshot AI (Kimi2.5) |
| HTTP Client | Axios |
| Package Manager | npm |

---

## 📁 Project Structure

```
valentine/
├── client/                     # Frontend React Application
│   ├── src/
│   │   ├── components/
│   │   │   ├── HomeForm.jsx      # Quiz initialization form
│   │   │   ├── QuizDisplay.jsx   # Question display & answer input
│   │   │   └── ResultScreen.jsx  # Results & export/share
│   │   ├── utils/
│   │   ├── App.jsx               # Main app state management
│   │   ├── main.jsx              # Entry point
│   │   └── index.css             # Tailwind styles
│   ├── index.html
│   ├── package.json
│   └── postcss.config.js
│
├── server/                     # Backend Express Server
│   ├── routes/
│   │   └── quiz.js               # API routes for quiz operations
│   ├── server.js                 # Server entry point
│   ├── .env.example              # Environment template
│   └── package.json
│
├── package.json                # Root package.json (workspaces)
├── .env.example                # Global environment template
└── README.md
```

---

## 🔄 Application Flow

### 1. Quiz Initialization

**User Action:** Clicks "Start Quiz" on HomeForm

**Flow:**
```
HomeForm.jsx:26 → handleSubmit()
       │
       ▼
POST /api/generate-questions
       │
       ▼
App.jsx:13 → handleStartQuiz(data)
       │
       ▼
Set quiz state → Transition to QuizDisplay
```

**Key Files:**
- `@c:\Users\Administrator\Pictures\valentine\client\src\components\HomeForm.jsx:26`
- `@c:\Users\Administrator\Pictures\valentine\client\src\App.jsx:13`

### 2. Backend AI Question Generation

**Endpoint:** `POST /api/generate-questions`

**Pipeline:**
```
quiz.js:9  → Receive request with (mode, count, tone, depth)
    │
    ▼
quiz.js:26 → Generate AI prompt
    │
    ▼
quiz.js:28 → Call Kimi2.5 API
    │
    ▼
quiz.js:54 → Parse JSON response
    │
    ▼
quiz.js:56 → Return structured questions
```

**Key Files:**
- `@c:\Users\Administrator\Pictures\valentine\server\routes\quiz.js:9`

### 3. Quiz Interaction

**User Actions:** Select answer → Navigate → Submit

**Flow:**
```
QuizDisplay.jsx:4
    │
    ├── Choice Selection → handleChoiceSelect() @ line 12
    ├── Open Answer → handleOpenAnswer() @ line 18
    │
    ▼
App.jsx:20 → handleAnswer(answer) @ line 20
    │
    ▼
App.jsx:26 → handleNext() @ line 26
    │
    ├── Next Question → line 27
    └── Results Screen → line 30
```

**Key Files:**
- `@c:\Users\Administrator\Pictures\valentine\client\src\components\QuizDisplay.jsx:4`
- `@c:\Users\Administrator\Pictures\valentine\client\src\App.jsx:20`

### 4. Results Processing & Export

**Features:**
- JSON Export
- Shareable Link Generation

**Flow:**
```
ResultScreen.jsx:4
    │
    ├── Export JSON → exportToJSON() @ line 19
    │       ├── Data preparation
    │       ├── Blob creation @ line 31
    │       └── Download trigger
    │
    └── Share → handleShare() @ line 40
            ├── Data encoding @ line 49
            └── Clipboard copy @ line 52
```

**Key Files:**
- `@c:\Users\Administrator\Pictures\valentine\client\src\components\ResultScreen.jsx:4`

---

## 🔌 API Routes

| Route | Method | Description |
|-------|--------|-------------|
| `/api/generate-questions` | POST | Generates AI-powered quiz questions |

**Request Body:**
```json
{
  "mode": "couples|friends|family",
  "count": 10,
  "tone": "fun|serious|romantic",
  "depth": "light|medium|deep"
}
```

**Response:**
```json
{
  "questions": [
    {
      "id": 1,
      "text": "What's your favorite memory together?",
      "type": "open|multiple_choice"
    }
  ],
  "mode": "couples"
}
```

---

## ⚙️ Environment Variables

### Server (`server/.env`)
```env
KIMI_API_KEY=your_kimi_api_key_here
PORT=3000
```

### Client (`client/.env`)
```env
VITE_API_URL=http://localhost:3000
```

---

## 🚀 Setup Instructions

### 1. Install Dependencies
```bash
# Install root dependencies
npm install

# Install server dependencies
cd server && npm install

# Install client dependencies  
cd client && npm install
```

### 2. Configure Environment
```bash
# Copy environment templates
cp .env.example .env
cp server/.env.example server/.env

# Edit with your API keys
```

### 3. Start Development
```bash
# Start server (from server/)
npm run dev

# Start client (from client/)
npm run dev
```

---

## 📊 State Management

### App Component State (`App.jsx`)
```javascript
const [quizState, setQuizState] = useState('home')   // 'home' | 'quiz' | 'result'
const [quizData, setQuizData] = useState(null)         // Questions & mode
const [userAnswers, setUserAnswers] = useState([])     // Answer array
const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
```

---

## 🎯 Features

| Feature | Status | Location |
|---------|--------|----------|
| AI Question Generation | ✅ | `server/routes/quiz.js:28` |
| Multiple Choice Questions | ✅ | `QuizDisplay.jsx:12` |
| Open-ended Questions | ✅ | `QuizDisplay.jsx:18` |
| JSON Export | ✅ | `ResultScreen.jsx:19` |
| Shareable Links | ✅ | `ResultScreen.jsx:40` |
| Responsive Design | ✅ | Tailwind CSS |

---

## 🔧 Key Implementation Details

### AI Prompt Generation
- Dynamically generates prompts based on mode, tone, depth, and count parameters
- Located at `@c:\Users\Administrator\Pictures\valentine\server\routes\quiz.js:26`

### Response Parsing
- Extracts and validates JSON from Kimi AI responses
- Handles markdown code blocks and edge cases
- Located at `@c:\Users\Administrator\Pictures\valentine\server\routes\quiz.js:54`

### Export Functionality
- Creates downloadable JSON blob with quiz results
- Located at `@c:\Users\Administrator\Pictures\valentine\client\src\components\ResultScreen.jsx:31`

---

## 📝 Development Notes

- **API Key Security:** Never commit `.env` files. The server reads `KIMI_API_KEY` at runtime.
- **CORS:** Server configured to accept requests from client development server.
- **Error Handling:** All async operations include try-catch blocks with user-friendly error messages.
- **AI Response Safety:** JSON parsing includes fallback mechanisms for malformed AI responses.

---

## 🔗 External Dependencies

- **Moonshot AI API:** Requires valid API key for question generation
- **Kimi2.5 Model:** Used for generating relationship quiz questions

---

*Generated for Valentine Quiz App Project*
