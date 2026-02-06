export interface Product {
 id: string
  name: string
  slug: string
  description: string
  price: number
  image: string
  category: string
  rating?: number
  featured?: boolean  // Make it optional
  priceUnit?: string
  priceNote?: string
  origin?: string
  processing?: string
  packaging?: string
  shelfLife?: string
  certifications?: string[]
  moq?: string
  availability?: string
  highlights?: string[]
  availableSizes?: {
    value: string
    unit: string
  }[]
  specifications?: {
    label: string
    value: string
  }[]
  images?: string[]
}

export interface Order {
  id: string
  orderNumber: string
  name: string
  email: string
  contactNo: string
  company?: string
  selectedProducts: string[]
  message: string
  status: "pending" | "processing" | "completed" | "cancelled"
  priority: "low" | "medium" | "high"
  createdAt: string
  updatedAt: string
  notes?: string
}

export interface OrderFormData {
  name: string
  email: string
  contactNo: string
  company?: string
  selectedProducts: string[]
  message: string
}

export interface ExtendedProduct extends Product {
  rating?: number
  priceUnit?: string
  priceNote?: string
  origin?: string
  processing?: string
  packaging?: string
  shelfLife?: string
  certifications?: string[]
  moq?: string
  availability?: string
  highlights?: string[]
  specifications?: {
    label: string
    value: string
  }[]
  images?: string[]
}
