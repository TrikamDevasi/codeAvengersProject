# Architecture Overview

## System Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                        Browser (User)                       │
│               advisor-frontend  (Vite + React)              │
│  ┌─────────────┐  ┌──────────────┐  ┌──────────────────┐  │
│  │  ChatUI     │  │  ReportView  │  │  Auth (Supabase) │  │
│  └──────┬──────┘  └──────┬───────┘  └────────┬─────────┘  │
└─────────│────────────────│──────────────────── │────────────┘
          │ REST           │ REST                │ OAuth/JWT
          ▼                ▼                     ▼
┌─────────────────────────────────────────────────────────────┐
│              advisor-backend  (Node.js / Express)           │
│  ┌──────────────┐  ┌───────────────┐  ┌─────────────────┐  │
│  │ Conversation │  │    Report     │  │      User       │  │
│  │   Controller │  │   Controller  │  │   Controller    │  │
│  └──────┬───────┘  └──────┬────────┘  └────────┬────────┘  │
│         │                 │                     │            │
│  ┌──────▼───────┐  ┌──────▼────────┐           │            │
│  │ OllamaService│  │AnalyticsProxy │           │            │
│  └──────┬───────┘  └──────┬────────┘           │            │
└─────────│────────────────│────────────────────── │────────────┘
          │ HTTP            │ HTTP                  │ Mongoose
          ▼                ▼                       ▼
    ┌──────────┐  ┌──────────────────┐    ┌───────────────┐
    │  Ollama  │  │advisor-analytics │    │   MongoDB     │
    │  (LLM)   │  │(Python / Flask)  │    │               │
    └──────────┘  │  FundService     │    └───────────────┘
                  │  AnalyticsSvc    │
                  │  mfapi.in API    │
                  └──────────────────┘
```

## Services

| Service | Tech | Port | Purpose |
|---------|------|------|---------|
| `advisor-frontend` | React 19 + Vite + Tailwind | 5173 | UI — chat, reports, dashboard |
| `advisor-backend` | Node.js + Express + Mongoose | 5000 | REST API, auth, LLM routing |
| `advisor-analytics` | Python 3.11 + Flask | 8000 | Fund data, scoring, recommendations |
| Ollama | Local LLM runtime | 11434 | LLM completions (llama3) |
| MongoDB | Database | 27017 | Users, conversations, reports |

## Data Flow

1. User completes the assessment chat in the frontend.
2. Frontend sends messages to `advisor-backend` via `/api/conversations`.
3. Backend appends the message, calls Ollama for a response, stores both.
4. On completion, frontend calls `POST /api/reports` with the conversation ID.
5. Backend calls the analytics service to generate fund recommendations.
6. Analytics service fetches fund data from mfapi.in, scores them, returns top picks.
7. Report is stored in MongoDB and returned to the frontend for display.
