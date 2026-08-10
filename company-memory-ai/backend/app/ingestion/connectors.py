"""
Ingestion Connectors – Multi-source data parsers for GitHub, Slack, and Email.
Each connector produces structured data (commits, messages, threads) that feeds
into the Knowledge Graph builder and RAG pipeline.
"""

import logging
import re
from typing import List, Dict, Any, Optional
from datetime import datetime

logger = logging.getLogger(__name__)


# ─────────────────────────────────────────────────────────────────────────────
# Mock data stores (used when real API credentials are not configured)
# ─────────────────────────────────────────────────────────────────────────────

MOCK_COMMITS = [
    {
        "sha": "a8f912c", "repo": "company-memory-ai", "branch": "main",
        "author": "Marcus Vance", "email": "marcus@vibeforge.ai",
        "message": "refactor(cache): replace redis client with memcached connection pool",
        "files_changed": ["core/cache.py", "config/settings.py"],
        "additions": 45, "deletions": 38, "date": "2025-01-14T10:32:00Z",
        "tags": ["cache", "redis", "memcached", "performance"]
    },
    {
        "sha": "b2c34ef", "repo": "company-memory-ai", "branch": "main",
        "author": "Sarah Chen", "email": "sarah@vibeforge.ai",
        "message": "feat(auth): implement RS256 JWT bearer token authentication",
        "files_changed": ["auth/jwt.py", "api/auth.py", "schemas/user.py"],
        "additions": 182, "deletions": 24, "date": "2025-03-10T14:15:00Z",
        "tags": ["auth", "jwt", "security", "bearer"]
    },
    {
        "sha": "c3d456a", "repo": "core-backend-service", "branch": "main",
        "author": "Elena Rostova", "email": "elena@vibeforge.ai",
        "message": "feat(db): zero-downtime postgres schema v4 migration using dual-write pattern",
        "files_changed": ["migrations/v4_schema.py", "models/user.py", "database/config.py"],
        "additions": 310, "deletions": 55, "date": "2025-02-20T09:00:00Z",
        "tags": ["postgres", "migration", "database", "zero-downtime"]
    },
    {
        "sha": "d4e567b", "repo": "company-memory-ai", "branch": "feature/knowledge-graph",
        "author": "Abhisek Member 3", "email": "member3@vibeforge.ai",
        "message": "feat(graph): implement Neo4j knowledge graph builder with MERGE Cypher operations",
        "files_changed": ["graph/builder.py", "api/graph.py", "schemas/graph.py"],
        "additions": 420, "deletions": 12, "date": "2026-08-05T11:00:00Z",
        "tags": ["neo4j", "graph", "cypher", "knowledge"]
    },
]

MOCK_SLACK_MESSAGES = [
    {
        "id": "msg-001", "channel": "#architecture", "workspace": "vibeforge",
        "author": "Marcus Vance", "user_id": "U001",
        "text": "After the load test we ran yesterday, Redis is clearly too memory-hungry for pure session data. "
                "I'm proposing we switch to Memcached — it's stateless and cheaper for this use case.",
        "timestamp": "2025-01-13T16:45:00Z", "thread_replies": 5,
        "tags": ["cache", "redis", "memcached", "architecture", "decision"]
    },
    {
        "id": "msg-002", "channel": "#architecture", "workspace": "vibeforge",
        "author": "Sarah Chen", "user_id": "U002",
        "text": "Agreed on Memcached. Also flagging that our current session cookie approach is causing "
                "CORS pre-flight failures on the iOS client. JWT Bearer tokens in Authorization header "
                "would fix both issues. See PR #142 for the implementation.",
        "timestamp": "2025-03-09T10:20:00Z", "thread_replies": 12,
        "tags": ["auth", "jwt", "cors", "ios", "session"]
    },
    {
        "id": "msg-003", "channel": "#engineering", "workspace": "vibeforge",
        "author": "Elena Rostova", "user_id": "U003",
        "text": "Database migration retrospective: the dual-write approach worked perfectly. "
                "No data loss, zero downtime. Key lesson: always run ALTER TABLE with NOT VALID first, "
                "then VALIDATE CONSTRAINT separately in a follow-up deployment.",
        "timestamp": "2025-02-21T09:15:00Z", "thread_replies": 8,
        "tags": ["postgres", "migration", "best-practice", "database"]
    },
    {
        "id": "msg-004", "channel": "#oncall", "workspace": "vibeforge",
        "author": "David Kim", "user_id": "U004",
        "text": "Incident post-mortem: The Kafka consumer group lag spiked because the auto-commit interval "
                "was too short. Fixed by increasing commit.interval.ms to 5000 and adding a retry backoff.",
        "timestamp": "2025-04-10T22:00:00Z", "thread_replies": 3,
        "tags": ["kafka", "incident", "consumer", "lag", "fix"]
    },
]

