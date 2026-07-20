# 🧠 Company Memory Recovery

> **AI-powered enterprise platform that reconstructs undocumented company knowledge from GitHub commits, Slack conversations, emails, documents, and issue trackers after employees leave.**

---

## 📌 Overview

When key employees leave an organization, institutional knowledge often departs with them. **Company Memory Recovery** analyzes historical operational trails—such as Git history, code reviews, Slack messages, emails, and ticket threads—to automatically build a searchable knowledge graph and RAG context engine, enabling current team members to ask complex context-driven questions about architectural decisions, legacy features, and past trade-offs.

---

## 🏗 System Architecture

```text
                                  +-----------------------+
                                  |    React + Vite UI    |
                                  +-----------+-----------+
                                              |
                                              v
                                  +-----------------------+
                                  |    FastAPI Backend    |
                                  +---+-------+-------+---+
                                      |       |       |
                 +--------------------+       |       +--------------------+
                 |                            |                            |
                 v                            v                            v
      +--------------------+      +--------------------+      +--------------------+
      |  PostgreSQL DB     |      |    Neo4j Graph     |      |  Chroma Vector DB  |
      | (Users/Metadata)   |      | (Knowledge Graph)  |      | (RAG Embeddings)   |
      +--------------------+      +--------------------+      +--------------------+
```

---

## 📂 Folder Structure

```text
company-memory-ai/
├── frontend/                 # React + Vite + Tailwind CSS UI
│   ├── src/
│   │   ├── assets/           # Static assets (images, SVGs)
│   │   ├── components/       # Reusable components (Navbar, Sidebar, etc.)
│   │   ├── context/          # React Context providers
│   │   ├── hooks/            # Custom React hooks
│   │   ├── layouts/          # Layout containers (MainLayout)
│   │   ├── pages/            # Page view components (Dashboard, Chat, Graph, etc.)
│   │   ├── routes/           # Centralized router configuration
│   │   ├── services/         # API client & HTTP services
│   │   ├── styles/           # CSS & design tokens
│   │   └── utils/            # Helper functions & formatters
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── backend/                  # FastAPI Python backend
│   ├── app/
│   │   ├── api/              # API Endpoint Routers (Auth, Chat, Graph, Integrations, etc.)
│   │   ├── auth/             # JWT Security & Auth handlers
│   │   ├── core/             # Core configurations & Env loaders
│   │   ├── database/         # DB Connection managers (Postgres, Neo4j, Chroma)
│   │   ├── graph/            # Knowledge graph build logic
│   │   ├── ingestion/        # Multi-source connectors (GitHub, Slack, Email)
│   │   ├── models/           # ORM models
│   │   ├── rag/              # Retrieval Augmented Generation engine
│   │   ├── schemas/          # Pydantic schemas
│   │   ├── services/         # Business logic services
│   │   ├── tests/            # Automated test suite
│   │   └── utils/            # General utilities
│   ├── main.py               # FastAPI App entrypoint
│   └── requirements.txt
│
├── docs/                     # Architecture & design documentation
├── .github/                  # GitHub issue templates & workflows
├── .env.example              # Sample environment variables template
├── .gitignore                # Git ignore rules
├── docker-compose.yml        # Docker composition placeholder
└── README.md                 # Project documentation
```

---

## 🛠 Tech Stack

* **Frontend**: React, Vite, Tailwind CSS, React Router v6, Lucide Icons
* **Backend**: FastAPI, Python 3.10+, Pydantic, Pytest
* **Data Stores (Infrastructure)**: PostgreSQL (Relational Data), Neo4j (Graph Knowledge), ChromaDB (Vector Embeddings)
* **AI & LLM Orchestration**: LangChain, OpenAI API, Google Gemini API

---

## 🚀 Getting Started

### Prerequisites

* Node.js (v18+) & npm
* Python (v3.10+)
* Git

---

### 1. Setup Environment Variables

Copy `.env.example` to create `.env`:

```bash
cp .env.example .env
```

---

### 2. Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`.

---

### 3. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On Linux/macOS:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run FastAPI server with Uvicorn
uvicorn main:app --reload --port 8000
```

The API documentation will be available at `http://localhost:8000/docs`.  
Health check endpoint: `http://localhost:8000/api/health`.

---

## 🌿 Git Workflow

1. Create a feature branch from `main`:
   ```bash
   git checkout -b feature/short-description
   ```
2. Write clean code and test your changes.
3. Commit using descriptive commit messages:
   ```bash
   git commit -m "feat(ingestion): add GitHub commit parser placeholder"
   ```
4. Push to origin and open a Pull Request.

---

## 🤝 Contribution Guide

- Follow ESLint & Prettier rules for frontend code.
- Follow PEP 8 guidelines for Python backend code.
- Keep components small and focused.
- Do not check in secret keys or `.env` files.
