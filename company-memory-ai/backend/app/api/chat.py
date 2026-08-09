from fastapi import APIRouter, HTTPException, status

from app.rag.pipeline import rag_pipeline
from app.schemas.rag import ChatRequest, ChatResponse

router = APIRouter(prefix="/chat", tags=["Chat"])

@router.post("/", response_model=ChatResponse)
async def chat_query(request: ChatRequest):
    """Executes AI RAG query using ChromaDB vector search and LLM response generation."""
    query_str = request.prompt
    if not query_str or not query_str.strip():
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="A non-empty prompt or query string is required.",
        )

    try:
        result = rag_pipeline.generate_answer(query=query_str)
        return ChatResponse(
            message="Success",
            response=result["answer"],
            sources=result["sources"],
            metadata=result.get("metadata", {}),
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"An error occurred while processing the RAG chat request: {str(e)}",
        )

