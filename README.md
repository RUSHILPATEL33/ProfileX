# ProfileX

<div align="center">

  <img src="assets/xo-logo.png" alt="XO AI Assistant" width="110"/>

  <h2>Beyond the Resume. Meet Your AI.</h2>

  <p>
    An AI-powered professional portfolio where recruiters can
    interact with your personal AI representative.
  </p>

  <p>
    <img src="https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white" alt="Python"/>
    <img src="https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white" alt="FastAPI"/>
    <img src="https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React"/>
    <img src="https://img.shields.io/badge/Groq-000000?style=flat-square" alt="Groq"/>
    <img src="https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite"/>
  </p>

  <p>
    <a href="https://github.com/RUSHILPATEL33/ProfileX">Repository</a>
    ·
    <a href="#-features">Features</a>
    ·
    <a href="#-installation">Installation</a>
    ·
    <a href="#-api-reference">API Docs</a>
  </p>

</div>

---

## 🎯 Overview

Traditional resumes provide limited space to communicate a candidate's technical abilities, project experience, and achievements.

**ProfileX** explores a different approach.

It transforms a traditional resume into an interactive AI-powered professional portfolio where recruiters can communicate directly with an AI representative of the candidate.

Meet **XO**, the AI assistant inside ProfileX.

Instead of simply reading a resume, recruiters can ask XO questions about:

- Education and qualifications.
- Technical skills and expertise.
- Machine Learning and AI projects.
- Certifications and achievements.
- Professional experience.
- Job-specific suitability.

XO uses structured candidate information to generate relevant, professional, and evidence-grounded responses.

> Don't just send a resume. Let recruiters interact with your professional identity.

---

## 💡 Why ProfileX?

A traditional resume tells recruiters what a candidate has done, but it doesn't provide an interactive way to explore that information.

ProfileX bridges this gap using Generative AI.

It combines:

- Natural language interaction.
- Structured candidate profiles.
- LLM-powered responses.
- Conversation context.
- Streaming responses.
- Job description analysis.
- A modern React interface.

The goal is to demonstrate how AI engineering concepts can be combined to build a practical, real-world application.

---

## ✨ Features

### 🤖 XO — AI Personal Representative

Meet XO, the AI representative of the candidate.

- Answers questions about education and qualifications.
- Explains technical skills and projects.
- Uses candidate information as its knowledge source.
- Avoids inventing qualifications or experience.
- Admits when information is unavailable.
- Communicates professionally with recruiters.

### 💬 Interactive AI Chat

- ChatGPT-inspired conversational interface.
- Suggested recruiter questions.
- AI-generated responses.
- Conversation history.
- Copy response functionality.
- Clear conversation option.
- Responsive chat experience.

### ⚡ Streaming Responses

ProfileX includes an SSE-based streaming API designed to deliver AI responses progressively instead of waiting for the complete response.

### 🧠 Conversation Memory

Session-based conversation history allows XO to understand follow-up questions within a conversation.

The current implementation uses in-memory storage. Conversations are not permanently retained after a backend restart.

### 🎯 Job Description Matching

Recruiters can submit a job description and receive a structured candidate assessment containing:

- Suitability score.
- Matching skills.
- Candidate strengths.
- Unverified requirements.
- Relevant projects.
- Interview recommendation.
- Evidence-based explanation.

The suitability score represents an AI-assisted assessment, not a statistically validated hiring probability.

### 🎨 Modern User Interface

- Premium dark-themed interface.
- Responsive React components.
- Modern typography.
- Smooth transitions.
- Loading indicators.
- Suggested question interactions.
- Mobile-friendly design.

---

## 🔄 How It Works

ProfileX connects a React frontend, Python backend, structured candidate profile, and an LLM API.

