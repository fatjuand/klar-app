"""Klar Backend - Main Application Entry Point.

Klar: "Cada paso, bien hecho."
Migration guidance platform — clear, verified, step by step.
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.routers import anabin, documents, faq, health, roadmap, timeline, visa_selector

app = FastAPI(
    title=settings.app_name,
    version=settings.app_version,
    description="Klar API — Migration guidance platform. Clear, verified, step by step.",
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routers
app.include_router(health.router, tags=["Health"])
app.include_router(visa_selector.router, prefix="/api/visa", tags=["Visa Selector"])
app.include_router(roadmap.router, prefix="/api/roadmap", tags=["Roadmap"])
app.include_router(faq.router, prefix="/api/faq", tags=["FAQ"])
app.include_router(timeline.router, prefix="/api/timeline", tags=["Timeline"])
app.include_router(anabin.router, prefix="/api/anabin", tags=["Anabin"])
app.include_router(documents.router, prefix="/api/documents", tags=["Documents"])
