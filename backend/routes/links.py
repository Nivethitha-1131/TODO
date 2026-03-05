from fastapi import APIRouter, HTTPException
from backend.database import get_connection
from backend.models import LinkUpdate

router = APIRouter()

@router.get("/links")
def get_links():
    conn = get_connection()
    c = conn.cursor()
    c.execute("SELECT * FROM links")
    rows = c.fetchall()
    conn.close()
    return [dict(row) for row in rows]

@router.put("/links/{link_id}")
def update_link(link_id: int, data: LinkUpdate):
    conn = get_connection()
    c = conn.cursor()
    c.execute("SELECT * FROM links WHERE id = ?", (link_id,))
    existing = c.fetchone()
    if not existing:
        conn.close()
        raise HTTPException(status_code=404, detail="Link not found")
    c.execute("UPDATE links SET url = ? WHERE id = ?", (data.url, link_id))
    conn.commit()
    conn.close()
    return {"id": link_id, "url": data.url}
