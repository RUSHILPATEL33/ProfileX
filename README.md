# ProfileX

### Beyond the Resume. Meet Your AI.

**ProfileX** is an AI-powered professional portfolio that transforms a traditional resume into an interactive experience. Instead of simply reading a candidate's resume, recruiters can have a conversation with their AI representative, **XO**, to explore their skills, projects, education, and professional journey.

XO represents the candidate using structured profile information and evidence-grounded AI responses.

\<p align="center">
&#x20; \<img src="frontend/public/favicon.svg" width="90" alt="ProfileX logo"/>
\</p>

\<p align="center">
&#x20; \<b>Your Professional Identity, Powered by AI.\</b>
\</p>

\<p align="center">
&#x20; \<img src="[https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white](https://img.shields.io/badge/Python-3776AB?style=for-the-badge\&logo=python\&logoColor=white)" />
&#x20; \<img src="[https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge\&logo=fastapi\&logoColor=white)" />
&#x20; \<img src="[https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB](https://img.shields.io/badge/React-20232A?style=for-the-badge\&logo=react\&logoColor=61DAFB)" />
&#x20; \<img src="[https://img.shields.io/badge/Groq-000000?style=for-the-badge&logoColor=white](https://img.shields.io/badge/Groq-000000?style=for-the-badge\&logoColor=white)" />
&#x20; \<img src="[https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge\&logo=vite\&logoColor=white)" />
\</p>

\<p align="center">
&#x20; \<a href="[https://github.com/RUSHILPATEL33/ProfileX](https://github.com/RUSHILPATEL33/ProfileX)">GitHub Repository\</a>
&#x20; ·
&#x20; \<a href="#-features">Features\</a>
&#x20; ·
&#x20; \<a href="#-installation--local-development">Installation\</a>
&#x20; ·
&#x20; \<a href="#-api-reference">API Reference\</a>
\</p>

---

## Table of Contents

