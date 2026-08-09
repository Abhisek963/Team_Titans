from fastapi import APIRouter, Query, HTTPException, status

from app.rag.pipeline import rag_pipeline
from app.schemas.rag import SearchResponse

router = APIRouter(prefix="/search", tags=["Search"])

@router.get("/", response_model=SearchResponse)
async def search_memory(
    q: str = Query(..., min_length=1, description="Search query string"),
    limit: int = Query(5, ge=1, le=100, description="Maximum number of search results to return"),
):
    """Executes semantic vector similarity search against ChromaDB memory store."""
    query_str = q.strip()
    if not query_str:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Query parameter 'q' must not be empty.",
        )

    try:
        results = rag_pipeline.search_vector_store(query=query_str, top_k=limit)
        return SearchResponse(
            message="Success",
            query=query_str,
            results=results,
            total=len(results),
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"An error occurred while searching memory: {str(e)}",
        )

