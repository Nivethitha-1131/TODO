from fastapi import APIRouter
from backend.database import get_connection
from datetime import datetime, timedelta
from collections import defaultdict

router = APIRouter()

@router.get("/analytics")
def get_analytics():
    conn = get_connection()
    c = conn.cursor()

    # All tasks
    c.execute("SELECT * FROM tasks")
    tasks = [dict(r) for r in c.fetchall()]

    total = len(tasks)
    completed = sum(1 for t in tasks if t["status"] == "completed")
    pending = sum(1 for t in tasks if t["status"] == "pending")
    completion_rate = round((completed / total * 100) if total > 0 else 0, 1)

    # Priority distribution
    priority_dist = defaultdict(int)
    for t in tasks:
        priority_dist[t["priority"]] += 1

    # Weekly completions (last 8 weeks)
    weekly = []
    for i in range(7, -1, -1):
        week_start = datetime.now() - timedelta(weeks=i+1)
        week_end = datetime.now() - timedelta(weeks=i)
        count = sum(
            1 for t in tasks
            if t["status"] == "completed" and t.get("created_at") and
            week_start <= datetime.fromisoformat(t["created_at"]) < week_end
        )
        label = f"W-{i}" if i > 0 else "This Week"
        weekly.append({"week": label, "completed": count})

    # Monthly completions (last 6 months)
    monthly = []
    for i in range(5, -1, -1):
        month = datetime.now().month - i
        year = datetime.now().year
        while month <= 0:
            month += 12
            year -= 1
        month_name = datetime(year, month, 1).strftime("%b %Y")
        count = sum(
            1 for t in tasks
            if t["status"] == "completed" and t.get("created_at") and
            datetime.fromisoformat(t["created_at"]).month == month and
            datetime.fromisoformat(t["created_at"]).year == year
        )
        monthly.append({"month": month_name, "completed": count})

    conn.close()
    return {
        "total": total,
        "completed": completed,
        "pending": pending,
        "completion_rate": completion_rate,
        "priority_distribution": dict(priority_dist),
        "weekly_completions": weekly,
        "monthly_completions": monthly,
    }
