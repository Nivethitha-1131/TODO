from fastapi import APIRouter, HTTPException
from backend.models import TaskCreate, TaskUpdate
from backend.database import get_connection
from datetime import datetime

router = APIRouter()

def log_history(action: str):
    conn = get_connection()
    c = conn.cursor()
    c.execute("INSERT INTO history (action, timestamp) VALUES (?, ?)", (action, datetime.now().isoformat()))
    conn.commit()
    conn.close()

@router.get("/tasks")
def get_tasks():
    conn = get_connection()
    c = conn.cursor()
    c.execute("SELECT * FROM tasks ORDER BY created_at DESC")
    rows = c.fetchall()
    conn.close()
    return [dict(row) for row in rows]

@router.post("/tasks")
def create_task(task: TaskCreate):
    conn = get_connection()
    c = conn.cursor()
    c.execute(
        "INSERT INTO tasks (title, description, priority, status, due_date, created_at) VALUES (?, ?, ?, ?, ?, ?)",
        (task.title, task.description, task.priority, task.status, task.due_date, datetime.now().isoformat())
    )
    conn.commit()
    task_id = c.lastrowid
    conn.close()
    log_history(f"Task created: {task.title}")
    return {"id": task_id, **task.dict()}

@router.put("/tasks/{task_id}")
def update_task(task_id: int, task: TaskUpdate):
    conn = get_connection()
    c = conn.cursor()
    c.execute("SELECT * FROM tasks WHERE id = ?", (task_id,))
    existing = c.fetchone()
    if not existing:
        conn.close()
        raise HTTPException(status_code=404, detail="Task not found")

    updates = {k: v for k, v in task.dict().items() if v is not None}
    if not updates:
        conn.close()
        return dict(existing)

    set_clause = ", ".join(f"{k} = ?" for k in updates)
    values = list(updates.values()) + [task_id]
    c.execute(f"UPDATE tasks SET {set_clause} WHERE id = ?", values)
    conn.commit()
    c.execute("SELECT * FROM tasks WHERE id = ?", (task_id,))
    updated = c.fetchone()
    conn.close()

    if "status" in updates and updates["status"] == "completed":
        log_history(f"Task completed: {existing['title']}")
    else:
        log_history(f"Task updated: {existing['title']}")

    return dict(updated)

@router.delete("/tasks/{task_id}")
def delete_task(task_id: int):
    conn = get_connection()
    c = conn.cursor()
    c.execute("SELECT * FROM tasks WHERE id = ?", (task_id,))
    existing = c.fetchone()
    if not existing:
        conn.close()
        raise HTTPException(status_code=404, detail="Task not found")
    c.execute("DELETE FROM tasks WHERE id = ?", (task_id,))
    conn.commit()
    conn.close()
    log_history(f"Task deleted: {existing['title']}")
    return {"success": True}
