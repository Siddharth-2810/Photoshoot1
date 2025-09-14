import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { FileUpload } from "@/components/ui/file-upload";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import { useLocation } from "wouter";
import { IndianRupee, ArrowLeft } from "lucide-react";
import { useEffect } from "react";

interface UploadFormData {
  productName: string;
  category: string;
  stylePreferences: string[];
  specialInstructions: string;
  totalCost: string;
}

export default function Upload() {
  const { isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [, setLocation] = useLocation();

  const [formData, setFormData] = useState<UploadFormData>({
    productName: "",
    category: "",
    stylePreferences: ["e-commerce"],
    specialInstructions: "",
    totalCost: "199"
  });

  const [files, setFiles] = useState<File[]>([]);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  const { data: categories = [] } = useQuery<any[]>({
    queryKey: ["/api/categories"],
  });

  const createOrderMutation = useMutation({
    mutationFn: async (orderData: any) => {
      const response = await apiRequest("POST", "/api/orders", orderData);
      return response.json();
    },
    onSuccess: (order) => {
      if (files.length > 0) {
        uploadFilesMutation.mutate({ orderId: order.id, files });
      } else {
        queryClient.invalidateQueries({ queryKey: ["/api/orders"] });
        toast({
          title: "Order Created",
          description: "Your order has been created successfully!",
        });
        setLocation("/dashboard");
      }
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to create order. Please try again.",
        variant: "destructive",
      });
    },
  });

  const uploadFilesMutation = useMutation({
    mutationFn: async ({ orderId, files }: { orderId: string; files: File[] }) => {
      const formData = new FormData();
      files.forEach(file => {
        formData.append("files", file);
      });
      
      const response = await fetch(`/api/orders/${orderId}/files`, {
        method: "POST",
        body: formData,
        credentials: "include",
      });
      
      if (!response.ok) {
        throw new Error(`${response.status}: ${response.statusText}`);
      }
      
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/orders"] });
      toast({
        title: "Upload Complete",
        description: "Your files have been uploaded successfully!",
      });
      setLocation("/dashboard");
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized", 
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Upload Failed",
        description: "Failed to upload files. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.productName || !formData.category) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    if (files.length === 0) {
      toast({
        title: "No Files Selected",
        description: "Please upload at least one product image.",
        variant: "destructive",
      });
      return;
    }

    createOrderMutation.mutate({
      productName: formData.productName,
      category: formData.category,
      stylePreferences: formData.stylePreferences,
      specialInstructions: formData.specialInstructions,
      totalCost: formData.totalCost,
    });
  };

  const handleStyleChange = (style: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      stylePreferences: checked 
        ? [...prev.stylePreferences, style]
        : prev.stylePreferences.filter(s => s !== style)
    }));
  };

  const updateCost = () => {
    // Base cost per product
    const baseCost = 199;
    const fileCount = Math.max(1, files.length);
    const totalCost = baseCost * fileCount;
    
    setFormData(prev => ({
      ...prev,
      totalCost: totalCost.toString()
    }));
  };

  useEffect(() => {
    updateCost();
  }, [files.length]);

  if (isLoading) {
    return <div className="min-h-screen bg-background pt-20 flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <Button 
            variant="ghost" 
            onClick={() => setLocation("/")}
            className="mb-4"
            data-testid="button-back"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
          <h1 className="text-3xl font-bold text-primary" data-testid="text-upload-title">
            Upload Your Product
          </h1>
          <p className="text-muted-foreground">Transform your product photos with AI-powered photography</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle data-testid="text-form-title">Product Details</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="category">Product Category *</Label>
                  <Select 
                    value={formData.category} 
                    onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}
                  >
                    <SelectTrigger data-testid="select-category">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category: any) => (
                        <SelectItem key={category.id} value={category.id}>
                          {category.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="productName">Product Name *</Label>
                  <Input
                    id="productName"
                    placeholder="Enter product name"
                    value={formData.productName}
                    onChange={(e) => setFormData(prev => ({ ...prev, productName: e.target.value }))}
                    data-testid="input-product-name"
                  />
                </div>
              </div>

              <div>
                <Label>Upload Photos *</Label>
                <FileUpload 
                  files={files}
                  onFilesChange={setFiles}
                  maxFiles={10}
                  maxFileSize={5 * 1024 * 1024} // 5MB
                  acceptedFileTypes={["image/*"]}
                  data-testid="file-upload"
                />
                <p className="text-sm text-muted-foreground mt-2">
                  Upload up to 10 images, max 5MB each. Supported formats: JPG, PNG, WebP
                </p>
              </div>

              <div>
                <Label>Style Preferences</Label>
                <div className="grid grid-cols-2 gap-4 mt-2">
                  {[
                    { id: "e-commerce", label: "E-commerce" },
                    { id: "lifestyle", label: "Lifestyle" },
                    { id: "social-media", label: "Social Media" },
                    { id: "catalog", label: "Catalog" }
                  ].map((style) => (
                    <div key={style.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={style.id}
                        checked={formData.stylePreferences.includes(style.id)}
                        onCheckedChange={(checked) => handleStyleChange(style.id, checked as boolean)}
                        data-testid={`checkbox-style-${style.id}`}
                      />
                      <Label htmlFor={style.id} className="text-sm cursor-pointer">
                        {style.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Label htmlFor="instructions">Special Instructions</Label>
                <Textarea
                  id="instructions"
                  placeholder="Any specific requirements or background preferences..."
                  value={formData.specialInstructions}
                  onChange={(e) => setFormData(prev => ({ ...prev, specialInstructions: e.target.value }))}
                  rows={3}
                  data-testid="textarea-instructions"
                />
              </div>

              <Card className="bg-secondary">
                <CardContent className="p-4">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Total Cost:</span>
                    <span className="text-xl font-bold text-primary flex items-center" data-testid="text-total-cost">
                      <IndianRupee className="h-5 w-5" />
                      {formData.totalCost}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    {files.length > 0 ? `${files.length} image${files.length > 1 ? 's' : ''} × ₹199 each` : '5 AI-styled images'} • 24-48hr delivery
                  </p>
                </CardContent>
              </Card>

              <div className="flex space-x-4">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setLocation("/")}
                  className="flex-1"
                  data-testid="button-cancel"
                >
                  Cancel
                </Button>
                <Button 
                  type="submit" 
                  className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground"
                  disabled={createOrderMutation.isPending || uploadFilesMutation.isPending}
                  data-testid="button-submit"
                >
                  {createOrderMutation.isPending || uploadFilesMutation.isPending ? "Processing..." : "Upload & Order"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
