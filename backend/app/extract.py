import json
import os

import httpx
from pydantic import BaseModel, ConfigDict, Field

GROQ_URL = "https://api.groq.com/openai/v1/chat/completions"
DEFAULT_MODEL = "openai/gpt-oss-120b"

SYSTEM_PROMPT = """You read a short description of a civil problem in England and Wales.
Pull out the facts only. Do not write a letter. Do not invent names, dates or amounts.
If something is not in the description, leave the list empty and add it to missing_info.
Use UK terms only (for example "county court", never "state court" or "attorney")."""


# Every field is required and extra fields are not allowed.
# This is what lets Groq's strict mode guarantee the shape of the reply.
class ExtractedFacts(BaseModel):
    model_config = ConfigDict(extra="forbid")

    document_type: str = Field(description="One of: letter_before_claim, landlord_letter, freelance_agreement, mutual_nda, unknown")
    summary: str = Field(description="One short sentence describing the problem")
    parties: list[str] = Field(description="Names of people or businesses involved")
    key_dates: list[str] = Field(description="Dates mentioned, as written")
    amounts: list[str] = Field(description="Money amounts mentioned, as written")
    user_request: str = Field(description="What the user wants to happen next")
    missing_info: list[str] = Field(description="Important facts that were not given")


class ExtractionError(Exception):
    """Raised when the LLM call fails or the key is missing."""


def extract_facts(description: str) -> ExtractedFacts:
    api_key = os.getenv("GROQ_API_KEY")
    if not api_key:
        raise ExtractionError("GROQ_API_KEY is not set. Add it to backend/.env")

    model = os.getenv("GROQ_MODEL", DEFAULT_MODEL)
    body = {
        "model": model,
        "temperature": 0,
        "messages": [
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": description},
        ],
        "response_format": {
            "type": "json_schema",
            "json_schema": {
                "name": "extracted_facts",
                "strict": True,
                "schema": ExtractedFacts.model_json_schema(),
            },
        },
    }

    try:
        response = httpx.post(
            GROQ_URL,
            headers={"Authorization": f"Bearer {api_key}"},
            json=body,
            timeout=30,
        )
        response.raise_for_status()
    except httpx.HTTPError as exc:
        raise ExtractionError(f"Groq request failed: {exc}") from exc

    content = response.json()["choices"][0]["message"]["content"]
    # Validate the reply against the schema before anything uses it.
    return ExtractedFacts.model_validate(json.loads(content))
