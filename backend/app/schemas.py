from enum import Enum

from pydantic import BaseModel


# The four civil document types from the project outline.
class DocumentType(str, Enum):
    LETTER_BEFORE_CLAIM = "letter_before_claim"
    LANDLORD_LETTER = "landlord_letter"
    FREELANCE_AGREEMENT = "freelance_agreement"
    MUTUAL_NDA = "mutual_nda"


DOCUMENT_LABELS = {
    DocumentType.LETTER_BEFORE_CLAIM: "Letter before claim (money owed)",
    DocumentType.LANDLORD_LETTER: "Letter to landlord (deposit or repairs)",
    DocumentType.FREELANCE_AGREEMENT: "Freelance services agreement",
    DocumentType.MUTUAL_NDA: "Mutual non-disclosure agreement",
}


class HealthResponse(BaseModel):
    status: str


class DocumentTypeInfo(BaseModel):
    id: DocumentType
    label: str
