from fastapi import APIRouter

router = APIRouter(prefix="/users", tags=["Users"])

@router.get("/me")
async def get_current_user_info():
    return {"message": "Current user placeholder endpoint", "user": {"id": "1", "name": "Placeholder User"}}
