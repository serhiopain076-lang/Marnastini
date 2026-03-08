export type Product = {
  id: number;
  name: string;
  description: string;
  price: string;
  category: string;
  sizes: string[];
  colors: string[];
  images: string[];
  stock: number;
  is_active: boolean;
};

export type ProductFilters = {
  category?: string;
  size?: string;
  color?: string;
  min_price?: string | number;
  max_price?: string | number;
  search?: string;
};

export type CartItem = {
  product: Product;
  quantity: number;
};

export type CartPreviewLine = {
  product_id: number;
  name: string;
  quantity: number;
  unit_price: string;
  line_total: string;
};

export type CartPreviewResponse = {
  items: CartPreviewLine[];
  subtotal: string;
};

export type OrderPayload = {
  user_id?: number | null;
  customer_name: string;
  customer_email: string;
  shipping_address: {
    line1: string;
    line2?: string;
    city: string;
    region: string;
    postal_code: string;
    country: string;
  };
  items: Array<{
    product_id: number;
    quantity: number;
  }>;
};

export type Order = {
  id: number;
  status: string;
  total_amount: string;
  customer_name: string;
  customer_email: string;
  shipping_address: Record<string, string>;
  created_at: string;
  items: Array<{
    id: number;
    product_id: number;
    quantity: number;
    unit_price: string;
  }>;
};

export type ProductPayload = {
  name: string;
  description: string;
  price: number;
  category: string;
  sizes: string[];
  colors: string[];
  images: string[];
  stock: number;
  is_active?: boolean;
};
