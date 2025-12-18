from typing import Optional
from sqlmodel import Field, SQLModel
from datetime import datetime

class Note(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    title: str = Field(index=True)
    content: str
    position_x: float = 0.0
    position_y: float = 0.0
    color: str = "#feff9c" # Default yellow sticky note color
    created_at: datetime = Field(default_factory=datetime.utcnow)
