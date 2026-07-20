# Architecture Documentation

## Company Memory Recovery System Overview

Company Memory Recovery is engineered to capture, index, and organize structural and semantic information from heterogeneous company data sources.

### High-Level Subsystems

1. **Ingestion Engine (`backend/app/ingestion`)**
   - Connectors for GitHub commits, Slack channels, Email dumps, and ticketing systems.
   - Extracts metadata, author attributes, commit diffs, and discussion threads.

2. **Knowledge Graph Module (`backend/app/graph`)**
   - Maps relationships between developers, code components, features, and historic decisions.
   - Uses Neo4j to store nodes (Developer, Commit, File, Issue, Channel) and edges (AUTHORED, MODIFIED, DISCUSSED).

3. **RAG Context Engine (`backend/app/rag`)**
   - Generates chunked vector embeddings stored in ChromaDB.
   - Integrates with OpenAI / Gemini LLMs for context-aware Q&A on historical domain knowledge.

4. **Web Frontend (`frontend/`)**
   - React single-page application built on Vite & Tailwind CSS.
   - Features interactive dashboard, knowledge graph navigation, document ingestion portal, and AI chat view.
