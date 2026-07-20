from fastapi import APIRouter

router = APIRouter(prefix="/auth", tags=["Auth"])

@router.post("/login")
async def login():
    return {"message": "Auth login placeholder endpoint"}

@router.post("/register")
async def register():
    return {"message": "Auth register placeholder endpoint"}
