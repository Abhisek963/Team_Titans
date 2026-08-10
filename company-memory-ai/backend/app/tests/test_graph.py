import pytest
from unittest.mock import MagicMock
from fastapi.testclient import TestClient

from main import app
from app.graph.builder import GraphBuilder, ALLOWED_LABELS, ALLOWED_REL_TYPES

client = TestClient(app)

def test_graph_service_initialization():
    """Verify GraphBuilder initializes properly."""
    builder = GraphBuilder()
    assert builder is not None

def test_create_node_unit():
    """Verify node creation formats query parameters correctly."""
    mock_driver = MagicMock()
    mock_session = MagicMock()
    mock_result = MagicMock()

    mock_record = MagicMock()
    mock_record.__getitem__.side_effect = lambda key: {"id": "p1", "name": "Alice"} if key == "n" else ["Person"]
    mock_result.single.return_value = mock_record
    mock_session.run.return_value = mock_result
    mock_driver.session.return_value.__enter__.return_value = mock_session

    builder = GraphBuilder(driver=mock_driver)
    node = builder.create_person("p1", "Alice", email="alice@company.com")

    assert node["id"] == "p1"
    assert node["label"] == "Person"
    assert node["properties"]["name"] == "Alice"
    assert mock_session.run.called

def test_create_relationship_unit():
    """Verify relationship creation executes parameterized Cypher query."""
    mock_driver = MagicMock()
    mock_session = MagicMock()
    mock_result = MagicMock()

    mock_record = {
        "source": "p1",
        "target": "proj1",
        "rel_type": "WORKS_ON",
        "props": {},
    }
    mock_result.single.return_value = mock_record
    mock_session.run.return_value = mock_result
    mock_driver.session.return_value.__enter__.return_value = mock_session

    builder = GraphBuilder(driver=mock_driver)
    rel = builder.create_works_on("p1", "proj1")

    assert rel["source"] == "p1"
    assert rel["target"] == "proj1"
    assert rel["type"] == "WORKS_ON"
    assert mock_session.run.called

def test_query_graph_nodes_unit():
    """Verify querying nodes returns structured list."""
    mock_driver = MagicMock()
    mock_session = MagicMock()

    mock_node = {"id": "proj1", "name": "Alpha"}
    mock_record = {"n": mock_node, "labels": ["Project"]}
    mock_session.run.return_value = [mock_record]
    mock_driver.session.return_value.__enter__.return_value = mock_session

    builder = GraphBuilder(driver=mock_driver)
    nodes = builder.get_nodes(label="Project")

    assert len(nodes) == 1
    assert nodes[0]["id"] == "proj1"
    assert nodes[0]["label"] == "Project"

def test_api_graph_endpoints():
    """Verify FastAPI graph endpoints respond with expected structure."""
    response_nodes = client.get("/api/graph/nodes")
    assert response_nodes.status_code == 200
    assert "nodes" in response_nodes.json()

    response_edges = client.get("/api/graph/edges")
    assert response_edges.status_code == 200
    assert "edges" in response_edges.json()

    response_full = client.get("/api/graph/")
    assert response_full.status_code == 200
    data = response_full.json()
    assert "nodes" in data
    assert "edges" in data

def test_invalid_label_rejection():
    """Verify invalid label or relationship type inputs raise ValueError."""
    builder = GraphBuilder()
    with pytest.raises(ValueError):
        builder.create_node("INVALID_LABEL", "node1", {})

    with pytest.raises(ValueError):
        builder.create_relationship("Person", "p1", "INVALID_REL", "Project", "p2")
