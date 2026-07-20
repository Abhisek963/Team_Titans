from fastapi import APIRouter

router = APIRouter(prefix="/slack", tags=["Slack"])

@router.get("/sync")
async def sync_slack():
    return {"message": "Slack message sync placeholder endpoint"}
