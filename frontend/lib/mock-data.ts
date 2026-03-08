import { Product } from "@/lib/types";

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Silk Atelier Dress",
    description: "Bias-cut silk midi dress with a fluid silhouette and sculpted neckline.",
    price: "420.00",
    category: "Dresses",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Ivory", "Black"],
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1495121605193-b116b5b09a19?auto=format&fit=crop&w=1200&q=80"
    ],
    stock: 20,
    is_active: true
  },
  {
    id: 2,
    name: "Tailored Contour Blazer",
    description: "Single-breasted structured blazer crafted for a sharp, elegant profile.",
    price: "380.00",
    category: "Outerwear",
    sizes: ["S", "M", "L"],
    colors: ["Camel", "Black"],
    images: [
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80"
    ],
    stock: 14,
    is_active: true
  },
  {
    id: 3,
    name: "Satin Column Skirt",
    description: "High-waist satin skirt with a clean drape designed for day-to-evening looks.",
    price: "260.00",
    category: "Skirts",
    sizes: ["XS", "S", "M"],
    colors: ["Pearl", "Espresso"],
    images: [
      "https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80"
    ],
    stock: 18,
    is_active: true
  },
  {
    id: 4,
    name: "Architectural Evening Gown",
    description: "Floor-length gown with pleated structure and dramatic movement.",
    price: "890.00",
    category: "Dresses",
    sizes: ["XS", "S", "M"],
    colors: ["Black", "Burgundy"],
    images: [
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=1200&q=80"
    ],
    stock: 6,
    is_active: true
  }
];
