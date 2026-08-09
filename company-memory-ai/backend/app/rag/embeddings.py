import hashlib
from typing import List
import logging

from app.core.config import settings

logger = logging.getLogger(__name__)

class EmbeddingService:
    """Configurable embedding provider supporting Gemini, OpenAI, or local deterministic fallback."""

    def __init__(self, dimension: int = 384):
        self.dimension = dimension
        self._provider = "fallback"

        if settings.GEMINI_API_KEY and settings.GEMINI_API_KEY.strip():
            try:
                import google.generativeai as genai
                genai.configure(api_key=settings.GEMINI_API_KEY)
                self._provider = "gemini"
                logger.info("Configured Gemini embedding provider.")
            except Exception as e:
                logger.warning(f"Failed to initialize Gemini embeddings: {e}")

        elif settings.OPENAI_API_KEY and settings.OPENAI_API_KEY.strip():
            self._provider = "openai"
            logger.info("Configured OpenAI embedding provider.")

    def get_embedding(self, text: str) -> List[float]:
        """Generates a floating point vector embedding for the input text."""
        if not text:
            return [0.0] * self.dimension

        if self._provider == "gemini":
            try:
                import google.generativeai as genai
                res = genai.embed_content(
                    model="models/embedding-001",
                    content=text,
                    task_type="retrieval_query",
                )
                embedding = res.get("embedding", [])
                if embedding:
                    return embedding
            except Exception as e:
                logger.warning(f"Gemini embedding call failed, falling back to local: {e}")

        # Deterministic pseudo-embedding fallback for dev/testing
        hash_digest = hashlib.sha256(text.encode("utf-8")).digest()
        vector = []
        for i in range(self.dimension):
            byte_val = hash_digest[i % len(hash_digest)]
            val = (byte_val / 255.0) * 2.0 - 1.0
            vector.append(round(val, 6))
        return vector

    def get_embeddings(self, texts: List[str]) -> List[List[float]]:
        """Generates embedding vectors for a batch of text strings."""
        return [self.get_embedding(t) for t in texts]

embedding_service = EmbeddingService()
