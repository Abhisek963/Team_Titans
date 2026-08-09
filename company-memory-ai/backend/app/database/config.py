# Database configuration settings module

from app.core.config import settings

POSTGRES_CONFIG = {
    "url": settings.DATABASE_URL,
    "pool_pre_ping": True,
}

NEO4J_CONFIG = {
    "uri": settings.NEO4J_URI,
    "auth": (settings.NEO4J_USERNAME, settings.NEO4J_PASSWORD),
}

CHROMA_CONFIG = {
    "path": settings.CHROMA_PATH,
}

