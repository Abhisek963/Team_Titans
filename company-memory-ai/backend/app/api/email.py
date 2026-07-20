from fastapi import APIRouter

router = APIRouter(prefix="/email", tags=["Email"])

@router.get("/sync")
async def sync_email():
    return {"message": "Email archives sync placeholder endpoint"}
