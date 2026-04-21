# Ivaylo Stefanov Website

Professional personal website built with Next.js, featuring:
- premium "enterprise meets edgy" design
- About + Career Journey sections
- future Portfolio placeholders
- AI Digital Twin chat powered by OpenRouter

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment

Set your OpenRouter key as `OPENROUTER_API_KEY`.

Supported locations:
- `website/.env.local` (recommended)
- root `.env` (current fallback supported by the API route)

## Scripts

```bash
npm run dev
npm run lint
npm run build
npm run start
```

## Main Files

- `src/app/page.tsx` - main one-page site
- `src/components/DigitalTwinChat.tsx` - chat UI
- `src/app/api/digital-twin-chat/route.ts` - server endpoint calling OpenRouter
- `src/app/globals.css` - global theme styles
- `TUTORIAL.md` - full beginner walkthrough

## AI Model

- Provider/API: OpenRouter
- Model: `openai/gpt-oss-120b:free`
