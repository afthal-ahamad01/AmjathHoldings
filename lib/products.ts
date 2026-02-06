export interface Product {
id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  image: string;
  category: string;
  featured: boolean;
  // Add other fields that exist in your Firestore documents
  rating?: number;
  priceUnit?: string;
  availableSizes?: {
    value: string
    unit: string
  }[]
}

export const products: Product[] = [
  // Coconut Products
]
