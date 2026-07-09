# codeAvengersProject

Hackathon project with a React/Vite frontend and Node.js backend.

## Project Structure

```
hacksprint/
├── frontend/    # React + Vite + Tailwind CSS + Supabase Auth
└── backend/     # Node.js API (coming soon)
```

## Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env   # fill in your values
npm run dev
```

## Environment Variables

See `frontend/.env.example` for required variables.

## Deploy

Frontend is configured for Vercel — just import the repo and set **Root Directory** to `frontend`.
