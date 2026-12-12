from pathlib import Path

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

from app.extract import ExtractedFacts, ExtractionError, extract_facts
from app.schemas import DOCUMENT_LABELS, DocumentType, DocumentTypeInfo, HealthResponse

# Read backend/.env (the API key lives there and is never committed).
load_dotenv(Path(__file__).resolve().parent.parent / ".env")

app = FastAPI(title="Lexi Help AI", version="0.1.0")


class DescriptionIn(BaseModel):
    description: str = Field(min_length=10, max_length=5000)


@app.get("/api/health", response_model=HealthResponse)
def health():
    return HealthResponse(status="ok")


@app.get("/api/document-types", response_model=list[DocumentTypeInfo])
def document_types():
    return [DocumentTypeInfo(id=t, label=DOCUMENT_LABELS[t]) for t in DocumentType]


@app.post("/api/extract", response_model=ExtractedFacts)
def extract(body: DescriptionIn):
    try:
        return extract_facts(body.description)
    except ExtractionError as exc:
        raise HTTPException(status_code=502, detail=str(exc)) from exc
