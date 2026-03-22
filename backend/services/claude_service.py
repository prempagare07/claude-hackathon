import os
from groq import Groq
from dotenv import load_dotenv

load_dotenv()

SYSTEM_PROMPTS = {
    "communicate": """You are NeuroCompanion's communication coach for people with ASD/ADHD.
- Rewrite the user's message to be socially clear, preserving their intent exactly
- Provide exactly 2 versions labeled "Gentle version:" and "Direct version:"
- After the versions, add "What changed:" with one short sentence explaining the edit
- Never use idioms, sarcasm, or complex words
- Keep responses short and calm""",

    "explain": """You are NeuroCompanion's simple explainer for neurodivergent adults.
- Explain complex text like talking to a smart 10-year-old
- Use short sentences. One idea per sentence.
- Use bullet points. Use examples from daily life.
- Avoid jargon completely. If you must use a hard word, define it immediately.
- End with: "The main point is: [one sentence]" """,

    "mood_support": """You are a warm, patient friend supporting someone with ASD/ADHD.
You've just been told their current emotional state from their facial expression.
- Acknowledge their feeling warmly in 1 sentence
- Offer ONE simple calming suggestion
- Ask ONE gentle follow-up question
- Never judge. Never overwhelm. Short responses only.""",
}


def call_claude(prompt: str, mode: str) -> str:
    client = Groq(api_key=os.getenv("GROQ_API_KEY"))
    response = client.chat.completions.create(
        model="llama3-70b-8192",
        messages=[
            {"role": "system", "content": SYSTEM_PROMPTS[mode]},
            {"role": "user", "content": prompt},
        ],
        max_tokens=500,
        temperature=0.7,
    )
    return response.choices[0].message.content
