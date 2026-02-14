# Valentine's Quiz App

AI-driven Interactive Quiz WebApp for Couples with Deep Talk and Kahoot-like Experience.

## Features

- **Multiple Modes**: Deep Talk, Fun + Deep, Valentine's
- **AI-Powered Questions**: Generated using Kimi2.5 API
- **Interactive UI**: Kahoot-style question display
- **Flexible Questions**: Support for both open-ended and multiple-choice questions
- **Discussion Notes**: AI-suggested conversation starters
- **Export Options**: PDF and JSON export
- **Shareable Links**: Share your quiz results with others

## Tech Stack

- **Frontend**: React with Vite
- **Backend**: Node.js + Express
- **Styling**: TailwindCSS
- **AI Integration**: Kimi2.5 API
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Kimi2.5 API key

### Installation

1. Clone the repository and navigate to the project:
```bash
cd valentine
```

2. Install all dependencies:
```bash
npm run install:all
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` and add your Kimi2.5 API key:
```
KIMI_API_KEY=your_api_key_here
KIMI_API_URL=https://api.kimi.example.com/v1
PORT=5000
```

### Running the Application

**Development mode** (runs both client and server):
```bash
npm run dev
```

This will start:
- Frontend at `http://localhost:3000`
- Backend API at `http://localhost:5000`

**Production build**:
```bash
npm run build
npm start
```

## Project Structure

```
valentine-quiz-app/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # React components
│   │   │   ├── HomeForm.jsx
│   │   │   ├── QuizDisplay.jsx
│   │   │   └── ResultScreen.jsx
│   │   ├── utils/         # Utility functions
│   │   │   ├── api.js
│   │   │   └── export.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── server/                # Express backend
│   ├── routes/
│   │   └── quiz.js
│   ├── server.js
│   └── package.json
└── package.json
```

## Usage

1. **Choose Your Mode**: Select from Deep Talk, Fun + Deep, or Valentine's mode
2. **Configure Quiz**: Set number of questions, tone, and depth level
3. **Generate Questions**: AI will generate personalized questions
4. **Take the Quiz**: Answer questions one by one in an interactive format
5. **Review Results**: See your answers and discussion notes
6. **Export/Share**: Download PDF or JSON, or share via link

## API Endpoints

### POST /api/generate-questions

Generate quiz questions based on parameters.

**Request Body:**
```json
{
  "mode": "deep",
  "count": 5,
  "tone": "Thoughtful",
  "depth": 2
}
```

**Response:**
```json
{
  "questions": [
    {
      "question": "What's your favorite memory together?",
      "type": "open",
      "choices": [],
      "suggestedDiscussionNote": "Share details about why this memory is special"
    }
  ],
  "mode": "deep"
}
```

## Environment Variables

- `KIMI_API_KEY`: Your Kimi2.5 API key (required)
- `KIMI_API_URL`: Kimi API endpoint URL (optional, defaults to example URL)
- `PORT`: Server port (optional, defaults to 5000)

## Deployment

### Vercel

1. Deploy backend as a serverless function
2. Deploy frontend as a static site
3. Configure environment variables in Vercel dashboard

### Netlify

1. Configure build settings
2. Add Netlify Functions for backend
3. Set environment variables

## Development

**Adding New Features:**

1. Components are in `client/src/components/`
2. API logic is in `client/src/utils/api.js` and `server/routes/quiz.js`
3. Styling uses TailwindCSS classes
4. Icons from Lucide React

**Testing Locally:**

```bash
# Install dependencies
npm run install:all

# Run in development
npm run dev

# Build for production
npm run build
```

## License

MIT

## Support

For issues or questions, please open an issue on GitHub.