- [Overview](#-overview)
- [Why ProfileX?](#-why-profilex)
- [Features](#-features)
- [How It Works](#-how-it-works)
- [Technology Stack](#-technology-stack)
- [Project Architecture](#-project-architecture)
- [Installation & Local Development](#-installation--local-development)
- [Environment Configuration](#-environment-configuration)
- [API Reference](#-api-reference)
- [AI Design](#-ai-design)
- [Testing](#-testing)
- [Deployment](#-deployment)
- [Security & Privacy](#-security--privacy)
- [Roadmap](#-roadmap)
- [Author](#-author)

---

## 🎯 Overview

Traditional resumes provide limited space to communicate a candidate's technical abilities, project experience, and achievements.

ProfileX explores a different approach.

It gives every candidate an interactive AI representative that can answer recruiter questions using information from their professional profile.

Meet **XO**, the AI assistant inside ProfileX.

Recruiters can ask questions such as:

- What technologies does this candidate know?
- Explain the Factory Guardian project.
- What are the candidate's strongest Machine Learning projects?
- What makes this candidate suitable for an AI internship?
- Does the candidate have experience with a particular technology?

Rather than generating generic answers, XO uses the candidate's structured profile as its source of information.

## 💡 Why ProfileX?

The goal is to move beyond static resumes and create a more interactive way of presenting professional identities.

ProfileX brings together:

- AI-powered natural language interaction.
- Structured candidate information.
- Evidence-grounded responses.
- Conversation context.
- Job description analysis.
- A modern React-based interface.

The application demonstrates how existing LLM APIs can be integrated into a practical AI engineering product.

---

## ✨ Features

### 🤖 XO — AI Personal Representative

Interact with an AI assistant that represents the candidate.

- Answers questions about education and qualifications.
- Explains technical skills and projects.
- Uses candidate information as its knowledge source.
- Avoids inventing qualifications or experience.
- Responds professionally when information is unavailable.

### 💬 Interactive AI Chat

- ChatGPT-inspired conversational interface.
- Suggested recruiter questions.
- Real-time response loading.
- Conversation history.
- Copy responses.
- Clear conversation.
- Responsive chat experience.

### ⚡ Streaming Responses

The application includes an SSE-based streaming endpoint designed to deliver AI responses progressively rather than waiting for the complete response.

### 🧠 Conversation Memory

Session-based conversation history allows XO to understand follow-up questions within a conversation.

The initial implementation uses in-memory storage, so conversations are not permanently retained after a backend restart.

### 🎯 Job Description Matching

Recruiters can submit a job description and receive a structured candidate assessment containing:

- Suitability score.
- Matching skills.
- Candidate strengths.
- Unverified requirements.
- Relevant projects.
- Interview recommendation.

The assessment is based on available candidate evidence and should not be interpreted as a validated hiring probability.

### 🎨 Modern User Interface

- Dark-themed interface.
- Responsive React components.
- Modern typography and visual design.
- Mobile-friendly layout.
- Loading and error states.
- Suggested question interactions.

---

## 🔄 How It Works

ProfileX connects a React frontend, Python backend, candidate profile, and an LLM API.

```mermaid
flowchart TD
    A[Recruiter] --> B[ProfileX React Frontend]
    B --> C[FastAPI Backend]
    C --> D[Pydantic Validation]
    D --> E[Candidate Profile JSON]
    C --> F[System Prompt + Conversation History]
    E --> F
    F --> G[Groq API]
    G --> H[LLM Response]
    H --> I[Normal JSON / SSE Streaming]
    I --> B
    B --> J[XO Chat Interface]
```

### Request Flow

1. A recruiter enters a question in the ProfileX interface.
2. React sends the request to the FastAPI backend.
3. The backend validates the request using Pydantic.
4. Candidate information and relevant conversation history are included in the LLM context.
5. Groq generates the response.
6. The backend returns the answer or streams it to the frontend.
7. XO displays the response to the recruiter.

---

## 🛠 Technology Stack

| Layer            | Technology         | Purpose                         |
| ---------------- | ------------------ | ------------------------------- |
| Frontend         | React              | Interactive user interface      |
| Build Tool       | Vite               | Frontend development and builds |
| Styling          | CSS                | Responsive UI                   |
| Backend          | Python             | Application logic               |
| API Framework    | FastAPI            | HTTP endpoints                  |
| Validation       | Pydantic           | Structured data validation      |
| LLM Provider     | Groq               | AI response generation          |
| AI Model         | openai/gpt-oss-20b | Language model                  |
| Candidate Data   | JSON               | Structured candidate profile    |
| Streaming        | Server-Sent Events | Progressive AI responses        |
| Version Control  | Git & GitHub       | Source code management          |
| Backend Hosting  | Render             | Deployment target               |
| Frontend Hosting | Vercel             | Deployment target               |

---

## 🏗 Project Architecture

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

## 🚀 Installation & Local Development

Follow these instructions to run ProfileX locally.

### Prerequisites

Make sure you have installed:

- Python 3.10 or later.
- Node.js and npm.
- Git.
- A Groq API key.

### 1. Clone the repository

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

Create a `.env` file in the project root directory.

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

Backend:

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

Start the development server:

```bash
npm run dev
```

Open the local URL printed by Vite, usually:

`http://localhost:5173`

**Important:** Keep both backend and frontend terminals running during local development.

---

## ⚙️ Environment Configuration

| Variable            | Description                   |
| ------------------- | ----------------------------- |
| `GROQ_API_KEY`      | Groq API authentication key   |
| `GROQ_MODEL`        | LLM model identifier          |
| `VITE_API_BASE_URL` | Backend URL consumed by React |
| `CORS_ORIGINS`      | Allowed frontend origins      |

The Groq API key must only exist on the backend.

---

## 🔌 API Reference

Base URL for local development:

`http://127.0.0.1:8001`

| Method | Endpoint             | Description              |
| ------ | -------------------- | ------------------------ |
| GET    | `/health`            | Backend health check     |
| POST   | `/chat`              | Normal AI chat           |
| POST   | `/chat/stream`       | Streaming AI chat        |
| DELETE | `/chat/{session_id}` | Clear a conversation     |
| POST   | `/match`             | Job description analysis |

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

Refer to the FastAPI Swagger documentation at `/docs` for the exact request and response schemas.

---

## 🧠 AI Design

XO uses a system prompt and structured candidate information to guide its responses.

The system prompt establishes the assistant's identity and defines the boundaries of its responses.

### Core principles

**Grounded responses**

XO should use candidate profile information rather than inventing additional details.

**Honesty**

When information is unavailable, XO should explicitly communicate that limitation.

**Professional communication**

Responses should be clear, concise, friendly, and appropriate for recruiter interactions.

**Privacy**

Personal contact information should not be unnecessarily exposed in normal conversations.

---

## 🧪 Testing

The backend includes a test suite under:

```text
backend/tests/
```

Run tests from the backend directory:

```bash
python -m pytest
```

Build the frontend:

```bash
cd frontend
npm run build
```

The application should be tested for:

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

| Component   | Platform |
| ----------- | -------- |
| Backend     | Render   |
| Frontend    | Vercel   |
| Source Code | GitHub   |

For production deployment:

1. Deploy the FastAPI backend with its environment variables on Render.
2. Configure production CORS origins.
3. Deploy the React frontend on Vercel.
4. Set `VITE_API_BASE_URL` to the deployed backend URL.
5. Test all API endpoints using the live website.

Deployment URLs will be added after successful deployment.

---

## 🔐 Security & Privacy

- API credentials are stored using environment variables.
- `.env` files must never be committed.
- Backend credentials are never exposed to React.
- Candidate information is validated before use.
- Chat responses should not disclose private contact details unnecessarily.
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
- [ ] Production deployment on Render.
- [ ] Frontend deployment on Vercel.
- [ ] Add live deployment links.
- [ ] Final documentation and screenshots.

---

## 👨‍💻 Author

**Rushil Patel**

B.Tech Artificial Intelligence Student
Parul University

Interested in:

- Artificial Intelligence
- Machine Learning
- Generative AI
- Backend Development
- AI Engineering
- Open Source Contributions

\<p align="left">   \<a href="[https://github.com/RUSHILPATEL33](https://github.com/RUSHILPATEL33)">GitHub\</a> ·   \<a href="[https://linkedin.com/in/rushil-patel-487054312](https://linkedin.com/in/rushil-patel-487054312)">LinkedIn\</a> ·   \<a href="[https://leetcode.com/rushilpatel_33](https://leetcode.com/rushilpatel_33)">LeetCode\</a> \</p>

---

\<p align="center">   \<b>ProfileX — Beyond the Resume. Meet Your AI.\</b>   \<br/>   Built with curiosity, AI, and a little help from XO. \</p>
