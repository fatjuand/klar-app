"""Klar Backend - Application Configuration."""

from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    """Application settings loaded from environment variables."""

    # App
    app_name: str = "Klar API"
    app_version: str = "0.1.0"
    debug: bool = False
    environment: str = "development"  # development | staging | production

    # Database
    database_url: str = "postgresql+asyncpg://postgres:postgres@localhost:5432/klar"

    # Redis Cache
    redis_url: str = "redis://localhost:6379/0"

    # Auth
    secret_key: str = "change-this-in-production"
    access_token_expire_minutes: int = 15
    refresh_token_expire_days: int = 7

    # CORS
    allowed_origins: list[str] = ["http://localhost:3000"]

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"


settings = Settings()
