from fastapi.security import HTTPBearer
from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware

from app.db.database import engine
from app.db.base import Base

from app.models.user import User
from app.models.team import Team
from app.models.category import Category
from app.models.ticket import Ticket

from app.routers import auth
from app.routers import user, teams, categories, tickets
from app.routers.comments import router as comments_router
from app.routers.metrics import router as metrics_router

security = HTTPBearer()
app = FastAPI(title="OpsMind API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:5174"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(user.router)
app.include_router(teams.router)
app.include_router(categories.router)
app.include_router(tickets.router)
app.include_router(auth.router)
app.include_router(comments_router)
app.include_router(metrics_router)

Base.metadata.create_all(bind=engine)

@app.get("/")
def root():
    return {"message": "OpsMinds API running"}