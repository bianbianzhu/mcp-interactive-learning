# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

MCP Explorer is an interactive educational React app that teaches users about the Model Context Protocol (MCP). It features a lesson-based learning flow with an AI-powered tutor (Gemini).

## Development Commands

```bash
npm install      # Install dependencies
npm run dev      # Start dev server on http://localhost:3000
npm run build    # Build for production
npm run preview  # Preview production build
```

## Environment Setup

Set `GEMINI_API_KEY` in `.env.local` for AI tutor functionality.

## Architecture

**Entry Flow:**
- `index.html` → `index.tsx` → `App.tsx`

**Lesson System:**
- `App.tsx` manages lesson progression via `LessonStage` enum
- Lessons flow: INTRO → REACT → PROBLEM → ARCHITECTURE → USAGE → QUIZ
- Each lesson component receives `onComplete` callback and `isActive` prop via `MCPComponentProps`

**Key Directories:**
- `components/lessons/` - Individual lesson components (IntroLesson, ReActLesson, etc.)
- `components/ChatTutor.tsx` - Floating AI chat widget
- `services/geminiService.ts` - Gemini API integration with stage-aware system prompts

**Styling:**
- Tailwind CSS via CDN (configured in `index.html`)
- Custom `brand` color palette defined in tailwind config
- Inter font family

**API Integration:**
- `geminiService.ts` uses `@google/genai` SDK
- System instructions are dynamically generated based on current lesson stage
- API key accessed via `process.env.API_KEY` (mapped from `GEMINI_API_KEY` in vite.config.ts)
