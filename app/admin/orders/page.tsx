"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Download, Eye, Edit, Package, Clock, CheckCircle, XCircle, AlertCircle, Users } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import "@/styles/admin/admin-orders.css"

interface Order {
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

// Mock data - replace with actual API calls
const mockOrders: Order[] = [
  {
    id: "1",
    orderNumber: "ORD-2024-001",
    name: "John Smith",
    email: "john@example.com",
    contactNo: "+1-555-0123",
    company: "Global Imports Ltd",
    selectedProducts: ["Premium Ceylon Cinnamon", "Organic Coconut Oil", "Ceylon Black Tea"],
    message:
      "Looking for bulk quantities for our retail chain. Need pricing for 5 tons of cinnamon and 2 tons of coconut oil.",
    status: "pending",
    priority: "high",
    createdAt: "2024-01-15T10:30:00Z",
    updatedAt: "2024-01-15T10:30:00Z",
  },
  {
    id: "2",
    orderNumber: "ORD-2024-002",
    name: "Sarah Johnson",
    email: "sarah@healthfoods.com",
    contactNo: "+1-555-0456",
    company: "Health Foods Co",
    selectedProducts: ["Turmeric Powder", "Ginger Powder", "Cardamom"],
    message: "Interested in organic spices for our health food line. Please provide samples and pricing.",
    status: "processing",
    priority: "medium",
    createdAt: "2024-01-14T14:20:00Z",
    updatedAt: "2024-01-15T09:15:00Z",
  },
  {
    id: "3",
    orderNumber: "ORD-2024-003",
    name: "Michael Chen",
    email: "michael@restaurant.com",
    contactNo: "+1-555-0789",
    company: "Chen's Restaurant Group",
    selectedProducts: ["Ceylon Cinnamon Sticks", "Black Pepper", "Cloves"],
    message: "Need regular supply for our restaurant chain. Looking for monthly deliveries.",
    status: "completed",
    priority: "low",
    createdAt: "2024-01-13T16:45:00Z",
    updatedAt: "2024-01-14T11:30:00Z",
  },
]

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>(mockOrders)
  const [filteredOrders, setFilteredOrders] = useState<Order[]>(mockOrders)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [priorityFilter, setPriorityFilter] = useState<string>("all")
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)

  // Filter orders based on search and filters
  useEffect(() => {
    let filtered = orders

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (order) =>
          order.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          order.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
          order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
          order.company?.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    // Status filter
    if (statusFilter !== "all") {
      filtered = filtered.filter((order) => order.status === statusFilter)
    }

    // Priority filter
    if (priorityFilter !== "all") {
      filtered = filtered.filter((order) => order.priority === priorityFilter)
    }

    setFilteredOrders(filtered)
  }, [orders, searchTerm, statusFilter, priorityFilter])

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock className="w-4 h-4" />
      case "processing":
        return <Package className="w-4 h-4" />
      case "completed":
        return <CheckCircle className="w-4 h-4" />
      case "cancelled":
        return <XCircle className="w-4 h-4" />
      default:
        return <AlertCircle className="w-4 h-4" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-500/20 text-yellow-700 border-yellow-500/30"
      case "processing":
        return "bg-blue-500/20 text-blue-700 border-blue-500/30"
      case "completed":
        return "bg-green-500/20 text-green-700 border-green-500/30"
      case "cancelled":
        return "bg-red-500/20 text-red-700 border-red-500/30"
      default:
        return "bg-gray-500/20 text-gray-700 border-gray-500/30"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-500/20 text-red-700 border-red-500/30"
      case "medium":
        return "bg-yellow-500/20 text-yellow-700 border-yellow-500/30"
      case "low":
        return "bg-green-500/20 text-green-700 border-green-500/30"
      default:
        return "bg-gray-500/20 text-gray-700 border-gray-500/30"
    }
  }

  const handleStatusUpdate = (orderId: string, newStatus: string) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId
          ? { ...order, status: newStatus as Order["status"], updatedAt: new Date().toISOString() }
          : order,
      ),
    )
  }

  const handlePriorityUpdate = (orderId: string, newPriority: string) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId
          ? { ...order, priority: newPriority as Order["priority"], updatedAt: new Date().toISOString() }
          : order,
      ),
    )
  }

  const handleNotesUpdate = (orderId: string, notes: string) => {
    setOrders((prev) =>
      prev.map((order) => (order.id === orderId ? { ...order, notes, updatedAt: new Date().toISOString() } : order)),
    )
  }

  const exportOrders = () => {
    const csvContent = [
      ["Order Number", "Name", "Email", "Company", "Status", "Priority", "Created At"],
      ...filteredOrders.map((order) => [
        order.orderNumber,
        order.name,
        order.email,
        order.company || "",
        order.status,
        order.priority,
        new Date(order.createdAt).toLocaleDateString(),
      ]),
    ]
      .map((row) => row.join(","))
      .join("\n")

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "orders.csv"
    a.click()
  }

  const stats = {
    total: orders.length,
    pending: orders.filter((o) => o.status === "pending").length,
    processing: orders.filter((o) => o.status === "processing").length,
    completed: orders.filter((o) => o.status === "completed").length,
  }

  return (
    <div className="admin-orders-page">
      <div className="orders-header">
        <div className="header-content">
          <h1 className="page-title">Order Management</h1>
          <p className="page-description">Manage customer orders and inquiries</p>
        </div>
        <Button onClick={exportOrders} className="export-btn">
          <Download className="w-4 h-4" />
          Export Orders
        </Button>
      </div>

      {/* Statistics Cards */}
      <div className="stats-grid">
        <Card className="stat-card">
          <CardContent className="stat-content">
            <div className="stat-icon total">
              <Users className="w-6 h-6" />
            </div>
            <div className="stat-info">
              <p className="stat-label">Total Orders</p>
              <p className="stat-value">{stats.total}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="stat-card">
          <CardContent className="stat-content">
            <div className="stat-icon pending">
              <Clock className="w-6 h-6" />
            </div>
            <div className="stat-info">
              <p className="stat-label">Pending</p>
              <p className="stat-value">{stats.pending}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="stat-card">
          <CardContent className="stat-content">
            <div className="stat-icon processing">
              <Package className="w-6 h-6" />
            </div>
            <div className="stat-info">
              <p className="stat-label">Processing</p>
              <p className="stat-value">{stats.processing}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="stat-card">
          <CardContent className="stat-content">
            <div className="stat-icon completed">
              <CheckCircle className="w-6 h-6" />
            </div>
            <div className="stat-info">
              <p className="stat-label">Completed</p>
              <p className="stat-value">{stats.completed}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="filters-card">
        <CardContent className="filters-content">
          <div className="search-box">
            <Search className="search-icon" />
            <Input
              placeholder="Search orders by name, email, order number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="filter-controls">
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="filter-select">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="processing">Processing</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>

            <Select value={priorityFilter} onValueChange={setPriorityFilter}>
              <SelectTrigger className="filter-select">
                <SelectValue placeholder="Priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Priority</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Orders Table */}
      <Card className="orders-table-card">
        <CardHeader>
          <CardTitle>Orders ({filteredOrders.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="orders-table-container">
            <table className="orders-table">
              <thead>
                <tr>
                  <th>Order #</th>
                  <th>Customer</th>
                  <th>Contact</th>
                  <th>Company</th>
                  <th>Products</th>
                  <th>Status</th>
                  <th>Priority</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="order-row">
                    <td className="order-number">{order.orderNumber}</td>
                    <td>
                      <div className="customer-info">
                        <p className="customer-name">{order.name}</p>
                        <p className="customer-email">{order.email}</p>
                      </div>
                    </td>
                    <td className="contact-no">{order.contactNo}</td>
                    <td className="company">{order.company || "-"}</td>
                    <td>
                      <div className="products-count">{order.selectedProducts.length} products</div>
                    </td>
                    <td>
                      <Select value={order.status} onValueChange={(value) => handleStatusUpdate(order.id, value)}>
                        <SelectTrigger className="status-select">
                          <Badge className={`status-badge ${getStatusColor(order.status)}`}>
                            {getStatusIcon(order.status)}
                            {order.status}
                          </Badge>
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="pending">Pending</SelectItem>
                          <SelectItem value="processing">Processing</SelectItem>
                          <SelectItem value="completed">Completed</SelectItem>
                          <SelectItem value="cancelled">Cancelled</SelectItem>
                        </SelectContent>
                      </Select>
                    </td>
                    <td>
                      <Select value={order.priority} onValueChange={(value) => handlePriorityUpdate(order.id, value)}>
                        <SelectTrigger className="priority-select">
                          <Badge className={`priority-badge ${getPriorityColor(order.priority)}`}>
                            {order.priority}
                          </Badge>
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="high">High</SelectItem>
                        </SelectContent>
                      </Select>
                    </td>
                    <td className="order-date">{new Date(order.createdAt).toLocaleDateString()}</td>
                    <td>
                      <div className="action-buttons">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setSelectedOrder(order)
                            setIsViewDialogOpen(true)
                          }}
                          className="action-btn view-btn"
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setSelectedOrder(order)
                            setIsEditDialogOpen(true)
                          }}
                          className="action-btn edit-btn"
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* View Order Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="order-dialog">
          <DialogHeader>
            <DialogTitle>Order Details</DialogTitle>
            <DialogDescription>View complete order information and customer details</DialogDescription>
          </DialogHeader>

          {selectedOrder && (
            <div className="order-details">
              <div className="detail-section">
                <h4 className="section-title">Order Information</h4>
                <div className="detail-grid">
                  <div className="detail-item">
                    <span className="detail-label">Order Number:</span>
                    <span className="detail-value">{selectedOrder.orderNumber}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Status:</span>
                    <Badge className={`status-badge ${getStatusColor(selectedOrder.status)}`}>
                      {getStatusIcon(selectedOrder.status)}
                      {selectedOrder.status}
                    </Badge>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Priority:</span>
                    <Badge className={`priority-badge ${getPriorityColor(selectedOrder.priority)}`}>
                      {selectedOrder.priority}
                    </Badge>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Created:</span>
                    <span className="detail-value">{new Date(selectedOrder.createdAt).toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="detail-section">
                <h4 className="section-title">Customer Information</h4>
                <div className="detail-grid">
                  <div className="detail-item">
                    <span className="detail-label">Name:</span>
                    <span className="detail-value">{selectedOrder.name}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Email:</span>
                    <span className="detail-value">{selectedOrder.email}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Phone:</span>
                    <span className="detail-value">{selectedOrder.contactNo}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Company:</span>
                    <span className="detail-value">{selectedOrder.company || "N/A"}</span>
                  </div>
                </div>
              </div>

              <div className="detail-section">
                <h4 className="section-title">Selected Products</h4>
                <div className="products-list">
                  {selectedOrder.selectedProducts.map((product, index) => (
                    <div key={index} className="product-item">
                      <Package className="w-4 h-4" />
                      <span>{product}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="detail-section">
                <h4 className="section-title">Customer Message</h4>
                <div className="message-content">{selectedOrder.message || "No message provided"}</div>
              </div>

              {selectedOrder.notes && (
                <div className="detail-section">
                  <h4 className="section-title">Internal Notes</h4>
                  <div className="notes-content">{selectedOrder.notes}</div>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Edit Order Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="order-dialog">
          <DialogHeader>
            <DialogTitle>Edit Order</DialogTitle>
            <DialogDescription>Update order status, priority, and add internal notes</DialogDescription>
          </DialogHeader>

          {selectedOrder && (
            <div className="edit-form">
              <div className="form-group">
                <Label htmlFor="edit-status">Status</Label>
                <Select
                  value={selectedOrder.status}
                  onValueChange={(value) => handleStatusUpdate(selectedOrder.id, value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="processing">Processing</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="form-group">
                <Label htmlFor="edit-priority">Priority</Label>
                <Select
                  value={selectedOrder.priority}
                  onValueChange={(value) => handlePriorityUpdate(selectedOrder.id, value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="form-group">
                <Label htmlFor="edit-notes">Internal Notes</Label>
                <Textarea
                  id="edit-notes"
                  value={selectedOrder.notes || ""}
                  onChange={(e) => handleNotesUpdate(selectedOrder.id, e.target.value)}
                  placeholder="Add internal notes for team communication..."
                  rows={4}
                />
              </div>

              <div className="form-actions">
                <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setIsEditDialogOpen(false)} className="save-btn">
                  Save Changes
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
