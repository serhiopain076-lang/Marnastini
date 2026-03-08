import { MOCK_PRODUCTS } from "@/lib/mock-data";
import { CartItem, CartPreviewResponse, Order, OrderPayload, Product, ProductFilters, ProductPayload } from "@/lib/types";

const API_PREFIX = "/api/v1";

const getApiBaseUrl = (): string => {
  if (typeof window === "undefined") {
    return process.env.INTERNAL_API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
  }
  return process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
};

const buildQueryString = (params: ProductFilters): string => {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") {
      return;
    }
    query.set(key, String(value));
  });
  const serialized = query.toString();
  return serialized ? `?${serialized}` : "";
};

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const url = `${getApiBaseUrl()}${API_PREFIX}${path}`;
  const response = await fetch(url, {
    ...init,
    cache: "no-store",
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {})
    }
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Request failed: ${response.status}`);
  }

  return (await response.json()) as T;
}

export const getProducts = async (filters: ProductFilters = {}): Promise<Product[]> => {
  try {
    return await request<Product[]>(`/products${buildQueryString(filters)}`);
  } catch {
    return MOCK_PRODUCTS;
  }
};

export const getProduct = async (id: number): Promise<Product | null> => {
  try {
    return await request<Product>(`/products/${id}`);
  } catch {
    return MOCK_PRODUCTS.find((product) => product.id === id) ?? null;
  }
};

export const previewCart = async (items: CartItem[]): Promise<CartPreviewResponse> => {
  return request<CartPreviewResponse>("/cart", {
    method: "POST",
    body: JSON.stringify({
      items: items.map((item) => ({
        product_id: item.product.id,
        quantity: item.quantity
      }))
    })
  });
};

export const createOrder = async (payload: OrderPayload): Promise<Order> => {
  return request<Order>("/orders", {
    method: "POST",
    body: JSON.stringify(payload)
  });
};

export const getAdminProducts = async (): Promise<Product[]> => {
  return request<Product[]>("/admin/products");
};

export const getAdminProduct = async (id: number): Promise<Product> => {
  return request<Product>(`/admin/products/${id}`);
};

export const createAdminProduct = async (payload: ProductPayload): Promise<Product> => {
  return request<Product>("/admin/products", {
    method: "POST",
    body: JSON.stringify(payload)
  });
};

export const updateAdminProduct = async (id: number, payload: Partial<ProductPayload>): Promise<Product> => {
  return request<Product>(`/admin/products/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload)
  });
};

export const getAdminOrders = async (): Promise<Order[]> => {
  return request<Order[]>("/admin/orders");
};
