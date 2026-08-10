import os
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    PROJECT_NAME: str = "Company Memory Recovery API"
    VERSION: str = "0.1.0"
    API_V1_STR: str = "/api/v1"

    # API Keys Placeholder
    OPENAI_API_KEY: str = ""
    GEMINI_API_KEY: str = ""

    # Database Placeholders
    DATABASE_URL: str = "postgresql://user:password@localhost:5432/company_memory"
    NEO4J_URI: str = "bolt://localhost:7687"
    NEO4J_USERNAME: str = "neo4j"
    NEO4J_PASSWORD: str = "password_here"
    CHROMA_PATH: str = "./data/chromadb"

    # Security
    SECRET_KEY: str = "default_secret_key_change_in_production"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30

    # External Integrations
    GITHUB_TOKEN: str = ""
    SLACK_TOKEN: str = ""
    EMAIL_SERVER: str = ""
    EMAIL_USER: str = ""
    EMAIL_PASS: str = ""

    class Config:
        env_file = ".env"
        case_sensitive = True

settings = Settings()
