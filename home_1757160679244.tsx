import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { Upload, ShoppingCart, CheckCircle, Clock, IndianRupee, Download, Eye } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  const { user } = useAuth();

  const { data: orders = [] } = useQuery<any[]>({
    queryKey: ["/api/orders"],
  });

  const { data: stats } = useQuery<any>({
    queryKey: ["/api/analytics/orders"],
  });

  const recentOrders = orders.slice(0, 3);

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-primary" data-testid="text-welcome-title">
              Welcome back, {(user as any)?.firstName || 'User'}!
            </h1>
            <p className="text-muted-foreground">Manage your AI photography orders and track progress</p>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/upload">
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground" data-testid="button-new-upload">
                <Upload className="mr-2 h-4 w-4" />
                New Upload
              </Button>
            </Link>
            <Button 
              variant="ghost" 
              onClick={() => window.location.href = '/api/logout'}
              data-testid="button-logout"
            >
              Logout
            </Button>
          </div>
        </div>
        
        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card data-testid="card-stat-total">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Orders</p>
                  <p className="text-2xl font-bold text-primary" data-testid="text-total-orders">
                    {stats?.totalOrders || 0}
                  </p>
                </div>
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                  <ShoppingCart className="h-6 w-6 text-accent" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card data-testid="card-stat-completed">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Completed</p>
                  <p className="text-2xl font-bold text-primary" data-testid="text-completed-orders">
                    {stats?.completed || 0}
                  </p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card data-testid="card-stat-progress">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">In Progress</p>
                  <p className="text-2xl font-bold text-primary" data-testid="text-progress-orders">
                    {stats?.inProgress || 0}
                  </p>
                </div>
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <Clock className="h-6 w-6 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card data-testid="card-stat-spent">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Spent</p>
                  <p className="text-2xl font-bold text-primary flex items-center" data-testid="text-total-spent">
                    <IndianRupee className="h-5 w-5" />
                    {stats?.totalSpent || '0'}
                  </p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <IndianRupee className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* Recent Orders */}
        <Card>
          <CardHeader>
            <CardTitle className="flex justify-between items-center">
              <span data-testid="text-recent-orders-title">Recent Orders</span>
              <Link href="/dashboard">
                <Button variant="outline" size="sm" data-testid="button-view-all">
                  View All
                </Button>
              </Link>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {recentOrders.length === 0 ? (
              <div className="text-center py-12" data-testid="empty-orders">
                <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No orders yet</h3>
                <p className="text-muted-foreground mb-4">Upload your first product to get started</p>
                <Link href="/upload">
                  <Button className="bg-accent hover:bg-accent/90 text-accent-foreground" data-testid="button-first-upload">
                    Upload Your First Product
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {recentOrders.map((order: any) => (
                  <div 
                    key={order.id} 
                    className="flex items-center justify-between py-4 border-b border-border last:border-b-0"
                    data-testid={`order-item-${order.id}`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center">
                        <Upload className="h-6 w-6 text-muted-foreground" />
                      </div>
                      <div>
                        <h3 className="font-semibold" data-testid={`text-product-name-${order.id}`}>
                          {order.productName}
                        </h3>
                        <p className="text-sm text-muted-foreground" data-testid={`text-category-${order.id}`}>
                          {order.category}
                        </p>
                        <p className="text-xs text-muted-foreground" data-testid={`text-date-${order.id}`}>
                          {new Date(order.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <Badge 
                        className={`${
                          order.status === 'completed' 
                            ? 'bg-green-100 text-green-800 hover:bg-green-100' 
                            : order.status === 'processing'
                            ? 'bg-yellow-100 text-yellow-800 hover:bg-yellow-100'
                            : 'bg-blue-100 text-blue-800 hover:bg-blue-100'
                        }`}
                        data-testid={`badge-status-${order.id}`}
                      >
                        {order.status}
                      </Badge>
                      <span className="font-semibold flex items-center" data-testid={`text-cost-${order.id}`}>
                        <IndianRupee className="h-4 w-4" />
                        {order.totalCost}
                      </span>
                      <div className="flex space-x-2">
                        <Button variant="ghost" size="sm" data-testid={`button-view-${order.id}`}>
                          <Eye className="h-4 w-4" />
                        </Button>
                        {order.status === 'completed' && (
                          <Button variant="ghost" size="sm" data-testid={`button-download-${order.id}`}>
                            <Download className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
