from fastapi import APIRouter, UploadFile, File, HTTPException
from backend.database import get_connection
from datetime import datetime
import os, shutil

router = APIRouter()

UPLOAD_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "uploads")
os.makedirs(UPLOAD_DIR, exist_ok=True)

def log_history(action: str):
    conn = get_connection()
    c = conn.cursor()
    c.execute("INSERT INTO history (action, timestamp) VALUES (?, ?)", (action, datetime.now().isoformat()))
    conn.commit()
    conn.close()

@router.post("/upload")
async def upload_file(file: UploadFile = File(...)):
    dest = os.path.join(UPLOAD_DIR, file.filename)
    with open(dest, "wb") as f:
        shutil.copyfileobj(file.file, f)
    conn = get_connection()
    c = conn.cursor()
    c.execute("INSERT INTO files (filename, path, uploaded_at) VALUES (?, ?, ?)",
              (file.filename, dest, datetime.now().isoformat()))
    conn.commit()
    file_id = c.lastrowid
    conn.close()
    log_history(f"File uploaded: {file.filename}")
    return {"id": file_id, "filename": file.filename, "path": dest}

@router.get("/files")
def get_files():
    conn = get_connection()
    c = conn.cursor()
    c.execute("SELECT * FROM files ORDER BY uploaded_at DESC")
    rows = c.fetchall()
    conn.close()
    return [dict(row) for row in rows]

@router.delete("/files/{file_id}")
def delete_file(file_id: int):
    conn = get_connection()
    c = conn.cursor()
    c.execute("SELECT * FROM files WHERE id = ?", (file_id,))
    f = c.fetchone()
    if not f:
        conn.close()
        raise HTTPException(status_code=404, detail="File not found")
    try:
        if os.path.exists(f["path"]):
            os.remove(f["path"])
    except Exception:
        pass
    c.execute("DELETE FROM files WHERE id = ?", (file_id,))
    conn.commit()
    conn.close()
    return {"success": True}
