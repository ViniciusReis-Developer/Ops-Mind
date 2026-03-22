from pydantic import BaseModel
from datetime import datetime


class TicketHistoryResponse(BaseModel):
    id: int
    ticket_id: int
    user_id: int
    field_changed: str
    old_value: str | None
    new_value: str | None
    description: str
    created_at: datetime

    class Config:
        from_attributes = True
