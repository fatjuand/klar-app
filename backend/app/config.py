"""Klar Backend - Application Configuration."""

from pydantic import field_validator
from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    """Application settings loaded from environment variables."""

    # App
    app_name: str = "Klar API"
    app_version: str = "0.3.0"
    debug: bool = False
    environment: str = "development"  # development | staging | production

    # Database (optional — MVP uses JSON files)
    database_url: str = ""

    # Redis Cache (optional — MVP works without it)
    redis_url: str = ""

    # Auth (for future use)
    secret_key: str = "change-this-in-production"
    access_token_expire_minutes: int = 15
    refresh_token_expire_days: int = 7

    # OpenAI (for document validation)
    openai_api_key: str = ""

    # CORS — accepts comma-separated string or JSON list from env var
    allowed_origins: list[str] = [
        "http://localhost:3000",
        "https://klar-app.vercel.app",
        "https://klar-app-tawny.vercel.app",
    ]

    @field_validator("allowed_origins", mode="before")
    @classmethod
    def parse_origins(cls, v):
        """Parse ALLOWED_ORIGINS from comma-separated string or JSON list."""
        if isinstance(v, str):
            # Handle JSON format: ["url1","url2"]
            if v.startswith("["):
                import json
                return json.loads(v)
            # Handle comma-separated: url1,url2
            return [origin.strip() for origin in v.split(",") if origin.strip()]
        return v

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"
        extra = "ignore"  # Ignore unknown env vars from Railway


settings = Settings()
