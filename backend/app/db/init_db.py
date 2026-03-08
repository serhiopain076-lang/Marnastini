from sqlalchemy import func, select

from app.data.sample_products import SAMPLE_PRODUCTS
from app.db.base import Base
from app.db.session import SessionLocal, engine
from app.models import Product


def seed_products() -> None:
    with SessionLocal() as db:
        existing_count = db.scalar(select(func.count(Product.id))) or 0
        if existing_count > 0:
            return

        for payload in SAMPLE_PRODUCTS:
            db.add(Product(**payload))
        db.commit()


def init_db() -> None:
    Base.metadata.create_all(bind=engine)
    seed_products()
