from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from transformers import pipeline

app = FastAPI()

# ✅ CORS (frontend connection)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ Request model
class TextRequest(BaseModel):
    text: str

# ✅ Lazy load model (IMPORTANT FIX)
sentiment_pipeline = None

def get_model():
    global sentiment_pipeline
    if sentiment_pipeline is None:
        print("🔄 Loading AI model... (first time only)")
        sentiment_pipeline = pipeline(
            "sentiment-analysis",
            model="distilbert-base-uncased-finetuned-sst-2-english"
        )
        print("✅ Model loaded!")
    return sentiment_pipeline

# ✅ Home route
@app.get("/")
def home():
    return {"message": "AI Backend running 🚀"}

# ✅ AI Sentiment API
@app.post("/analyze")
def analyze(request: TextRequest):
    model = get_model()

    result = model(request.text)[0]

    return {
        "label": result["label"],
        "score": float(result["score"])
    }