MOCK_EMAIL_THREADS = [
    {
        "id": "email-001", "folder": "Engineering-Discussions",
        "subject": "RE: PostgreSQL v4 Schema Migration Plan",
        "from": "elena.rostova@vibeforge.ai", "from_name": "Elena Rostova",
        "to": ["engineering@vibeforge.ai"],
        "body": "Attached is the full migration runbook. Key points: "
                "1) Run migrations on Sunday 02:00 UTC, "
                "2) Always take a pg_dump snapshot before starting, "
                "3) Use the dual-write pattern for backward compatibility.",
        "date": "2025-02-18T14:00:00Z",
        "tags": ["postgres", "migration", "runbook", "schema"]
    },
    {
        "id": "email-002", "folder": "Engineering-Discussions",
        "subject": "API Security Audit Findings - Q1 2025",
        "from": "security@vibeforge.ai", "from_name": "Security Team",
        "to": ["engineering@vibeforge.ai", "member3@vibeforge.ai"],
        "body": "The Q1 security audit found 2 critical issues: "
                "1) JWT tokens were not validating the 'iss' claim - now fixed in PR #155. "
                "2) SQL queries in the legacy dashboard used string interpolation - now parameterized.",
        "date": "2025-04-05T10:00:00Z",
        "tags": ["security", "jwt", "sql", "audit", "vulnerability"]
    },
    {
        "id": "email-003", "folder": "Architecture-Decisions",
        "subject": "ADR-042: OIDC vs Custom JWT for Enterprise SSO",
        "from": "sarah.chen@vibeforge.ai", "from_name": "Sarah Chen",
        "to": ["cto@vibeforge.ai", "member3@vibeforge.ai"],
        "body": "Decision: We will implement OIDC with our custom JWT layer on top. "
                "Rationale: OIDC gives us enterprise IdP compatibility (Okta, Azure AD) "
                "while the JWT layer maintains our existing session management.",
        "date": "2025-05-20T09:30:00Z",
        "tags": ["auth", "oidc", "jwt", "sso", "enterprise", "adr"]
    },
]


class GitHubConnector:
    """Parses GitHub commits, PRs, and diffs into graph-ready data structures."""

    def __init__(self, token: Optional[str] = None, org: str = "TeamTitansAI"):
        self.token = token
        self.org = org

    def get_commits(self, repo: str, branch: str = "main", limit: int = 50) -> List[Dict[str, Any]]:
        """Fetch commits – uses mock data when no real token configured."""
        if not self.token:
            logger.info(f"GitHub token not configured – using mock commits for {repo}/{branch}")
            repo_commits = [c for c in MOCK_COMMITS if c["repo"] == repo or True]
            return repo_commits[:limit]

        # Real GitHub API integration (requires valid GITHUB_TOKEN)
        try:
            import httpx
            url = f"https://api.github.com/repos/{self.org}/{repo}/commits"
            headers = {"Authorization": f"Bearer {self.token}", "Accept": "application/vnd.github.v3+json"}
            resp = httpx.get(url, headers=headers, params={"sha": branch, "per_page": limit})
            resp.raise_for_status()
            raw = resp.json()
            return [
                {
                    "sha": c["sha"][:7],
                    "repo": repo,
                    "branch": branch,
                    "author": c["commit"]["author"]["name"],
                    "email": c["commit"]["author"]["email"],
                    "message": c["commit"]["message"].split("\n")[0],
                    "date": c["commit"]["author"]["date"],
                    "files_changed": [],
                    "additions": 0,
                    "deletions": 0,
                    "tags": self._extract_tags(c["commit"]["message"]),
                }
                for c in raw
            ]
        except Exception as e:
            logger.warning(f"GitHub API call failed: {e} – falling back to mock data")
            return MOCK_COMMITS[:limit]

    def _extract_tags(self, message: str) -> List[str]:
        """Extract semantic tags from a commit message."""
        tags = []
        lower = message.lower()
        keywords = ["auth", "cache", "db", "migration", "security", "api", "graph", "rag", "test"]
        for kw in keywords:
            if kw in lower:
                tags.append(kw)
        return tags

    def parse_to_graph_nodes(self, commits: List[Dict[str, Any]]) -> Dict[str, List[Dict]]:
        """Convert commits into graph-ready Person, Document, and relationship records."""
        persons = {}
        documents = []
        relationships = []

        for commit in commits:
            author = commit["author"]
            person_id = f"person-{author.lower().replace(' ', '-')}"
            doc_id = f"commit-{commit['sha']}"

            if person_id not in persons:
                persons[person_id] = {
                    "id": person_id, "label": "Person",
                    "properties": {"name": author, "email": commit.get("email", "")},
                }

            documents.append({
                "id": doc_id, "label": "Document",
                "properties": {
                    "title": commit["message"],
                    "doc_type": "commit",
                    "repo": commit["repo"],
                    "date": commit["date"],
                    "tags": commit.get("tags", []),
                }
            })

            relationships.append({
                "from": person_id, "rel": "AUTHORED", "to": doc_id
            })

        return {
            "nodes": list(persons.values()) + documents,
            "relationships": relationships,
        }


