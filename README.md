# AutoCorrect AI

A polished, production-ready SaaS-style writing assistant built with Next.js, TypeScript, Tailwind CSS, and OpenAI.

## Features

- Grammar, spelling, punctuation, and clarity corrections
- Live and manual correction modes
- Keyboard shortcut support with Ctrl/Cmd + Enter
- History of recent corrections stored locally
- Responsive, minimal UI with a Grammarly-like feel

## Setup

1. Install dependencies
   ```bash
   npm install
   ```
2. Create an environment file
   ```bash
   cp .env.example .env.local
   ```
3. Add your OpenAI API key to `.env.local`
4. Run locally
   ```bash
   npm run dev
   ```
5. Build for production
   ```bash
   npm run build
   ```
6. Deploy to Vercel
   - Connect the repository
   - Add the `OPENAI_API_KEY` environment variable
   - Deploy
