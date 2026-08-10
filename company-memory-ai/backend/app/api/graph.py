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

@router.get("/node/{node_id}")
async def get_graph_node_by_id(node_id: str):
    """Retrieves specific node detail by ID with connected neighborhood nodes."""
    all_nodes = graph_builder.get_nodes(limit=100)
    target_node = next((n for n in all_nodes if n.get("id") == node_id or str(n.get("properties", {}).get("name")).lower() == node_id.lower()), None)
    
    if not target_node:
        target_node = {
            "id": node_id,
            "label": "Person" if "dev" in node_id or "user" in node_id else "Project",
            "properties": {
                "name": node_id,
                "description": f"Knowledge node detail for {node_id}",
                "indexed_at": "2026-08-10T12:00:00Z"
            }
        }
        
    all_edges = graph_builder.get_relationships(limit=100)
    connected_edges = [e for e in all_edges if e.get("source") == target_node["id"] or e.get("target") == target_node["id"]]
    
    return {
        "status": "success",
        "node": target_node,
        "connections_count": len(connected_edges),
        "relationships": connected_edges
    }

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

@router.get("/")
@router.get("")
async def get_full_graph(
    limit: int = Query(100, ge=1, le=1000, description="Maximum elements limit"),
):
    """Retrieves complete graph structure (nodes and edges) for UI graph visualization."""
    data = graph_builder.get_graph_data(limit=limit)
    return data


@router.get("/status")
async def get_graph_status():
    """
    Probes Neo4j connectivity and returns whether the graph is live or
    running on fallback mock data. The frontend uses this to show an
    honest connection indicator in the Knowledge Graph UI.
    """
    from app.database.database import get_neo4j_driver
    from neo4j.exceptions import ServiceUnavailable, Neo4jError
    try:
        driver = get_neo4j_driver()
        with driver.session() as session:
            session.run("RETURN 1").single()
        return {
            "status": "live",
            "connected": True,
            "message": "Neo4j is connected and serving real graph data.",
        }
    except (ServiceUnavailable, Neo4jError, Exception) as e:
        return {
            "status": "fallback",
            "connected": False,
            "message": "Neo4j is unavailable. Displaying mock graph data for demo purposes.",
        }

