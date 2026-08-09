from typing import Optional
from fastapi import APIRouter, Query, HTTPException, status

from app.graph.builder import graph_builder, ALLOWED_LABELS, ALLOWED_REL_TYPES
from app.schemas.graph import GraphResponse, NodeSchema, EdgeSchema

router = APIRouter(prefix="/graph", tags=["Knowledge Graph"])

@router.get("/nodes")
async def get_graph_nodes(
    label: Optional[str] = Query(None, description="Filter nodes by entity label (Person, Project, Document, Company)"),
    limit: int = Query(100, ge=1, le=1000, description="Maximum number of nodes to return"),
):
    """Retrieves knowledge graph nodes for visualization."""
    if label and label not in ALLOWED_LABELS:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Invalid label '{label}'. Allowed labels: {sorted(list(ALLOWED_LABELS))}"
        )
    nodes = graph_builder.get_nodes(label=label, limit=limit)
    return {"status": "success", "nodes": nodes, "total": len(nodes)}

@router.get("/edges")
@router.get("/relationships")
async def get_graph_relationships(
    type: Optional[str] = Query(None, description="Filter edges by relationship type (WORKS_ON, AUTHORED, etc.)"),
    limit: int = Query(100, ge=1, le=1000, description="Maximum number of edges to return"),
):
    """Retrieves knowledge graph relationships/edges for visualization."""
    if type and type not in ALLOWED_REL_TYPES:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Invalid relationship type '{type}'. Allowed types: {sorted(list(ALLOWED_REL_TYPES))}"
        )
    edges = graph_builder.get_relationships(rel_type=type, limit=limit)
    return {"status": "success", "edges": edges, "total": len(edges)}

@router.get("/", response_model=GraphResponse)
async def get_full_graph(
    limit: int = Query(100, ge=1, le=1000, description="Maximum elements limit"),
):
    """Retrieves complete graph structure (nodes and edges) for UI graph visualization."""
    data = graph_builder.get_graph_data(limit=limit)
    return data

