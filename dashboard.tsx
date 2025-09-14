import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { Navbar } from "@/components/navbar";
import { UploadModal } from "@/components/upload-modal";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { useEffect } from "react";
import { 
  Upload, 
  Download, 
  Clock, 
  CheckCircle, 
  XCircle, 
  IndianRupee,
  FileImage,
  Calendar,
  Plus
} from "lucide-react";

export default function Dashboard() {
  const { isAuthenticated, isLoading, user } = useAuth();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "Please log in to access your dashboard.",
        variant: "destructive",
      });
      setLocation("/login");
    }
  }, [isAuthenticated, isLoading, toast, setLocation]);

  const { data: orders = [], isLoading: ordersLoading } = useQuery({
    queryKey: ["/api/orders"],
    enabled: isAuthenticated,
  });

  const { data: subscription } = useQuery({
    queryKey: ["/api/subscription"],
    enabled: isAuthenticated,
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800 border-green-200";
      case "processing":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "uploaded":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "cancelled":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4" />;
      case "processing":
        return <Clock className="h-4 w-4" />;
      case "uploaded":
        return <Upload className="h-4 w-4" />;
      case "cancelled":
        return <XCircle className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-20 flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-primary mb-2" data-testid="text-dashboard-title">
                Welcome back, {user?.firstName || "User"}!
              </h1>
              <p className="text-muted-foreground" data-testid="text-dashboard-subtitle">
                Manage your orders and track your photography projects
              </p>
            </div>
            <Button 
              onClick={() => setIsUploadModalOpen(true)}
              className="bg-accent hover:bg-accent/90 text-accent-foreground flex items-center gap-2"
              data-testid="button-new-upload"
            >
              <Plus className="h-4 w-4" />
              New Upload
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total Orders</p>
                    <p className="text-2xl font-bold text-primary" data-testid="text-stat-total-orders">
                      {orders.length}
                    </p>
                  </div>
                  <FileImage className="h-8 w-8 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Completed</p>
                    <p className="text-2xl font-bold text-green-600" data-testid="text-stat-completed">
                      {orders.filter((order: any) => order.status === "completed").length}
                    </p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Processing</p>
                    <p className="text-2xl font-bold text-blue-600" data-testid="text-stat-processing">
                      {orders.filter((order: any) => order.status === "processing").length}
                    </p>
                  </div>
                  <Clock className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total Spent</p>
                    <div className="flex items-center text-2xl font-bold text-primary" data-testid="text-stat-total-spent">
                      <IndianRupee className="h-5 w-5" />
                      {orders.reduce((total: number, order: any) => total + parseFloat(order.totalCost || 0), 0)}
                    </div>
                  </div>
                  <IndianRupee className="h-8 w-8 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <Tabs defaultValue="orders" className="space-y-6">
            <TabsList>
              <TabsTrigger value="orders" data-testid="tab-orders">Orders</TabsTrigger>
              <TabsTrigger value="subscription" data-testid="tab-subscription">Subscription</TabsTrigger>
            </TabsList>

            <TabsContent value="orders">
              <Card>
                <CardHeader>
                  <CardTitle data-testid="text-orders-title">Your Orders</CardTitle>
                </CardHeader>
                <CardContent>
                  {ordersLoading ? (
                    <div className="text-center py-8">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
                      <p className="text-muted-foreground">Loading orders...</p>
                    </div>
                  ) : orders.length === 0 ? (
                    <div className="text-center py-12">
                      <FileImage className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-semibold mb-2" data-testid="text-no-orders-title">No orders yet</h3>
                      <p className="text-muted-foreground mb-4" data-testid="text-no-orders-description">
                        Upload your first product to get started with professional photography
                      </p>
                      <Button 
                        onClick={() => setIsUploadModalOpen(true)}
                        className="bg-accent hover:bg-accent/90 text-accent-foreground"
                        data-testid="button-first-upload"
                      >
                        Upload Your First Product
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {orders.map((order: any) => (
                        <div 
                          key={order.id} 
                          className="border border-border rounded-lg p-6 hover:shadow-md transition-shadow"
                          data-testid={`card-order-${order.id}`}
                        >
                          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <h3 className="font-semibold text-lg" data-testid={`text-order-name-${order.id}`}>
                                  {order.productName}
                                </h3>
                                <Badge 
                                  className={`${getStatusColor(order.status)} flex items-center gap-1`}
                                  data-testid={`badge-order-status-${order.id}`}
                                >
                                  {getStatusIcon(order.status)}
                                  {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                </Badge>
                              </div>
                              <p className="text-muted-foreground mb-2" data-testid={`text-order-category-${order.id}`}>
                                Category: {order.category}
                              </p>
                              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                <div className="flex items-center gap-1">
                                  <Calendar className="h-4 w-4" />
                                  {new Date(order.createdAt).toLocaleDateString()}
                                </div>
                                <div className="flex items-center gap-1">
                                  <FileImage className="h-4 w-4" />
                                  {order.originalFilesCount} files
                                </div>
                                <div className="flex items-center gap-1" data-testid={`text-order-cost-${order.id}`}>
                                  <IndianRupee className="h-4 w-4" />
                                  {order.totalCost}
                                </div>
                              </div>
                            </div>
                            <div className="flex gap-2">
                              {order.status === "completed" && order.deliveryUrl && (
                                <Button 
                                  variant="outline" 
                                  size="sm"
                                  asChild
                                  data-testid={`button-download-${order.id}`}
                                >
                                  <a href={order.deliveryUrl} target="_blank" rel="noopener noreferrer">
                                    <Download className="h-4 w-4 mr-2" />
                                    Download
                                  </a>
                                </Button>
                              )}
                              <Button 
                                variant="outline" 
                                size="sm"
                                data-testid={`button-view-details-${order.id}`}
                              >
                                View Details
                              </Button>
                            </div>
                          </div>
                          {order.specialInstructions && (
                            <div className="mt-4 p-3 bg-muted rounded-lg">
                              <p className="text-sm" data-testid={`text-order-instructions-${order.id}`}>
                                <span className="font-medium">Instructions:</span> {order.specialInstructions}
                              </p>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="subscription">
              <Card>
                <CardHeader>
                  <CardTitle data-testid="text-subscription-title">Subscription Details</CardTitle>
                </CardHeader>
                <CardContent>
                  {subscription ? (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="text-center p-4 border border-border rounded-lg">
                          <p className="text-sm text-muted-foreground">Current Plan</p>
                          <p className="text-lg font-semibold capitalize" data-testid="text-subscription-plan">
                            {subscription.planType}
                          </p>
                        </div>
                        <div className="text-center p-4 border border-border rounded-lg">
                          <p className="text-sm text-muted-foreground">Images Remaining</p>
                          <p className="text-lg font-semibold" data-testid="text-subscription-remaining">
                            {subscription.imagesRemaining}
                          </p>
                        </div>
                        <div className="text-center p-4 border border-border rounded-lg">
                          <p className="text-sm text-muted-foreground">Valid Until</p>
                          <p className="text-lg font-semibold" data-testid="text-subscription-expires">
                            {new Date(subscription.endDate).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex justify-center">
                        <Button variant="outline" data-testid="button-upgrade-plan">
                          Upgrade Plan
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <h3 className="text-lg font-semibold mb-2" data-testid="text-no-subscription-title">
                        No Active Subscription
                      </h3>
                      <p className="text-muted-foreground mb-4" data-testid="text-no-subscription-description">
                        Subscribe to a plan for better rates and priority processing
                      </p>
                      <Button className="bg-accent hover:bg-accent/90 text-accent-foreground" data-testid="button-subscribe">
                        Choose a Plan
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      <UploadModal 
        isOpen={isUploadModalOpen} 
        onClose={() => setIsUploadModalOpen(false)} 
      />
    </div>
  );
}
