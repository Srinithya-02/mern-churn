from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, Field
from pymongo.errors import PyMongoError

from db import feedback_collection
from utils.jwt_auth import get_current_admin, get_current_user

router = APIRouter(tags=["Feedback"])


class FeedbackCreateRequest(BaseModel):
    user_email: str | None = None
    movie_title: str = Field(min_length=1, max_length=200)
    rating: int = Field(ge=1, le=5)


@router.post("/feedback")
def create_feedback(
    data: FeedbackCreateRequest,
    user=Depends(get_current_user),
):
    token_email = (user.get("email") or "").lower()
    body_email = (data.user_email or "").lower()

    if body_email and token_email and body_email != token_email:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="user_email does not match token",
        )

    doc = {
        "user_email": token_email or body_email,
        "movie_title": data.movie_title,
        "rating": int(data.rating),
        "created_at": datetime.now(timezone.utc),
    }

    if not doc["user_email"]:
        raise HTTPException(status_code=400, detail="Missing user_email")

    try:
        feedback_collection.insert_one(doc)
    except PyMongoError:
        raise HTTPException(status_code=500, detail="Database error")

    return {"message": "Rating saved"}


@router.get("/feedback")
def list_feedback(admin=Depends(get_current_admin)):
    try:
        items = list(
            feedback_collection.find({}, {"_id": 0}).sort("created_at", -1)
        )
        return items
    except PyMongoError:
        raise HTTPException(status_code=500, detail="Database error")

