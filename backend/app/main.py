from __future__ import annotations

from datetime import datetime, timezone
from typing import Literal
from uuid import uuid4

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

PlatformId = Literal[
    "twitter",
    "linkedin",
    "instagram",
    "facebook",
    "tiktok",
    "youtube",
    "threads",
    "pinterest",
]
PostStatus = Literal["draft", "scheduled", "publishing", "published", "failed"]


class Engagement(BaseModel):
    likes: int = 0
    comments: int = 0
    shares: int = 0
    reach: int = 0


class Post(BaseModel):
    id: str
    content: str
    platforms: list[PlatformId]
    status: PostStatus
    scheduled_at: datetime | None = None
    published_at: datetime | None = None
    engagement: Engagement = Field(default_factory=Engagement)
    created_at: datetime


class PostCreate(BaseModel):
    content: str
    platforms: list[PlatformId]
    status: PostStatus = "draft"
    scheduled_at: datetime | None = None


class Platform(BaseModel):
    id: PlatformId
    name: str
    handle: str
    connected: bool
    followers: int


class LoginRequest(BaseModel):
    email: str
    password: str


class AuthResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: dict


app = FastAPI(
    title="Social Media Auto-Poster API",
    description="Demo API for scheduling and publishing social posts across platforms.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

POSTS: list[Post] = [
    Post(
        id="post_001",
        content="Ship once. Publish everywhere with Social Media Auto-Poster.",
        platforms=["twitter", "linkedin", "instagram"],
        status="published",
        published_at=datetime(2026, 8, 5, 9, 0, tzinfo=timezone.utc),
        engagement=Engagement(likes=428, comments=36, shares=81, reach=12400),
        created_at=datetime(2026, 8, 4, 14, 20, tzinfo=timezone.utc),
    ),
    Post(
        id="post_002",
        content="AI captions tuned per platform — LinkedIn professional, TikTok punchy, X concise.",
        platforms=["linkedin", "twitter"],
        status="scheduled",
        scheduled_at=datetime(2026, 8, 7, 15, 30, tzinfo=timezone.utc),
        created_at=datetime(2026, 8, 6, 10, 0, tzinfo=timezone.utc),
    ),
]

PLATFORMS: list[Platform] = [
    Platform(id="twitter", name="X / Twitter", handle="@spacegrey", connected=True, followers=12400),
    Platform(id="linkedin", name="LinkedIn", handle="Spacegrey HQ", connected=True, followers=8600),
    Platform(id="instagram", name="Instagram", handle="@spacegrey.app", connected=True, followers=22100),
    Platform(id="facebook", name="Facebook", handle="Spacegrey", connected=True, followers=9800),
    Platform(id="tiktok", name="TikTok", handle="@spacegrey", connected=False, followers=0),
    Platform(id="youtube", name="YouTube", handle="Spacegrey Channel", connected=True, followers=5400),
    Platform(id="threads", name="Threads", handle="@spacegrey.app", connected=False, followers=0),
    Platform(id="pinterest", name="Pinterest", handle="Spacegrey", connected=False, followers=0),
]


@app.get("/health")
def health():
    return {"status": "ok", "service": "social-media-auto-poster"}


@app.post("/api/auth/login", response_model=AuthResponse)
def login(payload: LoginRequest):
    if not payload.email or not payload.password:
        raise HTTPException(status_code=400, detail="Email and password required")
    return AuthResponse(
        access_token=f"demo_{uuid4().hex}",
        user={
            "id": "user_demo",
            "name": "Alex Morgan" if payload.email == "demo@autoposter.io" else payload.email.split("@")[0],
            "email": payload.email,
            "role": "Admin",
        },
    )


@app.get("/api/posts", response_model=list[Post])
def list_posts(status: PostStatus | None = None):
    if status:
        return [post for post in POSTS if post.status == status]
    return POSTS


@app.post("/api/posts", response_model=Post, status_code=201)
def create_post(payload: PostCreate):
    post = Post(
        id=f"post_{uuid4().hex[:8]}",
        content=payload.content,
        platforms=payload.platforms,
        status=payload.status,
        scheduled_at=payload.scheduled_at,
        published_at=datetime.now(timezone.utc) if payload.status == "published" else None,
        created_at=datetime.now(timezone.utc),
    )
    POSTS.insert(0, post)
    return post


@app.patch("/api/posts/{post_id}/status", response_model=Post)
def update_status(post_id: str, status: PostStatus):
    for index, post in enumerate(POSTS):
        if post.id == post_id:
            updated = post.model_copy(
                update={
                    "status": status,
                    "published_at": datetime.now(timezone.utc)
                    if status == "published"
                    else post.published_at,
                }
            )
            POSTS[index] = updated
            return updated
    raise HTTPException(status_code=404, detail="Post not found")


@app.delete("/api/posts/{post_id}", status_code=204)
def delete_post(post_id: str):
    for index, post in enumerate(POSTS):
        if post.id == post_id:
            POSTS.pop(index)
            return
    raise HTTPException(status_code=404, detail="Post not found")


@app.get("/api/platforms", response_model=list[Platform])
def list_platforms():
    return PLATFORMS


@app.post("/api/platforms/{platform_id}/toggle", response_model=Platform)
def toggle_platform(platform_id: PlatformId):
    for index, platform in enumerate(PLATFORMS):
        if platform.id == platform_id:
            connected = not platform.connected
            updated = platform.model_copy(
                update={
                    "connected": connected,
                    "followers": 2500 if connected and platform.followers == 0 else (0 if not connected else platform.followers),
                }
            )
            PLATFORMS[index] = updated
            return updated
    raise HTTPException(status_code=404, detail="Platform not found")


@app.get("/api/analytics/summary")
def analytics_summary():
    published = [p for p in POSTS if p.status == "published"]
    return {
        "published_posts": len(published),
        "scheduled_posts": len([p for p in POSTS if p.status == "scheduled"]),
        "connected_platforms": len([p for p in PLATFORMS if p.connected]),
        "total_reach": sum(p.engagement.reach for p in published),
        "total_likes": sum(p.engagement.likes for p in published),
    }
