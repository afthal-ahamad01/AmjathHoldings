import { Card, CardContent, CardHeader } from "@/components/ui/card"

export default function OrdersLoading() {
  return (
    <div className="admin-orders-page">
      <div className="orders-header">
        <div className="header-content">
          <div className="h-8 w-64 bg-white/20 rounded-lg animate-pulse mb-2"></div>
          <div className="h-5 w-48 bg-white/10 rounded-lg animate-pulse"></div>
        </div>
        <div className="h-10 w-32 bg-white/20 rounded-lg animate-pulse"></div>
      </div>

      {/* Statistics Cards Loading */}
      <div className="stats-grid">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="stat-card">
            <CardContent className="stat-content">
              <div className="w-15 h-15 bg-white/20 rounded-lg animate-pulse"></div>
              <div className="flex-1">
                <div className="h-4 w-20 bg-white/20 rounded animate-pulse mb-2"></div>
                <div className="h-8 w-12 bg-white/20 rounded animate-pulse"></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters Loading */}
      <Card className="filters-card">
        <CardContent className="filters-content">
          <div className="flex-1 h-12 bg-white/20 rounded-lg animate-pulse"></div>
          <div className="w-32 h-12 bg-white/20 rounded-lg animate-pulse"></div>
          <div className="w-32 h-12 bg-white/20 rounded-lg animate-pulse"></div>
        </CardContent>
      </Card>

      {/* Table Loading */}
      <Card className="orders-table-card">
        <CardHeader>
          <div className="h-6 w-32 bg-white/20 rounded animate-pulse"></div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex items-center space-x-4">
                <div className="h-4 w-24 bg-white/20 rounded animate-pulse"></div>
                <div className="h-4 w-32 bg-white/20 rounded animate-pulse"></div>
                <div className="h-4 w-28 bg-white/20 rounded animate-pulse"></div>
                <div className="h-4 w-20 bg-white/20 rounded animate-pulse"></div>
                <div className="h-4 w-16 bg-white/20 rounded animate-pulse"></div>
                <div className="h-4 w-20 bg-white/20 rounded animate-pulse"></div>
                <div className="h-4 w-16 bg-white/20 rounded animate-pulse"></div>
                <div className="h-4 w-20 bg-white/20 rounded animate-pulse"></div>
                <div className="flex space-x-2">
                  <div className="h-8 w-8 bg-white/20 rounded animate-pulse"></div>
                  <div className="h-8 w-8 bg-white/20 rounded animate-pulse"></div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
