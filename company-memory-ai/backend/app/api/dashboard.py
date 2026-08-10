from fastapi import APIRouter
from typing import List, Dict, Any

router = APIRouter(tags=["Dashboard & Feed"])

@router.get("/dashboard")
@router.get("/dashboard/")
@router.get("/dashboard/metrics")
async def get_dashboard_metrics():
    return {
        "status": "success",
        "metrics": {
            "indexed_commits": 1420,
            "captured_discussions": 384,
            "graph_nodes": 892,
            "memory_recovery_rate": "94.8%",
            "active_repos": 12,
            "knowledge_gaps_resolved": 47
        },
        "recent_activities": [
            {
                "id": "act-1",
                "title": "Git Commit Synced",
                "description": "Refactored JWT security provider & token refresh",
                "author": "Sarah Chen",
                "source": "GitHub",
                "timestamp": "10 mins ago"
            },
            {
                "id": "act-2",
                "title": "Architectural Decision Indexed",
                "description": "Discussion on switching from Redis cluster to Memcached for session cache",
                "author": "Marcus Vance",
                "source": "Slack",
                "timestamp": "45 mins ago"
            },
            {
                "id": "act-3",
                "title": "Document Processed",
                "description": "Uploaded Q3 Security Audit & Compliance Matrix PDF",
                "author": "Alex Rivera",
                "source": "Upload",
                "timestamp": "2 hours ago"
            }
        ]
    }

@router.get("/activity")
@router.get("/dashboard/activity")
async def get_activity_feed():
    return {
        "status": "success",
        "activities": [
            {
                "id": "act-101",
                "title": "Commit Ingestion Completed",
                "detail": "Synced 45 commits from main repository repo/company-memory-ai",
                "user": "Abhisek Member 3",
                "source": "GitHub",
                "category": "commit",
                "timestamp": "2026-08-10T13:40:00Z"
            },
            {
                "id": "act-102",
                "title": "Slack Thread Captured",
                "detail": "Indexed #architecture discussion on Neo4j Cypher query optimization",
                "user": "Elena Rostova",
                "source": "Slack",
                "category": "discussion",
                "timestamp": "2026-08-10T12:15:00Z"
            },
            {
                "id": "act-103",
                "title": "PDF Document Parsed",
                "detail": "Extracted 18 knowledge nodes from system_architecture_v2.pdf",
                "user": "David Kim",
                "source": "Document",
                "category": "upload",
                "timestamp": "2026-08-10T11:00:00Z"
            },
            {
                "id": "act-104",
                "title": "Email Thread Archived",
                "detail": "Indexed legacy migration thread regarding PostgreSQL schema v4",
                "user": "Sarah Chen",
                "source": "Email",
                "category": "email",
                "timestamp": "2026-08-10T09:30:00Z"
            }
        ]
    }

@router.get("/notifications")
@router.get("/dashboard/notifications")
async def get_notifications():
    return {
        "status": "success",
        "unread_count": 2,
        "notifications": [
            {
                "id": "notif-1",
                "title": "Knowledge Gap Alert",
                "message": "Billing module author left the team. Reconstructed 14 historical commit context cards.",
                "type": "warning",
                "read": False,
                "created_at": "15 mins ago"
            },
            {
                "id": "notif-2",
                "title": "Sync Completed",
                "message": "GitHub repository 'company-memory-ai' successfully synced 18 new pull requests.",
                "type": "info",
                "read": False,
                "created_at": "1 hour ago"
            },
            {
                "id": "notif-3",
                "title": "New Team Member Joined",
                "message": "Elena Rostova assigned read access to Knowledge Graph canvas.",
                "type": "success",
                "read": True,
                "created_at": "4 hours ago"
            }
        ]
    }
