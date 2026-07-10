# Setup Guide

## Prerequisites

| Tool | Version |
|------|---------|
| Node.js | ≥ 20 |
| Python | ≥ 3.11 |
| MongoDB | ≥ 7 (local or Atlas) |
| Ollama | latest |

---

## 1. Clone the Repository

```bash
git clone https://github.com/<your-org>/hacksprint.git
cd hacksprint
```

---

## 2. Frontend — `advisor-frontend`

```bash
cd advisor-frontend
npm install
cp .env.example .env    # fill in VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY, VITE_API_BASE_URL
npm run dev             # starts on http://localhost:5173
```

---

## 3. Backend — `advisor-backend`

```bash
cd advisor-backend
npm install
```

Create `.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/advisor
JWT_SECRET=your_secret_here
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=llama3
ANALYTICS_SERVICE_URL=http://localhost:8000
```

```bash
npm run dev             # starts on http://localhost:5000
```

---

## 4. Analytics Service — `advisor-analytics`

```bash
cd advisor-analytics
python -m venv .venv
.venv\Scripts\activate   # Windows
# or: source .venv/bin/activate  (macOS/Linux)
pip install -r requirements.txt
flask --app main run --port 8000
```

---

## 5. Ollama (LLM)

```bash
ollama pull llama3
ollama serve            # starts on http://localhost:11434
```

---

## Running All Services

Open three terminals and start each service as described above, then open `http://localhost:5173` in your browser.
