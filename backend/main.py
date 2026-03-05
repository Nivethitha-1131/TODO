import sys
import os

# Ensure the project root is in sys.path for clean imports
sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from backend.database import init_db
from backend.routes import auth, tasks, files, analytics, history, links

app = FastAPI(title="NIVE Todo API", version="1.0.0")

# CORS for local development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Serve uploaded files
UPLOAD_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "uploads")
os.makedirs(UPLOAD_DIR, exist_ok=True)
app.mount("/uploads", StaticFiles(directory=UPLOAD_DIR), name="uploads")

# Init DB on startup
@app.on_event("startup")
def startup():
    init_db()

# Register routes
app.include_router(auth.router)
app.include_router(tasks.router)
app.include_router(files.router)
app.include_router(analytics.router)
app.include_router(history.router)
app.include_router(links.router)

@app.get("/")
def root():
    return {"message": "NIVE Todo API Running"}
