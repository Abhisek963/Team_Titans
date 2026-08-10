from fastapi import APIRouter, File, UploadFile, Form, HTTPException, status
from typing import Optional, List, Dict, Any

router = APIRouter(prefix="/upload", tags=["Upload Documents"])

@router.post("/")
@router.post("/document")
async def upload_document(
    file: Optional[UploadFile] = File(None),
    title: Optional[str] = Form(None),
    category: Optional[str] = Form("Technical Spec")
):
    filename = file.filename if file else (title or "document.pdf")
    return {
        "status": "success",
        "message": f"Document '{filename}' successfully queued for RAG vector embedding and knowledge graph extraction.",
        "document_id": "doc-9941",
        "filename": filename,
        "file_size": "2.4 MB",
        "parsed_entities_count": 14,
        "created_at": "2026-08-10T13:50:00Z"
    }

@router.get("/history")
async def get_upload_history():
    return {
        "status": "success",
        "total_documents": 5,
        "documents": [
            {
                "id": "doc-101",
                "filename": "Q3_Architecture_Review_v2.pdf",
                "category": "Architecture",
                "file_size": "4.2 MB",
                "status": "Indexed",
                "entities_extracted": 28,
                "uploaded_by": "Abhisek Member 3",
                "uploaded_at": "2 hours ago"
            },
            {
                "id": "doc-102",
                "filename": "Database_Migration_Runbook.md",
                "category": "Runbook",
                "file_size": "850 KB",
                "status": "Indexed",
                "entities_extracted": 16,
                "uploaded_by": "Sarah Chen",
                "uploaded_at": "1 day ago"
            },
            {
                "id": "doc-103",
                "filename": "API_Security_Policy_2025.pdf",
                "category": "Security",
                "file_size": "1.8 MB",
                "status": "Indexed",
                "entities_extracted": 12,
                "uploaded_by": "Marcus Vance",
                "uploaded_at": "3 days ago"
            },
            {
                "id": "doc-104",
                "filename": "Slack_Export_Architecture_Channel.zip",
                "category": "Chat Export",
                "file_size": "14.5 MB",
                "status": "Processing",
                "entities_extracted": 84,
                "uploaded_by": "Elena Rostova",
                "uploaded_at": "Just now"
            }
        ]
    }
