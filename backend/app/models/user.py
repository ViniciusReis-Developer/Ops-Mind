from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship

from app.db.base import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    email = Column(String, unique=True, nullable=False)
    role = Column(String, nullable=False, default="solicitante")
    password_hash = Column(String, nullable=False)
    
    team_id = Column(Integer, ForeignKey("teams.id"), nullable=True)

    ticket_history = relationship("TicketHistory", back_populates="user")
    team = relationship("Team", back_populates="users")
    comments = relationship("Comment", back_populates="user")

    requested_tickets = relationship(
        "Ticket",
        foreign_keys="Ticket.requester_id",
        back_populates="requester"
    )

    assigned_tickets = relationship(
        "Ticket",
        foreign_keys="Ticket.assignee_id",
        back_populates="assignee"
    )