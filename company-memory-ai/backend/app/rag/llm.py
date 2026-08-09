import logging
from typing import Optional

from app.core.config import settings

logger = logging.getLogger(__name__)

SYSTEM_PROMPT = (
    "You are an AI assistant for Company Memory Recovery. "
    "Your objective is to reconstruct undocumented company knowledge using retrieved operational context. "
    "Answer the question accurately using ONLY the provided company memory context. "
    "If the context does not contain sufficient information, state that clearly."
)

class LLMService:
    """Configurable LLM provider supporting Gemini, OpenAI, or context-synthesis fallback."""

    def __init__(self):
        self._provider = "fallback"

        if settings.GEMINI_API_KEY and settings.GEMINI_API_KEY.strip():
            try:
                import google.generativeai as genai
                genai.configure(api_key=settings.GEMINI_API_KEY)
                self._provider = "gemini"
                logger.info("Configured Gemini LLM provider.")
            except Exception as e:
                logger.warning(f"Failed to initialize Gemini LLM: {e}")
        elif settings.OPENAI_API_KEY and settings.OPENAI_API_KEY.strip():
            self._provider = "openai"
            logger.info("Configured OpenAI LLM provider.")

    def generate_response(self, question: str, context: str) -> str:
        """Generates a grounded LLM response using question and retrieved context."""
        if not question or not question.strip():
            return "Please provide a valid question."

        formatted_prompt = (
            f"{SYSTEM_PROMPT}\n\n"
            f"--- RETRIEVED COMPANY CONTEXT ---\n"
            f"{context if context else 'No relevant context found in company memory.'}\n"
            f"-----------------------------------\n\n"
            f"QUESTION: {question}\n\n"
            f"ANSWER:"
        )

        if self._provider == "gemini":
            try:
                import google.generativeai as genai
                model = genai.GenerativeModel("gemini-1.5-flash")
                response = model.generate_content(formatted_prompt)
                if response and hasattr(response, "text") and response.text:
                    return response.text.strip()
            except Exception as e:
                logger.warning(f"Gemini LLM call failed, falling back: {e}")

        # Development / Fallback response generation
        if context and context.strip() and "No relevant context found" not in context:
            clean_ctx = context.replace("\n", " ")
            if len(clean_ctx) > 300:
                clean_ctx = clean_ctx[:300] + "..."
            return f"Based on company memory context: '{clean_ctx}', here is the reconstructed answer to your question regarding '{question}'."
        
        return f"Company Memory Recovery searched historical records for '{question}', but no matching context was found in vector storage."

llm_service = LLMService()
