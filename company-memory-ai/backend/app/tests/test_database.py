import pytest
from sqlalchemy.engine import Engine
from sqlalchemy.orm import Session
from neo4j import Driver
from chromadb.api import ClientAPI

from app.database.database import (
    engine,
    Base,
    get_db,
    get_neo4j_driver,
    close_neo4j_driver,
    get_chroma_client,
)

def test_postgres_engine_and_base():
    """Verify PostgreSQL engine, Base, and session dependency initialization."""
    assert isinstance(engine, Engine)
    assert Base is not None

    # Test SessionLocal dependency generator structure
    db_gen = get_db()
    session = next(db_gen)
    assert isinstance(session, Session)
    
    # Clean up generator session
    try:
        next(db_gen)
    except StopIteration:
        pass


def test_neo4j_driver_initialization():
    """Verify Neo4j driver initializes correctly and can close cleanly."""
    driver = get_neo4j_driver()
    assert isinstance(driver, Driver)
    
    # Close driver cleanly
    close_neo4j_driver()


def test_chroma_client_initialization():
    """Verify ChromaDB persistent client initializes correctly."""
    client = get_chroma_client()
    assert isinstance(client, ClientAPI)
