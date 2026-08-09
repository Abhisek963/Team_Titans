import logging
from typing import List, Dict, Any, Optional

from app.database.database import get_chroma_client
from app.rag.embeddings import embedding_service
from app.rag.llm import llm_service

logger = logging.getLogger(__name__)

DEFAULT_COLLECTION_NAME = "company_memory"
MAX_CONTEXT_LENGTH = 2500

class RAGPipeline:
    """Retrieval-Augmented Generation pipeline using ChromaDB vector search and LLM context synthesis."""

    def __init__(self, collection_name: str = DEFAULT_COLLECTION_NAME):
        self.collection_name = collection_name
        self._collection = None

    def _get_collection(self):
        """Retrieves or creates the ChromaDB vector storage collection."""
        if self._collection is None:
            try:
                client = get_chroma_client()
                self._collection = client.get_or_create_collection(name=self.collection_name)
            except Exception as e:
                logger.error(f"Failed to access ChromaDB collection '{self.collection_name}': {e}")
                raise e
        return self._collection

    def add_documents(self, documents: List[Dict[str, Any]]) -> List[str]:
        """Adds text documents/chunks with metadata and vector embeddings to ChromaDB."""
        if not documents:
            return []

        ids = [doc.get("id", f"doc_{i}") for i, doc in enumerate(documents)]
        texts = [doc.get("text", "") for doc in documents]
        metadatas = [doc.get("metadata", {}) for doc in documents]

        embeddings = embedding_service.get_embeddings(texts)

        collection = self._get_collection()
        collection.upsert(
            ids=ids,
            documents=texts,
            metadatas=metadatas,
            embeddings=embeddings,
        )
        return ids

    def search_vector_store(self, query: str, top_k: int = 5) -> List[Dict[str, Any]]:
        """Executes vector similarity search against ChromaDB collection."""
        if not query or not query.strip():
            return []

        safe_top_k = max(1, min(top_k, 50))
        query_vector = embedding_service.get_embedding(query.strip())

        try:
            collection = self._get_collection()
            count = collection.count()
            if count == 0:
                return []

            actual_k = min(safe_top_k, count)
            results = collection.query(
                query_embeddings=[query_vector],
                n_results=actual_k,
                include=["documents", "metadatas", "distances"],
            )

            chunks = []
            if results and results.get("ids") and len(results["ids"]) > 0:
                retrieved_ids = results["ids"][0]
                retrieved_docs = results["documents"][0] if results.get("documents") else []
                retrieved_metas = results["metadatas"][0] if results.get("metadatas") else []
                retrieved_dists = results["distances"][0] if results.get("distances") else []

                for i in range(len(retrieved_ids)):
                    chunk_id = retrieved_ids[i]
                    text = retrieved_docs[i] if i < len(retrieved_docs) else ""
                    meta = retrieved_metas[i] if i < len(retrieved_metas) else {}
                    dist = retrieved_dists[i] if i < len(retrieved_dists) else None

                    chunks.append({
                        "id": str(chunk_id),
                        "text": text,
                        "distance": round(float(dist), 4) if dist is not None else None,
                        "metadata": meta or {},
                    })
            return chunks

        except Exception as e:
            logger.warning(f"ChromaDB search query notice: {e}")
            return []

    def generate_answer(self, query: str, top_k: int = 5) -> Dict[str, Any]:
        """Executes RAG pipeline: vector search -> context formatting -> LLM response synthesis."""
        if not query or not query.strip():
            return {
                "answer": "Please provide a valid question.",
                "sources": [],
                "metadata": {"total_retrieved": 0, "top_k": top_k},
            }

        # 1. Vector similarity search
        sources = self.search_vector_store(query=query, top_k=top_k)

        # 2. Construct bounded context
        context_parts = []
        current_len = 0
        for src in sources:
            text_snippet = src.get("text", "")
            if current_len + len(text_snippet) > MAX_CONTEXT_LENGTH:
                break
            context_parts.append(text_snippet)
            current_len += len(text_snippet)

        context_str = "\n\n".join(context_parts) if context_parts else ""

        # 3. LLM answer generation
        answer = llm_service.generate_response(question=query.strip(), context=context_str)

        return {
            "answer": answer,
            "sources": sources,
            "metadata": {
                "total_retrieved": len(sources),
                "top_k": top_k,
                "context_length": len(context_str),
            },
        }

    def query(self, prompt: str):
        """Legacy compatibility wrapper for RAG query."""
        result = self.generate_answer(query=prompt)
        return result["answer"]

rag_pipeline = RAGPipeline()

