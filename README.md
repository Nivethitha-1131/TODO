# NIVE's Personalisation – Smart Todo Dashboard

A **premium full-stack personal productivity dashboard** built with React + FastAPI.

---

## Project Structure

```
TODO/
├── backend/
│   ├── __init__.py
│   ├── main.py
│   ├── models.py
│   ├── database.py
│   └── routes/
│       ├── __init__.py
│       ├── auth.py
│       ├── tasks.py
│       ├── files.py
│       ├── analytics.py
│       ├── history.py
│       └── links.py
├── frontend/
│   ├── src/
│   │   ├── animations/variants.ts
│   │   ├── components/
│   │   │   ├── Sidebar.tsx
│   │   │   ├── Header.tsx
│   │   │   ├── GlassCard.tsx
│   │   │   ├── AnimatedButton.tsx
│   │   │   ├── TaskCard.tsx
│   │   │   ├── TaskModal.tsx
│   │   │   └── FileCard.tsx
│   │   ├── pages/
│   │   │   ├── Index.tsx
│   │   │   ├── Login.tsx
│   │   │   ├── Dashboard.tsx
│   │   │   ├── Analytics.tsx
│   │   │   ├── History.tsx
│   │   │   └── Profile.tsx
│   │   ├── styles/globals.css
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── tsconfig.json
├── uploads/
├── requirements.txt
└── README.md
```

---

## Setup Instructions

### Prerequisites

- Python 3.10+
- Node.js 18+
- npm or yarn

---

### 1. Backend Setup

Open a terminal in the project root (`d:\TODO`):

```powershell
# Create and activate a Python virtual environment
python -m venv venv
.\venv\Scripts\Activate.ps1

# Install backend dependencies
pip install -r requirements.txt
```

---

### 2. Frontend Setup

Open a SECOND terminal and navigate to the frontend folder:

```powershell
cd frontend
npm install
```

---

## Running the App

### Start Backend (Terminal 1)

From the project root (`d:\TODO`), with the venv activated:

```powershell
uvicorn backend.main:app --reload --port 8000
```

The API will be at: http://127.0.0.1:8000

---

### Start Frontend (Terminal 2)

```powershell
cd frontend
npm run dev
```

The app will be at: http://localhost:5173

---

## Login Credentials

| Field    | Value                        |
|----------|------------------------------|
| Email    | nivethitha1131@gmail.com     |
| Password | Nive!@#1131                  |

---

## Features

| Page       | Features                                                         |
|------------|------------------------------------------------------------------|
| Index      | Landing page with animated blur shapes and glass Enter button   |
| Login      | Secure login with glass card UI                                  |
| Dashboard  | Task manager, Important Links, Document Vault                   |
| Analytics  | Bar chart, Line chart, Pie chart, KPI cards                     |
| History    | Timeline of all activity with date grouping and filter tab      |
| Profile    | Editable profile, bio, photo upload, quick links                |

---

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite, TailwindCSS, Framer Motion, React Router, Recharts
- **Backend**: FastAPI, Uvicorn, Python
- **Database**: SQLite (auto-created as `backend/nive_todo.db`)
- **File Storage**: Local `uploads/` folder
