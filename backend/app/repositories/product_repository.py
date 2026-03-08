from sqlalchemy import Select, select
from sqlalchemy.orm import Session

from app.models import Product
from app.schemas.product import ProductCreate, ProductUpdate


class ProductRepository:
    @staticmethod
    def _public_query() -> Select[tuple[Product]]:
        return select(Product).where(Product.is_active.is_(True))

    @staticmethod
    def list(
        db: Session,
        *,
        category: str | None = None,
        size: str | None = None,
        color: str | None = None,
        min_price: float | None = None,
        max_price: float | None = None,
        search: str | None = None,
    ) -> list[Product]:
        query = ProductRepository._public_query()

        if category:
            query = query.where(Product.category == category)
        if size:
            query = query.where(Product.sizes.any(size))
        if color:
            query = query.where(Product.colors.any(color))
        if min_price is not None:
            query = query.where(Product.price >= min_price)
        if max_price is not None:
            query = query.where(Product.price <= max_price)
        if search:
            query = query.where(Product.name.ilike(f"%{search}%"))

        query = query.order_by(Product.created_at.desc())
        return list(db.scalars(query).all())

    @staticmethod
    def list_all(db: Session) -> list[Product]:
        query = select(Product).order_by(Product.created_at.desc())
        return list(db.scalars(query).all())

    @staticmethod
    def get_by_id(db: Session, product_id: int) -> Product | None:
        return db.get(Product, product_id)

    @staticmethod
    def get_by_ids(db: Session, product_ids: list[int]) -> dict[int, Product]:
        if not product_ids:
            return {}
        query = select(Product).where(Product.id.in_(set(product_ids)))
        products = list(db.scalars(query).all())
        return {product.id: product for product in products}

    @staticmethod
    def create(db: Session, payload: ProductCreate) -> Product:
        product = Product(**payload.model_dump())
        db.add(product)
        db.commit()
        db.refresh(product)
        return product

    @staticmethod
    def update(db: Session, product: Product, payload: ProductUpdate) -> Product:
        for field, value in payload.model_dump(exclude_unset=True).items():
            setattr(product, field, value)
        db.commit()
        db.refresh(product)
        return product