```mermaid
flowchart TD
    A[Recruiter] --> B[ProfileX React Frontend]
    B --> C[FastAPI Backend]
    C --> D[Pydantic Validation]
    D --> E[Candidate Profile JSON]
    C --> F[System Prompt and Conversation History]
    E --> F
    F --> G[Groq API]
    G --> H[LLM Response]
    H --> I[JSON or SSE Streaming]
    I --> B
    B --> J[XO Chat Interface]
```

### Request Flow

1. A recruiter enters a question in ProfileX.
2. React sends the request to the FastAPI backend.
3. The backend validates the request using Pydantic.
4. Candidate information and relevant conversation history are included in the LLM context.
5. Groq generates the response.
6. The backend returns a normal response or streams it progressively.
7. XO displays the answer to the recruiter.

---

## 🛠 Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | React | Interactive user interface |
| Build Tool | Vite | Frontend development and builds |
| Styling | CSS | Responsive UI |
| Backend | Python | Application logic |
| API Framework | FastAPI | REST API endpoints |
| Validation | Pydantic | Structured data validation |
| LLM Provider | Groq | AI response generation |
| AI Model | openai/gpt-oss-20b | Language model |
| Candidate Data | JSON | Structured candidate profile |
| Streaming | Server-Sent Events | Progressive AI responses |
| Version Control | Git and GitHub | Source code management |
| Backend Hosting | Render | Deployment |
| Frontend Hosting | Vercel | Deployment |

---

## 🏗 Project Architecture

```text
ProfileX/
│
├── assets/
│   └── xo-logo.png
│
├── backend/
│   ├── main.py
│   ├── models.py
│   ├── candidate.json
│   ├── requirements.txt
│   └── tests/
│       ├── __init__.py
│       └── test_api.py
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
│   │   │
│   │   ├── services/
│   │   │   └── api.js
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── .env.example
├── .gitignore
├── PROJECT_PROGRESS.md
└── README.md
```

---

## 🚀 Installation

Follow these instructions to run ProfileX locally.

### Prerequisites

Make sure you have installed:

- Python 3.10 or later.
- Node.js and npm.
- Git.
- A Groq API key.

### 1. Clone the Repository

```bash
git clone https://github.com/RUSHILPATEL33/ProfileX.git

cd ProfileX
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a Python virtual environment:

```bash
python -m venv .venv
```

Activate it on Windows PowerShell:

```powershell
.\.venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
python -m pip install -r requirements.txt
```

### 3. Configure Environment Variables

Create a `.env` file in the root ProfileX directory.

```env
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=openai/gpt-oss-20b
```

Never commit your actual API key.

### 4. Start the Backend

From the `backend` directory:

```bash
python -m uvicorn main:app --reload --host 127.0.0.1 --port 8001
```

Backend URL:

`http://127.0.0.1:8001`

Interactive API documentation:

`http://127.0.0.1:8001/docs`

Health check:

`http://127.0.0.1:8001/health`

### 5. Frontend Setup

Open a separate terminal and navigate to the frontend:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create `frontend/.env`:

```env
VITE_API_BASE_URL=http://127.0.0.1:8001
```

Start the frontend:

```bash
npm run dev
```

Open the local URL printed by Vite, usually:

`http://localhost:5173`

**Important:** Keep both backend and frontend terminals running during local development.

---

## ⚙️ Environment Configuration

| Variable | Description |
|---|---|
| `GROQ_API_KEY` | Groq API authentication key |
| `GROQ_MODEL` | LLM model identifier |
| `VITE_API_BASE_URL` | Backend URL consumed by React |
| `CORS_ORIGINS` | Allowed frontend origins |

The Groq API key must only exist on the backend.

---

## 🔌 API Reference

Base URL for local development:

`http://127.0.0.1:8001`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Backend health check |
| POST | `/chat` | Normal AI chat |
| POST | `/chat/stream` | Streaming AI chat |
| DELETE | `/chat/{session_id}` | Clear a conversation |
| POST | `/match` | Job description analysis |

### Health Check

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

