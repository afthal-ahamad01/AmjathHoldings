/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @next/next/no-img-element */
"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { X, Upload, Loader2, Plus, Minus } from "lucide-react"
import { addDoc, collection, doc, serverTimestamp, updateDoc } from "firebase/firestore"
import { ref, uploadBytes, getDownloadURL } from "firebase/storage"
import { db, storage } from "@/lib/firebase"
import { toast } from "@/hooks/use-toast"
import "../../styles/admin/product-form.css"

interface ProductSize {
  value: string
  unit: string
}

interface ProductFeature {
  title: string
  description: string
}

interface ExtendedProduct {
  id: string
  name: string
  slug: string
  description: string
  priceEnabled: boolean;
  price: number;
  image: string
  category: string
  featured: boolean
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
  availableSizes?: ProductSize[]
  images?: string[]
  features?: ProductFeature[]
}

interface AdminProductFormProps {
  product?: ExtendedProduct
  onSubmit: (product: ExtendedProduct) => void
  onCancel: () => void
  onSuccess?: () => void
  title: string
}

export default function AdminProductForm({ product, onCancel, onSuccess, title }: AdminProductFormProps) {
  const [formData, setFormData] = useState<ExtendedProduct>({
    id: product?.id || "",
    name: product?.name || "",
    slug: product?.slug || "",
    description: product?.description || "",
    priceEnabled: product?.priceEnabled ?? (product?.price !== undefined && product.price > 0),
    price: product?.price || 0,
    image: product?.image || "/placeholder.svg?height=400&width=400",
    category: product?.category || "",
    featured: product?.featured || false,
    rating: product?.rating || 5,
    priceUnit: product?.priceUnit || "per kg",
    priceNote: product?.priceNote || "Bulk pricing available",
    origin: product?.origin || "Sri Lanka",
    processing: product?.processing || "Traditional & Modern Methods",
    packaging: product?.packaging || "Bulk (25kg bags) & Consumer Packs",
    shelfLife: product?.shelfLife || "24 Months (Proper Storage)",
    certifications: product?.certifications || ["ISO 22000", "HACCP", "Organic", "Global GAP"],
    moq: product?.moq || "1 Metric Ton",
    availability: product?.availability || "Year Round",
    highlights: product?.highlights || ["100% Natural & Organic", "Export Quality Certified", "Sustainably Sourced"],
    availableSizes: product?.availableSizes || [
      { value: "50", unit: "ml" },
      { value: "100", unit: "ml" },
      { value: "250", unit: "ml" },
      { value: "500", unit: "ml" },
      { value: "1", unit: "L" },
      { value: "5", unit: "L" },
      { value: "20", unit: "L" },
      { value: "200", unit: "L" },
    ],
    images: product?.images || [],
    features: product?.features || [],
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false)
  const [priceEnabled, setPriceEnabled] = useState(product?.price !== undefined && product.price > 0);

  useEffect(() => {
    if (product?.image) {
      setImagePreview(product.image)
    }
    if (product?.slug) {
      setSlugManuallyEdited(true)
    }
  }, [product])

  const generateSlug = (name: string): string => {
    return name
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "")
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })

    if (errors[name]) {
      setErrors({ ...errors, [name]: "" })
    }
  }

  const handleSelectChange = (value: string) => {
    setFormData({ ...formData, category: value })
    if (errors.category) {
      setErrors({ ...errors, category: "" })
    }
  }

  const handleSwitchChange = (checked: boolean) => {
    setFormData({ ...formData, featured: checked })
  }

