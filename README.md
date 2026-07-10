# AI Mutual Fund Advisor — HackSprint

An AI-powered mutual fund advisor with voice input, personalised risk profiling, and real-time fund recommendations.

## Project Structure

```
hacksprint/
├── advisor-frontend/    # React 19 + Vite + Tailwind + Supabase Auth
├── advisor-backend/     # Node.js + Express + MongoDB + Ollama (LLM)
├── advisor-analytics/   # Python 3.11 + Flask — fund data & scoring
└── docs/               # Architecture, API, database, and setup guides
```

## Quick Start

See [docs/setup.md](./docs/setup.md) for full instructions.

```bash
# Frontend
cd advisor-frontend && npm install && npm run dev

# Backend
cd advisor-backend && npm install && npm run dev

# Analytics
cd advisor-analytics
python -m venv .venv && .venv\Scripts\activate
pip install -r requirements.txt
flask --app main run --port 8000

# LLM (Ollama)
ollama pull llama3 && ollama serve
```

## Documentation

- [Setup Guide](./docs/setup.md)
- [API Endpoints](./docs/api/endpoints.md)
- [Architecture Overview](./docs/architecture/overview.md)
- [Database Schema](./docs/database/schema.md)
- [Contributing](./docs/contributing.md)

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, Vite, Tailwind CSS v4, Framer Motion |
| Backend | Node.js, Express, Mongoose, JWT |
| AI / LLM | Ollama (llama3) |
| Analytics | Python, Flask, pandas |
| Database | MongoDB |
| Auth | Supabase (Google OAuth + email) |
