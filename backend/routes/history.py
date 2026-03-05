from fastapi import APIRouter
from backend.database import get_connection
from datetime import datetime, timedelta

router = APIRouter()

@router.get("/history")
def get_history(filter: str = "all"):
    conn = get_connection()
    c = conn.cursor()

    if filter == "weekly":
        since = (datetime.now() - timedelta(weeks=1)).isoformat()
        c.execute("SELECT * FROM history WHERE timestamp >= ? ORDER BY timestamp DESC", (since,))
    elif filter == "monthly":
        since = (datetime.now() - timedelta(days=30)).isoformat()
        c.execute("SELECT * FROM history WHERE timestamp >= ? ORDER BY timestamp DESC", (since,))
    else:
        c.execute("SELECT * FROM history ORDER BY timestamp DESC LIMIT 100")

    rows = c.fetchall()
    conn.close()
    return [dict(row) for row in rows]
