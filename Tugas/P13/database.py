import os

from dotenv import load_dotenv
from fastapi import HTTPException
from sqlalchemy import create_engine
from sqlalchemy.orm import Session

load_dotenv()

DATABASE_URL = os.environ.get("DATABASE_URL", "")
engine = create_engine(DATABASE_URL, pool_pre_ping=True) if DATABASE_URL else None


def get_db():
    if engine is None:
        raise HTTPException(
            status_code=503,
            detail="Database belum dikonfigurasi"
        )

    with Session(engine) as db:
        yield db
