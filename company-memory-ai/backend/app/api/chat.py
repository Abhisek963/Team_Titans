from fastapi import APIRouter

router = APIRouter(prefix="/chat", tags=["Chat"])

@router.post("/")
async def chat_query():
    return {
        "message": "AI Memory Chat placeholder endpoint",
        "response": "This is a placeholder response from Company Memory AI."
    }
