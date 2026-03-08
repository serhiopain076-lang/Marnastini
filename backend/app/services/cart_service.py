from decimal import Decimal

from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.repositories.product_repository import ProductRepository
from app.schemas.cart import CartLinePreview, CartPreviewRequest, CartPreviewResponse


class CartService:
    @staticmethod
    def preview(db: Session, payload: CartPreviewRequest) -> CartPreviewResponse:
        if not payload.items:
            return CartPreviewResponse(items=[], subtotal=Decimal("0.00"))

        product_map = ProductRepository.get_by_ids(db, [item.product_id for item in payload.items])
        subtotal = Decimal("0.00")
        lines: list[CartLinePreview] = []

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

            unit_price = Decimal(product.price)
            line_total = unit_price * item.quantity
            subtotal += line_total
            lines.append(
                CartLinePreview(
                    product_id=product.id,
                    name=product.name,
                    quantity=item.quantity,
                    unit_price=unit_price,
                    line_total=line_total,
                )
            )

        return CartPreviewResponse(items=lines, subtotal=subtotal)
