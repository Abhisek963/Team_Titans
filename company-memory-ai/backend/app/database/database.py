# Database connection placeholders (PostgreSQL, Neo4j, ChromaDB)
# Do NOT connect databases yet.

def get_db():
    """PostgreSQL session dependency placeholder"""
    # Yield database session placeholder
    try:
        yield "db_session_placeholder"
    finally:
        pass

def get_neo4j_driver():
    """Neo4j driver placeholder"""
    return "neo4j_driver_placeholder"

def get_chroma_client():
    """ChromaDB client placeholder"""
    return "chroma_client_placeholder"
