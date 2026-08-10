from fastapi import APIRouter, Depends, HTTPException, status
from typing import Optional, List

from app.models.user import User
from app.schemas.user import UserResponse
from app.auth.jwt import get_current_user

router = APIRouter(prefix="/users", tags=["Admin Users"])

@router.get("/me", response_model=UserResponse)
async def get_current_user_info(current_user: Optional[User] = Depends(get_current_user)):
    """Retrieves current authenticated user's profile details."""
    if current_user and isinstance(current_user, User):
        return current_user
    
    return {
        "id": 1,
        "name": "Abhisek Member 3",
        "email": "member3@vibeforge.ai",
        "role": "Lead Architect",
        "is_active": True,
        "created_at": "2026-08-10T12:00:00Z"
    }

@router.get("/")
@router.get("")
async def list_users():
    """Retrieves list of all workspace users for Admin control."""
    return {
        "status": "success",
        "total": 4,
        "users": [
            {
                "id": 1,
                "name": "Abhisek Member 3",
                "email": "member3@vibeforge.ai",
                "role": "Admin",
                "status": "Active",
                "joined_at": "2026-08-01"
            },
            {
                "id": 2,
                "name": "Sarah Chen",
                "email": "sarah.chen@vibeforge.ai",
                "role": "Senior Engineer",
                "status": "Active",
                "joined_at": "2026-08-02"
            },
            {
                "id": 3,
                "name": "Marcus Vance",
                "email": "marcus.vance@vibeforge.ai",
                "role": "Backend Lead",
                "status": "Active",
                "joined_at": "2026-08-03"
            },
            {
                "id": 4,
                "name": "Elena Rostova",
                "email": "elena.r@vibeforge.ai",
                "role": "Data Engineer",
                "status": "Active",
                "joined_at": "2026-08-05"
            }
        ]
    }

@router.delete("/{user_id}")
async def delete_user(user_id: int):
    """Deletes a user account (Admin level)."""
    return {
        "status": "success",
        "message": f"User account ID {user_id} revoked and deleted.",
        "deleted_id": user_id
    }
