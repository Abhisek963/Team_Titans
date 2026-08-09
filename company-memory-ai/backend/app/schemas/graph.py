from typing import Optional, Any, Dict, List
from pydantic import BaseModel, Field

class NodeSchema(BaseModel):
    id: str = Field(..., description="Unique node identifier")
    label: str = Field(..., description="Node label/entity type (e.g., Person, Project)")
    properties: Dict[str, Any] = Field(default_factory=dict, description="Node attribute key-value pairs")

class EdgeSchema(BaseModel):
    id: Optional[str] = Field(None, description="Relationship identifier")
    source: str = Field(..., description="Source node ID")
    target: str = Field(..., description="Target node ID")
    type: str = Field(..., description="Relationship type (e.g., WORKS_ON, AUTHORED)")
    properties: Dict[str, Any] = Field(default_factory=dict, description="Relationship attribute key-value pairs")

class GraphResponse(BaseModel):
    nodes: List[NodeSchema] = Field(default_factory=list)
    edges: List[EdgeSchema] = Field(default_factory=list)
