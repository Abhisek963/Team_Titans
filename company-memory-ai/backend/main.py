import sys
from pathlib import Path
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# Ensure app directory is on path for relative imports
sys.path.append(str(Path(__file__).resolve().parent))

from contextlib import asynccontextmanager
from app.core.config import settings
from app.database.database import Base, engine, close_neo4j_driver
import app.models  # Registers ORM models with Base.metadata

from app.api import (
    auth,
    dashboard,
    upload,
    chat,
    github,
    slack,
    email,
    graph,
    search,
    settings as app_settings,
    users,
    projects,
)

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Initialize database tables if connected
    try:
        if engine:
            Base.metadata.create_all(bind=engine)
    except Exception as e:
        print(f"Startup DB initialization notice: {e}")
    yield
    try:
        close_neo4j_driver()
    except Exception:
        pass

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    openapi_url=f"{settings.API_V1_STR}/openapi.json",
    lifespan=lifespan,
)

# CORS middleware for local development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Root welcome & API status endpoint
@app.get("/", tags=["Root"])
async def root():
    return {
        "status": "online",
        "title": settings.PROJECT_NAME,
        "version": settings.VERSION,
        "frontend_url": "http://localhost:5173",
        "documentation_url": "http://localhost:8000/docs",
        "api_v1_base": "http://localhost:8000/api/v1"
    }

# Healthcheck endpoint
@app.get("/api/health", tags=["Health"])
@app.get("/api/v1/health", tags=["Health"])
async def health_check():
    return {"status": "healthy"}

# Include all feature routers under /api/v1 and /api
for prefix in [settings.API_V1_STR, "/api"]:
    app.include_router(auth.router, prefix=prefix)
    app.include_router(dashboard.router, prefix=prefix)
    app.include_router(upload.router, prefix=prefix)
    app.include_router(chat.router, prefix=prefix)
    app.include_router(github.router, prefix=prefix)
    app.include_router(slack.router, prefix=prefix)
    app.include_router(email.router, prefix=prefix)
    app.include_router(graph.router, prefix=prefix)
    app.include_router(search.router, prefix=prefix)
    app.include_router(app_settings.router, prefix=prefix)
    app.include_router(users.router, prefix=prefix)
    app.include_router(projects.router, prefix=prefix)


# Aliases for root endpoint mapping
@app.get(f"{settings.API_V1_STR}/activity", tags=["Dashboard & Feed"])
async def root_activity_alias():
    return await dashboard.get_activity_feed()

@app.get(f"{settings.API_V1_STR}/notifications", tags=["Dashboard & Feed"])
async def root_notifications_alias():
    return await dashboard.get_notifications()

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
