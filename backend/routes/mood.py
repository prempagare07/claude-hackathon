import os
import tempfile
from fastapi import APIRouter, UploadFile, File
from deepface import DeepFace
from services.claude_service import call_claude

router = APIRouter()


@router.post("/mood")
async def detect_mood(file: UploadFile = File(...)):
    with tempfile.NamedTemporaryFile(delete=False, suffix=".jpg") as tmp:
        contents = await file.read()
        tmp.write(contents)
        tmp_path = tmp.name

    try:
        result = DeepFace.analyze(
            img_path=tmp_path,
            actions=["emotion"],
            enforce_detection=False,
        )
        dominant_emotion = result[0]["dominant_emotion"]
        emotion_scores = result[0]["emotion"]

        support_prompt = (
            f"The person's facial expression shows they are feeling: {dominant_emotion}. "
            f"Emotion breakdown: {emotion_scores}"
        )
        support_message = call_claude(support_prompt, "mood_support")

        return {
            "emotion": dominant_emotion,
            "scores": emotion_scores,
            "support_message": support_message,
        }
    finally:
        os.unlink(tmp_path)
