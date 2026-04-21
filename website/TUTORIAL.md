# Beginner Tutorial: Personal Website + AI Digital Twin

This tutorial explains exactly what was built in your project, in beginner-friendly terms.

You now have:
- a professional one-page personal website
- a built-in AI chat assistant ("Digital Twin")
- a secure server endpoint that talks to OpenRouter

---

## 1) Technology Summary

### Core stack
- **Next.js (App Router)**: Full-stack framework (frontend pages + backend API routes).
- **React + TypeScript**: Component-based UI with type safety.
- **Tailwind CSS + custom CSS**: Fast styling + premium visual design.
- **OpenRouter API**: Model access layer for LLM calls.
- **Model used**: `openai/gpt-oss-120b:free`.
- **Environment variable**: `OPENROUTER_API_KEY` kept server-side.

### Why this is a good setup
- You can build modern UI and backend logic in one project.
- Your API key stays hidden from browsers.
- You can iterate quickly and keep the code organized.

---

## 2) High-Level Walkthrough

When someone uses your AI Digital Twin:

1. User types a question in the chat panel on the homepage.
2. Frontend sends the conversation to:
   - `POST /api/digital-twin-chat`
3. The server route:
   - reads your OpenRouter API key
   - injects a system prompt with your verified career facts
   - sends request to OpenRouter with model `openai/gpt-oss-120b:free`
4. OpenRouter returns an answer.
5. Frontend shows the answer in the chat UI.

This is a standard production architecture for AI-enabled web apps.

---

## 3) Project Structure

Inside `website/`:

- `src/app/page.tsx`
  - Main homepage with hero, about, career journey, portfolio placeholders, and chat section.
- `src/components/DigitalTwinChat.tsx`
  - Client-side chat UI and interaction logic.
- `src/app/api/digital-twin-chat/route.ts`
  - Server route that calls OpenRouter securely.
- `src/app/globals.css`
  - Global styles and premium visual theme.
- `src/app/layout.tsx`
  - Metadata and root layout wrapper.

---

## 4) Detailed Code Review (with samples)

## A) Server Route: `src/app/api/digital-twin-chat/route.ts`

This file handles API requests from the chat UI.

### 1) Node runtime and imports

```ts
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
```

Why:
- You use Node utilities (`fs`, `path`) for env fallback reading.
- `NextResponse` sends JSON responses.

### 2) System prompt for grounding

The route defines a `systemPrompt` that describes:
- who Ivaylo is
- key technologies and career background
- constraints not to invent facts or metrics

Why:
- This keeps responses aligned to your real profile.
- It reduces hallucinations.

### 3) API key retrieval

```ts
function getOpenRouterApiKey() {
  return process.env.OPENROUTER_API_KEY ?? readRootEnvApiKey();
}
```

Why:
- Supports typical env usage (`process.env`).
- Also supports your current setup where key is in root `.env`.

### 4) OpenRouter request

```ts
const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    model: "openai/gpt-oss-120b:free",
    messages: [{ role: "system", content: systemPrompt }, ...userMessages],
    temperature: 0.5,
  }),
});
```

Why:
- Calls OpenRouter using your model choice.
- Prepends system message for consistent behavior.
- Returns generated text back to frontend.

### 5) Error handling

The route returns useful JSON errors for:
- missing messages
- missing API key
- OpenRouter non-200 responses
- empty model response
- unexpected exceptions

Why:
- Better debugging and user feedback.

---

## B) Chat Component: `src/components/DigitalTwinChat.tsx`

This file is your interactive frontend chat.

### 1) Client component marker

```ts
"use client";
```

Why:
- Required for React hooks and browser interactions.

### 2) State management

```ts
const [messages, setMessages] = useState<UiMessage[]>([ ... ]);
const [input, setInput] = useState("");
const [isLoading, setIsLoading] = useState(false);
const [error, setError] = useState<string | null>(null);
```

What each does:
- `messages`: conversation history
- `input`: current textbox content
- `isLoading`: loading state while API call is in progress
- `error`: display network/API errors

### 3) Submit handler

```ts
const response = await fetch("/api/digital-twin-chat", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ messages: nextMessages }),
});
```

Why:
- Sends all messages so assistant can keep context.
- Handles both success and failure cleanly.

### 4) Render logic

The component renders:
- assistant and user bubbles with different styling
- loading bubble (`Thinking...`)
- input box and submit button
- optional error text

Why:
- Gives clear, usable chat behavior for end users.

---

## C) Homepage Integration: `src/app/page.tsx`

You imported and embedded the chat component:

```tsx
import DigitalTwinChat from "@/components/DigitalTwinChat";
...
<DigitalTwinChat />
```

Why:
- Makes AI chat part of your main personal brand page.

---

## D) Styling and Brand Identity

In `src/app/globals.css`, custom classes define:
- dark gradient background
- neon edge glow
- glass-like panel cards
- metallic gradient headline text

Why:
- Matches your requested "enterprise meets edgy" aesthetic.

---

## 5) How to Run Locally

From `website/`:

```bash
npm install
npm run dev
```

Then open:
- `http://localhost:3000`

Quality checks:

```bash
npm run lint
npm run build
```

---

## 6) Beginner Concepts You Practiced

- Building reusable React components
- Using TypeScript types for safer code
- Creating Next.js API routes in App Router
- Keeping secrets server-side
- Sending JSON between frontend and backend
- Managing loading and error UI states
- Grounding AI with a system prompt

---

## 7) Self-Review: 5 Improvement Suggestions

1. **Use standard env handling only**
   - Prefer `website/.env.local` + `process.env` only.
   - Avoid reading parent `.env` via file system in production.

2. **Add input validation + rate limiting**
   - Limit message length and requests per minute.
   - Prevent abuse and control API costs.

3. **Stream model responses**
   - Show token-by-token output for better UX.
   - Makes chat feel faster and more natural.

4. **Persist conversation history**
   - Save messages in local storage or a database.
   - Keep chat context after page reloads.

5. **Use structured profile data**
   - Store career facts in a typed JSON/module.
   - Easier updates and more reliable grounding than long prompt text.

---

## 8) Final Notes

Your implementation is already functional and validated with:
- successful lint
- successful build
- successful local API smoke test

Next logical upgrade: streaming responses + conversation persistence.
