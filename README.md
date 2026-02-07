# AI-Companion

A Chrome extension with a React companion UI and a Python backend that builds a live knowledge graph and supports focus-aware check-ins.

## Project layout
- `backend/`: FastAPI service for session, graph, chat, and focus endpoints.
- `frontend/`: React experience showcasing the companion dashboard.
- `extension/`: Chrome extension with a floating sidebar companion.

## Quick start

### Backend
```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app:app --reload --port 8000
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Chrome extension
1. Open Chrome and go to `chrome://extensions`.
2. Enable Developer Mode.
3. Click **Load unpacked** and select the `extension/` folder.
4. Click the extension action to toggle the companion sidebar.

## Core capabilities
- **Live Knowledge Graph**: Session-scoped entity graph built from interactions.
- **General AI Companion**: Persistent sidebar for chat and task context.
- **Focus & Motivation Check-ins**: Evidence-based, gentle nudges.
- **Focus Detection & Session Control**: Tab-aware distraction detection and optional lock prompts.
