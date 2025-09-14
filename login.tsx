import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { Camera, ArrowLeft } from "lucide-react";

export default function Login() {
  const { isAuthenticated, isLoading } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      setLocation("/dashboard");
    }
  }, [isAuthenticated, isLoading, setLocation]);

  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  const handleBackToHome = () => {
    setLocation("/");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary flex items-center justify-center">
      <div className="max-w-md w-full mx-4">
        <Card className="shadow-2xl border-border">
          <CardHeader className="text-center space-y-4">
            <div className="flex justify-center">
              <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center">
                <Camera className="h-8 w-8 text-primary-foreground" />
              </div>
            </div>
            <div>
              <CardTitle className="text-2xl font-bold text-primary" data-testid="text-login-title">
                Exioraa
              </CardTitle>
              <p className="text-muted-foreground mt-2" data-testid="text-login-subtitle">
                Your Virtual Photoshoot Studio
              </p>
            </div>
          </CardHeader>
          
          <CardContent className="space-y-6">
            <div className="text-center space-y-2">
              <h2 className="text-xl font-semibold" data-testid="text-welcome-title">
                Welcome to Exioraa
              </h2>
              <p className="text-muted-foreground text-sm" data-testid="text-welcome-description">
                Sign in to upload your products and transform them into professional visuals
              </p>
            </div>

            <div className="space-y-4">
              <Button 
                onClick={handleLogin}
                className="w-full bg-accent hover:bg-accent/90 text-accent-foreground py-3 text-lg font-semibold"
                data-testid="button-login"
              >
                Sign In with Replit
              </Button>
              
              <Button 
                onClick={handleBackToHome}
                variant="outline"
                className="w-full flex items-center justify-center gap-2"
                data-testid="button-back-home"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Home
              </Button>
            </div>

            <div className="text-xs text-muted-foreground text-center space-y-2">
              <p>By signing in, you agree to our Terms of Service and Privacy Policy.</p>
              <p>We create conceptualized visuals for your brand.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
