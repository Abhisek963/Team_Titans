import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from main import app
from app.database.database import Base, get_db

# Setup isolated in-memory SQLite database for testing
SQLALCHEMY_DATABASE_URL = "sqlite:///:memory:"

test_engine = create_engine(
    SQLALCHEMY_DATABASE_URL,
    connect_args={"check_same_thread": False},
    poolclass=StaticPool,
)
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=test_engine)

def override_get_db():
    db = TestingSessionLocal()
    try:
        yield db
    finally:
        db.close()

# Apply test database dependency override
app.dependency_overrides[get_db] = override_get_db

client = TestClient(app)

@pytest.fixture(autouse=True)
def setup_test_db():
    """Creates fresh database tables before each test case."""
    Base.metadata.create_all(bind=test_engine)
    yield
    Base.metadata.drop_all(bind=test_engine)


def test_successful_registration():
    """Verify successful user registration returns 201 Created and safe user object."""
    response = client.post(
        "/api/auth/register",
        json={
            "name": "Jane Doe",
            "email": "jane@company.com",
            "password": "securepassword123",
        },
    )
    assert response.status_code == 201
    data = response.json()
    assert data["name"] == "Jane Doe"
    assert data["email"] == "jane@company.com"
    assert "id" in data
    assert "password" not in data
    assert "hashed_password" not in data


def test_duplicate_email_registration():
    """Verify registering with an existing email returns 400 Bad Request."""
    user_payload = {
        "name": "First User",
        "email": "duplicate@company.com",
        "password": "password123",
    }
    first_res = client.post("/api/auth/register", json=user_payload)
    assert first_res.status_code == 201

    second_res = client.post("/api/auth/register", json=user_payload)
    assert second_res.status_code == 400
    assert second_res.json()["detail"] == "Email already registered"


def test_successful_login():
    """Verify valid credentials return a JWT access token."""
    client.post(
        "/api/auth/register",
        json={
            "name": "Login User",
            "email": "login@company.com",
            "password": "correctpassword",
        },
    )

    login_res = client.post(
        "/api/auth/login",
        json={
            "email": "login@company.com",
            "password": "correctpassword",
        },
    )
    assert login_res.status_code == 200
    data = login_res.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"


def test_invalid_password_login():
    """Verify wrong password returns 401 Unauthorized."""
    client.post(
        "/api/auth/register",
        json={
            "name": "Auth User",
            "email": "auth@company.com",
            "password": "realpassword",
        },
    )

    login_res = client.post(
        "/api/auth/login",
        json={
            "email": "auth@company.com",
            "password": "wrongpassword",
        },
    )
    assert login_res.status_code == 401
    assert login_res.json()["detail"] == "Invalid email or password"


def test_protected_endpoint_without_token():
    """Verify GET /api/users/me without token returns 401 Unauthorized."""
    response = client.get("/api/users/me")
    assert response.status_code == 401


def test_protected_endpoint_with_invalid_token():
    """Verify GET /api/users/me with malformed/invalid token returns 401 Unauthorized."""
    headers = {"Authorization": "Bearer invalid.jwt.token"}
    response = client.get("/api/users/me", headers=headers)
    assert response.status_code == 401


def test_protected_endpoint_with_valid_token():
    """Verify GET /api/users/me with valid Bearer token returns authenticated profile."""
    reg_res = client.post(
        "/api/auth/register",
        json={
            "name": "Valid User",
            "email": "valid@company.com",
            "password": "mypassword123",
        },
    )
    assert reg_res.status_code == 201

    login_res = client.post(
        "/api/auth/login",
        json={
            "email": "valid@company.com",
            "password": "mypassword123",
        },
    )
    token = login_res.json()["access_token"]

    headers = {"Authorization": f"Bearer {token}"}
    me_res = client.get("/api/users/me", headers=headers)
    assert me_res.status_code == 200
    user_data = me_res.json()
    assert user_data["name"] == "Valid User"
    assert user_data["email"] == "valid@company.com"
    assert "hashed_password" not in user_data
