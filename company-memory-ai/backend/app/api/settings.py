from fastapi import APIRouter, HTTPException, status
from pydantic import BaseModel
from typing import Optional, Dict, Any

router = APIRouter(prefix="/settings", tags=["Settings"])

class SettingsUpdateModel(BaseModel):
    llm_provider: Optional[str] = "gemini"
    gemini_api_key: Optional[str] = None
    openai_api_key: Optional[str] = None
    neo4j_uri: Optional[str] = "bolt://localhost:7687"
    postgres_uri: Optional[str] = "postgresql://user:pass@localhost:5432/memory_db"
    retention_days: Optional[int] = 365
    auto_sync: Optional[bool] = True

current_app_settings = {
    "llm_provider": "gemini",
    "model_name": "gemini-1.5-pro",
    "neo4j_uri": "bolt://localhost:7687",
    "postgres_uri": "postgresql://postgres:postgres@localhost:5432/company_memory",
    "chroma_db_path": "./chroma_db",
    "retention_days": 365,
    "auto_sync": True,
    "version": "1.0.0"
}

@router.get("/")
@router.get("")
async def get_settings():
    return {
        "status": "success",
        "settings": current_app_settings
    }

@router.put("/")
@router.put("")
async def update_settings(update_data: SettingsUpdateModel):
    data_dict = update_data.model_dump(exclude_unset=True)
    current_app_settings.update(data_dict)
    return {
        "status": "success",
        "message": "Application settings updated successfully.",
        "settings": current_app_settings
    }
