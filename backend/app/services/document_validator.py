"""Document Validator — Uses OpenAI Vision to extract university info from diploma photos.

Receives a base64-encoded image, sends it to GPT-4 Vision,
extracts the university name, and cross-references with Anabin database.
"""

import base64
import httpx

from app.services.anabin_service import search_university


async def validate_diploma(image_base64: str, api_key: str) -> dict:
    """Analyze a diploma image and check Anabin recognition.

    Args:
        image_base64: Base64-encoded image of the diploma.
        api_key: OpenAI API key.

    Returns:
        Dict with extracted info and Anabin status.
    """
    # Step 1: Extract university info from image using GPT-4 Vision
    extracted = await _extract_from_image(image_base64, api_key)

    if not extracted.get("university_name"):
        return {
            "success": False,
            "error": "No pudimos identificar la universidad en la imagen. Intenta con una foto más clara del diploma.",
            "extracted": extracted,
            "anabin_results": [],
        }

    # Step 2: Search in Anabin database
    university_name = extracted["university_name"]
    anabin_results = search_university(university_name)

    # Determine status
    if anabin_results:
        primary = anabin_results[0]
        status_message = _get_status_message(primary["status"])
    else:
        status_message = (
            f"No encontramos '{university_name}' en nuestra base de datos de Anabin. "
            "Esto NO significa que no esté reconocida — solo que necesitas verificar directamente en anabin.kmk.org"
        )

    return {
        "success": True,
        "extracted": extracted,
        "anabin_results": anabin_results[:3],
        "status_message": status_message,
    }


async def _extract_from_image(image_base64: str, api_key: str) -> dict:
    """Use OpenAI Vision to extract university name from diploma image."""
    prompt = """Analiza esta imagen de un diploma o título universitario. Extrae la siguiente información:
1. Nombre completo de la universidad
2. Nombre del programa/carrera
3. Nombre del graduado (si es visible)
4. Fecha de grado (si es visible)
5. País de la universidad

Responde SOLO en formato JSON con estas claves:
{
  "university_name": "nombre exacto de la universidad",
  "program": "nombre de la carrera/programa",
  "graduate_name": "nombre del graduado o null",
  "graduation_date": "fecha o null",
  "country": "país de la universidad"
}

Si no puedes identificar algún campo, pon null. Si la imagen no es un diploma, pon todos los campos en null."""

    try:
        async with httpx.AsyncClient(timeout=30.0) as client:
            response = await client.post(
                "https://api.openai.com/v1/chat/completions",
                headers={
                    "Authorization": f"Bearer {api_key}",
                    "Content-Type": "application/json",
                },
                json={
                    "model": "gpt-4o-mini",
                    "messages": [
                        {
                            "role": "user",
                            "content": [
                                {"type": "text", "text": prompt},
                                {
                                    "type": "image_url",
                                    "image_url": {
                                        "url": f"data:image/jpeg;base64,{image_base64}",
                                        "detail": "low",
                                    },
                                },
                            ],
                        }
                    ],
                    "max_tokens": 300,
                },
            )

            if response.status_code != 200:
                return {"university_name": None, "error": f"API error: {response.status_code}"}

            data = response.json()
            content = data["choices"][0]["message"]["content"]

            # Parse JSON from response
            import json
            # Clean markdown code blocks if present
            content = content.strip()
            if content.startswith("```"):
                content = content.split("\n", 1)[1].rsplit("```", 1)[0]

            return json.loads(content)

    except Exception as e:
        return {"university_name": None, "error": str(e)}


def _get_status_message(status: str) -> str:
    """Get a human-friendly message for an Anabin status."""
    messages = {
        "H+": "✅ ¡Buenas noticias! Tu universidad está RECONOCIDA (H+) en Alemania. Tu título suma los puntos completos para la Chancenkarte.",
        "H+/-": "⚠️ Tu universidad está PARCIALMENTE reconocida (H+/-). Algunos programas están reconocidos y otros no. Recomendamos verificar tu programa específico en anabin.kmk.org o solicitar evaluación a KMK.",
        "H-": "❌ Tu institución NO está reconocida como universitaria (H-) en Alemania. Pero no te desanimes — puede contar como formación técnica/vocacional (+3 puntos). Necesitas solicitar evaluación a ZAB.",
    }
    return messages.get(status, "Estado desconocido. Verifica en anabin.kmk.org")
