"""
RAG Pipeline – Retrieval Augmented Generation engine.
Uses ChromaDB as vector store for embedding-based semantic retrieval.
Falls back to keyword matching when ChromaDB or embedding models are unavailable.
"""

import logging
import hashlib
from typing import List, Dict, Any, Optional
from datetime import datetime

logger = logging.getLogger(__name__)

# ─────────────────────────────────────────────────────────────────────────────
# In-memory fallback knowledge base (used when ChromaDB is unavailable)
# ─────────────────────────────────────────────────────────────────────────────
MEMORY_STORE: List[Dict[str, Any]] = [
    {
        "id": "kb-001",
        "content": "The team migrated from Redis Cluster to Memcached for session storage to eliminate "
                   "Redis memory fragmentation issues under high concurrency (>50k req/min). "
                   "Memcached reduced P99 latency from 45ms to 12ms. Decision made by Marcus Vance, Jan 2025.",
        "metadata": {
            "source": "Slack",
            "channel": "#architecture",
            "author": "Marcus Vance",
            "date": "2025-01-14",
            "type": "decision",
            "tags": ["cache", "redis", "memcached", "session", "performance"]
        }
    },
    {
        "id": "kb-002",
        "content": "JWT Bearer authentication implemented in PR #142 by Sarah Chen. "
                   "RS256 signing algorithm used. Access tokens expire in 15 minutes. "
                   "Refresh tokens stored in HTTP-only secure cookies. "
                   "Previous session cookie approach caused CORS issues on mobile endpoints.",
        "metadata": {
            "source": "GitHub",
            "repo": "core-backend-service",
            "author": "Sarah Chen",
            "date": "2025-03-10",
            "type": "commit",
            "tags": ["auth", "jwt", "security", "bearer", "cors", "token"]
        }
    },
    {
        "id": "kb-003",
        "content": "PostgreSQL schema v4 migration used zero-downtime dual-write table pattern "
                   "with shadow read validation. Migration retrospective documented by Elena Rostova. "
                   "Key insight: always run schema migrations during low-traffic windows (2-4am UTC).",
        "metadata": {
            "source": "Email",
            "folder": "Engineering-Discussions",
            "author": "Elena Rostova",
            "date": "2025-02-20",
            "type": "email",
            "tags": ["postgres", "migration", "database", "zero-downtime", "schema"]
        }
    },
    {
        "id": "kb-004",
        "content": "Neo4j knowledge graph architecture: Developer nodes connect to Commit nodes via AUTHORED edges. "
                   "Commit nodes connect to File nodes via MODIFIED edges. "
                   "File nodes connect to Feature nodes via BELONGS_TO edges. "
                   "This enables automatic knowledge reconstruction after team member departures.",
        "metadata": {
            "source": "Document",
            "title": "Company Memory Architecture Spec v2",
            "author": "Team Titans",
            "date": "2026-08-01",
            "type": "doc",
            "tags": ["neo4j", "graph", "architecture", "knowledge", "commits"]
        }
    },
    {
        "id": "kb-005",
        "content": "ChromaDB is used as the vector database for RAG context retrieval. "
                   "Text chunks are embedded using Google text-embedding-004 model. "
                   "Collection name: company_memory_v1. Chunk size: 512 tokens with 64-token overlap.",
        "metadata": {
            "source": "Document",
            "title": "RAG Pipeline Technical Spec",
            "author": "Abhisek Member 3",
            "date": "2026-08-05",
            "type": "doc",
            "tags": ["chromadb", "rag", "embedding", "vector", "retrieval"]
        }
    },
    {
        "id": "kb-006",
        "content": "GitHub ingestion connector parses commit diffs, PR descriptions, and code review comments. "
                   "Each commit is mapped to a Person node (author) and File nodes (changed files). "
                   "PR merge events trigger automatic knowledge graph update via webhook.",
        "metadata": {
            "source": "GitHub",
            "repo": "company-memory-ai",
            "author": "Abhisek Member 3",
            "date": "2026-08-08",
            "type": "commit",
            "tags": ["github", "ingestion", "commits", "webhook", "graph"]
        }
    },
    {
        "id": "kb-007",
        "content": "FastAPI backend uses async SQLAlchemy sessions. Connection pooling configured with "
                   "pool_size=10 and max_overflow=20. All endpoints use Depends(get_db) injection pattern. "
                   "Pydantic v2 schemas used for request/response validation.",
        "metadata": {
            "source": "Document",
            "title": "Backend Engineering Standards",
            "author": "Sarah Chen",
            "date": "2026-07-15",
            "type": "doc",
            "tags": ["fastapi", "sqlalchemy", "pydantic", "async", "backend"]
        }
    },
    {
        "id": "kb-008",
        "content": "Slack integration captures messages from #architecture, #engineering, #oncall channels. "
                   "Bot token scopes required: channels:history, users:read, reactions:read. "
                   "Messages are parsed for architectural decision patterns using keyword extraction.",
        "metadata": {
            "source": "Slack",
            "channel": "#engineering",
            "author": "Marcus Vance",
            "date": "2026-08-03",
            "type": "discussion",
            "tags": ["slack", "integration", "channels", "bot", "decisions"]
        }
    },
]


