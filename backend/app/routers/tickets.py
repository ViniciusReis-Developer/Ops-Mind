from fastapi import APIRouter, Depends, HTTPException
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.core.security import verify_access_token

from app.models.ticket import Ticket
from app.models.user import User
from app.models.team import Team
from app.models.category import Category
from app.models.ticket_history import TicketHistory

from app.schemas.ticket import TicketCreate, TicketUpdate, TicketResponse
from app.schemas.ticket_history import TicketHistoryResponse

router = APIRouter(prefix="/tickets", tags=["Tickets"])
security = HTTPBearer()

VALID_STATUS = ["open", "in_progress", "resolved", "closed"]
VALID_PRIORITY = ["low", "medium", "high"]


@router.post("/", response_model=TicketResponse)
def create_ticket(ticket: TicketCreate, db: Session = Depends(get_db)):
    if ticket.status not in VALID_STATUS:
        raise HTTPException(status_code=400, detail="Invalid status")
    
    if ticket.priority not in VALID_PRIORITY:
        raise HTTPException(status_code=400, detail="Invalid priority")

    requester = db.query(User).filter(User.id == ticket.requester_id).first()
    if not requester:
        raise HTTPException(status_code=404, detail="Requester not found")
    
    if requester.role != "solicitante":
        raise HTTPException(status_code=400, detail="Requester must be a solicitante")
    
    if ticket.assignee_id is not None:
        assignee = db.query(User).filter(User.id == ticket.assignee_id).first()
        if not assignee:
            raise HTTPException(status_code=404, detail="Assignee not found")
        
        if assignee.role != "analista":
            raise HTTPException(status_code=400, detail="Assignee must be an analista")

    category = db.query(Category).filter(Category.id == ticket.category_id).first()
    if not category:
        raise HTTPException(status_code=404, detail="Category not found")
    
    team = db.query(Team).filter(Team.id == ticket.team_id).first()
    if not team:
        raise HTTPException(status_code=404, detail="Team not found")
    
    new_ticket = Ticket(
        title=ticket.title,
        description=ticket.description,
        status=ticket.status,
        priority=ticket.priority,
        requester_id=ticket.requester_id,
        assignee_id=ticket.assignee_id,
        category_id=ticket.category_id,
        team_id=ticket.team_id
    )

    db.add(new_ticket)
    db.commit()
    db.refresh(new_ticket)
    return new_ticket


@router.get("/", response_model=list[TicketResponse])
def list_tickets(db: Session = Depends(get_db)):
    return db.query(Ticket).all()


@router.get("/{ticket_id}", response_model=TicketResponse)
def get_ticket(ticket_id: int, db: Session = Depends(get_db)):
    ticket = db.query(Ticket).filter(Ticket.id == ticket_id).first()
    if not ticket:
        raise HTTPException(status_code=404, detail="Ticket not found")
    return ticket


