from typing import Optional, List, Dict, Any
import logging
from neo4j import Driver
from neo4j.exceptions import ServiceUnavailable, Neo4jError

from app.database.database import get_neo4j_driver

logger = logging.getLogger(__name__)

ALLOWED_LABELS = {"Person", "Project", "Document", "Company"}
ALLOWED_REL_TYPES = {"WORKS_ON", "AUTHORED", "HAS_DOCUMENT", "WORKS_AT", "BELONGS_TO"}

class GraphBuilder:
    """Knowledge Graph Service providing safe, parameterized Cypher graph operations."""

    def __init__(self, driver: Optional[Driver] = None):
        self._driver = driver

    def _get_driver(self) -> Driver:
        if self._driver:
            return self._driver
        return get_neo4j_driver()

    def create_node(self, label: str, node_id: str, properties: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
        """Creates or merges a graph node with parameterized properties."""
        if label not in ALLOWED_LABELS:
            raise ValueError(f"Invalid label '{label}'. Must be one of {ALLOWED_LABELS}")

        props = properties.copy() if properties else {}
        props["id"] = node_id

        query = f"""
        MERGE (n:{label} {{id: $node_id}})
        SET n += $props
        RETURN n, labels(n) AS labels
        """
        try:
            driver = self._get_driver()
            with driver.session() as session:
                result = session.run(query, {"node_id": node_id, "props": props})
                record = result.single()
                if record:
                    node = record["n"]
                    return {
                        "id": node_id,
                        "label": label,
                        "properties": dict(node),
                    }
        except (ServiceUnavailable, Neo4jError, Exception) as e:
            logger.warning(f"Neo4j node creation notice: {e}")

        return {"id": node_id, "label": label, "properties": props}

    def create_person(self, person_id: str, name: str, email: Optional[str] = None, **kwargs) -> Dict[str, Any]:
        props = {"name": name}
        if email:
            props["email"] = email
        props.update(kwargs)
        return self.create_node("Person", person_id, props)

    def create_project(self, project_id: str, name: str, description: Optional[str] = None, **kwargs) -> Dict[str, Any]:
        props = {"name": name}
        if description:
            props["description"] = description
        props.update(kwargs)
        return self.create_node("Project", project_id, props)

    def create_document(self, document_id: str, title: str, doc_type: Optional[str] = None, **kwargs) -> Dict[str, Any]:
        props = {"title": title}
        if doc_type:
            props["doc_type"] = doc_type
        props.update(kwargs)
        return self.create_node("Document", document_id, props)

    def create_company(self, company_id: str, name: str, **kwargs) -> Dict[str, Any]:
        props = {"name": name}
        props.update(kwargs)
        return self.create_node("Company", company_id, props)

    def create_relationship(
        self,
        from_label: str,
        from_id: str,
        rel_type: str,
        to_label: str,
        to_id: str,
        properties: Optional[Dict[str, Any]] = None,
    ) -> Dict[str, Any]:
        """Creates or merges a directed relationship between two nodes."""
        if from_label not in ALLOWED_LABELS or to_label not in ALLOWED_LABELS:
            raise ValueError(f"Invalid node labels. Must be in {ALLOWED_LABELS}")
        if rel_type not in ALLOWED_REL_TYPES:
            raise ValueError(f"Invalid relationship type. Must be in {ALLOWED_REL_TYPES}")

        props = properties.copy() if properties else {}

        query = f"""
        MATCH (a:{from_label} {{id: $from_id}})
        MATCH (b:{to_label} {{id: $to_id}})
        MERGE (a)-[r:{rel_type}]->(b)
        SET r += $props
        RETURN a.id AS source, b.id AS target, type(r) AS rel_type, properties(r) AS props
        """
        try:
            driver = self._get_driver()
            with driver.session() as session:
                result = session.run(query, {"from_id": from_id, "to_id": to_id, "props": props})
                record = result.single()
                if record:
                    return {
                        "source": record["source"],
                        "target": record["target"],
                        "type": record["rel_type"],
                        "properties": record["props"] or {},
                    }
        except (ServiceUnavailable, Neo4jError, Exception) as e:
            logger.warning(f"Neo4j relationship creation notice: {e}")

        return {
            "source": from_id,
            "target": to_id,
            "type": rel_type,
            "properties": props,
        }

    def create_works_on(self, person_id: str, project_id: str) -> Dict[str, Any]:
        return self.create_relationship("Person", person_id, "WORKS_ON", "Project", project_id)

    def create_authored(self, person_id: str, document_id: str) -> Dict[str, Any]:
        return self.create_relationship("Person", person_id, "AUTHORED", "Document", document_id)

    def create_has_document(self, project_id: str, document_id: str) -> Dict[str, Any]:
        return self.create_relationship("Project", project_id, "HAS_DOCUMENT", "Document", document_id)

    def create_works_at(self, person_id: str, company_id: str) -> Dict[str, Any]:
        return self.create_relationship("Person", person_id, "WORKS_AT", "Company", company_id)

    def create_belongs_to(self, project_id: str, company_id: str) -> Dict[str, Any]:
        return self.create_relationship("Project", project_id, "BELONGS_TO", "Company", company_id)

    def get_nodes(self, label: Optional[str] = None, limit: int = 100) -> List[Dict[str, Any]]:
        """Queries graph nodes up to specified limit."""
        safe_limit = max(1, min(limit, 1000))
        if label:
            if label not in ALLOWED_LABELS:
                raise ValueError(f"Invalid label '{label}'. Must be one of {ALLOWED_LABELS}")
            query = f"MATCH (n:{label}) RETURN n, labels(n) AS labels LIMIT $limit"
        else:
            query = "MATCH (n) RETURN n, labels(n) AS labels LIMIT $limit"

        nodes = []
        try:
            driver = self._get_driver()
            with driver.session() as session:
                result = session.run(query, {"limit": safe_limit})
                for record in result:
                    node = record["n"]
                    node_labels = record["labels"]
                    node_props = dict(node)
                    lbl = node_labels[0] if node_labels else "Entity"
                    node_id = str(node_props.get("id", getattr(node, "element_id", id(node))))
                    nodes.append({
                        "id": node_id,
                        "label": lbl,
                        "properties": node_props,
                    })
        except (ServiceUnavailable, Neo4jError, Exception) as e:
            logger.warning(f"Neo4j node query notice: {e}")

        return nodes

    def get_relationships(self, rel_type: Optional[str] = None, limit: int = 100) -> List[Dict[str, Any]]:
        """Queries graph edges/relationships up to specified limit."""
        safe_limit = max(1, min(limit, 1000))
        if rel_type:
            if rel_type not in ALLOWED_REL_TYPES:
                raise ValueError(f"Invalid relationship type '{rel_type}'. Must be in {ALLOWED_REL_TYPES}")
            query = f"MATCH (a)-[r:{rel_type}]->(b) RETURN a, r, b LIMIT $limit"
        else:
            query = "MATCH (a)-[r]->(b) RETURN a, r, b LIMIT $limit"

        edges = []
        try:
            driver = self._get_driver()
            with driver.session() as session:
                result = session.run(query, {"limit": safe_limit})
                for record in result:
                    a_props = dict(record["a"])
                    b_props = dict(record["b"])
                    rel = record["r"]
                    rel_props = dict(rel) if hasattr(rel, "items") else {}
                    rel_id = str(getattr(rel, "element_id", getattr(rel, "id", "")))
                    edges.append({
                        "id": rel_id,
                        "source": str(a_props.get("id", "")),
                        "target": str(b_props.get("id", "")),
                        "type": rel.type if hasattr(rel, "type") else str(rel_type),
                        "properties": rel_props,
                    })
        except (ServiceUnavailable, Neo4jError, Exception) as e:
            logger.warning(f"Neo4j relationship query notice: {e}")

        return edges

    def get_graph_data(self, limit: int = 100) -> Dict[str, List[Dict[str, Any]]]:
        """Retrieves combined graph nodes and edges for visualization."""
        nodes = self.get_nodes(limit=limit)
        edges = self.get_relationships(limit=limit)
        return {"nodes": nodes, "edges": edges}

    def build_knowledge_graph(self):
        """Initializes or builds default knowledge graph structure."""
        pass

graph_builder = GraphBuilder()

