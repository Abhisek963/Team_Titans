from fastapi import APIRouter

router = APIRouter(prefix="/github", tags=["GitHub"])

@router.get("/sync")
async def sync_github():
    return {"message": "GitHub repository sync placeholder endpoint"}
