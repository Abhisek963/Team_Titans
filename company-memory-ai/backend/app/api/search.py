from fastapi import APIRouter

router = APIRouter(prefix="/search", tags=["Search"])

@router.get("/")
async def search_memory(q: str = ""):
    return {"message": "Memory search placeholder endpoint", "query": q, "results": []}
