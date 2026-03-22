from typing import Optional
from pydantic import BaseModel


class TicketBase(BaseModel):
    title: str
    description: str
    status: str = "open"
    priority: str = "medium"
    requester_id: int
    assignee_id: Optional[int] = None
    category_id: int
    team_id: int


class TicketCreate(TicketBase):
    pass


class TicketUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    status: Optional[str] = None
    priority: Optional[str] = None
    requester_id: Optional[int] = None
    assignee_id: Optional[int] = None
    category_id: Optional[int] = None
    team_id: Optional[int] = None


class TicketResponse(TicketBase):
    id: int

    class Config:
        from_attributes = True