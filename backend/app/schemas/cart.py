from decimal import Decimal

from pydantic import BaseModel, Field


class CartItemRequest(BaseModel):
    product_id: int
    quantity: int = Field(ge=1)


class CartPreviewRequest(BaseModel):
    items: list[CartItemRequest] = Field(default_factory=list)


class CartLinePreview(BaseModel):
    product_id: int
    name: str
    quantity: int
    unit_price: Decimal
    line_total: Decimal


class CartPreviewResponse(BaseModel):
    items: list[CartLinePreview]
    subtotal: Decimal
