# Dubec ETF Mentor

AI chatbot aplikácia pre vzdelávanie o ETF investovaní založená na e-booku "Investovanie do ETF" od Dubec Academy.

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS
- **Backend**: Express.js, Node.js
- **AI**: Google Gemini API s File Search (RAG)
- **UI Components**: Radix UI, Framer Motion

## Features

- 🤖 AI chatbot založený na Gemini API s RAG (Retrieval Augmented Generation)
- 📚 Integrácia PDF e-booku cez File Search
- 💬 Interaktívne prvky (slidery, výpočty, návrhy otázok)
- 📖 Zobrazenie citácií z e-booku
- 🎨 Moderný, minimalistický dizajn

## Setup

1. **Inštalácia závislostí:**
```bash
npm install
```

2. **Nastavenie environment premenných:**
Vytvor `.env` súbor v root adresári:
```env
GEMINI_API_KEY=your_gemini_api_key
FILE_SEARCH_STORE_NAME=your_file_search_store_name
PORT=5173
```

3. **Spustenie development servera:**
```bash
npm run dev
```

4. **Build pre produkciu:**
```bash
npm run build
npm start
```

## Deployment na Netlify

1. Pushni kód na GitHub
2. V Netlify:
   - New site from Git → vyber GitHub repo
   - Build command: `npm run build`
   - Publish directory: `dist/public`
   - Environment variables: Pridaj `GEMINI_API_KEY` a `FILE_SEARCH_STORE_NAME`

## License

MIT

