from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class NoteCreate(BaseModel):
    title: str
    content: str
    position_x: Optional[float] = 0.0
    position_y: Optional[float] = 0.0
    color: Optional[str] = "#feff9c"

class NoteUpdate(BaseModel):
    title: Optional[str] = None
    content: Optional[str] = None
    position_x: Optional[float] = None
    position_y: Optional[float] = None
    color: Optional[str] = None

class NoteRead(BaseModel):
    id: int
    title: str
    content: str
    position_x: float
    position_y: float
    color: str
    created_at: datetime
