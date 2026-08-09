import pytest
from unittest.mock import MagicMock, patch
from fastapi.testclient import TestClient

from main import app
from app.rag.pipeline import RAGPipeline, rag_pipeline
from app.rag.embeddings import EmbeddingService
from app.rag.llm import LLMService

client = TestClient(app)

def test_rag_pipeline_initialization():
    """1. Test RAG pipeline initialization."""
    pipeline = RAGPipeline(collection_name="test_init_collection")
    assert pipeline.collection_name == "test_init_collection"
    assert pipeline._collection is None

def test_vector_search_with_documents():
    """2. Test adding documents and executing vector search."""
    pipeline = RAGPipeline(collection_name="test_vector_search_col")
    docs = [
        {"id": "doc_1", "text": "Python FastAPI is used for building high-performance backend APIs.", "metadata": {"source": "git"}},
        {"id": "doc_2", "text": "Neo4j is used for constructing undocumented company knowledge graphs.", "metadata": {"source": "slack"}},
    ]
    added_ids = pipeline.add_documents(docs)
    assert len(added_ids) == 2
    assert added_ids == ["doc_1", "doc_2"]

    results = pipeline.search_vector_store("FastAPI backend", top_k=2)
    assert len(results) > 0
    assert "id" in results[0]
    assert "text" in results[0]
    assert "metadata" in results[0]

def test_empty_search_results():
    """3. Test searching when vector database has no matching documents or empty query."""
    pipeline = RAGPipeline(collection_name="empty_test_collection")
    results_empty_q = pipeline.search_vector_store("", top_k=5)
    assert results_empty_q == []

    results_no_docs = pipeline.search_vector_store("anything", top_k=5)
    assert results_no_docs == []

def test_chat_request_validation():
    """4. Test chat endpoint request validation for empty query/prompt."""
    res_empty = client.post("/api/chat/", json={"prompt": ""})
    assert res_empty.status_code in (400, 422)

    res_missing = client.post("/api/chat/", json={})
    assert res_missing.status_code in (400, 422)

def test_search_endpoint():
    """5. Test GET /api/search/ API endpoint."""
    res_no_q = client.get("/api/search/")
    assert res_no_q.status_code == 422

    res_valid = client.get("/api/search/?q=FastAPI&limit=3")
    assert res_valid.status_code == 200
    data = res_valid.json()
    assert data["message"] == "Success"
    assert data["query"] == "FastAPI"
    assert "results" in data
    assert "total" in data

def test_chat_endpoint():
    """6. Test POST /api/chat/ API endpoint."""
    res = client.post("/api/chat/", json={"prompt": "How is knowledge stored in Company Memory?"})
    assert res.status_code == 200
    data = res.json()
    assert data["message"] == "Success"
    assert "response" in data
    assert "sources" in data
    assert "metadata" in data

def test_llm_failure_handling():
    """7. Test LLM failure or exception handling falls back gracefully without crashing."""
    service = LLMService()
    with patch.object(service, "generate_response", side_effect=RuntimeError("LLM Provider Timeout")):
        with patch("app.rag.pipeline.llm_service", service):
            res = client.post("/api/chat/", json={"prompt": "Test query LLM crash"})
            assert res.status_code == 500
            assert "error" in res.json()["detail"].lower()

def test_missing_configuration_handling():
    """8. Test missing API key configuration uses local dev fallback without crashing."""
    with patch("app.core.config.settings.GEMINI_API_KEY", ""):
        with patch("app.core.config.settings.OPENAI_API_KEY", ""):
            emb = EmbeddingService()
            vec = emb.get_embedding("Test fallback embedding")
            assert len(vec) == 384
            assert isinstance(vec[0], float)

            llm = LLMService()
            ans = llm.generate_response("What is Company Memory?", context="Company Memory stores documents.")
            assert "Company Memory" in ans
