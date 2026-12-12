from fastapi import FastAPI

from app.schemas import DOCUMENT_LABELS, DocumentType, DocumentTypeInfo, HealthResponse

app = FastAPI(title="Lexi Help AI", version="0.1.0")


@app.get("/api/health", response_model=HealthResponse)
def health():
    return HealthResponse(status="ok")


@app.get("/api/document-types", response_model=list[DocumentTypeInfo])
def document_types():
    return [DocumentTypeInfo(id=t, label=DOCUMENT_LABELS[t]) for t in DocumentType]
