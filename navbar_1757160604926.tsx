import { Button } from "@/components/ui/button";
import { Camera, Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();
  const { user, isAuthenticated } = useAuth();

  const navigation = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/#services" },
    { name: "Portfolio", href: "/#portfolio" },
    { name: "Pricing", href: "/#pricing" },
    { name: "Contact", href: "/#contact" },
  ];

  const scrollToSection = (sectionId: string) => {
    if (location !== "/") {
      window.location.href = `/${sectionId}`;
      return;
    }
    
    const element = document.querySelector(sectionId.replace("#", "#"));
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  const handleNavClick = (href: string) => {
    if (href.startsWith("/#")) {
      scrollToSection(href);
    } else {
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 w-full bg-background/95 backdrop-blur-sm border-b border-border z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2" data-testid="link-logo">
            <Camera className="h-8 w-8 text-accent" />
            <span className="text-xl font-bold text-primary">PhotoStudio AI</span>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <button
                key={item.name}
                onClick={() => handleNavClick(item.href)}
                className="text-foreground hover:text-accent transition-colors cursor-pointer"
                data-testid={`nav-${item.name.toLowerCase()}`}
              >
                {item.name}
              </button>
            ))}
          </div>
          
          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {isAuthenticated ? (
              <>
                {(user as any)?.isAdmin && (
                  <Link href="/admin">
                    <Button variant="ghost" data-testid="button-admin">
                      Admin
                    </Button>
                  </Link>
                )}
                <Link href="/dashboard">
                  <Button variant="ghost" data-testid="button-dashboard">
                    Dashboard
                  </Button>
                </Link>
                <Link href="/upload">
                  <Button className="bg-accent text-accent-foreground hover:bg-accent/90" data-testid="button-upload">
                    Upload
                  </Button>
                </Link>
              </>
            ) : (
              <>
                <Button 
                  variant="ghost" 
                  onClick={() => window.location.href = '/api/login'}
                  data-testid="button-login"
                >
                  Login
                </Button>
                <Button 
                  className="bg-accent text-accent-foreground hover:bg-accent/90"
                  onClick={() => window.location.href = '/api/login'}
                  data-testid="button-get-started"
                >
                  Get Started
                </Button>
              </>
            )}
          </div>
          
          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-background border-b border-border" data-testid="mobile-menu">
          <div className="px-4 py-6 space-y-4">
            {navigation.map((item) => (
              <button
                key={item.name}
                onClick={() => handleNavClick(item.href)}
                className="block w-full text-left text-foreground hover:text-accent transition-colors"
                data-testid={`mobile-nav-${item.name.toLowerCase()}`}
              >
                {item.name}
              </button>
            ))}
            
            <div className="pt-4 border-t border-border space-y-3">
              {isAuthenticated ? (
                <>
                  {(user as any)?.isAdmin && (
                    <Link href="/admin">
                      <Button variant="ghost" className="w-full justify-start" data-testid="mobile-button-admin">
                        Admin Dashboard
                      </Button>
                    </Link>
                  )}
                  <Link href="/dashboard">
                    <Button variant="ghost" className="w-full justify-start" data-testid="mobile-button-dashboard">
                      My Dashboard
                    </Button>
                  </Link>
                  <Link href="/upload">
                    <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90" data-testid="mobile-button-upload">
                      Upload Product
                    </Button>
                  </Link>
                </>
              ) : (
                <>
                  <Button 
                    variant="ghost" 
                    className="w-full justify-start"
                    onClick={() => {
                      window.location.href = '/api/login';
                      setIsMobileMenuOpen(false);
                    }}
                    data-testid="mobile-button-login"
                  >
                    Login
                  </Button>
                  <Button 
                    className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                    onClick={() => {
                      window.location.href = '/api/login';
                      setIsMobileMenuOpen(false);
                    }}
                    data-testid="mobile-button-get-started"
                  >
                    Get Started
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
