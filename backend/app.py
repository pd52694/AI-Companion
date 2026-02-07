from fastapi import FastAPI
from pydantic import BaseModel, Field
from typing import Dict, List
from datetime import datetime

app = FastAPI(title="AI Companion Backend")


class Interaction(BaseModel):
    url: str
    content: str
    tags: List[str] = Field(default_factory=list)


class GraphQuery(BaseModel):
    query: str


class ChatMessage(BaseModel):
    message: str


class FocusSignal(BaseModel):
    active_url: str
    active_title: str
    task_goal: str


class SessionState:
    def __init__(self) -> None:
        self.reset()

    def reset(self) -> None:
        self.started_at = datetime.utcnow()
        self.interactions: List[Interaction] = []
        self.entities: Dict[str, int] = {}

    def add_interaction(self, interaction: Interaction) -> None:
        self.interactions.append(interaction)
        for tag in interaction.tags:
            self.entities[tag] = self.entities.get(tag, 0) + 1


STATE = SessionState()


@app.post("/session/start")
async def start_session() -> Dict[str, str]:
    STATE.reset()
    return {"status": "started", "started_at": STATE.started_at.isoformat()}


@app.post("/session/end")
async def end_session() -> Dict[str, str]:
    STATE.reset()
    return {"status": "ended", "ended_at": datetime.utcnow().isoformat()}


@app.post("/graph/add")
async def add_to_graph(interaction: Interaction) -> Dict[str, str]:
    STATE.add_interaction(interaction)
    return {"status": "added"}


@app.post("/graph/query")
async def query_graph(payload: GraphQuery) -> Dict[str, List[str]]:
    matches = [
        interaction.content
        for interaction in STATE.interactions
        if payload.query.lower() in interaction.content.lower()
    ]
    return {"results": matches, "entities": list(STATE.entities.keys())}


@app.post("/companion/chat")
async def chat(payload: ChatMessage) -> Dict[str, str]:
    summary = ", ".join(sorted(STATE.entities.keys())) or "no entities yet"
    response = (
        "Here is what I know about your task so far: "
        f"{summary}. You asked: {payload.message}"
    )
    return {"response": response}


@app.post("/focus/checkin")
async def focus_checkin(payload: FocusSignal) -> Dict[str, str]:
    prompt = (
        f"You're focused on: {payload.task_goal}. "
        "Want to set a 20-minute intention and reflect briefly afterwards?"
    )
    return {"prompt": prompt}


@app.post("/focus/detect")
async def focus_detect(payload: FocusSignal) -> Dict[str, str]:
    distraction = payload.task_goal.lower() not in payload.active_title.lower()
    status = "distracted" if distraction else "on_task"
    guidance = (
        "It looks like you might be off-task. Want help refocusing?"
        if distraction
        else "You're on track. Keep going!"
    )
    return {"status": status, "guidance": guidance}
