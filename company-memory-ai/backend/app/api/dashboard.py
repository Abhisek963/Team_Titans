from fastapi import APIRouter

router = APIRouter(prefix="/dashboard", tags=["Dashboard"])

@router.get("/")
async def get_dashboard_metrics():
    return {
        "message": "Dashboard metrics placeholder endpoint",
        "indexed_commits": 0,
        "captured_discussions": 0,
        "graph_nodes": 0
    }
