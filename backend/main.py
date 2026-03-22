from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import communicate, mood, explain

app = FastAPI(title="NeuroCompanion API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(communicate.router, prefix="/api")
app.include_router(mood.router, prefix="/api")
app.include_router(explain.router, prefix="/api")


@app.get("/")
def health():
    return {"status": "NeuroCompanion backend running"}
