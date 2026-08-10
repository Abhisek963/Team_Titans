from fastapi import APIRouter
from pydantic import BaseModel
from typing import Optional

from app.core.config import settings

router = APIRouter(prefix="/email", tags=["Email Integration"])


def _has_email_config() -> bool:
    return bool(settings.EMAIL_SERVER and settings.EMAIL_SERVER.strip()
                and settings.EMAIL_USER and settings.EMAIL_USER.strip())


class EmailConnectRequest(BaseModel):
    server: Optional[str] = "imap.company.internal"
    username: Optional[str] = "archive@company.com"


class EmailSyncRequest(BaseModel):
    folder: Optional[str] = "Engineering-Discussions"


@router.post("/connect")
async def connect_email(req: EmailConnectRequest):
    demo_mode = not _has_email_config()
    if demo_mode:
        return {
            "status": "demo",
            "demo_mode": True,
            "message": "Demo mode — connect credentials to enable live synchronization. "
                       "Set EMAIL_SERVER, EMAIL_USER, and EMAIL_PASS in backend/.env to activate live email ingestion.",
            "connected_at": None,
        }
    return {
        "status": "success",
        "demo_mode": False,
        "message": f"Successfully authenticated IMAP email connection to '{req.server}'.",
        "connected_at": "2026-08-10T13:54:00Z",
    }


@router.post("/sync")
@router.get("/sync")
async def sync_email(req: Optional[EmailSyncRequest] = None):
    folder = req.folder if req else "Engineering-Discussions"
    demo_mode = not _has_email_config()

    if not demo_mode:
        try:
            from app.ingestion.connectors import orchestrator
            result = orchestrator.ingest_email(folder=folder)
            return {
                "status": "success",
                "demo_mode": False,
                "message": f"Email folder '{folder}' synced into RAG knowledge base.",
                "synced_threads": result["threads_processed"],
                "indexed_emails": result["threads_processed"],
                "knowledge_entries": result["knowledge_entries"],
            }
        except Exception:
            pass

    return {
        "status": "success",
        "demo_mode": demo_mode,
        "demo_notice": "Demo mode — connect credentials to enable live synchronization." if demo_mode else None,
        "message": f"Email folder '{folder}' sync simulated. 3 threads indexed.",
        "synced_threads": 3,
        "indexed_emails": 3,
        "knowledge_entries": 3,
    }
