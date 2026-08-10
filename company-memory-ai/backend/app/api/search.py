from fastapi import APIRouter, Query, Body
from typing import Optional, List, Dict, Any
from pydantic import BaseModel, Field

router = APIRouter(prefix="/search", tags=["Search"])

class SearchRequest(BaseModel):
    q: Optional[str] = Field(default="", description="Search query term")
    query: Optional[str] = Field(default=None, description="Alias for search query term")
    category: Optional[str] = Field(default="all", description="Category filter: all, commits, slack, docs, emails")

def perform_search(q: str, category: Optional[str]) -> Dict[str, Any]:
    query_str = q.strip().lower()
    
    mock_results = [
        {
            "id": "res-1",
            "type": "commit",
            "source": "GitHub",
            "title": "refactor(auth): Implement RS256 JWT validation",
            "author": "Sarah Chen",
            "snippet": "Replaced legacy session cookie strategy with JWT bearer tokens. Improved cross-domain auth support.",
            "timestamp": "2 days ago",
            "relevance": 0.98
        },
        {
            "id": "res-2",
            "type": "slack",
            "source": "Slack #architecture",
            "title": "Memcached vs Redis Session Storage Tradeoffs",
            "author": "Marcus Vance",
            "snippet": "We decided on Memcached for transient session cache to eliminate Redis snapshot CPU spikes during high traffic.",
            "timestamp": "1 week ago",
            "relevance": 0.92
        },
        {
            "id": "res-3",
            "type": "doc",
            "source": "PDF Document",
            "title": "Q3 Infrastructure Knowledge Graph Recovery Spec",
            "author": "Abhisek Member 3",
            "snippet": "Automatic Neo4j Cypher query generation connects developer author attributes with historic commit diffs.",
            "timestamp": "3 days ago",
            "relevance": 0.89
        },
        {
            "id": "res-4",
            "type": "email",
            "source": "Email Archive",
            "title": "PostgreSQL Schema v4 Migration Retrospective",
            "author": "Elena Rostova",
            "snippet": "Zero-downtime migration completed using dual-write table pattern and shadow read validation.",
            "timestamp": "2 weeks ago",
            "relevance": 0.84
        }
    ]
    
    if query_str:
        filtered = [r for r in mock_results if query_str in r["title"].lower() or query_str in r["snippet"].lower() or query_str in r["author"].lower()]
        results = filtered if filtered else mock_results
    else:
        results = mock_results

    if category and category != "all":
        results = [r for r in results if r["type"] == category or category in r["source"].lower()]

    return {
        "status": "success",
        "query": q,
        "category": category,
        "total": len(results),
        "results": results
    }

@router.get("/")
@router.get("")
async def search_memory_get(
    q: str = Query("", description="Search query term"),
    category: Optional[str] = Query("all", description="Category filter: all, commits, slack, docs, emails")
):
    return perform_search(q=q, category=category)

@router.post("/")
@router.post("")
async def search_memory_post(
    req: Optional[SearchRequest] = Body(None),
    q: Optional[str] = Query(None),
    category: Optional[str] = Query(None)
):
    query_text = (req.query or req.q) if req else ""
    if not query_text and q:
        query_text = q
    cat = (req.category if req and req.category != "all" else None) or category or "all"
    return perform_search(q=query_text or "", category=cat)