### Streaming Chat

```http
POST /chat/stream
```

Uses Server-Sent Events to deliver response chunks progressively.

### Clear Conversation

```http
DELETE /chat/example-session
```

### Job Description Matching

```http
POST /match
```

Example request:

```json
{
  "job_description": "Looking for a Machine Learning Intern with Python, Scikit-learn and NLP experience."
}
```

For complete request and response schemas, visit the FastAPI Swagger documentation at `/docs`.

---

## 🧠 AI Design

XO uses a system prompt and structured candidate information to guide its responses.

The system prompt establishes the assistant's identity and defines the boundaries of its answers.

### Core Principles

**Grounded Responses**

XO uses information from the candidate profile instead of inventing qualifications or experience.

**Honesty**

When information is unavailable, XO should explicitly communicate that limitation.

**Professional Communication**

Responses should be clear, concise, friendly, and appropriate for recruiter interactions.

**Privacy**

Personal contact information should not be unnecessarily exposed in normal conversations.

**Context Awareness**

Conversation history allows XO to understand follow-up questions within the same session.

---

## 🧪 Testing

The backend includes a test suite under:

```text
backend/tests/
```

Run backend tests from the backend directory:

```bash
python -m pytest
```

Build the frontend:

```bash
cd frontend

npm run build
```

Important areas to test:

- Candidate profile validation.
- API request and response handling.
- Normal chat.
- Streaming responses.
- Conversation memory.
- Session isolation.
- Conversation clearing.
- Job description matching.
- Frontend-backend communication.
- Responsive UI.

---

## ☁️ Deployment

The planned deployment architecture uses:

| Component | Platform |
|---|---|
| Backend | Render |
| Frontend | Vercel |
| Source Code | GitHub |

Production deployment steps:

1. Deploy the FastAPI backend on Render.
2. Configure backend environment variables.
3. Configure production CORS origins.
4. Deploy the React frontend on Vercel.
5. Set `VITE_API_BASE_URL` to the deployed backend URL.
6. Verify all endpoints through the live website.

Deployment URLs will be added after successful deployment.

---

## 🔐 Security & Privacy

- API credentials are stored using environment variables.
- `.env` files must never be committed.
- Groq credentials are never exposed to React.
- Candidate information is validated before use.
- Private contact details are excluded from normal AI context.
- Conversation memory currently uses in-memory storage.

Avoid publishing private candidate information in a public repository.

---

## 🗺 Roadmap

- [x] Candidate profile using JSON.
- [x] Pydantic data validation.
- [x] Groq LLM integration.
- [x] System prompt and candidate context.
- [x] FastAPI backend.
- [x] Normal chat API.
- [x] React chatbot interface.
- [x] Local frontend-backend integration.
- [ ] Verify progressive streaming end to end.
- [ ] Complete conversation memory testing.
- [ ] Complete Job Match Analyzer testing.
- [ ] Backend deployment on Render.
- [ ] Frontend deployment on Vercel.
- [ ] Add live deployment links.
- [ ] Add final screenshots.

---

## 👨‍💻 Author

**Rushil Patel**

B.Tech Artificial Intelligence Student  
Parul University

### Interests

- Artificial Intelligence
- Machine Learning
- Generative AI
- AI Engineering
- Backend Development
- Open Source Contributions

<p align="left">
  <a href="https://github.com/RUSHILPATEL33">GitHub</a> ·
  <a href="https://linkedin.com/in/rushil-patel-487054312">LinkedIn</a> ·
  <a href="https://leetcode.com/rushilpatel_33">LeetCode</a>
</p>

---

<div align="center">

  <img src="assets/xo-logo.png" alt="XO AI Assistant" width="75"/>

  <p><strong>ProfileX — Beyond the Resume. Meet Your AI.</strong></p>

  <sub>Built with curiosity, Artificial Intelligence, and a little help from XO. 💜</sub>

</div>
