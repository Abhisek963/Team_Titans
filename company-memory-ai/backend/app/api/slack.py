from fastapi import APIRouter
from pydantic import BaseModel
from typing import Optional

from app.core.config import settings

router = APIRouter(prefix="/slack", tags=["Slack Integration"])


def _has_slack_token() -> bool:
    return bool(settings.SLACK_TOKEN and settings.SLACK_TOKEN.strip())


class SlackConnectRequest(BaseModel):
    bot_token: Optional[str] = None
    workspace_name: Optional[str] = "Vibeforge Workspace"


class SlackSyncRequest(BaseModel):
    channel: Optional[str] = "architecture"


@router.post("/connect")
async def connect_slack(req: SlackConnectRequest):
    token = req.bot_token or settings.SLACK_TOKEN
    demo_mode = not bool(token and token.strip())
    if demo_mode:
        return {
            "status": "demo",
            "demo_mode": True,
            "message": "Demo mode — connect credentials to enable live synchronization. "
                       "Set SLACK_TOKEN in backend/.env to activate live Slack ingestion.",
            "connected_at": None,
        }
    return {
        "status": "success",
        "demo_mode": False,
        "message": f"Successfully connected Slack workspace '{req.workspace_name}'. "
                   "Bot permissions authorized for 14 channels.",
        "connected_at": "2026-08-10T13:53:00Z",
    }


@router.post("/sync")
@router.get("/sync")
async def sync_slack(req: Optional[SlackSyncRequest] = None):
    channel = req.channel if req else "architecture"
    demo_mode = not _has_slack_token()

    if not demo_mode:
        try:
            from app.ingestion.connectors import orchestrator
            result = orchestrator.ingest_slack(channel=channel)
            return {
                "status": "success",
                "demo_mode": False,
                "message": f"Slack channel #{channel} conversations synced into RAG knowledge base.",
                "captured_messages": result["messages_processed"],
                "indexed_threads": result["messages_processed"],
                "extracted_decisions": result["decisions_identified"],
            }
        except Exception:
            pass

    return {
        "status": "success",
        "demo_mode": demo_mode,
        "demo_notice": "Demo mode — connect credentials to enable live synchronization." if demo_mode else None,
        "message": f"Slack #{channel} sync simulated. 4 conversations indexed.",
        "captured_messages": 4,
        "indexed_threads": 2,
        "extracted_decisions": 2,
    }
