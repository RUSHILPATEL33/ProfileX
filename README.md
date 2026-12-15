# ProfileX

### Beyond the Resume. Meet Your AI.

<p align="center">
  <img src="assets/xo-logo.png" alt="XO AI Assistant Logo" width="280" />
</p>

<p align="center"><strong>Your Professional Identity, Powered by AI.</strong></p>

<p align="center">
  <img src="https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python" />
  <img src="https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white" alt="FastAPI" />
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/Groq-000000?style=for-the-badge" alt="Groq" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
</p>

<p align="center">
  <a href="https://github.com/RUSHILPATEL33/ProfileX">GitHub Repository</a>
  · <a href="#features">Features</a>
  · <a href="#installation--local-development">Installation</a>
  · <a href="#api-reference">API Reference</a>
</p>

---

## Table of Contents

- [Overview](#overview)
- [Why ProfileX?](#why-profilex)
- [Features](#features)
- [How It Works](#how-it-works)
- [Technology Stack](#technology-stack)
- [Project Architecture](#project-architecture)
- [Installation & Local Development](#installation--local-development)
- [Environment Configuration](#environment-configuration)
- [API Reference](#api-reference)
- [AI Design](#ai-design)
- [Testing](#testing)
- [Deployment](#deployment)
- [Security & Privacy](#security--privacy)
- [Roadmap](#roadmap)
- [Author](#author)

---

## Overview

Traditional resumes provide limited space to communicate a candidate's technical abilities, project experience, and achievements.

**ProfileX** takes a more interactive approach. It gives recruiters an AI representative they can talk to, making it easier to explore a candidate's skills, projects, education, and professional journey.

Meet **XO**, the AI assistant inside ProfileX.

Recruiters can ask questions such as:

- What technologies does this candidate know?
- Explain the Factory Guardian project.
- What are the candidate's strongest Machine Learning projects?
- What makes this candidate suitable for an AI internship?
- Does the candidate's profile show experience with a particular technology?

XO uses structured candidate information as its source of context. It is instructed to acknowledge when information is not available rather than inventing qualifications or experience.

**The idea: don't just send a resume. Let recruiters interact with your professional identity.**

## Why ProfileX?

A traditional resume is static. ProfileX provides a conversational way to explore the information behind it.

The project brings together:

- Natural-language interaction.
- Structured candidate profiles.
- LLM-powered responses.
- Session-based conversation context.
- Streaming responses.
- Job description analysis.
- A React-based web interface.

## Features

### XO — AI Personal Representative

- Answers questions about education and qualifications.
- Explains technical skills and projects using candidate-profile information.
- Is instructed not to invent qualifications, skills, or experience.
- Communicates when requested information is not present in the profile.

### Interactive AI Chat

- Chat-style conversational interface.
- Suggested recruiter questions.
- AI-generated responses.
- Conversation history within a session.
- Copy-response and clear-conversation controls.
- Responsive interface.

### Streaming Responses

The backend provides an SSE-based streaming endpoint intended to deliver generated responses progressively. Verify streaming end to end in the deployed environment before relying on it in production.

### Conversation Memory

The backend supports session-based conversation context. The current in-memory implementation does not persist sessions after a backend restart.

### Job Description Matching

Recruiters can submit a job description for an AI-assisted comparison with the candidate profile. The analysis can include:

- Suitability score.
- Matching skills.
- Candidate strengths.
- Unverified requirements.
- Relevant projects.
- Interview recommendation.

The score is an evidence-based model output, not a statistically validated hiring probability.

## How It Works

ProfileX connects a React frontend, a Python/FastAPI backend, a structured candidate profile, and the Groq API.

```mermaid
flowchart TD
    A[Recruiter] --> B[ProfileX React Frontend]
    B --> C[FastAPI Backend]
    C --> D[Pydantic Validation]
    C --> E[Candidate Profile JSON]
    D --> F[System Prompt and Session History]
    E --> F
    F --> G[Groq API]
    G --> H[Generated Response]
    H --> I[JSON Response or SSE Stream]
    I --> B
    B --> J[XO Chat Interface]
```

### Request Flow

1. A recruiter enters a question in ProfileX.
2. React sends the request to the FastAPI backend.
3. Pydantic validates the request.
4. The backend combines the candidate profile, system prompt, and relevant session history.
5. Groq generates a response.
6. The backend returns a JSON response or an SSE stream.
7. XO displays the response to the recruiter.

## Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | React | Interactive user interface |
| Build tool | Vite | Frontend development and builds |
| Styling | CSS | Responsive UI |
| Backend | Python | Application logic |
| API framework | FastAPI | HTTP endpoints |
| Validation | Pydantic | Structured data validation |
| LLM provider | Groq | AI response generation |
| AI model | `openai/gpt-oss-20b` | Language model |
| Candidate data | JSON | Structured candidate profile |
| Streaming | Server-Sent Events | Progressive response delivery |
| Version control | Git and GitHub | Source code management |
| Planned backend hosting | Render | Backend deployment |
| Planned frontend hosting | Vercel | Frontend deployment |

## Project Architecture

```text
ProfileX/
│
├── backend/
│   ├── main.py
│   ├── models.py
│   ├── candidate.json
│   ├── requirements.txt
│   └── tests/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── ChatWindow.jsx
│   │   │   ├── ChatMessage.jsx
│   │   │   ├── ChatInput.jsx
│   │   │   ├── SuggestedQuestions.jsx
│   │   │   ├── JobMatcher.jsx
│   │   │   └── Footer.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── assets/
│   └── xo-logo.png
├── .env.example
├── .gitignore
├── PROJECT_PROGRESS.md
└── README.md
```

## Installation & Local Development

### Prerequisites

- Python 3.10 or later.
- Node.js and npm.
- Git.
- A Groq API key.

### 1. Clone the repository

```bash
git clone https://github.com/RUSHILPATEL33/ProfileX.git
cd ProfileX
```

### 2. Configure environment variables

Create a `.env` file in the project root:

```env
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=openai/gpt-oss-20b
```

Keep the real `.env` file out of version control. Use `.env.example` as a template only.

### 3. Set up the backend

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
```

Start the backend from the `backend` directory:

```powershell
python -m uvicorn main:app --reload --host 127.0.0.1 --port 8001
```

Local backend URLs:

- API: `http://127.0.0.1:8001`
- Swagger documentation: `http://127.0.0.1:8001/docs`
- Health check: `http://127.0.0.1:8001/health`

### 4. Set up the frontend

Open a second terminal from the repository root:

```powershell
cd frontend
npm install
```

Create `frontend/.env`:

```env
VITE_API_BASE_URL=http://127.0.0.1:8001
```

Start the frontend:

```powershell
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

Keep both backend and frontend terminals running during local development. Restart the Vite server after changing frontend environment variables.

## Environment Configuration

| Variable | Where it belongs | Description |
|---|---|---|
| `GROQ_API_KEY` | Backend environment | Groq API authentication key |
| `GROQ_MODEL` | Backend environment | LLM model identifier |
| `CORS_ORIGINS` | Backend environment | Allowed frontend origins |
| `VITE_API_BASE_URL` | Frontend environment | Backend URL used by React |

The Groq API key must remain on the backend. Never put it in a `VITE_` variable or frontend source code.

## API Reference

Local API base URL: `http://127.0.0.1:8001`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Backend health check |
| POST | `/chat` | Normal AI chat |
| POST | `/chat/stream` | Streaming AI chat |
| DELETE | `/chat/{session_id}` | Clear a conversation session |
| POST | `/match` | Job description analysis |

### Health check

```http
GET /health
```

Example response:

```json
{
  "status": "healthy",
  "application": "ProfileX"
}
```

### Chat

```http
POST /chat
```

Example request:

```json
{
  "session_id": "example-session",
  "question": "Tell me about Rushil."
}
```

### Streaming chat

```http
POST /chat/stream
```

This endpoint uses Server-Sent Events to send response chunks progressively.

### Clear conversation

```http
DELETE /chat/example-session
```

### Job description matching

```http
POST /match
```

Example request:

```json
{
  "job_description": "Looking for a Machine Learning Intern with Python, Scikit-learn and NLP experience."
}
```

For the exact request and response schemas, open the FastAPI Swagger documentation at `/docs`.

## AI Design

XO uses a system prompt and structured candidate information to guide responses.

### Grounded responses

XO is instructed to use the candidate profile rather than inventing qualifications or experience.

### Honesty

When information is not present in the profile, XO should say so.

### Professional communication

Responses should be clear, concise, friendly, and appropriate for recruiter interactions.

### Privacy

Personal contact details should not be included in normal AI context or disclosed unnecessarily.

## Testing

Run backend tests from the `backend` directory:

```powershell
python -m pytest
```

Build the frontend from the `frontend` directory:

```powershell
npm run build
```

Test the following areas before release:

- Candidate profile loading and validation.
- Normal chat requests and responses.
- Streaming responses in the browser.
- Conversation memory and session isolation.
- Conversation clearing.
- Job description matching.
- Frontend/backend communication.
- Responsive layout and error states.

## Deployment

The planned deployment architecture is:

| Component | Platform |
|---|---|
| Backend | Render |
| Frontend | Vercel |
| Source code | GitHub |

Deployment steps:

1. Deploy the FastAPI backend to Render.
2. Add backend environment variables in the Render dashboard.
3. Configure CORS to allow the deployed frontend origin.
4. Deploy the React frontend to Vercel.
5. Set `VITE_API_BASE_URL` to the deployed backend URL in Vercel.
6. Test the live application and API endpoints.

Live deployment links will be added after deployment is completed and verified.

## Security & Privacy

- Store API credentials in environment variables.
- Never commit `.env` files.
- Never expose Groq credentials to the frontend.
- Validate candidate information before using it.
- Avoid unnecessarily disclosing private contact details.
- The current in-memory conversation store does not persist sessions after a backend restart.

Keep the GitHub repository private while `candidate.json` contains personal contact information, or remove those details before making the repository public.

## Roadmap

- [x] Candidate profile using JSON.
- [x] Pydantic data validation.
- [x] Groq LLM integration.
- [x] System prompt and candidate context.
- [x] FastAPI backend.
- [x] Normal chat API.
- [x] React chatbot interface.
- [x] Local frontend/backend integration.
- [ ] Verify progressive streaming end to end.
- [ ] Complete conversation memory testing.
- [ ] Complete Job Match Analyzer testing.
- [ ] Deploy backend on Render.
- [ ] Deploy frontend on Vercel.
- [ ] Add verified live deployment links.
- [ ] Add final screenshots.

## Author

**Rushil Patel**  
B.Tech Artificial Intelligence Student, Parul University

Interests:

- Artificial Intelligence
- Machine Learning
- Generative AI
- AI Engineering
- Backend Development
- Open Source Contributions

[GitHub](https://github.com/RUSHILPATEL33) · [LinkedIn](https://linkedin.com/in/rushil-patel-487054312) · [LeetCode](https://leetcode.com/rushilpatel_33)

---

<p align="center">
  <img src="assets/xo-logo.png" alt="XO AI Assistant" width="100" />
</p>

<h3 align="center">ProfileX — Beyond the Resume. Meet Your AI.</h3>

<p align="center">Built with curiosity, Artificial Intelligence, and a little help from XO. 💜</p>
