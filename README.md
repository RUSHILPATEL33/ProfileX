# ProfileX

ProfileX is a full-stack AI professional portfolio for Rushil Patel. XO is his AI representative and answers recruiter questions using the candidate profile.

## Features

- FastAPI health, chat, streaming chat, clear-session, and job-match endpoints
- Session-based in-memory conversation memory
- Groq `openai/gpt-oss-20b` responses
- Genuine Server-Sent Events token streaming
- Pydantic request and response validation
- Public-safe candidate context with contact details excluded
- React/Vite interface with dark/light themes
- Responsive XO chat, suggested questions, copy, clear, and job matching

## Clean structure

```text
ProfileX/
├── .env.example
├── .gitignore
├── README.md
├── PROJECT_PROGRESS.md
├── backend/
│   ├── .venv/
│   ├── main.py
│   ├── models.py
│   ├── candidate.json
│   ├── requirements.txt
│   └── tests/
└── frontend/
    ├── public/
    ├── src/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── .env.example
```

The existing source was backed up to `_backup_before_rebuild/` before replacement.

## Architecture

- `backend/main.py` — candidate loading, Groq configuration, system prompt, FastAPI app, session memory, chat, streaming, and matching
- `backend/models.py` — Pydantic candidate, request, and response models
- `backend/candidate.json` — source candidate profile
- `frontend/src/services/api.js` — centralized backend integration
- `frontend/src/components/` — React UI components

Conversation sessions are stored in memory and are lost when the backend restarts.

## Local setup

Create a project-root `.env` from `.env.example` and set `GROQ_API_KEY`.

The existing `.env` was preserved at the project root and is ignored by Git.

### Backend

```powershell
cd C:\Users\rushi\OneDrive\Desktop\AI_Projects\ProfileX\backend
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python -m uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

API docs: `http://127.0.0.1:8000/docs`

### Frontend

```powershell
cd C:\Users\rushi\OneDrive\Desktop\AI_Projects\ProfileX\frontend
Copy-Item .env.example .env
npm install
npm run dev
```

Frontend: `http://localhost:5173`

## API

| Method | Route | Purpose |
|---|---|---|
| GET | `/health` | Health status |
| POST | `/chat` | Normal chat response |
| POST | `/chat/stream` | SSE token streaming |
| DELETE | `/chat/{session_id}` | Clear one session |
| POST | `/match` | Structured job match analysis |

Chat request:

```json
{"session_id":"unique-session-id","question":"Tell me about Rushil."}
```

## Tests

```powershell
cd C:\Users\rushi\OneDrive\Desktop\AI_Projects\ProfileX\backend
python -m pytest
```

Tests mock Groq and do not consume API credits.

## Deployment

### Render backend

- Build: `pip install -r backend/requirements.txt`
- Start: `python -m uvicorn main:app --app-dir backend --host 0.0.0.0 --port $PORT`
- Set `GROQ_API_KEY`
- Set `CORS_ORIGINS` to the frontend URL

The documented Render command assumes the repository root is the working directory.

### Vercel frontend

- Root directory: `frontend`
- Build: `npm run build`
- Output: `dist`
- Set `VITE_API_BASE_URL` to the Render backend URL

Never put `GROQ_API_KEY` in frontend environment variables.

## Privacy

The public API excludes contact details from the candidate context. The actual candidate profile remains in `backend/candidate.json`. Do not commit real secrets or private additions.
