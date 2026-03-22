from fastapi import APIRouter
from pydantic import BaseModel
from services.claude_service import call_claude

router = APIRouter()


class ExplainRequest(BaseModel):
    text: str
    reading_level: str = "simple"  # simple / medium


@router.post("/explain")
async def explain(req: ExplainRequest):
    prompt = (
        f"Please explain this text for someone with ADHD/ASD "
        f"at a {req.reading_level} level:\n\n"
        f'"{req.text}"'
    )
    result = call_claude(prompt, "explain")
    return {"original": req.text, "simplified": result}
