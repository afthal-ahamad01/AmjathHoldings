/* eslint-disable @typescript-eslint/no-unused-vars */
"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { Plus, Search, Filter, Edit, Trash2, ArrowLeft, Package, MoreHorizontal, X, Eye, CheckCircle, Star } from "lucide-react"
import { collection, getDocs, doc, deleteDoc, addDoc, updateDoc, serverTimestamp, Timestamp } from "firebase/firestore"
import { db } from "@/lib/firebase"
import AdminProductForm from '../../../components/admin/admin-product-form';
import "../../../styles/admin/admin-products.css"
import { ExtendedProduct } from '../../../lib/types';

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [isLoading, setIsLoading] = useState(true)
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [viewingProduct, setViewingProduct] = useState<Product | null>(null);
  const router = useRouter()
  const { toast } = useToast()

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        const token = localStorage.getItem("adminToken");
        if (!token) {
          router.push("/admin/login");
          return;
        }

        const querySnapshot = await getDocs(collection(db, "products"));
        const productsData = querySnapshot.docs.map(doc => {
          const data = doc.data();
          return {
            id: doc.id,
            name: data.name || '',
            slug: data.slug || '',
            description: data.description || '',
            price: data.price || 0,
            priceEnabled: data.priceEnabled !== undefined ? data.priceEnabled : data.price > 0, // Handle backward compatibility
            image: data.image || '/placeholder.svg',
            category: data.category || '',
            featured: data.featured || false,
            rating: data.rating || 0,
            priceUnit: data.priceUnit || 'per kg',
            priceNote: data.priceNote || 'Bulk pricing available',
            origin: data.origin || 'Sri Lanka',
            processing: data.processing || 'Traditional & Modern Methods',
            packaging: data.packaging || 'Bulk (25kg bags) & Consumer Packs',
            shelfLife: data.shelfLife || '24 Months (Proper Storage)',
            certifications: data.certifications || ['ISO 22000', 'HACCP', 'Organic', 'Global GAP'],
            moq: data.moq || '1 Metric Ton',
            availability: data.availability || 'Year Round',
            highlights: data.highlights || ['100% Natural & Organic', 'Export Quality Certified', 'Sustainably Sourced'],
            availableSizes: data.availableSizes || [
              { value: "50", unit: "ml" },
              { value: "100", unit: "ml" },
              { value: "250", unit: "ml" },
              { value: "500", unit: "ml" },
              { value: "1", unit: "L" },
              { value: "5", unit: "L" },
              { value: "20", unit: "L" },
              { value: "200", unit: "L" },
            ],
            images: data.images || [],
            features: data.features || [],
            createdAt: data.createdAt,
            updatedAt: data.updatedAt
          } as Product;
        });
        
        setProducts(productsData);
      } catch (error) {
        console.error("Error loading products:", error);
        toast({
          title: "Error",
          description: "Could not load products",
          variant: "destructive"
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, [router, toast]);

  const handleDeleteProduct = async (id: string) => {
    try {
      await deleteDoc(doc(db, "products", id))
      setProducts(products.filter((p) => p.id !== id))
      
      toast({
        title: "Success",
        description: "Product deleted successfully",
      })
    } catch (error) {
      console.error("Error deleting product:", error)
      toast({
        title: "Error",
        description: "Failed to delete product",
        variant: "destructive"
      })
    }
  }

  const handleViewProduct = (product: Product) => {
  setViewingProduct(product);
};

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product)
    setShowAddForm(true)
  }

  const handleAddSuccess = () => {
    setShowAddForm(false);
    setEditingProduct(null);
    // Refresh products
    setIsLoading(true);
    const fetchProducts = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "products"));
        const productsData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as Product[];
        setProducts(productsData);
      } catch (error) {
        console.error("Error refreshing products:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
  };

const handleSubmitProduct = async (productData: ExtendedProduct) => {
  try {
    if (editingProduct) {
      // Prepare the update data (exclude id and createdAt)
      const { id, ...updateData } = productData;
      
      // Add updatedAt timestamp
      const dataWithTimestamp = {
        ...updateData,
        updatedAt: serverTimestamp()
      };

      // Update the document in Firestore
      await updateDoc(doc(db, "products", id), dataWithTimestamp);
      
      toast({
        title: "Success",
        description: "Product updated successfully!",
      });
    } else {
      // Create new product
      const newProduct = {
        ...productData,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      };
      
      // Add the new document to Firestore
      await addDoc(collection(db, "products"), newProduct);
      
      toast({
        title: "Success",
        description: "Product created successfully!",
      });
    }
    
    // Refresh the product list
    handleAddSuccess();
  } catch (error) {
    console.error("Error saving product:", error);
    toast({
      title: "Error",
      description: "Failed to save product. Please try again.",
      variant: "destructive",
    });
  }
};

  const filteredProducts = products.filter(
    (product) =>
      (selectedCategory === "all" || product.category === selectedCategory) &&
      (product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase())),
  )

  const categories = ["all", ...new Set(products.map((p) => p.category))]

  if (isLoading) {
    return (
      <div className="admin-loading">
        <div className="loading-spinner"></div>
        <p>Loading products...</p>
      </div>
    )
  }

