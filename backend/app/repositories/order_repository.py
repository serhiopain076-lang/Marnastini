from sqlalchemy import select
from sqlalchemy.orm import Session, selectinload

from app.models import Order


class OrderRepository:
    @staticmethod
    def list(db: Session) -> list[Order]:
        query = select(Order).options(selectinload(Order.items)).order_by(Order.created_at.desc())
        return list(db.scalars(query).all())

    @staticmethod
    def get_by_id(db: Session, order_id: int) -> Order | None:
        query = select(Order).options(selectinload(Order.items)).where(Order.id == order_id)
        return db.scalars(query).first()