const handlePriceToggle = (enabled: boolean) => {
  setPriceEnabled(enabled);
  if (!enabled) {
    setFormData({ ...formData, price: 0, priceEnabled: false });
  } else {
    setFormData({ 
      ...formData, 
      price: product?.price || 10,
      priceEnabled: true 
    });
  }
};

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const imageUrl = URL.createObjectURL(file)
      setImagePreview(imageUrl)
      setFormData({ ...formData, image: imageUrl })
    }
  }

  const handleAdditionalImagesChange = async (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const files = e.target.files
    if (files && files.length > 0) {
      const newImages = [...(formData.images || [])]
      const imageUrl = URL.createObjectURL(files[0])
      newImages[index] = imageUrl
      setFormData({ ...formData, images: newImages })
    }
  }

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target
    const newFormData = { ...formData, name: value }

    if (!slugManuallyEdited) {
      newFormData.slug = generateSlug(value)
    }

    setFormData(newFormData)

    if (errors.name) {
      setErrors({ ...errors, name: "" })
    }
  }

  const handleSlugChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target
    const cleanSlug = generateSlug(value)
    setFormData({ ...formData, slug: cleanSlug })
    setSlugManuallyEdited(true)

    if (errors.slug) {
      setErrors({ ...errors, slug: "" })
    }
  }

  const handleArrayChange = (field: keyof ExtendedProduct, index: number, value: string) => {
    const currentArray = formData[field] as string[]
    const newArray = [...currentArray]
    newArray[index] = value
    setFormData({ ...formData, [field]: newArray })
  }

  const addArrayItem = (field: keyof ExtendedProduct) => {
    const currentArray = (formData[field] as string[]) || []
    setFormData({ ...formData, [field]: [...currentArray, ""] })
  }

  const removeArrayItem = (field: keyof ExtendedProduct, index: number) => {
    const currentArray = formData[field] as string[]
    const newArray = currentArray.filter((_, i) => i !== index)
    setFormData({ ...formData, [field]: newArray })
  }

  const handleSizeChange = (index: number, field: "value" | "unit", value: string) => {
    const newSizes = [...(formData.availableSizes || [])]
    newSizes[index] = { ...newSizes[index], [field]: value }
    setFormData({ ...formData, availableSizes: newSizes })
  }

  const addSize = () => {
    const newSizes = [...(formData.availableSizes || [])]
    newSizes.push({ value: "", unit: "g" })
    setFormData({ ...formData, availableSizes: newSizes })
  }

  const removeSize = (index: number) => {
    const newSizes = (formData.availableSizes || []).filter((_, i) => i !== index)
    setFormData({ ...formData, availableSizes: newSizes })
  }

