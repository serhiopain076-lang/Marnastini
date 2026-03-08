from decimal import Decimal

from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.models import Order, OrderItem
from app.repositories.order_repository import OrderRepository
from app.repositories.product_repository import ProductRepository
from app.schemas.order import OrderCreate


class OrderService:
    @staticmethod
    def list_orders(db: Session) -> list[Order]:
        return OrderRepository.list(db)

    @staticmethod
    def create_order(db: Session, payload: OrderCreate) -> Order:
        if not payload.items:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Order items are required")

        product_map = ProductRepository.get_by_ids(db, [item.product_id for item in payload.items])
        order = Order(
            user_id=payload.user_id,
            customer_name=payload.customer_name,
            customer_email=payload.customer_email,
            shipping_address=payload.shipping_address,
            status="confirmed",
            total_amount=Decimal("0.00"),
        )

        total = Decimal("0.00")
        for item in payload.items:
            product = product_map.get(item.product_id)
            if not product or not product.is_active:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail=f"Product {item.product_id} not found",
                )
            if product.stock < item.quantity:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail=f"Insufficient stock for {product.name}",
                )

            product.stock -= item.quantity
            line_total = Decimal(product.price) * item.quantity
            total += line_total
            order.items.append(
                OrderItem(
                    product_id=product.id,
                    quantity=item.quantity,
                    unit_price=product.price,
                )
            )

        order.total_amount = total
        db.add(order)
        db.commit()
        db.refresh(order)
        return order
