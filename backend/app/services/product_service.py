from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.models import Product
from app.repositories.product_repository import ProductRepository
from app.schemas.product import ProductCreate, ProductUpdate


class ProductService:
    @staticmethod
    def list_products(
        db: Session,
        *,
        category: str | None = None,
        size: str | None = None,
        color: str | None = None,
        min_price: float | None = None,
        max_price: float | None = None,
        search: str | None = None,
    ) -> list[Product]:
        return ProductRepository.list(
            db,
            category=category,
            size=size,
            color=color,
            min_price=min_price,
            max_price=max_price,
            search=search,
        )

    @staticmethod
    def get_product_or_404(db: Session, product_id: int) -> Product:
        product = ProductRepository.get_by_id(db, product_id)
        if not product or not product.is_active:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Product not found")
        return product

    @staticmethod
    def list_admin_products(db: Session) -> list[Product]:
        return ProductRepository.list_all(db)

    @staticmethod
    def create_product(db: Session, payload: ProductCreate) -> Product:
        return ProductRepository.create(db, payload)

    @staticmethod
    def update_product(db: Session, product_id: int, payload: ProductUpdate) -> Product:
        product = ProductRepository.get_by_id(db, product_id)
        if not product:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Product not found")
        return ProductRepository.update(db, product, payload)
