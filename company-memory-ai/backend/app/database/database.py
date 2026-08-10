import os
from typing import Generator
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base
from neo4j import GraphDatabase, Driver
import chromadb
from chromadb.api import ClientAPI

from app.core.config import settings
from app.database.config import POSTGRES_CONFIG, NEO4J_CONFIG, CHROMA_CONFIG

# ------------------------------------------------------------------------------
# 1. PostgreSQL (SQLAlchemy Engine, Session, Base & Dependency)
# ------------------------------------------------------------------------------
engine = create_engine(
    POSTGRES_CONFIG["url"],
    pool_pre_ping=POSTGRES_CONFIG["pool_pre_ping"],
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

def get_db() -> Generator:
    """FastAPI database session dependency for PostgreSQL."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# ------------------------------------------------------------------------------
# 2. Neo4j (Driver initialization & cleanup)
# ------------------------------------------------------------------------------
_neo4j_driver: Driver | None = None

def get_neo4j_driver() -> Driver:
    """Retrieves or initializes the singleton Neo4j driver."""
    global _neo4j_driver
    if _neo4j_driver is None:
        _neo4j_driver = GraphDatabase.driver(
            NEO4J_CONFIG["uri"],
            auth=NEO4J_CONFIG["auth"],
            connection_timeout=3,  # Fail fast when Neo4j is unavailable
            max_transaction_retry_time=2,
        )
    return _neo4j_driver

def close_neo4j_driver() -> None:
    """Closes the active Neo4j driver connection."""
    global _neo4j_driver
    if _neo4j_driver is not None:
        _neo4j_driver.close()
        _neo4j_driver = None


# ------------------------------------------------------------------------------
# 3. ChromaDB (Client initialization)
# ------------------------------------------------------------------------------
_chroma_client: ClientAPI | None = None

def get_chroma_client() -> ClientAPI:
    """Retrieves or initializes the singleton ChromaDB persistent client."""
    global _chroma_client
    if _chroma_client is None:
        os.makedirs(CHROMA_CONFIG["path"], exist_ok=True)
        _chroma_client = chromadb.PersistentClient(path=CHROMA_CONFIG["path"])
    return _chroma_client

