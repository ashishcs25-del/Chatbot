# AI Chatbot (Next.js + LangChain.js + Groq)

## Setup
1. `npm install`
2. Copy `.env.local.example` to `.env.local` and add your key from https://console.groq.com/keys
3. `npm run dev` then open http://localhost:3000

## Features
Streaming replies, conversation history, system prompt, Markdown rendering, loading and error states, API key kept server-side in `.env.local`.

## Stack
Next.js (App Router), React, Tailwind CSS, LangChain.js (`@langchain/groq`), Llama 3.3 70B on Groq.
