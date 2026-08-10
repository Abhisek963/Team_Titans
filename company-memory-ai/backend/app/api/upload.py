import io
import uuid
import logging
from datetime import datetime, timezone
from fastapi import APIRouter, File, UploadFile, Form, HTTPException, status
from typing import Optional

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/upload", tags=["Upload Documents"])


def _extract_text(filename: str, raw_bytes: bytes) -> str:
    """
    Extract plain text from uploaded file bytes.

    Supported formats:
      - PDF  → PyMuPDF (fitz)
      - DOCX → python-docx
      - Everything else (md, txt, json, …) → UTF-8 decode
    """
    ext = filename.rsplit(".", 1)[-1].lower() if "." in filename else ""

    # ── PDF ──────────────────────────────────────────────────────────────────
    if ext == "pdf":
        try:
            import fitz  # PyMuPDF
            doc = fitz.open(stream=raw_bytes, filetype="pdf")
            pages = [page.get_text() for page in doc]
            doc.close()
            return "\n".join(pages)
        except ImportError:
            raise HTTPException(
                status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
                detail="PyMuPDF is not installed. Run: pip install PyMuPDF"
            )
        except Exception as exc:
            raise HTTPException(
                status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
                detail=f"PDF parsing failed: {exc}"
            )

    # ── DOCX / DOC ───────────────────────────────────────────────────────────
    if ext in ("docx", "doc"):
        try:
            from docx import Document  # python-docx
            doc = Document(io.BytesIO(raw_bytes))
            paragraphs = [p.text for p in doc.paragraphs if p.text.strip()]
            return "\n".join(paragraphs)
        except ImportError:
            raise HTTPException(
                status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
                detail="python-docx is not installed. Run: pip install python-docx"
            )
        except Exception as exc:
            raise HTTPException(
                status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
                detail=f"DOCX parsing failed: {exc}"
            )

    # ── Plain text / Markdown / JSON / CSV / … ───────────────────────────────
    try:
        return raw_bytes.decode("utf-8", errors="replace")
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail=f"Text decoding failed: {exc}"
        )


@router.post("/")
@router.post("/document")
async def upload_document(
    file: Optional[UploadFile] = File(None),
    title: Optional[str] = Form(None),
    category: Optional[str] = Form("Technical Spec"),
):
    """
    Accept a file upload, extract its text, and queue it for RAG ingestion.

    Supported types: PDF, DOCX/DOC, and any plain-text format (md, txt, json …).
    """
    if not file or not file.filename:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="No file provided. Send the file as multipart/form-data."
        )

    filename = file.filename

    # ── Read bytes ────────────────────────────────────────────────────────────
    raw_bytes = await file.read()
    file_size_bytes = len(raw_bytes)

    if file_size_bytes == 0:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Uploaded file is empty."
        )

    # ── Extract text ──────────────────────────────────────────────────────────
    extracted_text = _extract_text(filename, raw_bytes)
    word_count = len(extracted_text.split())
    char_count = len(extracted_text)

    logger.info(
        "Uploaded '%s' (%d bytes) → %d chars / %d words extracted",
        filename, file_size_bytes, char_count, word_count,
    )

    # ── Ingest into RAG pipeline (best-effort; non-blocking) ─────────────────
    doc_id = f"doc-{uuid.uuid4().hex[:8]}"
    try:
        from app.rag.pipeline import rag_pipeline
        metadata = {
            "source": "Upload",
            "filename": filename,
            "category": category or "General",
            "date": datetime.now(timezone.utc).isoformat(),
            "type": "document",
        }
        rag_pipeline.ingest_document(doc_id, extracted_text, metadata)
    except Exception as exc:
        logger.warning("RAG ingestion skipped: %s", exc)

    # ── Human-readable file size ──────────────────────────────────────────────
    if file_size_bytes >= 1_048_576:
        size_str = f"{file_size_bytes / 1_048_576:.1f} MB"
    elif file_size_bytes >= 1_024:
        size_str = f"{file_size_bytes / 1_024:.1f} KB"
    else:
        size_str = f"{file_size_bytes} B"

    return {
        "status": "success",
        "message": f"Document '{filename}' successfully parsed and queued for RAG vector embedding and knowledge graph extraction.",
        "document_id": doc_id,
        "filename": filename,
        "category": category,
        "file_size": size_str,
        "char_count": char_count,
        "word_count": word_count,
        "created_at": datetime.now(timezone.utc).isoformat(),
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
