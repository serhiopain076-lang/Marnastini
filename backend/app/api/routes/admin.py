from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.repositories.product_repository import ProductRepository
from app.schemas.order import OrderOut
from app.schemas.product import ProductCreate, ProductOut, ProductUpdate
from app.services.order_service import OrderService
from app.services.product_service import ProductService

router = APIRouter(prefix="/admin", tags=["admin"])


@router.get("/products", response_model=list[ProductOut])
def list_admin_products(db: Session = Depends(get_db)) -> list[ProductOut]:
    return ProductService.list_admin_products(db)


@router.get("/products/{product_id}", response_model=ProductOut)
def get_admin_product(product_id: int, db: Session = Depends(get_db)) -> ProductOut:
    product = ProductRepository.get_by_id(db, product_id)
    if not product:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Product not found")
    return product


@router.post("/products", response_model=ProductOut, status_code=status.HTTP_201_CREATED)
def create_admin_product(payload: ProductCreate, db: Session = Depends(get_db)) -> ProductOut:
    return ProductService.create_product(db, payload)


@router.put("/products/{product_id}", response_model=ProductOut)
def update_admin_product(product_id: int, payload: ProductUpdate, db: Session = Depends(get_db)) -> ProductOut:
    return ProductService.update_product(db, product_id, payload)


@router.get("/orders", response_model=list[OrderOut])
def list_admin_orders(db: Session = Depends(get_db)) -> list[OrderOut]:
    return OrderService.list_orders(db)