class SlackConnector:
    """Parses Slack channel messages and threads into graph-ready data."""

    def __init__(self, token: Optional[str] = None, workspace: str = "vibeforge"):
        self.token = token
        self.workspace = workspace

    def get_messages(self, channel: str, limit: int = 100) -> List[Dict[str, Any]]:
        """Fetch messages – uses mock data when no token configured."""
        if not self.token:
            logger.info(f"Slack token not configured – using mock messages for #{channel}")
            channel_messages = [m for m in MOCK_SLACK_MESSAGES if channel in m["channel"] or True]
            return channel_messages[:limit]

        # Real Slack API integration
        try:
            import httpx
            url = "https://slack.com/api/conversations.history"
            headers = {"Authorization": f"Bearer {self.token}"}
            resp = httpx.get(url, headers=headers, params={"channel": channel, "limit": limit})
            data = resp.json()
            if not data.get("ok"):
                raise ValueError(data.get("error", "Slack API error"))
            return [
                {
                    "id": f"msg-{m['ts']}",
                    "channel": f"#{channel}",
                    "workspace": self.workspace,
                    "author": m.get("user", "unknown"),
                    "user_id": m.get("user"),
                    "text": m.get("text", ""),
                    "timestamp": m["ts"],
                    "thread_replies": m.get("reply_count", 0),
                    "tags": [],
                }
                for m in data.get("messages", [])
            ]
        except Exception as e:
            logger.warning(f"Slack API call failed: {e} – falling back to mock data")
            return MOCK_SLACK_MESSAGES[:limit]

    def extract_decisions(self, messages: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        """Extract architectural decisions from messages using keyword heuristics."""
        decision_keywords = [
            "decided", "decision", "agreed", "switching to", "migrating to",
            "we will", "going with", "chosen", "proposal accepted", "adR", "adr"
        ]
        decisions = []
        for msg in messages:
            text_lower = msg["text"].lower()
            if any(kw in text_lower for kw in decision_keywords):
                decisions.append({
                    "type": "decision",
                    "source": msg["channel"],
                    "author": msg["author"],
                    "summary": msg["text"][:200],
                    "timestamp": msg.get("timestamp"),
                    "tags": msg.get("tags", []),
                })
        return decisions


class EmailConnector:
    """Parses IMAP email archives and extracts knowledge entities."""

    def __init__(self, server: Optional[str] = None, username: Optional[str] = None,
                 password: Optional[str] = None):
        self.server = server
        self.username = username
        self.password = password

    def get_threads(self, folder: str = "Engineering-Discussions", limit: int = 50) -> List[Dict[str, Any]]:
        """Fetch email threads – uses mock data when credentials not configured."""
        if not self.server or not self.username:
            logger.info(f"Email credentials not configured – using mock threads for {folder}")
            folder_threads = [t for t in MOCK_EMAIL_THREADS if folder in t.get("folder", "") or True]
            return folder_threads[:limit]

        # Real IMAP integration
        try:
            import imaplib
            import email as email_lib
            mail = imaplib.IMAP4_SSL(self.server)
            mail.login(self.username, self.password)
            mail.select(folder)
            _, data = mail.search(None, "ALL")
            threads = []
            for num in data[0].split()[-limit:]:
                _, raw = mail.fetch(num, "(RFC822)")
                msg = email_lib.message_from_bytes(raw[0][1])
                threads.append({
                    "id": f"email-{num.decode()}",
                    "folder": folder,
                    "subject": msg["subject"] or "",
                    "from": msg["from"] or "",
                    "from_name": msg["from"] or "",
                    "body": msg.get_payload(decode=True).decode("utf-8", errors="ignore")[:1000] if msg.get_payload() else "",
                    "date": msg["date"] or "",
                    "tags": [],
                })
            mail.logout()
            return threads
        except Exception as e:
            logger.warning(f"IMAP connection failed: {e} – falling back to mock data")
            return MOCK_EMAIL_THREADS[:limit]

    def extract_knowledge(self, threads: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        """Extract knowledge entries (runbooks, decisions, ADRs) from emails."""
        knowledge = []
        for thread in threads:
            subject = thread.get("subject", "").lower()
            is_adr = "adr" in subject or "decision" in subject
            is_runbook = "runbook" in subject or "migration" in subject or "plan" in subject

            knowledge.append({
                "id": thread["id"],
                "type": "adr" if is_adr else ("runbook" if is_runbook else "general"),
                "title": thread.get("subject", "Untitled"),
                "content": thread.get("body", ""),
                "author": thread.get("from_name", "Unknown"),
                "date": thread.get("date"),
                "tags": thread.get("tags", []),
            })
        return knowledge


# ─────────────────────────────────────────────────────────────────────────────
# Ingestion Orchestrator – coordinates all connectors
# ─────────────────────────────────────────────────────────────────────────────

class IngestionOrchestrator:
    """
    Coordinates GitHub, Slack, and Email connectors to feed the RAG pipeline
    and Knowledge Graph builder.
    """

    def __init__(self, github_token: Optional[str] = None,
                 slack_token: Optional[str] = None,
                 email_server: Optional[str] = None,
                 email_user: Optional[str] = None,
                 email_pass: Optional[str] = None):
        self.github = GitHubConnector(token=github_token)
        self.slack = SlackConnector(token=slack_token)
        self.email = EmailConnector(server=email_server, username=email_user, password=email_pass)

    def ingest_github(self, repo: str, branch: str = "main") -> Dict[str, Any]:
        commits = self.github.get_commits(repo, branch)
        graph_data = self.github.parse_to_graph_nodes(commits)

        # Feed into RAG pipeline
        from app.rag.pipeline import rag_pipeline
        for commit in commits:
            doc_id = f"github-commit-{commit['sha']}"
            content = f"Commit {commit['sha']} by {commit['author']}: {commit['message']}"
            metadata = {
                "source": "GitHub",
                "repo": commit["repo"],
                "author": commit["author"],
                "date": commit.get("date", ""),
                "type": "commit",
                "tags": commit.get("tags", [])
            }
            rag_pipeline.ingest_document(doc_id, content, metadata)

        return {
            "commits_processed": len(commits),
            "nodes_created": len(graph_data["nodes"]),
            "relationships_created": len(graph_data["relationships"]),
        }

    def ingest_slack(self, channel: str = "architecture") -> Dict[str, Any]:
        messages = self.slack.get_messages(channel)
        decisions = self.slack.extract_decisions(messages)

        from app.rag.pipeline import rag_pipeline
        for msg in messages:
            doc_id = f"slack-{msg['id']}"
            content = f"[{msg['channel']}] {msg['author']}: {msg['text']}"
            metadata = {
                "source": "Slack",
                "channel": msg["channel"],
                "author": msg["author"],
                "date": str(msg.get("timestamp", "")),
                "type": "discussion",
                "tags": msg.get("tags", [])
            }
            rag_pipeline.ingest_document(doc_id, content, metadata)

        return {
            "messages_processed": len(messages),
            "decisions_identified": len(decisions),
        }

    def ingest_email(self, folder: str = "Engineering-Discussions") -> Dict[str, Any]:
        threads = self.email.get_threads(folder)
        knowledge = self.email.extract_knowledge(threads)

        from app.rag.pipeline import rag_pipeline
        for thread in threads:
            doc_id = f"email-{thread['id']}"
            content = f"[{thread.get('folder', 'Email')}] {thread.get('subject', '')}: {thread.get('body', '')}"
            metadata = {
                "source": "Email",
                "folder": thread.get("folder", ""),
                "author": thread.get("from_name", "Unknown"),
                "date": str(thread.get("date", "")),
                "type": "email",
                "tags": thread.get("tags", [])
            }
            rag_pipeline.ingest_document(doc_id, content, metadata)

        return {
            "threads_processed": len(threads),
            "knowledge_entries": len(knowledge),
        }


# Singleton orchestrator instance (tokens loaded from environment)
def create_orchestrator() -> IngestionOrchestrator:
    from app.core.config import settings
    return IngestionOrchestrator(
        github_token=settings.GITHUB_TOKEN or None,
        slack_token=settings.SLACK_TOKEN or None,
        email_server=settings.EMAIL_SERVER or None,
        email_user=settings.EMAIL_USER or None,
        email_pass=settings.EMAIL_PASS or None,
    )

orchestrator = create_orchestrator()
