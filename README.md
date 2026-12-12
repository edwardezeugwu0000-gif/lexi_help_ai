# Lexi Help AI

Describe a civil problem in plain English and get a structured draft of a letter or agreement for England and Wales.

> Lexi Help AI is not a law firm and does not give legal advice.

## What it does (planned)
- Letter before claim (money owed)
- Letter to landlord (deposit or repairs)
- Freelance services agreement
- Mutual non-disclosure agreement

## Stack
- **Backend:** Python, FastAPI, Pydantic
- **Frontend:** React (Vite)

## Folder layout

```
lexi_help_ai/
├── backend/
│   ├── app/
│   │   ├── main.py        API routes
│   │   └── schemas.py     Document types and data models
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── App.jsx        Main page
│   │   ├── App.css        Styles
│   │   └── main.jsx       Entry point
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## Run it

You need Python 3.11+ and Node.js 18+. Use two terminals.

**Terminal 1: backend**
```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

**Terminal 2: frontend**
```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173.

## API

| Method | Path                 | Description                          |
| ------ | -------------------- | ------------------------------------ |
| GET    | `/api/health`        | Server status                        |
| GET    | `/api/document-types`| The four supported document types   |

FastAPI also shows interactive docs at http://localhost:8000/docs.
