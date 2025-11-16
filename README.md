# SafeMate: AI Safety & Empathy Tools:

A MERN stack application combining three AI-powered features for online safety and empathy:

- **SafeText AI**: Transform offensive text into polite, respectful communication:
- **AI-Companion**: An empathetic chatbot for emotional support and mindfulness:
- **StoryShield**: Interactive branching stories teaching online safety and empathy:

![SafeMate Preview](https://img.shields.io/badge/Stack-MERN-blue)
![License](https://img.shields.io/badge/License-Prototype-yellow)

## Features:

### SafeText AI:
- Rewrites offensive or inappropriate text into polite alternatives:
- Filter mode to remove harmful content:
- Word-level diff highlighting in yellow:
- Pre and post moderation checks:

![SafeText AI Rewrite Mode](./visuals/SafeMateSafeTextAIRewriteProfanityTextWithReason.png)
The rewrite mode transforms offensive text into respectful communication, providing a clear explanation for the changes.

![SafeText AI Filter Mode](./visuals/SafeMateSafeTextAIFilterForProfanityTextWithReason.png)
The filter mode removes profane content and explains why it was flagged, helping users understand the impact of their words.

### AI-Companion:
- Empathetic chat with mood selection (empathy, mindfulness, motivation):
- Crisis detection with automatic resource display:
- Real-time chat interface with beautiful UI:
- Quick action buttons for common needs:

![AI-Companion Empathy Mode](./visuals/SafeMateAICompanionEmpathyMode.png)
The AI Companion's empathy mode offers supportive and understanding responses to users seeking emotional comfort.

![AI-Companion Motivation Mode](./visuals/SafeMateAICompanionMotivationMode.png)
The motivation mode provides encouraging words and positive reinforcement to help users stay motivated.

### StoryShield:
- Generate interactive branching stories about online safety:
- Multiple choice scenarios with consequences:
- Story history tracking:
- Educational content about digital citizenship:

![StoryShield Online Harassment Story](./visuals/SafeMateStorySheildOnlineHarassmentOnRedditStory.png)
StoryShield presents interactive stories that teach users how to handle difficult online situations like harassment.

![StoryShield Moral Section](./visuals/SafeMateStoryShieldEndMoralSection.png)
Each story concludes with a moral that summarizes the key lessons learned, reinforcing positive online behavior.

## Tech Stack:

- **Frontend**: React 18 + Vite:
- **Styling**: Tailwind CSS (Blue & Yellow theme):
- **Backend**: Node.js + Express:
- **Database**: MongoDB (optional: works without persistence):
- **AI**: Google Gemini API:
- **Security**: Helmet, CORS, Rate Limiting:

## Prerequisites:

- Node.js 18+:
- MongoDB (optional: local or Atlas):
- Google Gemini API Key ([Get one here](https://ai.google.dev/)):

### Verified Working Configuration:

**Active Models** (tested and working):
- `gemini-2.0-flash-lite` (Default: Fast and reliable):
- `gemini-2.0-flash` (Good balance):
- `gemini-2.5-flash` (Latest version, may be overloaded):

**NOT Working** (404 errors):
- `gemini-1.5-pro`:
- `gemini-1.5-flash`:

**API Keys**: 3 working keys with automatic rotation on errors:

## Installation:

### 1. Clone or Navigate to Project:

```powershell
cd c:\Users\Xeron\OneDrive\Documents\Programs\AgenticAIProjects\ComAI
```

### 2. Server Setup:

```powershell
cd server
npm install
```

Create a `.env` file in the `server` folder:

```env
MONGO_URI=mongodb://localhost:27017/safemate
GEMINI_API_KEY=your_actual_gemini_api_key_here
PORT=4000
CLIENT_ORIGIN=http://localhost:5173
```

**Important**: Replace `your_actual_gemini_api_key_here` with your real Gemini API key:

### 3. Client Setup:

```powershell
cd ../client
npm install
```

## Running the Application:

### Start the Server (Terminal 1):

```powershell
cd server
npm run dev
```

The server will start on `http://localhost:4000`:

### Start the Client (Terminal 2):

```powershell
cd client
npm run dev
```

The client will start on `http://localhost:5173`:

## Color Theme:

The application uses a beautiful **Blue & Yellow** color scheme:

- **Primary (Blue)**: Navigation, SafeText, buttons:
- **Accent (Yellow)**: Highlights, AI-Companion, interactive elements:
- **Gradients**: Smooth blue-to-yellow transitions throughout:

## Security Features:

- **Server-side AI calls**: Gemini API key never exposed to client:
- **Rate limiting**: 60 requests per minute per IP:
- **Content moderation**: Pre and post-generation checks:
- **Crisis detection**: Automatic resource display for high-risk content:
- **CORS protection**: Only configured origins allowed:
- **Helmet.js**: Security headers enabled:

## Project Structure:

```
ComAI/
├── server/
│   ├── index.js              # Express app entry
│   ├── package.json
│   ├── .env.example
│   ├── routes/
│   │   ├── rewrite.js        # SafeText endpoint
│   │   ├── chat.js           # AI-Companion endpoint
│   │   └── story.js          # StoryShield endpoint
│   ├── models/
│   │   ├── Conversation.js   # Chat/SafeText persistence
│   │   └── StoryNode.js      # Story node persistence
│   ├── lib/
│   │   ├── geminiClient.js   # Gemini API integration
│   │   ├── moderation.js     # Content safety checks
│   │   └── diffUtil.js       # Text diff highlighting
│   └── middleware/
│       ├── rateLimiter.js    # Rate limiting
│       └── errorHandler.js   # Global error handler
├── client/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── src/
│       ├── main.jsx
│       ├── App.jsx           # Main app component
│       ├── components/
│       │   ├── SafeText.jsx
│       │   ├── Companion.jsx
│       │   └── StoryShield.jsx
│       ├── api/
│       │   └── apiClient.js  # Axios instance
│       └── styles/
│           └── globals.css
├── COPILOT_SPEC.md
└── README.md
```

## API Endpoints:

### POST `/api/rewrite`:
Rewrite or filter offensive text:
```json
{
  "text": "Your text here",
  "mode": "rewrite" // or "filter"
}
```

### POST `/api/chat`:
Chat with AI companion:
```json
{
  "message": "Your message",
  "mood": "empathy", // "mindfulness" or "motivation"
  "sessionId": "optional"
}
```

### POST `/api/story`:
Generate or continue story:
```json
{
  "theme": "Story theme",
  "nodeId": "optional",
  "choiceId": "optional"
}
```

## Important Notes:

**This is a prototype for demonstration purposes only**:

- Do NOT rely on this tool for medical, legal, or crisis support:
- The moderation system is basic and for demo purposes:
- If experiencing a mental health emergency, contact qualified professionals:
- Crisis resources: 988 Suicide & Crisis Lifeline (US), local emergency services:

## Getting a Gemini API Key:

1. Visit [Google AI Studio](https://ai.google.dev/):
2. Sign in with your Google account:
3. Click "Get API Key":
4. Copy the key and add it to your `server/.env` file:

## Troubleshooting:

### Server won't start:
- Ensure Node.js 18+ is installed:
- Check that port 4000 is available:
- Verify `.env` file exists with valid `GEMINI_API_KEY`:

### Client won't connect to server:
- Verify server is running on port 4000:
- Check `vite.config.js` proxy settings:
- Ensure CORS is properly configured:

### MongoDB errors:
- The app works without MongoDB (uses in-memory fallback):
- If using MongoDB, ensure it's running locally or connection string is correct:

### Gemini API errors:
- Verify API key is valid and active:
- Check API quota and rate limits:
- Review server console for specific error messages:

## Build for Production:

### Server:
```powershell
cd server
npm start
```

### Client:
```powershell
cd client
npm run build
npm run preview
```

## Deployment:

### Server (Railway/Render/Heroku):
1. Push code to Git repository
2. Connect to hosting platform
3. Set environment variables:
  : `MONGO_URI`
  : `GEMINI_API_KEY`
  : `PORT`
  : `CLIENT_ORIGIN`

### Client (Vercel/Netlify):
1. Build command: `npm run build`
2. Output directory: `dist`
3. Set environment variable: `VITE_API_BASE=https://your-server-url.com`

## License:

Prototype: Educational purposes only:

## Contributing:

This is a prototype project. Feel free to fork and enhance:

## Support:

For questions or issues, please refer to the troubleshooting section above:

---

**Built with using MERN Stack + Google Gemini AI:**