@router.put("/{ticket_id}", response_model=TicketResponse)
def update_ticket(
    ticket_id: int,
    ticket_data: TicketUpdate,
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: Session = Depends(get_db)
):
    token_data = verify_access_token(credentials.credentials)

    if not token_data:
        raise HTTPException(status_code=401, detail="Invalid or expired token")

    user_id = token_data.get("user_id")
    email = token_data.get("sub")

    user = None

    if user_id is not None:
        user = db.query(User).filter(User.id == user_id).first()
    elif email is not None:
        user = db.query(User).filter(User.email == email).first()

    if not user:
        raise HTTPException(status_code=401, detail="Invalid user")

    ticket = db.query(Ticket).filter(Ticket.id == ticket_id).first()
    if not ticket:
        raise HTTPException(status_code=404, detail="Ticket not found")

    old_status = ticket.status
    old_assignee_id = ticket.assignee_id
    old_priority = ticket.priority

    if ticket_data.status is not None and ticket_data.status not in VALID_STATUS:
        raise HTTPException(status_code=400, detail="Invalid status")

    if ticket_data.priority is not None and ticket_data.priority not in VALID_PRIORITY:
        raise HTTPException(status_code=400, detail="Invalid priority")

    if ticket_data.requester_id is not None:
        requester = db.query(User).filter(User.id == ticket_data.requester_id).first()
        if not requester:
            raise HTTPException(status_code=404, detail="Requester not found")
        if requester.role != "solicitante":
            raise HTTPException(status_code=400, detail="Requester must be a solicitante")
        ticket.requester_id = ticket_data.requester_id

    if ticket_data.assignee_id is not None:
        assignee = db.query(User).filter(User.id == ticket_data.assignee_id).first()
        if not assignee:
            raise HTTPException(status_code=404, detail="Assignee not found")
        if assignee.role != "analista":
            raise HTTPException(status_code=400, detail="Assignee must be an analista")
        ticket.assignee_id = ticket_data.assignee_id

    if ticket_data.category_id is not None:
        category = db.query(Category).filter(Category.id == ticket_data.category_id).first()
        if not category:
            raise HTTPException(status_code=404, detail="Category not found")
        ticket.category_id = ticket_data.category_id

    if ticket_data.team_id is not None:
        team = db.query(Team).filter(Team.id == ticket_data.team_id).first()
        if not team:
            raise HTTPException(status_code=404, detail="Team not found")
        ticket.team_id = ticket_data.team_id

    if ticket_data.title is not None:
        ticket.title = ticket_data.title

    if ticket_data.description is not None:
        ticket.description = ticket_data.description

    if ticket_data.status is not None:
        ticket.status = ticket_data.status

    if ticket_data.priority is not None:
        ticket.priority = ticket_data.priority

    if ticket_data.status is not None and ticket_data.status != old_status:
        history = TicketHistory(
            ticket_id=ticket.id,
            user_id=user.id,
            field_changed="status",
            old_value=old_status,
            new_value=ticket_data.status,
            description=f"Status changed from '{old_status}' to '{ticket_data.status}'"
        )
        db.add(history)

    if ticket_data.assignee_id is not None and ticket_data.assignee_id != old_assignee_id:
        history = TicketHistory(
            ticket_id=ticket.id,
            user_id=user.id,
            field_changed="assignee_id",
            old_value=str(old_assignee_id) if old_assignee_id is not None else None,
            new_value=str(ticket_data.assignee_id),
            description=f"Assignee changed from '{old_assignee_id}' to '{ticket_data.assignee_id}'"
        )
        db.add(history)

    if ticket_data.priority is not None and ticket_data.priority != old_priority:
        history = TicketHistory(
            ticket_id=ticket.id,
            user_id=user.id,
            field_changed="priority",
            old_value=old_priority,
            new_value=ticket_data.priority,
            description=f"Priority changed from '{old_priority}' to '{ticket_data.priority}'"
        )
        db.add(history)

    db.commit()
    db.refresh(ticket)
    return ticket


@router.delete("/{ticket_id}")
def delete_ticket(ticket_id: int, db: Session = Depends(get_db)):
    ticket = db.query(Ticket).filter(Ticket.id == ticket_id).first()
    if not ticket:
        raise HTTPException(status_code=404, detail="Ticket not found")

    db.delete(ticket)
    db.commit()
    return {"message": "Ticket deleted successfully"}


@router.get("/{ticket_id}/history", response_model=list[TicketHistoryResponse])
def list_ticket_history(ticket_id: int, db: Session = Depends(get_db)):
    ticket = db.query(Ticket).filter(Ticket.id == ticket_id).first()
    if not ticket:
        raise HTTPException(status_code=404, detail="Ticket not found")

    history = (
        db.query(TicketHistory)
        .filter(TicketHistory.ticket_id == ticket_id)
        .order_by(TicketHistory.created_at.asc())
        .all()
    )

    return history