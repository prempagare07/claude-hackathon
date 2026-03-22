from fastapi import APIRouter
from pydantic import BaseModel
from services.claude_service import call_claude

router = APIRouter()


class MessageRequest(BaseModel):
    text: str
    recipient_type: str = "general"  # general / professor / friend / employer


@router.post("/communicate")
async def communicate(req: MessageRequest):
    prompt = (
        f'The user wants to send this message to their {req.recipient_type}:\n'
        f'"{req.text}"\n\n'
        "Provide:\n"
        "1. A gentle version\n"
        "2. A direct version\n"
        "3. One sentence explaining what changed"
    )
    result = call_claude(prompt, "communicate")
    return {"original": req.text, "response": result}