class RAGPipeline:
    """
    Retrieval Augmented Generation engine.
    Attempts ChromaDB-based embedding retrieval, falls back to keyword matching.
    """

    def __init__(self):
        self._collection = None
        self._use_chroma = False
        self._init_chroma()

    def _init_chroma(self):
        """Try to initialise ChromaDB persistent client."""
        try:
            from app.database.database import get_chroma_client
            client = get_chroma_client()
            self._collection = client.get_or_create_collection(
                name="company_memory_v1",
                metadata={"hnsw:space": "cosine"}
            )
            # Seed the collection if empty
            if self._collection.count() == 0:
                self._seed_collection()
            self._use_chroma = True
            logger.info("ChromaDB RAG pipeline initialized successfully.")
        except Exception as e:
            logger.warning(f"ChromaDB unavailable – using keyword fallback: {e}")
            self._use_chroma = False

    def _seed_collection(self):
        """Seed ChromaDB with the built-in knowledge store."""
        try:
            ids = [item["id"] for item in MEMORY_STORE]
            docs = [item["content"] for item in MEMORY_STORE]
            metas = [item["metadata"] for item in MEMORY_STORE]
            self._collection.add(ids=ids, documents=docs, metadatas=metas)
            logger.info(f"Seeded ChromaDB with {len(ids)} knowledge entries.")
        except Exception as e:
            logger.warning(f"ChromaDB seed failed: {e}")

    def ingest_document(self, doc_id: str, content: str, metadata: Dict[str, Any]) -> bool:
        """
        Ingest a text document chunk into ChromaDB.
        Falls back to appending to in-memory store if ChromaDB is down.
        """
        new_entry = {"id": doc_id, "content": content, "metadata": metadata}

        if self._use_chroma and self._collection:
            try:
                self._collection.upsert(
                    ids=[doc_id],
                    documents=[content],
                    metadatas=[metadata]
                )
                MEMORY_STORE.append(new_entry)
                return True
            except Exception as e:
                logger.warning(f"ChromaDB ingest failed: {e}")

        # Fallback: append to in-memory store
        MEMORY_STORE.append(new_entry)
        return True

    def retrieve(self, query: str, top_k: int = 4) -> List[Dict[str, Any]]:
        """
        Retrieve top-k relevant knowledge chunks for a given query.
        Uses ChromaDB cosine similarity if available, else keyword scoring.
        """
        if self._use_chroma and self._collection:
            try:
                results = self._collection.query(
                    query_texts=[query],
                    n_results=min(top_k, self._collection.count()),
                    include=["documents", "metadatas", "distances"]
                )
                hits = []
                for i, doc in enumerate(results["documents"][0]):
                    meta = results["metadatas"][0][i]
                    distance = results["distances"][0][i]
                    hits.append({
                        "content": doc,
                        "metadata": meta,
                        "score": round(1.0 - float(distance), 4),
                    })
                return hits
            except Exception as e:
                logger.warning(f"ChromaDB query failed, using fallback: {e}")

        return self._keyword_retrieve(query, top_k)

    def _keyword_retrieve(self, query: str, top_k: int) -> List[Dict[str, Any]]:
        """Keyword-based fallback retrieval with TF-IDF style scoring."""
        query_words = set(query.lower().split())
        scored = []
        for item in MEMORY_STORE:
            content_lower = item["content"].lower()
            tags = set(item["metadata"].get("tags", []))
            # Score: tag matches weighted 2x, content word matches 1x
            tag_score = len(query_words & tags) * 2
            content_score = sum(1 for w in query_words if w in content_lower)
            total = tag_score + content_score
            if total > 0:
                scored.append((total, item))

        scored.sort(key=lambda x: x[0], reverse=True)
        results = []
        for score, item in scored[:top_k]:
            results.append({
                "content": item["content"],
                "metadata": item["metadata"],
                "score": round(min(score / 10.0, 1.0), 4),
            })
        return results

    def generate_answer(self, query: str) -> Dict[str, Any]:
        """
        Full RAG generation: retrieve context chunks then compose structured answer.
        Returns response, citations, and related_nodes for the Chat API.
        """
        chunks = self.retrieve(query, top_k=4)

        # Build citations from retrieved chunks
        citations = []
        related_nodes = set()
        context_parts = []

        for i, chunk in enumerate(chunks):
            meta = chunk["metadata"]
            cit_id = f"c-{i+1}"
            citations.append({
                "id": cit_id,
                "source": meta.get("source", "Unknown"),
                "title": meta.get("title") or meta.get("channel") or meta.get("repo", "Context"),
                "snippet": chunk["content"][:180] + ("..." if len(chunk["content"]) > 180 else ""),
                "author": meta.get("author", "Unknown"),
                "url": None,
            })
            context_parts.append(chunk["content"])
            # Collect entity names as related nodes
            if meta.get("author"):
                related_nodes.add(("Person", meta["author"]))
            for tag in meta.get("tags", [])[:2]:
                related_nodes.add(("Technology", tag.capitalize()))

        context_text = "\n\n".join(context_parts)
        response_text = self._compose_response(query, chunks)

        node_list = [
            {"id": f"node-{i}", "label": label, "name": name}
            for i, (label, name) in enumerate(list(related_nodes)[:6])
        ]

        return {
            "response": response_text,
            "citations": citations,
            "related_nodes": node_list,
            "confidence": round(chunks[0]["score"] if chunks else 0.5, 2),
        }

    def _compose_response(self, query: str, chunks: List[Dict[str, Any]]) -> str:
        """Compose a structured response from retrieved knowledge chunks."""
        if not chunks:
            return (
                f"**No direct match found for:** \"{query}\"\n\n"
                "The knowledge base does not contain specific historical context for this query. "
                "Consider syncing more repositories, Slack channels, or uploading relevant documents."
            )

        top = chunks[0]
        meta = top["metadata"]
        source_info = f"*{meta.get('source', 'Company Knowledge Base')}*"
        if meta.get("author"):
            source_info += f" — authored by **{meta['author']}**"
        if meta.get("date"):
            source_info += f" ({meta['date']})"

        response = f"**Memory Recovery Analysis for:** \"{query}\"\n\n"
        response += f"Based on historical records from {source_info}:\n\n"
        response += top["content"]

        if len(chunks) > 1:
            response += "\n\n**Additional Supporting Context:**\n"
            for chunk in chunks[1:3]:
                m = chunk["metadata"]
                response += f"\n- From *{m.get('source', '?')}*"
                if m.get("author"):
                    response += f" by **{m['author']}**"
                response += f": {chunk['content'][:120]}..."

        return response


# Singleton RAG pipeline instance
rag_pipeline = RAGPipeline()
