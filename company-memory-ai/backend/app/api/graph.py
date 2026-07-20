from fastapi import APIRouter

router = APIRouter(prefix="/graph", tags=["Knowledge Graph"])

@router.get("/nodes")
async def get_graph_nodes():
    return {"message": "Knowledge Graph nodes placeholder endpoint", "nodes": []}