return (
    <div className="admin-products">
      {/* Header */}
      <div className="products-header">
        <div className="header-left">
          <Link href="/admin/dashboard" className="back-link">
            <ArrowLeft className="w-5 h-5" />
            Back to Dashboard
          </Link>
          <div>
            <h1 className="appage-title">Products Management</h1>
            <p className="appage-subtitle">Manage your product catalog</p>
          </div>
        </div>
        <Button 
          className="add-product-btn" 
          onClick={() => {
            setEditingProduct(null)
            setShowAddForm(true)
          }}
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Product
        </Button>
      </div>

      {/* Filters */}
      <Card className="afilters-card">
        <div className="afilters-content">
          <div className="asearch-container">
            <Search className="asearch-icon" />
            <Input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="asearch-input"
            />
          </div>

          <div className="afilter-container">
            <Filter className="afilter-icon" />
            <select
              className="afilter-select"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category === "all" ? "All Categories" : category}
                </option>
              ))}
            </select>
          </div>

          <div className="aresults-count">
            <span>{filteredProducts.length} products found</span>
          </div>
        </div>
      </Card>

      {/* Products Grid */}
      <div className="aproducts-grid">
        {filteredProducts.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="aproduct-card">
              <div className="aproduct-image">
                <Image
                  src={product.image || "/placeholder.svg?height=200&width=200"}
                  alt={product.name}
                  fill
                  className="aproduct-img"
                />
                <div className="aproduct-overlay">
                  <Button 
                    size="sm" 
                    variant="secondary" 
                    className="aoverlay-btn"
                    onClick={() => handleViewProduct(product)}
                  >
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button 
                    size="sm" 
                    variant="secondary" 
                    className="aoverlay-btn"
                    onClick={() => handleEditProduct(product)}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    className="aoverlay-btn"
                    onClick={() => handleDeleteProduct(product.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="aproduct-content">
                <div className="aproduct-header">
                  <h3 className="aproduct-name">{product.name}</h3>
                  <Button variant="ghost" size="sm" className="more-btn">
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </div>

                <Badge variant="outline" className="acategory-badge">
                  {product.category}
                </Badge>

                {/* <p className="aproduct-description">{product.description}</p> */}

                <div className="aproduct-footer">
                  <div className="aproduct-price">
                    <span className="aprice-label">Price:</span>
                    {product.priceEnabled ? (
                      <span className="aprice-value">${product.price}</span>
                    ) : (
                      <span className="negotiable-text">Negotiable</span>
                    )}
                  </div>

                  {product.featured && <Badge className="afeatured-badge">Featured</Badge>}
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <Card className="empty-state">
          <div className="empty-content">
            <Package className="empty-icon" />
            <h3 className="empty-title">No products found</h3>
            <p className="empty-description">
              No products match your current search criteria. Try adjusting your filters or add a new product.
            </p>
            <Button 
              className="empty-action"
              onClick={() => {
                setEditingProduct(null)
                setShowAddForm(true)
              }}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add First Product
            </Button>
          </div>
        </Card>
      )}

      {/* Product Form Modal */}
       {showAddForm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-3xl">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">
                  {editingProduct ? "Edit Product" : "Add New Product"}
                </h2>
                <button 
                  onClick={() => {
                    setShowAddForm(false);
                    setEditingProduct(null);
                  }}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <AdminProductForm 
                product={editingProduct || undefined}
                onSubmit={handleSubmitProduct}
                onSuccess={handleAddSuccess} // Fixed: Pass the function reference
                onCancel={() => {
                  setShowAddForm(false);
                  setEditingProduct(null);
                }}
                title={editingProduct ? "Edit Product" : "Add Product"}
              />
            </div>
          </Card>
        </div>
      )}


      {viewingProduct && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center p-4 overflow-y-auto">
          <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">{viewingProduct.name}</h2>
                <button 
                  onClick={() => setViewingProduct(null)}
                  className="text-black-900 hover:text-gray-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                {/* Left Column - Images */}
                <div>
                  <div className="relative h-64 w-full mb-4 rounded-lg overflow-hidden">
                    <Image
                      src={viewingProduct.image || "/placeholder.svg"}
                      alt={viewingProduct.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  
                  {/* Additional Images */}
                  {viewingProduct.images && viewingProduct.images.length > 0 && (
                    <div className="grid grid-cols-3 gap-2">
                      {viewingProduct.images.map((img, index) => (
                        <div key={index} className="relative h-24 rounded-md overflow-hidden">
                          <Image
                            src={img}
                            alt={`${viewingProduct.name} ${index + 1}`}
                            fill
                            className="object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                
                {/* Right Column - Details */}
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">{viewingProduct.category}</Badge>
                    {viewingProduct.featured && (
                      <Badge variant="secondary">Featured</Badge>
                    )}
                  </div>
                  
                  {/* Basic Info */}
                  <div className="space-y-2">
                    <h3 className="font-medium text-lg">Product Information</h3>
                    <p className="text-white-600">{viewingProduct.description}</p>
                    {viewingProduct.priceEnabled ? (
                      <>
                        <p className="font-medium">
                          Price: ${viewingProduct.price} {viewingProduct.priceUnit && `(${viewingProduct.priceUnit})`}
                        </p>
                        {viewingProduct.priceNote && (
                          <p className="text-sm text-gray-500">{viewingProduct.priceNote}</p>
                        )}
                      </>
                    ) : (
                      <p className="font-medium text-blue-600">Price: Negotiable</p>
                    )}
                  </div>
            
            {/* Specifications */}
            <div className="space-y-2">
              <h3 className="font-medium text-lg">Specifications</h3>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <span className="font-medium">Origin:</span> {viewingProduct.origin || 'N/A'}
                </div>
                <div>
                  <span className="font-medium">Processing:</span> {viewingProduct.processing || 'N/A'}
                </div>
                <div>
                  <span className="font-medium">Packaging:</span> {viewingProduct.packaging || 'N/A'}
                </div>
                <div>
                  <span className="font-medium">Shelf Life:</span> {viewingProduct.shelfLife || 'N/A'}
                </div>
                <div>
                  <span className="font-medium">MOQ:</span> {viewingProduct.moq || 'N/A'}
                </div>
                <div>
                  <span className="font-medium">Availability:</span> {viewingProduct.availability || 'N/A'}
                </div>
              </div>
            </div>
            
            {/* Certifications */}
            {viewingProduct.certifications && viewingProduct.certifications.length > 0 && (
              <div className="space-y-2">
                <h3 className="font-medium text-lg">Certifications</h3>
                <div className="flex flex-wrap gap-2">
                  {viewingProduct.certifications.map((cert, index) => (
                    <Badge key={index} variant="outline">
                      {cert}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
            
            {/* Available Sizes */}
            {viewingProduct.availableSizes && viewingProduct.availableSizes.length > 0 && (
              <div className="space-y-2">
                <h3 className="font-medium text-lg">Available Sizes</h3>
                <div className="flex flex-wrap gap-2">
                  {viewingProduct.availableSizes.map((size, index) => (
                    <Badge key={index} variant="outline">
                      {size.value} {size.unit}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
            
            {/* Highlights */}
            {viewingProduct.highlights && viewingProduct.highlights.length > 0 && (
              <div className="space-y-2">
                <h3 className="font-medium text-lg">Highlights</h3>
                <ul className="space-y-1">
                  {viewingProduct.highlights.map((highlight, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="h-4 w-4 mt-0.5 mr-2 text-green-500 flex-shrink-0" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            
            {/* Features */}
            {viewingProduct.features && viewingProduct.features.length > 0 && (
              <div className="space-y-2">
                <h3 className="font-medium text-lg">Features</h3>
                <div className="space-y-4">
                  {viewingProduct.features.map((feature, index) => (
                    <div key={index} className="border rounded-lg p-3">
                      <h4 className="font-medium">{feature.title}</h4>
                      <p className="text-white-400 text-sm mt-1">{feature.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Card>
  </div>
)}
    </div>
    
  )
  
}


interface Product {
  id: string
  name: string
  slug: string
  description: string
  priceEnabled:boolean
  price: number
  image: string
  category: string
  featured: boolean
  rating?: number
  priceUnit?: string
  origin?: string
  processing?: string
  packaging?: string
  shelfLife?: string
  certifications?: string[]
  moq?: string
  availability?: string
  highlights?: string[]
  availableSizes?: Array<{ value: string; unit: string }>
  images?: string[]
  features?: Array<{ title: string; description: string }>
  priceNote?: string
  createdAt?: Timestamp
  updatedAt?: Timestamp
}