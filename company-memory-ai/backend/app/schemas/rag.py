from typing import Optional, List, Dict, Any
from pydantic import BaseModel, Field, model_validator

class ChatRequest(BaseModel):
    prompt: Optional[str] = Field(None, description="User prompt or question")
    query: Optional[str] = Field(None, description="Alternative prompt alias")

    @model_validator(mode="before")
    @classmethod
    def check_prompt_or_query(cls, values: Any) -> Any:
        if isinstance(values, dict):
            prompt = values.get("prompt") or values.get("query")
            if not prompt or not str(prompt).strip():
                raise ValueError("Either 'prompt' or 'query' must be provided and non-empty.")
            values["prompt"] = str(prompt).strip()
        return values

class SourceItem(BaseModel):
    id: str = Field(..., description="Document or chunk ID")
    text: str = Field(..., description="Retrieved chunk text content")
    distance: Optional[float] = Field(None, description="Similarity or distance score")
    metadata: Dict[str, Any] = Field(default_factory=dict, description="Metadata associated with chunk")

class ChatResponse(BaseModel):
    message: str = "Success"
    response: str = Field(..., description="LLM generated answer based on company memory")
    sources: List[SourceItem] = Field(default_factory=list, description="Retrieved source chunks used")
    metadata: Dict[str, Any] = Field(default_factory=dict, description="Query processing metadata")

class SearchResult(BaseModel):
    id: str = Field(..., description="Chunk ID")
    text: str = Field(..., description="Chunk text content")
    distance: Optional[float] = Field(None, description="Vector similarity distance")
    metadata: Dict[str, Any] = Field(default_factory=dict, description="Associated metadata")

class SearchResponse(BaseModel):
    message: str = "Success"
    query: str = Field(..., description="Original search query")
    results: List[SearchResult] = Field(default_factory=list, description="List of search results")
    total: int = Field(0, description="Total number of results returned")
