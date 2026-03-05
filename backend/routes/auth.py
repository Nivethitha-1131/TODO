from fastapi import APIRouter, HTTPException
from backend.models import LoginRequest

router = APIRouter()

VALID_EMAIL = "nivethitha1131@gmail.com"
VALID_PASSWORD = "Nive!@#1131"

@router.post("/login")
def login(data: LoginRequest):
    if data.email == VALID_EMAIL and data.password == VALID_PASSWORD:
        return {"success": True, "message": "Login successful", "user": "Nive"}
    raise HTTPException(status_code=401, detail="Invalid credentials")
