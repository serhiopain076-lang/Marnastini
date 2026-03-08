from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.schemas.cart import CartPreviewRequest, CartPreviewResponse
from app.services.cart_service import CartService

router = APIRouter(prefix="/cart", tags=["cart"])


@router.post("", response_model=CartPreviewResponse)
def preview_cart(payload: CartPreviewRequest, db: Session = Depends(get_db)) -> CartPreviewResponse:
    return CartService.preview(db, payload)
