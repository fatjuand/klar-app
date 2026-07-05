"""Country model — supports multi-country architecture."""

from sqlalchemy import Boolean, String
from sqlalchemy.orm import Mapped, mapped_column

from app.models.base import Base


class Country(Base):
    """A target country for migration (Germany, Canada, etc.)."""

    __tablename__ = "countries"

    id: Mapped[int] = mapped_column(primary_key=True)
    code: Mapped[str] = mapped_column(String(3), unique=True)  # ISO: DE, CA, AU
    name: Mapped[str] = mapped_column(String(100))
    flag_emoji: Mapped[str] = mapped_column(String(10), default="🏳️")
    active: Mapped[bool] = mapped_column(Boolean, default=True)
