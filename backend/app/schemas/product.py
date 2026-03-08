from decimal import Decimal

from pydantic import BaseModel, ConfigDict, Field


class ProductBase(BaseModel):
    name: str = Field(min_length=2, max_length=255)
    description: str = Field(min_length=10)
    price: Decimal = Field(ge=0)
    category: str = Field(min_length=2, max_length=100)
    sizes: list[str] = Field(default_factory=list)
    colors: list[str] = Field(default_factory=list)
    images: list[str] = Field(default_factory=list)
    stock: int = Field(ge=0)


class ProductCreate(ProductBase):
    is_active: bool = True


class ProductUpdate(BaseModel):
    name: str | None = None
    description: str | None = None
    price: Decimal | None = Field(default=None, ge=0)
    category: str | None = None
    sizes: list[str] | None = None
    colors: list[str] | None = None
    images: list[str] | None = None
    stock: int | None = Field(default=None, ge=0)
    is_active: bool | None = None


class ProductOut(ProductBase):
    id: int
    is_active: bool

    model_config = ConfigDict(from_attributes=True)
