# Zanxa Tech Website

## Setup & Run

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure your OpenAI API key**
   Open `.env` and replace `your_openai_api_key_here` with your actual OpenAI API key.

3. **Place the logo**
   Make sure `public/assets/logo.jpeg` exists (already included).

4. **Start the server**
   ```bash
   npm start
   ```

5. **Open in browser**
   Visit `http://localhost:3000`

## File Structure
```
zanxa-tech/
├── public/
│   ├── index.html      ← Main webpage
│   ├── style.css       ← All styles
│   ├── script.js       ← Frontend JS + chatbot
│   └── assets/
│       └── logo.jpeg   ← Company logo
├── server/
│   └── server.js       ← Node.js + Express backend
├── .env                ← API keys (never commit this!)
├── package.json
└── README.md
```

## Chatbot
The AI chatbot uses OpenAI GPT-4o-mini. Add your key to `.env`.
