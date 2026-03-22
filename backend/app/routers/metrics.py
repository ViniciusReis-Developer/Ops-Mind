from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.db.database import get_db
from app.models.ticket import Ticket

router = APIRouter(prefix="/metrics", tags=["Metrics"])


@router.get("/total")
def total_tickets(db: Session = Depends(get_db)):
    total = db.query(func.count(Ticket.id)).scalar()
    return {"total_tickets": total}

@router.get("/by-status")
def tickets_by_status(db: Session = Depends(get_db)):
    results = (
        db.query(Ticket.status, func.count(Ticket.id))
        .group_by(Ticket.status)
        .all()
    )

    return {
        "by_status": [
            {"status": status, "count": count}
            for status, count in results
        ]
    }

@router.get("/critical")
def critical_tickets(db: Session = Depends(get_db)):
    count = (
        db.query(func.count(Ticket.id))
        .filter(Ticket.priority == "high")
        .scalar()
    )

    return {"critical_tickets": count}
