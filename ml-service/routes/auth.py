from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel, EmailStr
from passlib.context import CryptContext
from jose import jwt, JWTError
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from pymongo.errors import PyMongoError
from datetime import datetime

from db import users_collection

router = APIRouter(prefix="/auth", tags=["Auth"])

SECRET_KEY = "supersecret"
ALGORITHM = "HS256"

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
security = HTTPBearer()


# ======================
# Schemas
# ======================

class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class SignupRequest(BaseModel):
    role: str
    email: EmailStr
    password: str
    full_name: str
    phone: str | None = None
    company: str | None = None
    age: int | None = None
    gender: str | None = None
    subscription_plan: str | None = None
    hours_per_week: int | None = None
    sessions_per_week: int | None = None
    tenure_months: int | None = None
    device_type: str | None = None


# ======================
# Signup
# ======================

@router.post("/signup")
def signup(data: SignupRequest):

    email = data.email.lower()

    try:
        if users_collection.find_one({"email": email}):
            raise HTTPException(status_code=400, detail="Email already registered")
    except PyMongoError:
        raise HTTPException(status_code=500, detail="Database error")

    hashed_password = pwd_context.hash(data.password)

    user_data = {
        "role": data.role,
        "email": email,
        "password": hashed_password,
        "full_name": data.full_name,
        "phone": data.phone,
        "company": data.company,
        "age": data.age,
        "gender": data.gender,
        "subscription_plan": data.subscription_plan,
        "hours_per_week": data.hours_per_week,
        "sessions_per_week": data.sessions_per_week,
        "tenure_months": data.tenure_months,
        "device_type": data.device_type,

        # ⭐ NEW FIELD
        "last_active": datetime.utcnow()
    }

    users_collection.insert_one(user_data)

    return {"message": "Account created successfully"}


# ======================
# Login
# ======================

@router.post("/login")
def login(data: LoginRequest):

    email = data.email.lower()

    user = users_collection.find_one({"email": email})

    if not user:
        raise HTTPException(status_code=401, detail="Invalid credentials")

    if not pwd_context.verify(data.password, user["password"]):
        raise HTTPException(status_code=401, detail="Invalid credentials")

    # ⭐ UPDATE LAST ACTIVE
    users_collection.update_one(
        {"email": email},
        {"$set": {"last_active": datetime.utcnow()}}
    )

    token = jwt.encode(
        {
            "email": user["email"],
            "role": user["role"]
        },
        SECRET_KEY,
        algorithm=ALGORITHM
    )

    return {
        "access_token": token,
        "token_type": "bearer",
        "role": user["role"]
    }


# ======================
# Profile
# ======================

@router.get("/profile")
def get_profile(credentials: HTTPAuthorizationCredentials = Depends(security)):

    token = credentials.credentials

    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
    except JWTError:
        raise HTTPException(status_code=401, detail="Invalid token")

    email = payload["email"]

    # ⭐ UPDATE LAST ACTIVE WHEN PROFILE IS VIEWED
    users_collection.update_one(
        {"email": email},
        {"$set": {"last_active": datetime.utcnow()}}
    )

    user = users_collection.find_one(
        {"email": email},
        {"_id": 0, "password": 0}
    )

    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    return user