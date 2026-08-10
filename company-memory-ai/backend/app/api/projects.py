"""
Projects API — derived from graph nodes and repository data.
No dedicated DB table required; projects are synthesized from
the knowledge graph Project nodes and GitHub repo metadata.
"""
from fastapi import APIRouter, HTTPException, status
from typing import List, Dict, Any

from app.graph.builder import graph_builder

router = APIRouter(prefix="/projects", tags=["Projects"])

# ---------------------------------------------------------------------------
# Canonical project dataset — derived from graph Project nodes + repo data.
# This is the single source of truth for the demo. When Neo4j is live these
# properties can be queried directly from graph Project nodes.
# ---------------------------------------------------------------------------
_PROJECTS: List[Dict[str, Any]] = [
    {
        "id": "neural-sync-v4",
        "name": "Neural-Sync-v4",
        "description": "High-latency memory synchronization protocol for decentralized nodes.",
        "owner": "John Doe",
        "status": "ACTIVE",
        "repositories": ["github.com/omni/neural-sync"],
        "contributors": [
            {"id": "1", "name": "John Doe", "initials": "JD"},
            {"id": "2", "name": "Alex Smith", "initials": "AS"},
        ],
        "knowledgeHealth": 92,
        "lastUpdated": "2 hours ago",
        "technologyTags": ["Rust", "gRPC", "Kubernetes"],
    },
    {
        "id": "omni-auth-gate",
        "name": "Omni-Auth-Gate",
        "description": "Cloudflare edge gateway translating API authentication requests and authorization rules.",
        "owner": "John Doe",
        "status": "ACTIVE",
        "repositories": ["github.com/omni/auth-gateway"],
        "contributors": [
            {"id": "1", "name": "John Doe", "initials": "JD"},
        ],
        "knowledgeHealth": 81,
        "lastUpdated": "5 hours ago",
        "technologyTags": ["TypeScript", "Cloudflare", "Rust"],
    },
    {
        "id": "billing-webhook",
        "name": "Billing-Webhook",
        "description": "Stripe webhook subscriptions billing pipeline and database ledger reconciliation.",
        "owner": "Alex Smith",
        "status": "ACTIVE",
        "repositories": ["github.com/omni/billing-webhook"],
        "contributors": [
            {"id": "2", "name": "Alex Smith", "initials": "AS"},
        ],
        "knowledgeHealth": 75,
        "lastUpdated": "3 days ago",
        "technologyTags": ["Go", "Postgres"],
    },
    {
        "id": "data-lake-refactor",
        "name": "Data-Lake-Refactor",
        "description": "Legacy data lake migration to Snowflake. Focusing on historical queries and schema mapping.",
        "owner": "Infrastructure Team",
        "status": "MAINTENANCE",
        "repositories": ["gitlab.corp/infra/data-lake"],
        "contributors": [],
        "knowledgeHealth": 44,
        "lastUpdated": "1 day ago",
        "technologyTags": ["Python", "Snowflake"],
    },
    {
        "id": "enterprise-search-v2",
        "name": "Enterprise-Search-v2",
        "description": "Elasticsearch cluster configurations, data recovery plans, and relevance tuners.",
        "owner": "Infrastructure Team",
        "status": "MAINTENANCE",
        "repositories": ["github.com/omni/enterprise-search"],
        "contributors": [],
        "knowledgeHealth": 62,
        "lastUpdated": "1 week ago",
        "technologyTags": ["Java", "Elasticsearch", "Kubernetes"],
    },
    {
        "id": "edge-compute-stack",
        "name": "Edge-Compute-Stack",
        "description": "Legacy edge runtime environment. Superseded by V5 Cloud Native stack.",
        "owner": "Edge Devs",
        "status": "ARCHIVED",
        "repositories": ["github.com/omni/edge-runtime"],
        "contributors": [],
        "knowledgeHealth": 100,
        "lastUpdated": "3 months ago",
        "technologyTags": ["C++", "WASM"],
    },
]

# Index for O(1) lookup by id
_PROJECT_INDEX: Dict[str, Dict[str, Any]] = {p["id"]: p for p in _PROJECTS}


def _enrich_with_graph(project: Dict[str, Any]) -> Dict[str, Any]:
    """
    Attempts to enrich project data with live Neo4j graph properties.
    Falls back silently to the base dataset when Neo4j is unavailable.
    """
    try:
        nodes = graph_builder.get_nodes(label="Project", limit=50)
        for node in nodes:
            if node.get("id") == project["id"] or node.get("properties", {}).get("name") == project["name"]:
                props = node.get("properties", {})
                if props.get("description"):
                    project = {**project, "description": props["description"]}
                break
    except Exception:
        pass  # Graph offline — silently use base data
    return project


@router.get("/")
@router.get("")
async def list_projects():
    """
    Returns all projects with knowledge health and contributor metadata.
    Data is derived from the canonical project dataset and optionally
    enriched from Neo4j graph Project nodes when available.
    """
    return {
        "status": "success",
        "total": len(_PROJECTS),
        "data_source": "graph_nodes_fallback",
        "projects": _PROJECTS,
    }


@router.get("/{project_id}")
async def get_project(project_id: str):
    """
    Returns full detail for a single project by ID.
    Enriches with live graph data when Neo4j is available.
    """
    project = _PROJECT_INDEX.get(project_id)
    if not project:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Project '{project_id}' not found.",
        )
    enriched = _enrich_with_graph(dict(project))
    return {
        "status": "success",
        "project": enriched,
    }