const validateForm = () => {
  const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Product name is required"
    }

    if (!formData.slug.trim()) {
      newErrors.slug = "Product slug is required"
    } else if (!/^[a-z0-9-]+$/.test(formData.slug)) {
      newErrors.slug = "Slug can only contain lowercase letters, numbers, and hyphens"
    }

    if (!formData.description.trim()) {
      newErrors.description = "Product description is required"
    }

    if (!formData.category) {
      newErrors.category = "Category is required"
    }

    if (formData.priceEnabled && formData.price <= 0) {
    newErrors.price = "Price must be greater than 0 when enabled";
  }

  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};

  const handleFeatureChange = (index: number, field: keyof ProductFeature, value: string) => {
    const newFeatures = [...(formData.features || [])]
    newFeatures[index] = { ...newFeatures[index], [field]: value }
    setFormData({ ...formData, features: newFeatures })
  }

  const addFeature = () => {
    const newFeatures = [...(formData.features || [])]
    newFeatures.push({ title: "", description: "" })
    setFormData({ ...formData, features: newFeatures })
  }

  const removeFeature = (index: number) => {
    const newFeatures = (formData.features || []).filter((_, i) => i !== index)
    setFormData({ ...formData, features: newFeatures })
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  if (!validateForm()) {
    return;
  }

  setIsSubmitting(true);

    try {
      // 1. Upload main image if it's a new file
      let mainImageUrl = formData.image
      
      if (formData.image.startsWith('blob:')) {
        const response = await fetch(formData.image)
        const blob = await response.blob()
        const imageRef = ref(storage, `products/${formData.slug}/main-image`)
        await uploadBytes(imageRef, blob)
        mainImageUrl = await getDownloadURL(imageRef)
      }

      // 2. Upload additional images
      const additionalImageUrls = await Promise.all(
        (formData.images || []).map(async (image, index) => {
          if (image.startsWith('blob:')) {
            const response = await fetch(image)
            const blob = await response.blob()
            const imageRef = ref(storage, `products/${formData.slug}/additional-${index}`)
            await uploadBytes(imageRef, blob)
            return await getDownloadURL(imageRef)
          }
          return image
        })
      )

      // 3. Prepare product data for Firestore
      const firestoreData = {
        name: formData.name,
        slug: formData.slug,
        description: formData.description,
        price: formData.priceEnabled ? formData.price : 0,
        priceEnabled: formData.priceEnabled,
        image: mainImageUrl,
        images: additionalImageUrls,
        category: formData.category,
        featured: formData.featured,
        rating: formData.rating,
        priceUnit: formData.priceEnabled ? formData.priceUnit : "",
        priceNote: formData.priceNote,
        origin: formData.origin,
        processing: formData.processing,
        packaging: formData.packaging,
        shelfLife: formData.shelfLife,
        certifications: formData.certifications,
        moq: formData.moq,
        availability: formData.availability,
        highlights: formData.highlights,
        availableSizes: formData.availableSizes,
        features: formData.features,
        updatedAt: serverTimestamp()
      }

      // 4. Save to Firestore - either update or create new
      if (formData.id) {
        // Update existing product
        await updateDoc(doc(db, "products", formData.id), firestoreData)
        toast({
          title: "Success",
          description: "Product updated successfully!",
        })
      } else {
        // Create new product
        await addDoc(collection(db, "products"), {
          ...firestoreData,
          createdAt: serverTimestamp()
        })
        toast({
          title: "Success",
          description: "Product created successfully!",
        })
      }

      // 5. Call success callback if provided
      if (onSuccess) {
      onSuccess();
    }

    } catch (error) {
      console.error("Error saving product:", error)
      toast({
        title: "Error",
        description: "Failed to save product. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const unitOptions = [
    { value: "ml", label: "ml (milliliters)" },
    { value: "L", label: "L (liters)" },
    { value: "g", label: "g (grams)" },
    { value: "kg", label: "kg (kilograms)" },
    { value: "oz", label: "oz (ounces)" },
    { value: "lb", label: "lb (pounds)" },
    { value: "pcs", label: "pcs (pieces)" },
    { value: "pack", label: "pack" },
  ]

  return (
    <div className="product-form-overlay">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        className="product-form-container expanded"
      >
        <div className="product-form-header">
          <h2 className="product-form-title">{title}</h2>
          <Button variant="ghost" size="icon" onClick={onCancel} className="close-form-button">
            <X className="h-6 w-6" />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="product-form">
          <div className="comprehensive-form">
            <div className="form-grid">
              {/* Left Column - Main Product Info */}
              <div className="form-left">
                {/* Basic Information Section */}
                <div className="apfform-section">
                  <h3 className="section-title">Basic Information</h3>

                  <div className="form-group">
                    <Label htmlFor="name" className="apfform-label">
                      Product Name <span className="required">*</span>
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleNameChange}
                      className={`apfform-input ${errors.name ? "error" : ""}`}
                      placeholder="Enter product name"
                    />
                    {errors.name && <p className="error-message">{errors.name}</p>}
                  </div>

                  <div className="form-group">
                    <Label htmlFor="slug" className="apfform-label">
                      URL Slug <span className="required">*</span>
                    </Label>
                    <Input
                      id="slug"
                      name="slug"
                      value={formData.slug}
                      onChange={handleSlugChange}
                      className={`apfform-input ${errors.slug ? "error" : ""}`}
                      placeholder="product-url-slug"
                    />
                    {errors.slug && <p className="error-message">{errors.slug}</p>}
                    <p className="help-text">
                      {slugManuallyEdited
                        ? "Manually edited. Only lowercase letters, numbers, and hyphens allowed."
                        : "Auto-generated from product name. You can edit this manually."}
                    </p>
                    {formData.slug && (
                      <p className="slug-preview">
                        Preview URL: <code>/products/{formData.slug}</code>
                      </p>
                    )}
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <Label htmlFor="category" className="apfform-label">
                        Category <span className="required">*</span>
                      </Label>
                      <Select value={formData.category} onValueChange={handleSelectChange}>
                        <SelectTrigger className={`form-select ${errors.category ? "error" : ""}`}>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Coconut Products" className="f-select">Coconut Products</SelectItem>
                          <SelectItem value="Spices & Herbs" className="f-select">Spices & Herbs</SelectItem>
                          <SelectItem value="Tropical Fruits" className="f-select">Tropical Fruits</SelectItem>
                          <SelectItem value="Ayurvedic Products" className="f-select">Ayurvedic Products</SelectItem>
                          <SelectItem value="Tea & Beverages" className="f-select">Tea & Beverages</SelectItem>
                          <SelectItem value="Organic Vegetables" className="f-select">Organic Vegetables</SelectItem>
                        </SelectContent>
                      </Select>
                      {errors.category && <p className="error-message">{errors.category}</p>}
                    </div>

                    <div className="form-group">
                      <Label htmlFor="rating" className="form-label">
                        Rating
                      </Label>
                      <Input
                        id="rating"
                        name="rating"
                        type="number"
                        min="1"
                        max="5"
                        step="0.1"
                        value={formData.rating}
                        onChange={handleChange}
                        className="apfform-input"
                      />
                      <p className="help-text">Rating from 1.0 to 5.0</p>
                    </div>
                  </div>

                  <div className="form-group switch-group">
                    <div className="switch-label">
                      <Label htmlFor="featured" className="apfform-label">
                        Featured Product
                      </Label>
                      <p className="help-text">Featured products appear on the home page</p>
                    </div>
                    <Switch
                      id="featured"
                      checked={formData.featured}
                      onCheckedChange={handleSwitchChange}
                      className="form-switch"
                    />
                  </div>
                </div>

                {/* Pricing Section */}
<div className="form-section">
  <h3 className="section-title">Pricing Information</h3>

  <div className="form-row">
    <div className="form-group">
      <div className="flex items-center justify-between">
        <Label htmlFor="price" className="form-label">
          Price ($) {formData.priceEnabled && <span className="required">*</span>}
        </Label>
        <div className="flex items-center gap-2">
          <Label htmlFor="price-toggle" className="text-sm text-gray-600">
            Enable Price
          </Label>
          <Switch
            id="price-toggle"
            checked={formData.priceEnabled}
            onCheckedChange={handlePriceToggle}
            className="scale-75"
          />
        </div>
      </div>
      <Input
        id="price"
        name="price"
        type="number"
        step="0.01"
        min="0"
        value={formData.price}
        onChange={handleChange}
        className={`apfform-input ${errors.price ? "error" : ""} ${!formData.priceEnabled ? "opacity-50 cursor-not-allowed" : ""}`}
        placeholder="0.00"
        disabled={!formData.priceEnabled}
      />
      {errors.price && <p className="error-message">{errors.price}</p>}
      {!formData.priceEnabled && (
        <p className="help-text text-blue-600">Price is disabled. Product will show Contact for Price</p>
      )}
    </div>

    <div className="form-group">
      <Label htmlFor="priceUnit" className="form-label">
        Price Unit
      </Label>
      <Input
        id="priceUnit"
        name="priceUnit"
        value={formData.priceUnit}
        onChange={handleChange}
        className={`apfform-input ${!formData.priceEnabled ? "opacity-50 cursor-not-allowed" : ""}`}
        placeholder="per kg"
        disabled={!formData.priceEnabled}
      />
    </div>
  </div>

  <div className="form-group">
    <Label htmlFor="priceNote" className="form-label">
      Price Note
    </Label>
    <Input
      id="priceNote"
      name="priceNote"
      value={formData.priceNote}
      onChange={handleChange}
      className={`apfform-input ${!formData.priceEnabled ? "opacity-50 cursor-not-allowed" : ""}`}
      placeholder="Bulk pricing available"
      disabled={!formData.priceEnabled}
    />
  </div>
</div>

                {/* Available Sizes Section */}
                <div className="form-section">
                  <h3 className="section-title">Available Sizes</h3>
                  <p className="help-text">
                    Add different size options for this product (e.g., 50ml, 100ml, 500ml, 1kg)
                  </p>

                  <div className="sizes-section">
                    {(formData.availableSizes || []).map((size, index) => (
                      <div key={index} className="size-input-row">
                        <div className="size-inputs">
                          <div className="form-group">
                            <Label className="form-label-small">Value</Label>
                            <Input
                              value={size.value}
                              onChange={(e) => handleSizeChange(index, "value", e.target.value)}
                              className="form-input size-value-input"
                              placeholder="50"
                              type="number"
                              step="0.1"
                              min="0"
                            />
                          </div>
                          <div className="form-group">
                            <Label className="form-label-small">Unit</Label>
                            <Select value={size.unit} onValueChange={(value) => handleSizeChange(index, "unit", value)}>
                              <SelectTrigger className="form-select size-unit-select">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent className="f-select">
                                {unitOptions.map((unit) => (
                                  <SelectItem key={unit.value} value={unit.value}>
                                    {unit.label}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        <div className="size-preview">
                          <span className="size-display">
                            {size.value}
                            {size.unit}
                          </span>
                        </div>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => removeSize(index)}
                          className="remove-size-button"
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                    <Button
                      type="button"
                      variant="outline"
                      onClick={addSize}
                      className="add-item-button bg-transparent"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Add Size Option
                    </Button>
                  </div>

                  {/* Size Preview */}
                  {formData.availableSizes && formData.availableSizes.length > 0 && (
                    <div className="sizes-preview">
                      <Label className="form-label">Preview</Label>
                      <div className="sizes-preview-grid">
                        {formData.availableSizes.map((size, index) => (
                          <div key={index} className="size-preview-card">
                            {size.value}
                            {size.unit}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Product Description Section */}
                <div className="form-section">
                  <h3 className="section-title">Product Description</h3>

                  <div className="form-group">
                    <Label htmlFor="description" className="form-label">
                      Product Description <span className="required">*</span>
                    </Label>
                    <Textarea
                      id="description"
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      className={`form-textarea ${errors.description ? "error" : ""}`}
                      rows={6}
                      placeholder="Detailed product description..."
                    />
                    {errors.description && <p className="error-message">{errors.description}</p>}
                  </div>

                  {/* Product Highlights */}
                  <div className="form-group">
                    <Label className="form-label">Product Highlights</Label>
                    <div className="array-inputs">
                      {(formData.highlights || []).map((highlight, index) => (
                        <div key={index} className="array-input-row">
                          <Input
                            value={highlight}
                            onChange={(e) => handleArrayChange("highlights", index, e.target.value)}
                            className="apfform-input"
                            placeholder="Product highlight"
                          />
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => removeArrayItem("highlights", index)}
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => addArrayItem("highlights")}
                        className="add-item-button"
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Add Highlight
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Product Features Section */}
<div className="form-section">
  <h3 className="section-title">Product Features</h3>
  <p className="help-text">
    Add detailed features with titles and descriptions
  </p>

  <div className="features-section">
    {(formData.features || []).map((feature, index) => (
      <div key={index} className="feature-card">
        <div className="form-group">
          <Label className="form-label">Feature Title</Label>
          <Input
            value={feature.title}
            onChange={(e) => handleFeatureChange(index, "title", e.target.value)}
            className="apfform-input"
            placeholder="Feature title"
          />
        </div>
        <div className="form-group">
          <Label className="form-label">Feature Description</Label>
          <Textarea
            value={feature.description}
            onChange={(e) => handleFeatureChange(index, "description", e.target.value)}
            className="form-textarea"
            rows={3}
            placeholder="Detailed feature description..."
          />
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => removeFeature(index)}
          className="remove-feature-button"
        >
          <X className="h-4 w-4" />
          Remove Feature
        </Button>
      </div>
    ))}
    <Button
      type="button"
      variant="outline"
      onClick={addFeature}
      className="add-item-button"
    >
      <Plus className="h-4 w-4 mr-2" />
      Add Feature
    </Button>
  </div>
</div>

                {/* Product Specifications Section */}
                <div className="form-section">
                  <h3 className="section-title">Product Specifications</h3>

                  <div className="form-row">
                    <div className="form-group">
                      <Label htmlFor="origin" className="form-label">
                        Origin
                      </Label>
                      <Input
                        id="origin"
                        name="origin"
                        value={formData.origin}
                        onChange={handleChange}
                        className="apfform-input"
                        placeholder="Sri Lanka"
                      />
                    </div>

                    <div className="form-group">
                      <Label htmlFor="processing" className="form-label">
                        Processing Method
                      </Label>
                      <Input
                        id="processing"
                        name="processing"
                        value={formData.processing}
                        onChange={handleChange}
                        className="apfform-input"
                        placeholder="Traditional & Modern Methods"
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <Label htmlFor="packaging" className="form-label">
                        Packaging
                      </Label>
                      <Input
                        id="packaging"
                        name="packaging"
                        value={formData.packaging}
                        onChange={handleChange}
                        className="apfform-input"
                        placeholder="Bulk (25kg bags) & Consumer Packs"
                      />
                    </div>

                    <div className="form-group">
                      <Label htmlFor="shelfLife" className="form-label">
                        Shelf Life
                      </Label>
                      <Input
                        id="shelfLife"
                        name="shelfLife"
                        value={formData.shelfLife}
                        onChange={handleChange}
                        className="apfform-input"
                        placeholder="24 Months (Proper Storage)"
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <Label htmlFor="moq" className="form-label">
                        Minimum Order Quantity (MOQ)
                      </Label>
                      <Input
                        id="moq"
                        name="moq"
                        value={formData.moq}
                        onChange={handleChange}
                        className="apfform-input"
                        placeholder="1 Metric Ton"
                      />
                    </div>

                    <div className="form-group">
                      <Label htmlFor="availability" className="form-label">
                        Availability
                      </Label>
                      <Input
                        id="availability"
                        name="availability"
                        value={formData.availability}
                        onChange={handleChange}
                        className="apfform-input"
                        placeholder="Year Round"
                      />
                    </div>
                  </div>

                  {/* Certifications */}
                  <div className="form-group">
                    <Label className="form-label">Certifications</Label>
                    <div className="array-inputs">
                      {(formData.certifications || []).map((cert, index) => (
                        <div key={index} className="array-input-row">
                          <Input
                            value={cert}
                            onChange={(e) => handleArrayChange("certifications", index, e.target.value)}
                            className="apfform-input"
                            placeholder="Certification name"
                          />
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => removeArrayItem("certifications", index)}
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => addArrayItem("certifications")}
                        className="add-item-button"
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Add Certification
                      </Button>
                    </div>
                  </div>
                </div>

              </div>

              {/* Right Column - Image Upload */}
              <div className="form-right">
                <div className="form-section">
                  <h3 className="section-title">Product Images</h3>

                  <div className="form-group">
                    <Label className="form-label">Main Product Image</Label>
                    <div className="image-upload-container">
                      <div className="image-preview">
                        {imagePreview ? (
                          <Image
                            src={imagePreview || "/placeholder.svg"}
                            alt="Product preview"
                            fill
                            className="preview-image"
                          />
                        ) : (
                          <div className="no-image">
                            <Upload className="upload-icon" />
                            <span>No image selected</span>
                          </div>
                        )}
                      </div>
                      <div className="image-upload-actions">
                        <Label htmlFor="image-upload" className="apfupload-button">
                          Choose Image
                        </Label>
                        <Input
                          id="image-upload"
                          type="file"
                          accept="image/*"
                          onChange={handleImageChange}
                          className="hidden-input"
                        />
                        {imagePreview && (
                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => {
                              setImagePreview(null)
                              setFormData({ ...formData, image: "/placeholder.svg?height=400&width=400" })
                            }}
                            className="remove-image-button"
                          >
                            Remove
                          </Button>
                        )}
                      </div>
                      <p className="help-text">Recommended size: 500x500px</p>
                    </div>
                  </div>

                  <div className="form-group">
                    <Label className="form-label">Additional Product Images</Label>
                    <p className="help-text">Upload additional images for the product gallery</p>
                  <div className="additional-images">
  <div className="image-upload-grid">
    {[...Array(4)].map((_, index) => {
      const imageUrl = formData.images?.[index] || "";
      return (
        <div key={index} className="additional-image-slot">
          {imageUrl ? (
            <div className="image-preview-small">
              <img src={imageUrl} alt={`Preview ${index}`} className="preview-image" />
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  const newImages = [...(formData.images || [])];
                  newImages.splice(index, 1);
                  setFormData({ ...formData, images: newImages });
                }}
                className="remove-image-button"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <label className="image-upload-label">
              <div className="image-preview-small empty">
                <Upload className="upload-icon-small" />
                <span>Image {index + 1}</span>
              </div>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleAdditionalImagesChange(e, index)}
                className="hidden-input"
              />
            </label>
          )}
        </div>
      );
    })}
  </div>
</div>
                  </div>
                </div>

                {/* Specifications Preview */}
                <div className="form-section">
                  <h3 className="section-title">Specifications Preview</h3>
                  <div className="specs-preview">
                    <div className="spec-item">
                      <span className="spec-label">Origin:</span>
                      <span className="spec-value">{formData.origin}</span>
                    </div>
                    <div className="spec-item">
                      <span className="spec-label">Category:</span>
                      <span className="spec-value">{formData.category}</span>
                    </div>
                    <div className="spec-item">
                      <span className="spec-label">Processing:</span>
                      <span className="spec-value">{formData.processing}</span>
                    </div>
                    <div className="spec-item">
                      <span className="spec-label">Packaging:</span>
                      <span className="spec-value">{formData.packaging}</span>
                    </div>
                    <div className="spec-item">
                      <span className="spec-label">Shelf Life:</span>
                      <span className="spec-value">{formData.shelfLife}</span>
                    </div>
                    <div className="spec-item">
                      <span className="spec-label">Certifications:</span>
                      <span className="spec-value">{formData.certifications?.join(", ")}</span>
                    </div>
                    <div className="spec-item">
                      <span className="spec-label">MOQ:</span>
                      <span className="spec-value">{formData.moq}</span>
                    </div>
                    <div className="spec-item">
                      <span className="spec-label">Availability:</span>
                      <span className="spec-value">{formData.availability}</span>
                    </div>
                    {formData.availableSizes && formData.availableSizes.length > 0 && (
                      <div className="spec-item">
                        <span className="spec-label">Available Sizes:</span>
                        <span className="spec-value">
                          {formData.availableSizes.map((size) => `${size.value}${size.unit}`).join(", ")}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="form-actions">
            <Button type="button" variant="outline" onClick={onCancel} className="cancel-button bg-transparent">
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting} className="submit-button">
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>Save Product</>
              )}
            </Button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}


