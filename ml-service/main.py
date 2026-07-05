from fastapi import FastAPI, Depends
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

# Routers
from routes.auth import router as auth_router
from routes.feedback import router as feedback_router
from routes.offers import router as offers_router
from routes.analytics import router as analytics_router   # ✅ ADDED

# JWT
from utils.jwt_auth import get_current_admin

# DB
from db import (
    ping as db_ping,
    feedback_collection,
    users_collection,
    offers_collection
)

# =========================
# Lifespan (Startup)
# =========================
@asynccontextmanager
async def lifespan(app: FastAPI):
    db_ping()

    users_collection.create_index("email", unique=True)
    feedback_collection.create_index("created_at")
    offers_collection.create_index("created_at")

    yield


app = FastAPI(
    title="Churn Prediction ML Service",
    lifespan=lifespan
)

# =========================
# CORS
# =========================
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# =========================
# Register Routers
# =========================
app.include_router(auth_router)
app.include_router(feedback_router)
app.include_router(offers_router)
app.include_router(analytics_router)   # ✅ IMPORTANT

# =========================
# Schema
# =========================
class ChurnRequest(BaseModel):
    age: int
    gender: str
    subscription_plan: str
    hours_per_week: float
    sessions_per_week: int
    tenure_months: int
    device_type: str
    monthly_fee: float

# =========================
# Health Check
# =========================
@app.get("/")
def health():
    return {"status": "ML service is running"}

# =========================
# Protected Prediction
# =========================
@app.post("/predict")
def predict_churn(
    data: ChurnRequest,
    admin=Depends(get_current_admin)
):
    if (
        data.hours_per_week >= 15
        and data.sessions_per_week >= 4
        and data.tenure_months >= 12
    ):
        risk = "low"
        churn_probability = 0.15
    elif data.hours_per_week >= 6 and data.sessions_per_week >= 2:
        risk = "medium"
        churn_probability = 0.45
    else:
        risk = "high"
        churn_probability = 0.8

    return {
        "risk": risk,
        "churn_probability": churn_probability,
        "admin_email": admin["email"]
    }
